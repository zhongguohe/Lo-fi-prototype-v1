import test from "node:test";
import assert from "node:assert/strict";
import {
  initialState,
  STORAGE_KEY,
  stats,
  dateKey,
  tick,
} from "../src/model.js";
import {
  BACKUP_KEY,
  MAX_AWAY_MS,
  reconcileClock,
  validateSnapshot,
  parseImport,
  loadLocal,
  writeLocal,
  readDraft,
} from "../src/reliability.js";
const now = 1800000000000;
function storage(entries = {}) {
  const data = new Map(Object.entries(entries));
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
  };
}
function running() {
  const s = initialState(false);
  return {
    ...s,
    clockAt: now,
    study: { ...s.study, status: "studying", seconds: 10, remaining: 120 },
  };
}
test("wall-clock reconciliation catches delayed callbacks and is idempotent at a timestamp", () => {
  const s = running();
  const next = reconcileClock(s, now + 65000);
  assert.equal(next.study.seconds, 75);
  assert.equal(next.study.remaining, 55);
  assert.deepEqual(reconcileClock(next, now + 65000), next);
  assert.equal(stats(next.records, dateKey()).total, 0);
});
test("wall-clock reconciliation respects study pause, reminder pause and notification settings", () => {
  let s = running();
  s.study.status = "paused";
  let next = reconcileClock(s, now + 10000);
  assert.equal(next.study.seconds, 10);
  assert.equal(next.study.remaining, 120);
  s = running();
  s.study.reminders = "paused";
  next = reconcileClock(s, now + 10000);
  assert.equal(next.study.seconds, 20);
  assert.equal(next.study.remaining, 120);
  s = running();
  s.prefs.notifications = false;
  assert.equal(reconcileClock(s, now + 10000).study.remaining, 120);
});
test("resume advances only the new running interval, with no paused-time credit", () => {
  let s = reconcileClock(running(), now + 2000);
  s.study.status = "paused";
  s = reconcileClock(s, now + 62000);
  s.study.status = "studying";
  s = reconcileClock(s, now + 65000);
  assert.equal(s.study.seconds, 15);
  assert.equal(s.study.remaining, 115);
});
test("activity time catches up across reload without recording or completing the activity", () => {
  let s = initialState();
  s.clockAt = now;
  s.active = {
    id: "active",
    activity: "Walk",
    category: "study",
    date: dateKey(),
    planned: 3,
    intensity: "Light",
    seconds: 4,
    status: "running",
    source: "Self-reported",
    completion: "Completed",
  };
  const memory = storage({ [STORAGE_KEY]: JSON.stringify(s) });
  const loaded = loadLocal(memory, now + 60000);
  assert.equal(loaded.state.active.seconds, 64);
  assert.equal(loaded.state.active.status, "running");
  assert.equal(loaded.state.records.length, 2);
  assert.equal(stats(loaded.state.records, dateKey()).total, 23);
});
test("missing clock anchors, backward clocks and long absences pause without adding time", () => {
  for (const [anchor, end] of [
    [undefined, now],
    [now, now - 1000],
    [now, now + MAX_AWAY_MS + 1],
  ]) {
    const s = running();
    s.clockAt = anchor;
    const next = reconcileClock(s, end);
    assert.equal(next.study.status, "paused");
    assert.equal(next.study.seconds, 10);
    assert.ok(next.timerNotice);
  }
});
test("schema validation accepts prior exports and numeric plan durations from the old editor", () => {
  const s = initialState();
  s.plans[0].duration = "20";
  s.plans[0].backupDuration = "10";
  const restored = validateSnapshot(s);
  assert.equal(restored.plans[0].duration, 20);
  assert.equal(restored.records.length, 2);
});
test("invalid snapshots and duplicated identities fail atomically", () => {
  for (const mutate of [
    (s) => (s.prefs = null),
    (s) => (s.prefs.interval = 0),
    (s) => (s.records[0].duration = -1),
    (s) => s.records.push({ ...s.records[0] }),
    (s) => (s.plans[0].time = "28:00"),
    (s) => (s.version = 2),
    (s) => (s.study.seconds = NaN),
    (s) => (s.records[0].date = "2026-02-31"),
  ]) {
    const s = initialState();
    mutate(s);
    assert.throws(() => validateSnapshot(s));
  }
});
test("corrupt storage is preserved and a valid fallback is identified without writing", () => {
  const corrupt = "{broken";
  const memory = storage({
    [STORAGE_KEY]: corrupt,
    [BACKUP_KEY]: JSON.stringify(initialState()),
  });
  const result = loadLocal(memory, now);
  assert.equal(result.problem.kind, "corrupt");
  assert.equal(result.problem.backupAvailable, true);
  assert.equal(memory.getItem(STORAGE_KEY), corrupt);
  assert.equal(result.state.records.length, 0);
});
test("unavailable storage enters a reported in-memory session", () => {
  const result = loadLocal(
    {
      getItem() {
        throw Error("denied");
      },
    },
    now,
  );
  assert.equal(result.problem.kind, "unavailable");
  assert.equal(result.state.records.length, 0);
});
test("writes preserve previous snapshot on content changes and refuse a stale-tab overwrite", () => {
  const original = JSON.stringify(initialState());
  const memory = storage({ [STORAGE_KEY]: original });
  const next = initialState(false);
  const saved = writeLocal(memory, next, original, { backup: true });
  assert.equal(saved.conflict, false);
  assert.equal(memory.getItem(BACKUP_KEY), original);
  const raw = memory.getItem(STORAGE_KEY);
  const conflict = writeLocal(memory, initialState(), original);
  assert.equal(conflict.conflict, true);
  assert.equal(memory.getItem(STORAGE_KEY), raw);
});
test("quota failure leaves the current primary snapshot unchanged", () => {
  const original = JSON.stringify(initialState());
  const memory = storage({ [STORAGE_KEY]: original });
  memory.setItem = () => {
    throw Error("quota");
  };
  assert.throws(() =>
    writeLocal(memory, initialState(false), original, { backup: true }),
  );
  assert.equal(memory.getItem(STORAGE_KEY), original);
});
test("import preserves categories and IDs, pauses timers, resets demo date and rejects malformed files", () => {
  const s = running();
  s.records = initialState().records;
  s.dayOffset = 1;
  const restored = parseImport(JSON.stringify(s), now + 5000);
  assert.equal(restored.study.status, "paused");
  assert.equal(restored.study.seconds, 10);
  assert.equal(restored.dayOffset, 0);
  assert.deepEqual(restored.records, s.records);
  assert.equal(stats(restored.records, dateKey()).moderate, 20);
  assert.throws(() => parseImport("{broken"), /valid JSON/);
  assert.throws(() => parseImport("x".repeat(5 * 1024 * 1024 + 1)), /5 MB/);
});
test("draft recovery keeps incomplete fields without treating the draft as actual activity", () => {
  const d = {
    activity: "",
    date: "",
    time: "",
    duration: "",
    backup: "Stretch",
    backupDuration: 10,
    barrier: "Busy",
  };
  const memory = storage({ draft: JSON.stringify(d) });
  assert.deepEqual(readDraft(memory, "draft"), d);
  assert.equal(readDraft(storage({ draft: '{"activity":{}}' }), "draft"), null);
  assert.equal(stats(initialState(false).records, dateKey()).total, 0);
});

test("active drafts may have empty activity text while malformed display values are rejected", () => {
  const s = running();
  s.active = {
    id: "draft",
    activity: "",
    category: "study",
    date: dateKey(),
    planned: 3,
    intensity: "Light",
    seconds: 0,
    status: "ready",
    source: "Self-reported",
    completion: "Completed",
  };
  assert.equal(validateSnapshot(s).active.activity, "");
  assert.throws(() =>
    validateSnapshot({ ...s, timerNotice: { unexpected: true } }),
  );
  assert.throws(() =>
    validateSnapshot({
      ...s,
      active: { ...s.active, source: { unexpected: true } },
    }),
  );
  const withPlan = initialState();
  withPlan.plans[0].originalTime = { unexpected: true };
  assert.throws(() => validateSnapshot(withPlan));
});
