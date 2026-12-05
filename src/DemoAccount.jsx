import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Cloud,
  CloudOff,
  RefreshCw,
  Check,
  UserRound,
  ShieldCheck,
  LogOut,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  AlertCircle,
  Leaf,
} from "lucide-react";
import Form, { Field } from "./Form";
import {
  DEMO_EMAIL,
  DEMO_ACCOUNT_KEY,
  demoReducer,
  demoFingerprint,
  initialDemo,
  readDemo,
} from "./accountDemo";
const DemoContext = createContext();
export function DemoAccountProvider({ children, records, plans, prefs }) {
  const [demo, dispatch] = useReducer(demoReducer, null, () => {
    try {
      return readDemo(window.sessionStorage);
    } catch {
      return initialDemo();
    }
  });
  const [storageError, setStorageError] = useState(false);
  const fingerprint = useMemo(
    () => demoFingerprint({ records, plans, prefs }),
    [records, plans, prefs],
  );
  const currentFingerprint = useRef(fingerprint);
  currentFingerprint.current = fingerprint;
  useEffect(() => {
    try {
      window.sessionStorage.setItem(DEMO_ACCOUNT_KEY, JSON.stringify(demo));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [demo]);
  useEffect(() => {
    dispatch({ type: "LOCAL_CHANGED", fingerprint });
  }, [fingerprint]);
  useEffect(() => {
    if (demo.sync.status !== "syncing") return;
    const id = setTimeout(
      () =>
        dispatch({
          type: "SYNC_FINISH",
          fingerprint: currentFingerprint.current,
          now: Date.now(),
        }),
      1400,
    );
    return () => clearTimeout(id);
  }, [demo.sync.status, demo.sync.target]);
  const value = {
    demo,
    dispatch,
    storageError,
    counts: { records: records.length, plans: plans.length },
    syncNow: () =>
      dispatch({ type: "SYNC_START", fingerprint: currentFingerprint.current }),
    signIn: (name) => dispatch({ type: "SIGN_IN", name }),
    signOut: () => dispatch({ type: "SIGN_OUT" }),
  };
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}
function Button({ children, secondary = false, ...props }) {
  return (
    <button
      type="button"
      className={`button ${secondary ? "secondary" : ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
function DemoNotice() {
  const { storageError } = useContext(DemoContext);
  return (
    <>
      <p className="demo-account-label">
        <ShieldCheck size={15} />
        Interactive demo · no real account or cloud upload
      </p>
      {storageError && (
        <p className="storage-alert" role="alert">
          Demo account settings could not be saved in this tab. Your activity
          data uses its own save status.
        </p>
      )}
    </>
  );
}
export function DemoAccountCard() {
  const { demo } = useContext(DemoContext);
  const nav = useNavigate();
  return (
    <section className="card account-entry">
      <div className="account-entry-icon">
        <UserRound size={23} />
      </div>
      <div>
        <h2>
          {demo.session ? "Your demo account" : "A little more connected."}
        </h2>
        <p className="hint">
          {demo.session
            ? `${demo.session.name} · simulation only`
            : "Explore sign-in and sync with a demo profile."}
        </p>
      </div>
      <Button secondary onClick={() => nav("/account")}>
        {demo.session ? "Manage Demo Account" : "Explore Demo Account"}
      </Button>
    </section>
  );
}
const syncCopy = {
  local: [
    "Your data stays here",
    "Sign in to a demo account to preview syncing.",
  ],
  pending: ["Ready to sync", "Local changes are ready for a simulated sync."],
  syncing: [
    "Syncing demo data…",
    "Previewing a connection. Nothing leaves this browser.",
  ],
  synced: [
    "Demo sync complete",
    "A simulated success. Your real data is still stored on this browser.",
  ],
  offline: [
    "You're offline · demo",
    "Your local records are still available. Simulate reconnecting when ready.",
  ],
  error: [
    "Couldn't sync · demo",
    "This is a simulated connection failure. Your local records are unchanged.",
  ],
};
function SyncStatus({ compact = false }) {
  const { demo } = useContext(DemoContext);
  const status = demo.sync.status;
  const Icon =
    status === "syncing"
      ? RefreshCw
      : status === "synced"
        ? Check
        : status === "offline"
          ? CloudOff
          : status === "error"
            ? AlertCircle
            : Cloud;
  return (
    <section
      className={`sync-status sync-${status} ${compact ? "compact-status" : ""}`}
      role="status"
    >
      <span className={`sync-icon ${status === "syncing" ? "spinning" : ""}`}>
        <Icon size={25} />
      </span>
      <div>
        <h2>{syncCopy[status][0]}</h2>
        <p>{syncCopy[status][1]}</p>
        {demo.sync.lastAt && (
          <span className="hint">
            Last simulated success:{" "}
            {new Date(demo.sync.lastAt).toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
        )}
      </div>
    </section>
  );
}
export function AccountPage() {
  const { demo, signOut, dispatch } = useContext(DemoContext);
  const nav = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const [editingName, setEditingName] = useState(false),
    [nameDraft, setNameDraft] = useState("");
  return (
    <>
      <DemoNotice />
      {demo.session ? (
        <>
          <section className="account-profile">
            <span className="account-avatar">
              <UserRound size={35} />
            </span>
            <h2>{demo.session.name}</h2>
            <p>{DEMO_EMAIL}</p>
            <span className="badge">Demo member</span>
          </section>
          <SyncStatus compact />
          <Button onClick={() => nav("/account/sync")}>
            <Cloud size={18} />
            Open Sync Preview
          </Button>
          <section className="card">
            <h2>Account details</h2>
            {editingName ? (
              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  dispatch({ type: "RENAME", name: nameDraft });
                  setEditingName(false);
                }}
              >
                <Field label="Demo display name">
                  <input
                    required
                    pattern=".*\S.*"
                    maxLength={30}
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                  />
                </Field>
                <Button type="submit">Save Demo Name</Button>
                <Button secondary onClick={() => setEditingName(false)}>
                  Cancel Name Change
                </Button>
              </Form>
            ) : (
              <Button
                secondary
                onClick={() => {
                  setNameDraft(demo.session.name);
                  setEditingName(true);
                }}
              >
                Edit Demo Name
              </Button>
            )}

            <div className="data-row">
              <span>Email</span>
              <strong>
                student@
                <wbr />
                movemore.example
              </strong>
            </div>
            <div className="data-row">
              <span>Account type</span>
              <strong>Presentation demo</strong>
            </div>
            <p className="hint">
              This profile doesn't isolate or own your activity data. Signing
              out leaves all local records available in guest mode.
            </p>
          </section>
          <Button secondary onClick={() => nav("/account/reset")}>
            Preview Password Reset
          </Button>
          {confirm ? (
            <section className="signout-review">
              <h3>Sign out of the demo?</h3>
              <p>
                Your plans, activities and settings stay on this browser.
                Signing out pauses any pending sync simulation.
              </p>
              <Button
                onClick={() => {
                  signOut();
                  setEditingName(false);
                  setConfirm(false);
                }}
              >
                Sign Out of Demo
              </Button>
              <Button secondary onClick={() => setConfirm(false)}>
                Keep Exploring
              </Button>
            </section>
          ) : (
            <Button secondary onClick={() => setConfirm(true)}>
              <LogOut size={17} />
              Sign Out
            </Button>
          )}
        </>
      ) : (
        <>
          <section className="account-welcome">
            <span className="account-avatar">
              <Leaf size={35} />
            </span>
            <h2>Your rhythm, wherever life goes.</h2>
            <p>Preview an account experience for Move More.</p>
          </section>
          <section className="card account-benefits">
            <h3>Explore the full flow</h3>
            <p>
              <UserRound size={18} />
              Sign in and create a demo profile
            </p>
            <p>
              <Cloud size={18} />
              Preview syncing and offline states
            </p>
            <p>
              <ShieldCheck size={18} />
              Keep all activity on this browser
            </p>
          </section>
          <Button onClick={() => nav("/account/signin")}>
            Sign In to Demo
          </Button>
          <Button secondary onClick={() => nav("/account/signup")}>
            Create Demo Account
          </Button>
          <Button secondary onClick={() => nav("/")}>
            Continue as Guest
          </Button>
        </>
      )}
      <p className="account-footnote">
        No email, password, verification message or activity data is sent to a
        server.
      </p>
    </>
  );
}
export function AuthPage({ mode = "signin", nickname = "Demo Student" }) {
  const { signIn } = useContext(DemoContext);
  const nav = useNavigate();
  const [name, setName] = useState(
      nickname === "Student" ? "Demo Student" : nickname,
    ),
    [show, setShow] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [fail, setFail] = useState(false),
    [resetStage, setResetStage] = useState(0);
  const timeout = useRef();
  useEffect(() => () => clearTimeout(timeout.current), []);
  const reset = mode === "reset",
    signup = mode === "signup";
  function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    timeout.current = setTimeout(() => {
      setBusy(false);
      if (fail) {
        setError(
          `Demo ${signup ? "sign-up" : "sign-in"} failed. Turn off the failure scenario and try again.`,
        );
        return;
      }
      if (reset) {
        setResetStage((stage) => (stage === 0 ? 1 : 3));
        return;
      }
      signIn(signup ? name : nickname);
      nav("/account");
    }, 800);
  }
  return (
    <>
      <DemoNotice />
      <section className="auth-intro">
        <span className="account-avatar">
          {reset ? <LockKeyhole size={29} /> : <Leaf size={30} />}
        </span>
        <h2>
          {reset
            ? "A fresh start."
            : signup
              ? "Make room for your rhythm."
              : "Welcome back."}
        </h2>
        <p>
          {reset
            ? "Walk through a simulated password reset."
            : signup
              ? "Create a demo profile to explore the account flow."
              : "Use the prefilled demo details to explore."}
        </p>
      </section>
      {reset && resetStage === 1 ? (
        <section className="reset-preview">
          <Mail size={29} />
          <h3>Demo reset email preview</h3>
          <p>
            No email was sent. In a real app, a reset link would be delivered to
            your inbox.
          </p>
          <div className="mock-email">
            <span>To: {DEMO_EMAIL}</span>
            <strong>Reset your Move More password</strong>
            <p>Follow this demo link to preview choosing a new password.</p>
            <Button onClick={() => setResetStage(2)}>Preview Reset Link</Button>
          </div>
        </section>
      ) : reset && resetStage === 3 ? (
        <section className="reset-preview">
          <Check size={32} />
          <h3>Demo password reset complete</h3>
          <p>No real password has been created or changed.</p>
          <Button onClick={() => nav("/account/signin")}>
            Return to Sign In
          </Button>
        </section>
      ) : (
        <Form key={resetStage} onSubmit={submit}>
          {signup && (
            <Field label="Display name">
              <input
                required
                pattern=".*\S.*"
                maxLength={30}
                autoComplete="off"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={busy}
              />
            </Field>
          )}
          <Field label="Demo email">
            <input
              type="email"
              value={DEMO_EMAIL}
              readOnly
              autoComplete="off"
            />
          </Field>
          {(!reset || resetStage === 2) && (
            <>
              <Field label={reset ? "New demo password" : "Demo password"}>
                <input
                  type={show ? "text" : "password"}
                  value={reset ? "demo-new-password" : "demo-password"}
                  readOnly
                  autoComplete="off"
                />
              </Field>
              <button
                type="button"
                className="text-button password-visibility"
                aria-pressed={show}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}{" "}
                {show ? "Hide demo password" : "Show demo password"}
              </button>
            </>
          )}
          <p className="hint credential-note">
            These are fixed demo credentials. Don't enter a real email or
            password.
          </p>
          {error && (
            <p role="alert" className="storage-alert">
              {error}
            </p>
          )}
          {busy && (
            <p className="hint" role="status">
              {reset ? "Preparing demo reset…" : "Checking demo details…"}
            </p>
          )}
          <Button type="submit" disabled={busy}>
            {busy
              ? "Please wait…"
              : reset
                ? resetStage === 2
                  ? "Save Demo Password"
                  : "Preview Reset Email"
                : signup
                  ? "Create Demo Account"
                  : "Sign In to Demo"}
          </Button>
          {!reset && (
            <>
              <button
                type="button"
                className="text-button auth-text-link"
                disabled={busy}
                onClick={() => nav("/account/reset")}
              >
                Forgot password?
              </button>
              <p className="auth-alternate">
                {signup ? "Already exploring?" : "New around here?"}{" "}
                <Link to={signup ? "/account/signin" : "/account/signup"}>
                  {signup ? "Sign in to demo" : "Create a demo account"}
                </Link>
              </p>
            </>
          )}
        </Form>
      )}
      <Button secondary onClick={() => nav("/account")}>
        Back to Account Preview
      </Button>
      {!reset && (
        <details className="demo">
          <summary>Presentation controls</summary>
          <label className="restore-check">
            <input
              type="checkbox"
              checked={fail}
              disabled={busy}
              onChange={(e) => {
                setFail(e.target.checked);
                setError("");
              }}
            />
            Simulate a failed sign-in attempt
          </label>
        </details>
      )}
    </>
  );
}
export function SyncPage() {
  const { demo, dispatch, syncNow, counts } = useContext(DemoContext);
  const nav = useNavigate();
  const busy = demo.sync.status === "syncing";
  return (
    <>
      <DemoNotice />
      {!demo.session ? (
        <>
          <section className="plans-empty">
            <Cloud size={35} />
            <h3>Try sync with a demo profile.</h3>
            <p>Your local activities are available without signing in.</p>
          </section>
          <Button onClick={() => nav("/account/signin")}>
            Sign In to Demo
          </Button>
          <Button secondary onClick={() => nav("/account")}>
            Back to Account Preview
          </Button>
        </>
      ) : (
        <>
          <SyncStatus />
          <section className="card sync-data">
            <h2>Local data in this preview</h2>
            <div className="data-row">
              <span>Saved activities</span>
              <strong>{counts.records}</strong>
            </div>
            <div className="data-row">
              <span>Exercise plans</span>
              <strong>{counts.plans}</strong>
            </div>
            <p className="hint">
              These are real counts from this browser. The sync animation and
              receipt are simulated; no data is copied or uploaded.
            </p>
          </section>
          <Button
            onClick={syncNow}
            disabled={busy || demo.scenario === "offline"}
          >
            <RefreshCw size={17} className={busy ? "spinning" : ""} />
            {busy
              ? "Syncing demo…"
              : demo.sync.status === "error"
                ? "Retry Demo Sync"
                : "Run Demo Sync"}
          </Button>
          {demo.scenario === "offline" && (
            <Button
              onClick={() => dispatch({ type: "SCENARIO", value: "online" })}
            >
              Simulate Reconnecting
            </Button>
          )}
          <section className="card scenario-panel">
            <h2>Try a connection scenario</h2>
            <p className="hint">
              These controls change only this presentation.
            </p>
            <div
              className="scenario-options"
              role="group"
              aria-label="Demo connection scenario"
            >
              {[
                ["online", "Success"],
                ["offline", "Offline"],
                ["fail", "Failure"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={demo.scenario === value}
                  disabled={busy}
                  onClick={() => dispatch({ type: "SCENARIO", value })}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>
          <Button secondary onClick={() => nav("/account")}>
            Back to Demo Account
          </Button>
        </>
      )}
    </>
  );
}
