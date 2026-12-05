import test from "node:test";
import assert from "node:assert/strict";
import {
  studyPresentation,
  activityPresentation,
  companionLook,
  activityReceipt,
  presentationAction,
} from "../src/experience.js";
import { initialState, saveRecord, stats } from "../src/model.js";
const today = "2026-12-04";
const record = (extra = {}) => ({
  id: "new",
  activity: "Short walk",
  category: "study",
  date: today,
  duration: 3,
  intensity: "Light",
  source: "Self-reported",
  completion: "Completed",
  ...extra,
});
test("study states distinguish ready, focus, paused, break and a due reminder", () => {
  const state = initialState(false);
  assert.equal(studyPresentation(state).tone, "ready");
  state.study.status = "studying";
  assert.equal(studyPresentation(state).tone, "focus");
  state.study.remaining = 0;
  assert.equal(studyPresentation(state).tone, "due");
  state.study.status = "paused";
  assert.equal(studyPresentation(state).tone, "paused");
  state.study.status = "on-break";
  assert.equal(studyPresentation(state).tone, "break");
});
test("disabled reminders take priority over due/delayed copy while study still runs", () => {
  const state = initialState(false);
  state.study.status = "studying";
  state.study.remaining = 0;
  state.prefs.notifications = false;
  assert.equal(studyPresentation(state).tone, "quiet");
  state.prefs.notifications = true;
  state.study.reminders = "paused";
  assert.equal(studyPresentation(state).tone, "quiet");
  state.study.reminders = "delayed";
  state.study.remaining = 30;
  assert.equal(studyPresentation(state).tone, "delayed");
});
test("reaching suggested activity time only changes presentation and never saves activity", () => {
  const activity = {
    category: "study",
    status: "running",
    seconds: 210,
    planned: 3,
  };
  const original = JSON.stringify(activity);
  const view = activityPresentation(activity);
  assert.equal(view.reached, true);
  assert.equal(view.progress, 100);
  assert.equal(view.tone, "moving");
  assert.equal(JSON.stringify(activity), original);
  assert.equal(
    activityPresentation({ ...activity, status: "paused" }).tone,
    "paused",
  );
  assert.equal(
    activityPresentation({ ...activity, status: "ready", seconds: 0 }).progress,
    0,
  );
});
test("three companion looks follow existing earned stages without replacing those stages", () => {
  for (const [stage, key] of [
    [1, "cozy"],
    [2, "explorer"],
    [3, "explorer"],
    [4, "sunny"],
    [8, "sunny"],
  ])
    assert.equal(companionLook(stage).key, key);
  assert.equal(companionLook(NaN).key, "cozy");
  assert.equal(companionLook(-1).key, "cozy");
});
test("study receipt separates break growth from weekly moderate exercise", () => {
  const exercise = record({
    id: "exercise",
    category: "exercise",
    duration: 20,
    intensity: "Moderate",
  });
  const saved = record();
  const before = JSON.stringify([exercise, saved]);
  const receipt = activityReceipt(saved, [exercise, saved], today);
  assert.equal(receipt.addedPoints, 3);
  assert.equal(receipt.addedTodayBreaks, 1);
  assert.equal(receipt.addedModerate, 0);
  assert.equal(receipt.current.moderate, 20);
  assert.equal(JSON.stringify([exercise, saved]), before);
});
test("light exercise feedback adds movement contribution without claiming moderate minutes", () => {
  const saved = record({ category: "exercise" });
  const receipt = activityReceipt(saved, [saved], today);
  assert.equal(receipt.addedPoints, 3);
  assert.equal(receipt.addedModerate, 0);
  assert.match(receipt.message, /stay the same/);
});
test("past-week moderate exercise is recorded without claiming a current-week increase", () => {
  const saved = record({
    category: "exercise",
    intensity: "Moderate",
    date: "2026-11-29",
    duration: 15,
  });
  const receipt = activityReceipt(saved, [saved], today);
  assert.equal(receipt.addedModerate, 0);
  assert.equal(receipt.addedPoints, 15);
  assert.match(receipt.message, /outside the current week/);
});
test("saved feedback detects a real stage crossing and preserves exactly-once totals", () => {
  const old = record({ id: "old", duration: 29 });
  const saved = record();
  const receipt = activityReceipt(saved, [old, saved], today);
  assert.equal(receipt.stageAdvanced, true);
  assert.equal(receipt.before.stage, 1);
  assert.equal(receipt.current.stage, 2);
  assert.equal(receipt.current.total, 32);
  let state = initialState(false);
  const actual = { ...saved };
  const currentDate = initialState(true).records[0].date;
  actual.date = currentDate;
  state = saveRecord(state, actual);
  state = saveRecord(state, actual);
  assert.equal(state.records.length, 1);
  assert.equal(stats(state.records, currentDate).total, 3);
});
test("future-dated records cannot create visual growth or weekly credit", () => {
  const saved = record({
    date: "2026-12-05",
    duration: 40,
    category: "exercise",
    intensity: "Moderate",
  });
  const receipt = activityReceipt(saved, [saved], today);
  assert.equal(receipt.addedPoints, 0);
  assert.equal(receipt.addedModerate, 0);
  assert.equal(receipt.stageAdvanced, false);
});

test("presentation shortcuts preserve activity records and require setup", () => {
  const fresh = initialState(false);
  assert.equal(presentationAction(fresh, "reminder"), fresh);
  const state = initialState(true);
  state.setup = true;
  const next = presentationAction(state, "reminder");
  assert.equal(next.study.status, "studying");
  assert.equal(next.study.remaining, 0);
  assert.equal(next.records, state.records);
  assert.equal(
    stats(next.records, today).total,
    stats(state.records, today).total,
  );
  state.prefs.notifications = false;
  assert.equal(presentationAction(state, "reminder"), state);
});
test("presentation controls cannot overwrite unfinished activity or credit elapsed timer time", () => {
  const state = initialState(false);
  state.setup = true;
  state.study.status = "studying";
  state.active = { status: "running", seconds: 10 };
  assert.equal(presentationAction(state, "reminder"), state);
  assert.equal(presentationAction(state, "study-forward"), state);
  const advanced = presentationAction(state, "activity-forward");
  assert.equal(advanced.active.seconds, 70);
  assert.equal(advanced.active.status, "running");
  assert.equal(advanced.records.length, 0);
  assert.equal(advanced.study.seconds, state.study.seconds);
});

test("current-week moderate receipt reports only the confirmed record contribution", () => {
  const old = record({
    id: "old-exercise",
    category: "exercise",
    intensity: "Moderate",
    duration: 20,
  });
  const saved = record({
    category: "exercise",
    intensity: "Moderate",
    duration: 10,
  });
  const receipt = activityReceipt(saved, [old, saved], today);
  assert.equal(receipt.current.moderate, 30);
  assert.equal(receipt.addedModerate, 10);
  assert.equal(receipt.addedPoints, 10);
  assert.match(receipt.message, /for this week/);
});
