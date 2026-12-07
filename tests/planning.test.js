import test from "node:test";
import assert from "node:assert/strict";
import {
  planCollections,
  filterRecords,
  loadSetupDraft,
  SETUP_DRAFT_KEY,
} from "../src/planning.js";
import { initialState, stats } from "../src/model.js";
const today = "2026-12-04";
const now = new Date(2026, 11, 4, 15, 0);
const plan = (id, extra = {}) => ({
  id,
  date: today,
  time: "17:00",
  activity: "Walk",
  status: "Planned",
  ...extra,
});
test("plans with elapsed schedules are surfaced separately, without changing status or credit", () => {
  const plans = [
    plan("past", { date: "2026-12-03" }),
    plan("early", { time: "14:59" }),
    plan("now", { time: "15:00" }),
    plan("later", { date: "2026-12-05" }),
  ];
  const before = JSON.stringify(plans);
  const result = planCollections(plans, today, now);
  assert.deepEqual(
    result.groups.map((g) => [g.key, g.plans.map((p) => p.id)]),
    [
      ["overdue", ["past", "early"]],
      ["today", ["now"]],
      ["later", ["later"]],
    ],
  );
  assert.equal(JSON.stringify(plans), before);
  assert.equal(stats([], today).total, 0);
});
test("ongoing activities stay in progress rather than becoming overdue", () => {
  const result = planCollections(
    [plan("active", { status: "In Progress", date: "2026-12-03" })],
    today,
    now,
  );
  assert.equal(result.groups[0].key, "active");
  assert.equal(result.history.length, 0);
});
test("completed, ended early and skipped plans remain in history; rescheduled plans stay upcoming", () => {
  const plans = [
    plan("c", { status: "Completed" }),
    plan("e", { status: "Ended Early", date: "2026-12-03" }),
    plan("s", { status: "Skipped", date: "2026-12-02" }),
    plan("r", { status: "Rescheduled", date: "2026-12-05" }),
  ];
  const result = planCollections(plans, today, now);
  assert.deepEqual(
    result.history.map((p) => p.id),
    ["c", "e", "s"],
  );
  assert.deepEqual(
    result.upcoming.map((p) => p.id),
    ["r"],
  );
  assert.equal(result.groups.length, 1);
});
test("empty plan collections produce no repeated empty groups", () => {
  const result = planCollections([], today, now);
  assert.equal(result.groups.length, 0);
  assert.equal(result.upcoming.length, 0);
  assert.equal(result.history.length, 0);
});
test("record search combines category, case-insensitive activity name and inclusive date bounds", () => {
  const records = [
    { id: "a", category: "study", activity: "Short Walk", date: "2026-12-04" },
    {
      id: "b",
      category: "exercise",
      activity: "Brisk walk",
      date: "2026-12-03",
    },
    { id: "c", category: "study", activity: "Stretch", date: "2026-12-02" },
  ];
  assert.deepEqual(
    filterRecords(records, {
      category: "study",
      query: " WALK ",
      from: "2026-12-04",
      to: "2026-12-04",
    }).map((r) => r.id),
    ["a"],
  );
  assert.deepEqual(
    filterRecords(records, {
      query: "walk",
      from: "2026-12-03",
      to: "2026-12-04",
    }).map((r) => r.id),
    ["a", "b"],
  );
  assert.equal(records.length, 3);
  assert.equal(filterRecords(records, { query: "running" }).length, 0);
});
test("onboarding refresh restores reviewed settings without merging arbitrary preferences", () => {
  const prefs = initialState(false).prefs;
  const draft = {
    ...prefs,
    nickname: "Yoyo",
    petChoice: "yes",
    goal: 90,
    device: true,
  };
  const result = loadSetupDraft(
    {
      getItem: (key) =>
        key === SETUP_DRAFT_KEY ? JSON.stringify({ step: 2, draft }) : null,
    },
    prefs,
  );
  assert.equal(result.step, 2);
  assert.equal(result.draft.goal, 90);
  assert.equal(result.draft.nickname, "Yoyo");
  assert.equal(result.draft.device, false);
});
test("onboarding cannot restore review step while prior required choices are incomplete", () => {
  const prefs = initialState(false).prefs;
  for (const [extra, step] of [
    [{ petChoice: "" }, 1],
    [{ petChoice: "no", interval: 0 }, 0],
    [{ petChoice: "yes", goal: 0 }, 1],
  ]) {
    const result = loadSetupDraft(
      {
        getItem: () =>
          JSON.stringify({ step: 2, draft: { ...prefs, ...extra } }),
      },
      prefs,
    );
    assert.equal(result.step, step);
  }
});
test("malformed or unavailable onboarding drafts use safe defaults", () => {
  const prefs = initialState(false).prefs;
  for (const storage of [
    { getItem: () => "{bad" },
    {
      getItem() {
        throw Error("unavailable");
      },
    },
    { getItem: () => JSON.stringify({ step: 99, draft: prefs }) },
  ])
    assert.equal(loadSetupDraft(storage, prefs).step, 0);
});
