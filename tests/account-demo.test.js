import test from "node:test";
import assert from "node:assert/strict";
import {
  initialDemo,
  demoReducer,
  demoFingerprint,
  readDemo,
  DEMO_EMAIL,
  DEMO_ACCOUNT_KEY,
} from "../src/accountDemo.js";
import { initialState, stats, dateKey } from "../src/model.js";
const signed = () =>
  demoReducer(initialDemo(), { type: "SIGN_IN", name: "Yoyo" });
test("demo sign-in creates only a fixed presentation identity", () => {
  const next = signed();
  assert.deepEqual(next.session, { name: "Yoyo", email: DEMO_EMAIL });
  assert.equal(next.sync.status, "pending");
  assert.equal(JSON.stringify(next).includes("password"), false);
  assert.equal(
    demoReducer(initialDemo(), { type: "SIGN_IN", name: "  " }).session.name,
    "Demo Student",
  );
});
test("guests cannot start a simulated sync", () => {
  const state = initialDemo();
  assert.equal(
    demoReducer(state, { type: "SYNC_START", fingerprint: "abc" }),
    state,
  );
});
test("sync moves through loading to a simulated receipt without changing activities", () => {
  const app = initialState();
  const original = JSON.stringify(app);
  const fingerprint = demoFingerprint({
    records: app.records,
    plans: app.plans,
    prefs: app.prefs,
  });
  let state = demoReducer(signed(), { type: "SYNC_START", fingerprint });
  assert.equal(state.sync.status, "syncing");
  state = demoReducer(state, { type: "SYNC_FINISH", fingerprint, now: 1000 });
  assert.equal(state.sync.status, "synced");
  assert.equal(state.sync.lastAt, 1000);
  assert.equal(JSON.stringify(app), original);
  assert.equal(stats(app.records, dateKey()).total, 23);
});
test("offline attempts stay local and reconnecting requires a new sync attempt", () => {
  let state = demoReducer(signed(), { type: "SCENARIO", value: "offline" });
  assert.equal(state.sync.status, "offline");
  state = demoReducer(state, { type: "SYNC_START", fingerprint: "a" });
  assert.equal(state.sync.status, "offline");
  assert.equal(state.sync.lastAt, null);
  state = demoReducer(state, { type: "SCENARIO", value: "online" });
  assert.equal(state.sync.status, "pending");
});
test("failed simulations preserve prior receipt and can retry successfully", () => {
  let state = demoReducer(signed(), { type: "SYNC_START", fingerprint: "a" });
  state = demoReducer(state, {
    type: "SYNC_FINISH",
    fingerprint: "a",
    now: 1000,
  });
  state = demoReducer(state, { type: "SCENARIO", value: "fail" });
  state = demoReducer(state, { type: "SYNC_START", fingerprint: "b" });
  state = demoReducer(state, {
    type: "SYNC_FINISH",
    fingerprint: "b",
    now: 2000,
  });
  assert.equal(state.sync.status, "error");
  assert.equal(state.sync.lastAt, 1000);
  assert.equal(state.sync.fingerprint, "a");
  state = demoReducer(state, { type: "SCENARIO", value: "online" });
  state = demoReducer(state, { type: "SYNC_START", fingerprint: "b" });
  state = demoReducer(state, {
    type: "SYNC_FINISH",
    fingerprint: "b",
    now: 3000,
  });
  assert.equal(state.sync.status, "synced");
  assert.equal(state.sync.lastAt, 3000);
});
test("new local changes and changes during a sync cannot show a stale all-synced state", () => {
  let state = demoReducer(signed(), { type: "SYNC_START", fingerprint: "old" });
  state = demoReducer(state, { type: "LOCAL_CHANGED", fingerprint: "new" });
  state = demoReducer(state, {
    type: "SYNC_FINISH",
    fingerprint: "new",
    now: 1000,
  });
  assert.equal(state.sync.status, "pending");
  assert.equal(state.sync.fingerprint, "old");
  state = demoReducer(state, { type: "SYNC_START", fingerprint: "new" });
  state = demoReducer(state, {
    type: "SYNC_FINISH",
    fingerprint: "new",
    now: 2000,
  });
  assert.equal(state.sync.status, "synced");
  state = demoReducer(state, { type: "LOCAL_CHANGED", fingerprint: "newer" });
  assert.equal(state.sync.status, "pending");
});
test("sign-out cancels the session and stale completion cannot sign back in", () => {
  let state = demoReducer(signed(), { type: "SYNC_START", fingerprint: "a" });
  state = demoReducer(state, { type: "SIGN_OUT" });
  const after = demoReducer(state, {
    type: "SYNC_FINISH",
    fingerprint: "a",
    now: 1000,
  });
  assert.equal(after, state);
  assert.equal(after.session, null);
  assert.equal(after.sync.status, "local");
});
test("reload restores only validated demo state and interrupts unfinished syncs", () => {
  const state = demoReducer(signed(), {
    type: "SYNC_START",
    fingerprint: "abc",
  });
  const stored = {
    getItem: (key) => (key === DEMO_ACCOUNT_KEY ? JSON.stringify(state) : null),
  };
  const restored = readDemo(stored);
  assert.equal(restored.session.email, DEMO_EMAIL);
  assert.equal(restored.sync.status, "pending");
  assert.equal(restored.sync.target, null);
  for (const raw of [
    "{broken",
    JSON.stringify({
      ...state,
      session: { name: "x", email: "real@example.org" },
    }),
    JSON.stringify({ ...state, sync: { ...state.sync, lastAt: "bad" } }),
  ])
    assert.deepEqual(readDemo({ getItem: () => raw }), initialDemo());
  assert.deepEqual(
    readDemo({
      getItem() {
        throw Error("blocked");
      },
    }),
    initialDemo(),
  );
});
test("sync change markers are deterministic and contain no raw activity payload", () => {
  const app = initialState();
  const hash = demoFingerprint(app);
  assert.match(hash, /^[0-9a-f]{1,8}$/);
  assert.equal(demoFingerprint(app), hash);
  assert.notEqual(demoFingerprint({ ...app, records: [] }), hash);
});

test("demo display-name editing rejects empty values and does not modify the sync receipt", () => {
  const state = signed();
  assert.equal(demoReducer(state, { type: "RENAME", name: "  " }), state);
  assert.equal(
    demoReducer(initialDemo(), { type: "RENAME", name: "Yoyo" }).session,
    null,
  );
  const updated = demoReducer(state, { type: "RENAME", name: "  Yoyo Demo  " });
  assert.equal(updated.session.name, "Yoyo Demo");
  assert.equal(updated.sync, state.sync);
  assert.equal(updated.session.email, DEMO_EMAIL);
});
