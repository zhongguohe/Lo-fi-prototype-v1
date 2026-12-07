// Presentation-only state machine. It has no authentication or network operations.
export const DEMO_EMAIL = "student@movemore.example";
export const DEMO_ACCOUNT_KEY = "movemore:account-demo:v1";
export const initialDemo = () => ({
  session: null,
  scenario: "online",
  sync: { status: "local", lastAt: null, fingerprint: null, target: null },
});
export function demoFingerprint(value) {
  const raw = JSON.stringify(value);
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16); // change marker only, never an authentication/security primitive
}
export function demoReducer(state, action) {
  switch (action.type) {
    case "SIGN_IN":
      return {
        ...initialDemo(),
        session: {
          name:
            typeof action.name === "string" && action.name.trim()
              ? action.name.trim().slice(0, 30)
              : "Demo Student",
          email: DEMO_EMAIL,
        },
        sync: { ...initialDemo().sync, status: "pending" },
      };
    case "RENAME":
      if (
        !state.session ||
        typeof action.name !== "string" ||
        !action.name.trim() ||
        action.name.trim().length > 30
      )
        return state;
      return {
        ...state,
        session: { ...state.session, name: action.name.trim() },
      };
    case "SIGN_OUT":
      return initialDemo();
    case "SCENARIO": {
      if (
        !["online", "offline", "fail"].includes(action.value) ||
        state.sync.status === "syncing"
      )
        return state;
      const status = !state.session
        ? "local"
        : action.value === "offline"
          ? "offline"
          : state.sync.status === "synced"
            ? "synced"
            : "pending";
      return {
        ...state,
        scenario: action.value,
        sync: { ...state.sync, status },
      };
    }
    case "LOCAL_CHANGED":
      if (
        !state.session ||
        state.sync.status === "syncing" ||
        state.sync.fingerprint === action.fingerprint
      )
        return state;
      return {
        ...state,
        sync: {
          ...state.sync,
          status: state.scenario === "offline" ? "offline" : "pending",
        },
      };
    case "SYNC_START":
      if (!state.session || state.sync.status === "syncing") return state;
      return {
        ...state,
        sync: {
          ...state.sync,
          status: state.scenario === "offline" ? "offline" : "syncing",
          target: action.fingerprint,
        },
      };
    case "SYNC_FINISH":
      if (!state.session || state.sync.status !== "syncing") return state;
      if (state.scenario === "fail")
        return {
          ...state,
          sync: { ...state.sync, status: "error", target: null },
        };
      return {
        ...state,
        sync: {
          status:
            state.sync.target === action.fingerprint ? "synced" : "pending",
          fingerprint: state.sync.target,
          lastAt: action.now,
          target: null,
        },
      };
    default:
      return state;
  }
}
export function readDemo(storage) {
  try {
    const raw = JSON.parse(storage.getItem(DEMO_ACCOUNT_KEY));
    if (!raw?.session) return initialDemo();
    if (
      raw.session.email !== DEMO_EMAIL ||
      typeof raw.session.name !== "string" ||
      !raw.session.name.trim() ||
      raw.session.name.length > 30
    )
      return initialDemo();
    if (!["online", "offline", "fail"].includes(raw.scenario))
      return initialDemo();
    if (
      !["local", "pending", "syncing", "synced", "offline", "error"].includes(
        raw.sync?.status,
      )
    )
      return initialDemo();
    if (
      raw.sync.lastAt !== null &&
      (!Number.isFinite(raw.sync.lastAt) ||
        raw.sync.lastAt < 0 ||
        raw.sync.lastAt > 8640000000000000)
    )
      return initialDemo();
    if (
      raw.sync.fingerprint !== null &&
      (typeof raw.sync.fingerprint !== "string" ||
        !/^[0-9a-f]{1,8}$/.test(raw.sync.fingerprint))
    )
      return initialDemo();
    return {
      session: { name: raw.session.name, email: DEMO_EMAIL },
      scenario: raw.scenario,
      sync: {
        status:
          raw.scenario === "offline"
            ? "offline"
            : raw.sync.status === "syncing"
              ? "pending"
              : raw.sync.status,
        lastAt: raw.sync.lastAt,
        fingerprint: raw.sync.fingerprint,
        target: null,
      },
    };
  } catch {
    return initialDemo();
  }
}
