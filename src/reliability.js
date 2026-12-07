import { initialState, tick, STORAGE_KEY, recordDateError } from "./model.js";
export const BACKUP_KEY = `${STORAGE_KEY}:backup`;
export const DAMAGED_KEY = `${STORAGE_KEY}:unreadable`;
export const MAX_AWAY_MS = 6 * 60 * 60 * 1000;
const object = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const number = (v, min, max) =>
  typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
const text = (v, max = 180) =>
  typeof v === "string" && v.trim().length > 0 && v.length <= max;
const date = (v) => !recordDateError(v, "9999-12-31");
const statuses = [
  "Planned",
  "In Progress",
  "Rescheduled",
  "Completed",
  "Ended Early",
  "Skipped",
];
function requireValue(
  condition,
  message = "This file contains invalid Move More data.",
) {
  if (!condition) throw new Error(message);
}
function record(r) {
  return (
    object(r) &&
    text(r.id, 100) &&
    text(r.activity, 70) &&
    date(r.date) &&
    ["study", "exercise"].includes(r.category) &&
    number(r.duration, 0.1, 600) &&
    ["Light", "Moderate"].includes(r.intensity) &&
    ["Completed", "Ended Early"].includes(r.completion) &&
    text(r.source, 100) &&
    (r.planId === undefined || text(r.planId, 100))
  );
}
function plan(p) {
  return (
    object(p) &&
    text(p.id, 100) &&
    text(p.activity, 70) &&
    date(p.date) &&
    typeof p.time === "string" &&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(p.time) &&
    number(Number(p.duration), 1, 600) &&
    text(p.backup, 70) &&
    number(Number(p.backupDuration), 1, 600) &&
    (p.barrier === undefined ||
      (typeof p.barrier === "string" && p.barrier.length <= 180)) &&
    statuses.includes(p.status)
  );
}
// Reject the entire snapshot rather than dropping individual activity records.
export function validateSnapshot(input) {
  requireValue(
    object(input) && input.version === 1,
    "Choose a supported Move More JSON backup (version 1).",
  );
  requireValue(Array.isArray(input.records) && Array.isArray(input.plans));
  requireValue(
    input.records.length <= 50000 && input.plans.length <= 50000,
    "This backup has too many entries.",
  );
  requireValue(input.records.every(record) && input.plans.every(plan));
  for (const entries of [input.records, input.plans])
    requireValue(
      new Set(entries.map((x) => x.id)).size === entries.length,
      "This backup contains duplicate record or plan IDs.",
    );
  const defaults = initialState(false);
  const p = input.prefs;
  requireValue(object(p));
  requireValue(
    number(p.interval, 1, 180) &&
      number(p.duration, 1, 60) &&
      number(p.goal, 1, 3000),
  );
  requireValue(
    text(p.activity, 70) && text(p.nickname, 30) && text(p.avatar, 30),
  );
  for (const k of ["pet", "notifications", "device"])
    requireValue(typeof p[k] === "boolean");
  requireValue(
    p.scheduledGoal == null ||
      (object(p.scheduledGoal) &&
        number(p.scheduledGoal.value, 1, 3000) &&
        date(p.scheduledGoal.week)),
  );
  requireValue(
    typeof input.setup === "boolean" &&
      Number.isInteger(input.dayOffset) &&
      Math.abs(input.dayOffset) <= 36500,
  );
  const s = input.study;
  requireValue(
    object(s) &&
      ["idle", "studying", "paused", "on-break"].includes(s.status) &&
      number(s.seconds, 0, Number.MAX_SAFE_INTEGER) &&
      number(s.remaining, 0, 10800) &&
      ["on", "paused", "delayed"].includes(s.reminders),
  );
  requireValue(
    input.timerNotice == null ||
      (typeof input.timerNotice === "string" &&
        input.timerNotice.length <= 300),
  );
  for (const p of input.plans) {
    requireValue(p.originalDate === undefined || date(p.originalDate));
    requireValue(
      p.originalTime === undefined ||
        (typeof p.originalTime === "string" &&
          /^([01]\d|2[0-3]):[0-5]\d$/.test(p.originalTime)),
    );
  }
  const a = input.active;
  if (a != null) {
    requireValue(
      object(a) &&
        text(a.id, 100) &&
        typeof a.activity === "string" &&
        a.activity.length <= 70 &&
        date(a.date) &&
        ["study", "exercise"].includes(a.category),
    );
    requireValue(
      ["ready", "running", "paused", "pending", "saved"].includes(a.status),
    );
    requireValue(
      text(a.source, 100) &&
        ["Completed", "Ended Early"].includes(a.completion),
    );
    requireValue(
      a.previousPlanStatus === undefined ||
        statuses.includes(a.previousPlanStatus),
    );
    requireValue(
      a.status === "saved"
        ? record(a)
        : number(a.seconds, 0, Number.MAX_SAFE_INTEGER) &&
            number(a.planned, 1, 600) &&
            ["", "Light", "Moderate"].includes(a.intensity),
    );
    if (a.status === "pending")
      requireValue(number(a.duration, 0.1, Number.MAX_SAFE_INTEGER));
  }
  requireValue(
    input.clockAt == null || number(input.clockAt, 0, Number.MAX_SAFE_INTEGER),
  );
  return {
    ...defaults,
    ...input,
    prefs: { ...defaults.prefs, ...p },
    study: { ...s },
    plans: input.plans.map((p) => ({
      ...p,
      duration: Number(p.duration),
      backupDuration: Number(p.backupDuration),
    })),
    records: input.records.map((r) => ({ ...r })),
    active: a ? { ...a } : null,
  };
}
export function pauseTimers(state) {
  return {
    ...state,
    study: {
      ...state.study,
      status: state.study.status === "studying" ? "paused" : state.study.status,
    },
    active:
      state.active?.status === "running"
        ? { ...state.active, status: "paused" }
        : state.active,
  };
}
export function reconcileClock(state, now = Date.now()) {
  const running =
    state.study.status === "studying" || state.active?.status === "running";
  if (!running) return { ...state, clockAt: now };
  const elapsed = now - state.clockAt;
  if (!Number.isFinite(elapsed) || elapsed < 0 || elapsed > MAX_AWAY_MS)
    return {
      ...pauseTimers(state),
      clockAt: now,
      timerNotice:
        "Your timer was paused after a long absence or clock change. Review your time, then resume when ready.",
    };
  return { ...tick(state, elapsed / 1000), clockAt: now };
}
export function parseSnapshot(raw) {
  return validateSnapshot(JSON.parse(raw));
}
export function loadLocal(storage, now = Date.now()) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null)
      return {
        state: { ...initialState(false), clockAt: now },
        raw,
        problem: null,
      };
    try {
      return {
        state: reconcileClock(parseSnapshot(raw), now),
        raw,
        problem: null,
      };
    } catch {
      let backupAvailable = false;
      try {
        backupAvailable = !!parseSnapshot(storage.getItem(BACKUP_KEY));
      } catch {}
      return {
        state: { ...initialState(false), clockAt: now },
        raw,
        problem: { kind: "corrupt", backupAvailable },
      };
    }
  } catch {
    return {
      state: { ...initialState(false), clockAt: now },
      raw: null,
      problem: { kind: "unavailable" },
    };
  }
}
// Check the previously observed bytes before saving. Conflicts are surfaced, never merged silently.
export function writeLocal(
  storage,
  state,
  expectedRaw,
  { backup = false } = {},
) {
  const raw = storage.getItem(STORAGE_KEY);
  if (raw !== expectedRaw) return { conflict: true, raw };
  if (backup && raw !== null) {
    parseSnapshot(raw);
    storage.setItem(BACKUP_KEY, raw);
  }
  const next = JSON.stringify(state);
  storage.setItem(STORAGE_KEY, next);
  return { conflict: false, raw: next };
}
export function parseImport(raw, now = Date.now()) {
  if (typeof raw !== "string" || raw.length > 5 * 1024 * 1024)
    throw new Error("Choose a Move More JSON file smaller than 5 MB.");
  let state;
  try {
    state = parseSnapshot(raw);
  } catch (e) {
    if (e instanceof SyntaxError)
      throw new Error(
        "This file is not valid JSON. Your existing data has not changed.",
      );
    throw e;
  }
  // Backups are a data snapshot, not permission to restart an old running timer.
  return {
    ...pauseTimers(state),
    clockAt: now,
    timerNotice: null,
    dayOffset: 0,
  };
}
export function readDraft(storage, key) {
  try {
    const d = JSON.parse(storage.getItem(key));
    if (!object(d)) return null;
    const strings = ["activity", "date", "time", "backup", "barrier"];
    if (!strings.every((k) => typeof d[k] === "string" && d[k].length <= 180))
      return null;
    if (
      !["duration", "backupDuration"].every(
        (k) =>
          (typeof d[k] === "string" && d[k].length <= 20) ||
          number(d[k], 0, 600),
      )
    )
      return null;
    if (
      d.activity.length > 70 ||
      d.backup.length > 70 ||
      d.date.length > 10 ||
      d.time.length > 5
    )
      return null;
    if (d.id !== undefined && !text(d.id, 100)) return null;
    if (d.status !== undefined && !statuses.includes(d.status)) return null;
    return d;
  } catch {
    return null;
  }
}
export function downloadJson(value, filename) {
  const url = URL.createObjectURL(
    new Blob(
      [typeof value === "string" ? value : JSON.stringify(value, null, 2)],
      { type: "application/json" },
    ),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function clearPlanDrafts(storage) {
  const keys = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (
      key === "movemore:plan-draft:v1" ||
      key?.startsWith("movemore:edit-plan:")
    )
      keys.push(key);
  }
  keys.forEach((key) => storage.removeItem(key));
}
