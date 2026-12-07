import Form, { Field } from "./Form";
import React, {
  useState,
  useEffect,
  useRef,
  useId,
  createContext,
  useContext,
} from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
  NavLink,
} from "react-router-dom";
import {
  Home as HomeIcon,
  BookOpen,
  Dumbbell,
  BarChart3,
  UserRound,
  ArrowLeft,
  ChevronRight,
  Clock,
  Plus,
  Settings,
  Pause,
  Play,
  Check,
  Leaf,
  CalendarDays,
  Footprints,
  Coffee,
  Bell,
  BellOff,
  X,
} from "lucide-react";
import {
  uid,
  dateKey,
  minutes,
  round,
  initialState,
  todayFor,
  goalFor,
  updateWeeklyGoal,
  recordDateError,
  scheduleErrors,
  releaseSavedActivity,
  stats,
  saveRecord,
  tick,
} from "./model";
import { MoveMark, MovementArt, PetArt, WeeklyActivity } from "./Visuals";
import { useLocalApp, useSessionDraft, PLAN_DRAFT_KEY } from "./useLocalApp";
import { parseImport, downloadJson, clearPlanDrafts } from "./reliability";
import {
  planCollections,
  filterRecords,
  loadSetupDraft,
  SETUP_DRAFT_KEY,
} from "./planning";
import {
  DemoAccountProvider,
  DemoAccountCard,
  AccountPage,
  AuthPage,
  SyncPage,
} from "./DemoAccount";
import {
  studyPresentation,
  activityPresentation,
  presentationAction,
} from "./experience";
import { ActivityReceipt, PetCompanion } from "./Experience.jsx";
const Context = createContext();
const useApp = () => useContext(Context);
const titles = {
  "/account": ["A01", "Your account"],
  "/account/signin": ["A02", "Sign in"],
  "/account/signup": ["A03", "Create an account"],
  "/account/reset": ["A04", "Password reset"],
  "/account/sync": ["A05", "Sync preview"],
  "/setup": ["P01", "Initial Setup"],
  "/": ["P02", "Home"],
  "/study/settings": ["P03", "Study Settings"],
  "/study": ["P04", "Study Session"],
  "/activity": ["P05", "Activity Session"],
  "/confirm": ["P06", "Activity Confirmation"],
  "/exercise": ["P07", "Exercise Plans"],
  "/plan/new": ["P08", "Plan Editor"],
  "/backup": ["P09", "Backup Setup"],
  "/progress": ["P11", "Progress Overview"],
  "/history": ["P12", "Activity History"],
  "/pet": ["P14", "Virtual Pet"],
  "/personal": ["P15", "Personal Center"],
};
const fmtTime = (n) =>
  `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
const displayDate = (d) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const categoryName = (c) =>
  c === "study" ? "Study Break" : "Planned Exercise";
function Button({
  children,
  secondary = false,
  danger = false,
  className = "",
  ...props
}) {
  return (
    <button
      type="button"
      className={`button ${secondary ? "secondary" : ""} ${danger ? "danger" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
function Card({ title, children, className = "" }) {
  return (
    <section className={`card ${className}`}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}
function Badge({ children }) {
  return <span className="badge">{children}</span>;
}
function Empty({ children }) {
  return <p className="empty">{children}</p>;
}
function Row({ label, value }) {
  return (
    <div className="data-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
function Meter({ value, max, label }) {
  return (
    <div className="meter-group">
      <div
        className="meter"
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={Math.max(max, value)}
      >
        <div style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
      <p className="hint">
        {value} / {max} {label}
      </p>
    </div>
  );
}
function LinkButton({ to, children, secondary = false }) {
  const nav = useNavigate();
  return (
    <Button secondary={secondary} onClick={() => nav(to)}>
      {children}
    </Button>
  );
}
function Toggle({ label, checked, onChange }) {
  return (
    <label className="toggle">
      <span>{label}</span>
      <input
        aria-label={label}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="toggle-state">{checked ? "On" : "Off"}</span>
    </label>
  );
}
function IntensityField({ draft, setDraft }) {
  const exercise = draft.category === "exercise";
  return (
    <>
      <Field label={exercise ? "Actual intensity" : "Intensity"}>
        <select
          required
          name="intensity"
          value={draft.intensity || ""}
          onChange={(e) => setDraft({ ...draft, intensity: e.target.value })}
        >
          {exercise && <option value="">Choose intensity</option>}
          <option value="Light">Light</option>
          <option value="Moderate">Moderate</option>
        </select>
      </Field>
      <p className="hint">
        {exercise
          ? "Only moderate planned exercise counts toward your weekly goal."
          : "Study breaks are tracked separately from planned exercise."}
      </p>
    </>
  );
}
function ActivityFields({ draft, setDraft, category = false }) {
  const { today } = useApp();
  const change = (k, v) => setDraft({ ...draft, [k]: v });
  return (
    <>
      {category && (
        <Field label="Activity Category">
          <select
            value={draft.category}
            onChange={(e) =>
              setDraft({
                ...draft,
                category: e.target.value,
                intensity: e.target.value === "exercise" ? "" : "Light",
              })
            }
          >
            <option value="study">Study Break</option>
            <option value="exercise">Planned Exercise</option>
          </select>
        </Field>
      )}
      <Field label="Activity Type">
        <input
          required
          pattern=".*\S.*"
          maxLength={70}
          value={draft.activity}
          onChange={(e) => change("activity", e.target.value)}
        />
      </Field>
      <Field label="Date">
        <input
          required
          type="date"
          name="date"
          max={today}
          value={draft.date}
          onInput={(e) => change("date", e.currentTarget.value)}
          onChange={(e) => change("date", e.target.value)}
        />
      </Field>
      <Field label="Actual Duration (minutes)">
        <input
          required
          type="number"
          min="0.1"
          max="600"
          step="0.1"
          value={draft.duration}
          onChange={(e) => change("duration", e.target.value)}
        />
      </Field>
      <IntensityField draft={draft} setDraft={setDraft} />
    </>
  );
}
function App() {
  const [calendarNow, setCalendarNow] = useState(() => new Date());
  useEffect(() => {
    const update = () => setCalendarNow(new Date());
    const id = setInterval(update, 60000);
    window.addEventListener("focus", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(id);
      window.removeEventListener("focus", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const [previewMode, setPreviewMode] = useState("experience");
  const [previewScale, setPreviewScale] = useState(() =>
    Math.max(0.1, Math.min(1, (window.innerHeight - 112) / 844)),
  );
  useEffect(() => {
    const resize = () =>
      setPreviewScale(
        Math.max(0.1, Math.min(1, (window.innerHeight - 112) / 844)),
      );
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const { state, setState, problem, retrySave, recover, downloadRaw } =
    useLocalApp();
  const [modal, setModal] = useState(null),
    [notice, setNotice] = useState("");
  const [planDraft, setPlanDraft, draftError] = useSessionDraft(PLAN_DRAFT_KEY);
  const blocked = ["corrupt", "conflict"].includes(problem?.kind);
  const nav = useNavigate(),
    location = useLocation(),
    content = useRef();
  const patchPrefs = (values) =>
    setState((s) => ({ ...s, prefs: { ...s.prefs, ...values } }));
  useEffect(() => {
    if (
      !problem &&
      state.study.status === "studying" &&
      state.study.reminders === "on" &&
      state.prefs.notifications &&
      state.study.remaining === 0 &&
      !state.active &&
      !modal &&
      location.pathname !== "/study/settings"
    )
      setModal({ type: "reminder" });
  }, [state, modal, location.pathname, problem]);
  useEffect(() => {
    content.current?.scrollTo(0, 0);
  }, [location.pathname]);
  useEffect(() => {
    if (state.active?.status === "saved") content.current?.scrollTo(0, 0);
  }, [state.active?.status]);
  useEffect(() => {
    if (notice) {
      const id = setTimeout(() => setNotice(""), 6000);
      return () => clearTimeout(id);
    }
  }, [notice]);
  const today = todayFor(state),
    summary = stats(state.records, today),
    goal = goalFor(state);
  const studyRound = () =>
    setState((s) => ({
      ...s,
      study: {
        ...s.study,
        status: "studying",
        remaining: s.prefs.interval * 60,
        reminders: "on",
      },
    }));
  const startActivity = (category, plan = null, backup = false) => {
    if (state.active && state.active.status !== "saved") {
      setModal(null);
      nav(state.active.status === "pending" ? "/confirm" : "/activity");
      return;
    }
    setState((previous) => {
      const s = releaseSavedActivity(previous);
      return {
        ...s,
        study:
          category === "study" ? { ...s.study, status: "on-break" } : s.study,
        active: {
          id: uid(),
          category,
          planId: plan?.id,
          activity:
            category === "study"
              ? s.prefs.activity
              : backup
                ? plan.backup
                : plan.activity,
          planned: Number(
            category === "study"
              ? s.prefs.duration
              : backup
                ? plan.backupDuration
                : plan.duration,
          ),
          intensity: category === "study" ? "Light" : "",
          date: today,
          source: "Self-reported",
          status: "ready",
          seconds: 0,
          completion: "Completed",
          previousPlanStatus: plan?.status,
          usingBackup: backup,
        },
      };
    });
    setModal(null);
    nav("/activity");
  };
  const leaveSavedActivity = (to) => {
    setState(releaseSavedActivity);
    nav(to);
  };
  const finishActivity = (early = false) => {
    setState((s) => ({
      ...s,
      active: {
        ...s.active,
        status: "pending",
        duration: Math.max(0.1, minutes(s.active.seconds)),
        completion: early ? "Ended Early" : "Completed",
      },
    }));
    setModal(null);
    nav("/confirm");
  };
  const discard = () => {
    const a = state.active;
    setState((s) => ({
      ...s,
      active: null,
      plans: s.plans.map((p) =>
        p.id === a?.planId && a?.status !== "saved"
          ? { ...p, status: a.previousPlanStatus || "Planned" }
          : p,
      ),
      study:
        a?.category === "study" ? { ...s.study, status: "paused" } : s.study,
    }));
    setModal(null);
    nav(
      a?.category === "study"
        ? "/study"
        : a?.planId
          ? `/plan/${a.planId}`
          : "/",
    );
  };
  const nextPlans = state.plans
    .filter((p) => ["Planned", "Rescheduled"].includes(p.status))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const ctx = {
    state,
    setState,
    modal,
    setModal,
    notice,
    setNotice,
    nav,
    today,
    summary,
    goal,
    patchPrefs,
    studyRound,
    startActivity,
    leaveSavedActivity,
    finishActivity,
    discard,
    planDraft,
    setPlanDraft,
    nextPlans,
    calendarNow,
    storageProblem: problem,
  };
  let [pageId, title] =
    titles[location.pathname] ||
    (location.pathname.startsWith("/plan/")
      ? [
          location.pathname.endsWith("/edit") ? "P08" : "P10",
          location.pathname.endsWith("/edit") ? "Plan Editor" : "Plan Details",
        ]
      : [
          "P13",
          location.pathname.endsWith("/new")
            ? "Add Activity"
            : "Record Details",
        ]);
  const hideNav = [
    "/setup",
    "/activity",
    "/confirm",
    "/account/signin",
    "/account/signup",
    "/account/reset",
  ].includes(location.pathname);
  function back() {
    if (location.pathname.startsWith("/account")) {
      nav(
        location.pathname === "/account"
          ? state.setup
            ? "/personal"
            : "/"
          : location.pathname === "/account/reset"
            ? "/account/signin"
            : "/account",
      );
      return;
    }
    if (location.pathname === "/activity") {
      setModal({ type: "leave-activity" });
      return;
    }
    if (location.pathname === "/confirm" && state.active?.status !== "saved") {
      setModal({ type: "discard" });
      return;
    }
    if (location.pathname === "/confirm") {
      nav(
        state.active?.category === "study"
          ? "/study"
          : `/plan/${state.active?.planId}`,
      );
      setState((s) => ({
        ...s,
        active: null,
        study:
          s.active?.category === "study"
            ? { ...s.study, status: "paused", remaining: s.prefs.interval * 60 }
            : s.study,
      }));
      return;
    }
    if (location.pathname === "/backup") {
      nav("/plan/new");
      return;
    }
    const target = location.pathname.startsWith("/plan/")
      ? "/exercise"
      : location.pathname.startsWith("/record/")
        ? "/history"
        : location.pathname === "/study/settings"
          ? "/study"
          : ["/history", "/pet"].includes(location.pathname)
            ? "/progress"
            : "/";
    nav(target);
  }
  return (
    <Context.Provider value={ctx}>
      <DemoAccountProvider
        records={state.records}
        plans={state.plans}
        prefs={state.prefs}
      >
        <div className={`desktop preview-${previewMode}`}>
          <aside className="preview-story" aria-label="About Move More">
            <div className="preview-brand">
              <MoveMark size={36} /> move more.
            </div>
            <span className="preview-tag">MADE FOR STUDENT LIFE</span>
            <h2>
              Find your rhythm.
              <br />
              <em>
                Make room
                <br />
                to move.
              </em>
            </h2>
            <p>
              A focused mind. A little fresh air.
              <br />
              Small moments that fit into your day.
            </p>
            <div className="preview-chips">
              <span>
                <BookOpen size={17} /> Study
              </span>
              <span>
                <Footprints size={17} /> Move
              </span>
              <span>
                <Leaf size={17} /> Grow
              </span>
            </div>
            <span className="preview-footnote">
              HIGH-FIDELITY · INTERACTIVE PROTOTYPE
              <br />
              Interactive mobile web app
            </span>
          </aside>
          <div
            className="phone-stage"
            style={{ "--preview-scale": previewScale }}
          >
            <div className="phone">
              <header className="header">
                <div className="brand">
                  <MoveMark size={27} />
                  <span>
                    move more<span className="brand-dot">.</span>
                  </span>
                  {state.setup && (
                    <button
                      type="button"
                      className="demo-trigger"
                      disabled={blocked}
                      aria-label="Open demo controls"
                      onClick={() => setModal({ type: "presentation" })}
                    >
                      <Play size={12} />
                      Demo
                    </button>
                  )}
                </div>
                <div className="header-row">
                  {location.pathname !== "/" &&
                    location.pathname !== "/setup" && (
                      <button
                        className="icon-button"
                        aria-label="Back"
                        onClick={back}
                      >
                        <ArrowLeft size={21} />
                      </button>
                    )}
                  <div className="heading">
                    <span className="eyebrow">
                      {location.pathname === "/"
                        ? "YOUR DAILY SPACE"
                        : "YOUR MOVEMENT SPACE"}
                    </span>
                    <h1>{title}</h1>
                  </div>
                  {location.pathname !== "/setup" && (
                    <button
                      className="avatar"
                      aria-label="Personal Center"
                      onClick={() =>
                        location.pathname === "/activity"
                          ? setModal({ type: "leave-activity" })
                          : leaveSavedActivity("/personal")
                      }
                    >
                      {state.prefs.avatar === "icon" ? (
                        <UserRound size={20} />
                      ) : (
                        state.prefs.avatar
                      )}
                    </button>
                  )}
                </div>
              </header>
              <main
                ref={content}
                className={`content ${hideNav ? "no-nav" : ""}`}
              >
                {(state.records.some((r) => r.id.startsWith("sample-")) ||
                  state.plans.some((p) => p.id.startsWith("sample-"))) && (
                  <p className="sample-banner">
                    Sample data included · Reset in Personal Center → Device &
                    Data
                  </p>
                )}
                {problem?.kind === "unavailable" && (
                  <div className="storage-alert" role="alert">
                    <strong>Changes are not saved on this browser.</strong>
                    <p>
                      You can keep using this session. Export your data before
                      closing it.
                    </p>
                    <Button secondary onClick={retrySave}>
                      Try Saving Again
                    </Button>
                    <Button
                      secondary
                      onClick={() =>
                        downloadJson(
                          { ...state, exportedAt: new Date().toISOString() },
                          `MoveMore-data-${dateKey()}.json`,
                        )
                      }
                    >
                      Export Current Data
                    </Button>
                  </div>
                )}
                {draftError && (
                  <p className="storage-alert" role="alert">
                    Your plan draft could not be saved. Keep this tab open until
                    you save the plan.
                  </p>
                )}
                {state.timerNotice && !blocked && (
                  <div className="notice" role="status">
                    <p>{state.timerNotice}</p>
                    <Button
                      secondary
                      onClick={() =>
                        setState((s) => ({ ...s, timerNotice: null }))
                      }
                    >
                      Got It
                    </Button>
                  </div>
                )}
                {blocked ? (
                  <section className="storage-recovery" role="alert">
                    <span className="stat-icon">
                      <Settings size={23} />
                    </span>
                    <h2>
                      {problem.kind === "conflict"
                        ? "Your data changed in another tab"
                        : "Let's recover your saved data"}
                    </h2>
                    <p>
                      {problem.kind === "conflict"
                        ? "To avoid overwriting newer records, editing is paused here. Close the other Move More tab, then load the latest data."
                        : "Your saved file could not be opened. It has not been overwritten. You can download it or restore a previous local backup."}
                    </p>
                    {problem.message && <p>{problem.message}</p>}
                    <Button
                      secondary
                      onClick={() =>
                        downloadJson(
                          downloadRaw() || "{}",
                          `MoveMore-recovery-${dateKey()}.json`,
                        )
                      }
                    >
                      Download Saved File
                    </Button>
                    {problem.kind === "conflict" && (
                      <Button
                        secondary
                        onClick={() =>
                          downloadJson(
                            { ...state, exportedAt: new Date().toISOString() },
                            `MoveMore-unsaved-session-${dateKey()}.json`,
                          )
                        }
                      >
                        Export This Tab's Data
                      </Button>
                    )}
                    {problem.kind === "conflict" ? (
                      <Button onClick={() => window.location.reload()}>
                        Load Latest Data
                      </Button>
                    ) : (
                      <>
                        {problem.backupAvailable && (
                          <Button
                            onClick={() => {
                              setPlanDraft(null);
                              try {
                                clearPlanDrafts(window.sessionStorage);
                                window.sessionStorage.removeItem(
                                  SETUP_DRAFT_KEY,
                                );
                              } catch {}
                              recover(true);
                            }}
                          >
                            Restore Previous Backup
                          </Button>
                        )}
                        <Button
                          secondary
                          onClick={() => {
                            setPlanDraft(null);
                            try {
                              clearPlanDrafts(window.sessionStorage);
                              window.sessionStorage.removeItem(SETUP_DRAFT_KEY);
                            } catch {}
                            recover(false);
                          }}
                        >
                          Start Fresh · Keep Recovery Copy
                        </Button>
                      </>
                    )}
                  </section>
                ) : (
                  <>
                    {notice && (
                      <div role="status" className="notice">
                        {notice}
                      </div>
                    )}
                    <Routes>
                      <Route path="/setup" element={<Setup />} />
                      <Route path="/account" element={<AccountPage />} />
                      <Route
                        path="/account/signin"
                        element={
                          <AuthPage
                            key="signin"
                            mode="signin"
                            nickname={state.prefs.nickname}
                          />
                        }
                      />
                      <Route
                        path="/account/signup"
                        element={
                          <AuthPage
                            key="signup"
                            mode="signup"
                            nickname={state.prefs.nickname}
                          />
                        }
                      />
                      <Route
                        path="/account/reset"
                        element={
                          <AuthPage
                            key="reset"
                            mode="reset"
                            nickname={state.prefs.nickname}
                          />
                        }
                      />
                      <Route path="/account/sync" element={<SyncPage />} />
                      {!state.setup ? (
                        <Route
                          path="*"
                          element={<Navigate to="/setup" replace />}
                        />
                      ) : (
                        <>
                          <Route path="/" element={<Home />} />
                          <Route path="/study" element={<Study />} />
                          <Route
                            path="/study/settings"
                            element={<StudySettings />}
                          />
                          <Route path="/activity" element={<Activity />} />
                          <Route path="/confirm" element={<Confirmation />} />
                          <Route path="/exercise" element={<Plans />} />
                          <Route
                            path="/plan/new"
                            element={<PlanEditor key="new" />}
                          />
                          <Route
                            path="/plan/:id/edit"
                            element={<PlanEditor key={location.pathname} />}
                          />
                          <Route path="/backup" element={<Backup />} />
                          <Route path="/plan/:id" element={<PlanDetails />} />
                          <Route path="/progress" element={<Progress />} />
                          <Route path="/history" element={<History />} />
                          <Route
                            path="/record/:id"
                            element={<Record key={location.pathname} />}
                          />
                          <Route path="/pet" element={<Pet />} />
                          <Route path="/personal" element={<Personal />} />
                          <Route
                            path="*"
                            element={<Navigate to="/" replace />}
                          />
                        </>
                      )}
                    </Routes>
                  </>
                )}
              </main>
              {!hideNav && !blocked && state.setup && (
                <nav className="bottom-nav" aria-label="Main navigation">
                  {[
                    ["/", HomeIcon, "Home"],
                    ["/study", BookOpen, "Study"],
                    ["/exercise", Dumbbell, "Exercise"],
                    ["/progress", BarChart3, "Progress"],
                  ].map(([to, Icon, label]) => (
                    <NavLink
                      key={to}
                      to={to}
                      end={to === "/"}
                      className={({ isActive }) =>
                        isActive ||
                        (to === "/exercise" &&
                          location.pathname.startsWith("/plan")) ||
                        (to === "/progress" &&
                          ["/history", "/pet"].includes(location.pathname))
                          ? "selected"
                          : ""
                      }
                    >
                      <Icon size={21} />
                      <span>{label}</span>
                    </NavLink>
                  ))}
                </nav>
              )}
              {modal && !blocked && <Modal key={modal.type} />}
            </div>
          </div>
          <div className="preview-controls" role="group" aria-label="Preview layout">
            <button type="button" aria-pressed={previewMode === "experience"}
              onClick={() => setPreviewMode("experience")}>
              App view
            </button>
            <button type="button" aria-pressed={previewMode === "presentation"}
              onClick={() => setPreviewMode("presentation")}>
              Presentation
            </button>
          </div>
        </div>
      </DemoAccountProvider>
    </Context.Provider>
  );
}
function StepProgress({ steps, current, label = "Setup progress" }) {
  return (
    <ol className="step-progress" aria-label={label}>
      {steps.map((label, i) => (
        <li
          key={label}
          className={i <= current ? "reached" : ""}
          aria-current={i === current ? "step" : undefined}
        >
          <span aria-hidden="true">
            {i < current ? <Check size={12} /> : i + 1}
          </span>
          <strong>{label}</strong>
        </li>
      ))}
    </ol>
  );
}
function Setup() {
  const { state, setState, nav } = useApp();
  const [savedSetup] = useState(() => {
    try {
      return loadSetupDraft(window.sessionStorage, state.prefs);
    } catch {
      return loadSetupDraft(null, state.prefs);
    }
  });
  const [step, setStep] = useState(savedSetup.step);
  const [d, setD] = useState(savedSetup.draft);
  const [draftError, setDraftError] = useState(false);
  useEffect(() => {
    if (state.setup) return;
    try {
      window.sessionStorage.setItem(
        SETUP_DRAFT_KEY,
        JSON.stringify({ step, draft: d }),
      );
      setDraftError(false);
    } catch {
      setDraftError(true);
    }
  }, [step, d, state.setup]);
  const heading = useRef();
  useEffect(() => {
    heading.current?.focus();
  }, [step]);
  function finish() {
    const { petChoice, ...preferences } = d;
    setState((s) => ({
      ...s,
      setup: true,
      prefs: {
        ...s.prefs,
        ...preferences,
        nickname: d.nickname.trim() || "Student",
        pet: petChoice === "yes",
      },
      study: { ...s.study, remaining: Number(d.interval) * 60 },
    }));
    try {
      window.sessionStorage.removeItem(SETUP_DRAFT_KEY);
    } catch {}
    nav("/");
  }
  if (state.setup) return <Navigate to="/" replace />;
  return (
    <div className="setup-flow">
      <StepProgress
        steps={["Your rhythm", "Your goals", "Ready to go"]}
        current={step}
      />
      <div className="setup-heading">
        <span className="eyebrow">STEP {step + 1} OF 3</span>
        <h2 ref={heading} tabIndex={-1}>
          {
            [
              "Find your own rhythm.",
              "Make it feel like you.",
              "A little balance, your way.",
            ][step]
          }
        </h2>
        <p className="subtle">
          {
            [
              "A study rhythm that leaves room to move. Change it anytime.",
              "Choose a manageable goal and the company you'd like along the way.",
              "Here's your starting point. You can adjust everything later.",
            ][step]
          }
        </p>
      </div>
      {draftError && (
        <p role="alert" className="storage-alert">
          Your setup draft could not be saved. Keep this tab open until you
          finish.
        </p>
      )}
      <Form
        key={step}
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 2) setStep(step + 1);
          else finish();
        }}
      >
        {step === 0 && (
          <>
            <Field label="What should we call you?">
              <input
                autoComplete="nickname"
                maxLength={30}
                placeholder="Your name (optional)"
                value={d.nickname === "Student" ? "" : d.nickname}
                onChange={(e) => setD({ ...d, nickname: e.target.value })}
              />
            </Field>
            <div className="rhythm-preview">
              <BookOpen size={22} />
              <span>
                <strong>{d.interval || "—"} min focus</strong>
                <span>{d.duration || "—"} min to move</span>
              </span>
              <Leaf size={23} />
            </div>
            <PreferenceFields draft={d} setDraft={setD} />
            <p className="hint">
              Reminders appear in the app. They never record activity for you.
            </p>
          </>
        )}
        {step === 1 && (
          <>
            <Card className="goal-start">
              <span className="stat-icon">
                <Dumbbell size={22} />
              </span>
              <h3>Room for movement outside study.</h3>
              <p className="hint">
                Your weekly goal counts confirmed moderate planned exercise.
                Study breaks have their own totals.
              </p>
              <Field label="Weekly Exercise Goal (minutes)">
                <input
                  required
                  type="number"
                  min="1"
                  max="3000"
                  value={d.goal}
                  onChange={(e) => setD({ ...d, goal: Number(e.target.value) })}
                />
              </Field>
            </Card>
            <Field label="Would you like to show a virtual pet?">
              <select
                required
                value={d.petChoice}
                onChange={(e) => setD({ ...d, petChoice: e.target.value })}
              >
                <option value="">Choose a preference</option>
                <option value="yes">Yes, show my pet</option>
                <option value="no">No, just show my progress</option>
              </select>
            </Field>
            <div className="companion-choice">
              {d.petChoice === "yes" ? <PetArt compact /> : <Leaf size={31} />}
              <div>
                <strong>
                  {d.petChoice === "yes"
                    ? "A companion, without pressure."
                    : "Progress at your own pace."}
                </strong>
                <p className="hint">
                  Rest days never remove saved progress. The pet is always
                  optional.
                </p>
              </div>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div className="setup-ready-art">
              <MovementArt />
            </div>
            <Card title="Your starting rhythm">
              <Row label="Name" value={d.nickname.trim() || "Student"} />
              <Row
                label="Study / break"
                value={`${d.interval} / ${d.duration} min`}
              />
              <Row label="Break activity" value={d.activity} />
              <Row label="Weekly exercise goal" value={`${d.goal} min`} />
              <Row
                label="Virtual pet"
                value={d.petChoice === "yes" ? "On" : "Off"}
              />
            </Card>
            <p className="local-data-note">
              <Check size={17} />
              You review every activity before it counts. Your data stays on
              this browser, with export and import in Personal Center.
            </p>
          </>
        )}
        <Button type="submit">
          {step === 2 ? "Start my day" : "Continue"}
        </Button>
        {step > 0 && (
          <Button secondary onClick={() => setStep(step - 1)}>
            Back
          </Button>
        )}
      </Form>
      {step === 2 && (
        <details className="demo">
          <summary>Just exploring?</summary>
          <p>Sample activities are optional and clearly labeled.</p>
          <Button
            secondary
            onClick={() => {
              const sample = initialState(true);
              setState((s) => ({
                ...s,
                records: sample.records,
                plans: sample.plans,
              }));
            }}
          >
            Load Sample Data
          </Button>
        </details>
      )}
    </div>
  );
}
function PreferenceFields({ draft: d, setDraft }) {
  return (
    <>
      <Field label="Study Interval (minutes)">
        <input
          required
          type="number"
          min="1"
          max="180"
          value={d.interval}
          onChange={(e) => setDraft({ ...d, interval: Number(e.target.value) })}
        />
      </Field>
      <Field label="Break Duration (minutes)">
        <input
          required
          type="number"
          min="1"
          max="60"
          value={d.duration}
          onChange={(e) => setDraft({ ...d, duration: Number(e.target.value) })}
        />
      </Field>
      <Field label="Preferred Break Activity">
        <select
          value={d.activity}
          onChange={(e) => setDraft({ ...d, activity: e.target.value })}
        >
          <option>Short walk</option>
          <option>Stretching</option>
          <option>Walk to get water</option>
          <option>Gentle movement</option>
        </select>
      </Field>
    </>
  );
}
function Home() {
  const { state, today, summary, goal, nextPlans, nav } = useApp();
  const next = nextPlans[0];
  return (
    <>
      <div className="home-greeting">
        <p className="eyebrow">
          {new Date(`${today}T12:00:00`).toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          })}
        </p>
        <h2>
          Hi,{" "}
          {state.prefs.nickname === "Student" ? "there" : state.prefs.nickname}{" "}
          <span className="greeting-sun" aria-hidden="true">
            ✳
          </span>
        </h2>
        <p className="subtle">Let's make a little room to move.</p>
      </div>
      {state.active && (
        <Card title="Pick up where you left off">
          <p>
            {state.active.activity} ·{" "}
            {state.active.status === "saved"
              ? "Saved"
              : state.active.status === "pending"
                ? "Ready to review"
                : state.active.status}
          </p>
          <LinkButton
            to={
              ["saved", "pending"].includes(state.active.status)
                ? "/confirm"
                : "/activity"
            }
          >
            Return to Activity
          </LinkButton>
        </Card>
      )}
      <section className="focus-hero">
        <div className="hero-copy">
          <span className="pill">
            <span className="live-dot" />
            {state.study.status === "idle"
              ? "YOUR NEXT SMALL STEP"
              : studyStatus(state)}
          </span>
          <h2>
            Focus now.
            <br />
            Feel better later.
          </h2>
          <p>
            {state.prefs.interval} min of focus.
            <br />
            {state.prefs.duration} min to reset.
          </p>
        </div>
        <MovementArt />
        <Button onClick={() => nav("/study")}>
          <Play size={17} fill="currentColor" />
          {state.study.status === "idle" ? "Let's study" : "Return to study"}
        </Button>
      </section>
      <div className="section-heading">
        <h2>Your movement</h2>
        <button className="text-button" onClick={() => nav("/progress")}>
          View progress
        </button>
      </div>
      <div className="stat-grid home-stats">
        <Card className="break-stat">
          <span className="stat-icon">
            <Footprints size={19} />
          </span>
          <strong className="stat">
            {summary.todayBreaks}
            <small> {summary.todayBreaks === 1 ? "break" : "breaks"}</small>
          </strong>
          <span>Study breaks today</span>
        </Card>
        <Card className="exercise-stat">
          <span className="stat-icon">
            <Dumbbell size={19} />
          </span>
          <strong className="stat">
            {summary.moderate}
            <small> / {goal} min</small>
          </strong>
          <span>Moderate exercise this week</span>
          <div className="mini-meter">
            <i
              style={{
                width: `${Math.min(100, (summary.moderate / goal) * 100)}%`,
              }}
            />
          </div>
        </Card>
      </div>
      <div className="section-heading">
        <h2>On your schedule</h2>
        <button className="text-button" onClick={() => nav("/plan/new")}>
          <Plus size={16} />
          Add plan
        </button>
      </div>
      {next ? (
        <button
          className="card next-plan"
          onClick={() => nav(`/plan/${next.id}`)}
        >
          <span className="plan-icon">
            <CalendarDays size={23} />
          </span>
          <span>
            <strong>{next.activity}</strong>
            <span className="hint">
              {next.date === today ? "Today" : displayDate(next.date)} ·{" "}
              {next.time} · {next.duration} min
            </span>
            <span className="backup-note">
              A backup is ready if plans change
            </span>
          </span>
          <ChevronRight size={20} />
        </button>
      ) : (
        <section className="card next-plan">
          <span className="plan-icon">
            <CalendarDays size={23} />
          </span>
          <div>
            <h3>A little plan, a little easier.</h3>
            <p className="hint">
              Choose a time to move, with a backup for busy days.
            </p>
            <button className="text-button" onClick={() => nav("/plan/new")}>
              Create your first plan
            </button>
          </div>
        </section>
      )}
      {state.prefs.pet && (
        <button className="pet-preview" onClick={() => nav("/pet")}>
          <PetArt compact stage={summary.stage} />
          <span>
            <span className="eyebrow">GROW AT YOUR OWN PACE</span>
            <strong>Your little companion</strong>
            <span className="hint">
              Stage {summary.stage} · {summary.next} points to grow
            </span>
          </span>
          <ChevronRight size={19} />
        </button>
      )}
      <p className="home-footer">
        <Leaf size={14} /> Small steps count. Rest days belong here, too.
      </p>
    </>
  );
}
function studyStatus(s) {
  return s.study.status === "idle"
    ? "Not started"
    : s.study.status === "paused"
      ? "Study Paused"
      : s.study.status === "on-break"
        ? "Taking a Break"
        : !s.prefs.notifications
          ? "Studying · Notifications Off"
          : s.study.reminders === "paused"
            ? "Reminders Paused"
            : s.study.reminders === "delayed"
              ? "Reminder Delayed"
              : "Studying";
}
function StudySettings() {
  const { state, setState, nav, setNotice } = useApp();
  const [d, setD] = useState({ ...state.prefs });
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault();
        setState((s) => ({
          ...s,
          prefs: { ...s.prefs, ...d },
          study: {
            ...s.study,
            remaining: Number(d.interval) * 60,
            reminders: "on",
          },
        }));
        nav("/study");
        setNotice(
          "Break settings saved. The next reminder uses your updated interval.",
        );
      }}
    >
      <p>Choose your next study rhythm. Changes apply only after you save.</p>
      <PreferenceFields draft={d} setDraft={setD} />
      <Button type="submit">Save</Button>
      <LinkButton to="/study" secondary>
        Cancel
      </LinkButton>
    </Form>
  );
}
function Study() {
  const { state, setState, setModal, studyRound, nav } = useApp();
  const s = state.study;
  const running = s.status === "studying";
  const presentation = studyPresentation(state);
  const StateIcon =
    presentation.tone === "paused"
      ? Pause
      : presentation.tone === "break"
        ? Coffee
        : presentation.tone === "due"
          ? Bell
          : presentation.tone === "quiet"
            ? BellOff
            : BookOpen;
  return (
    <div className={`study-experience state-${presentation.tone}`}>
      <span className="state-pill">
        <StateIcon size={15} />
        {presentation.label}
      </span>
      <div className="study-intro">
        <h2>{presentation.title}</h2>
        <p className="subtle">{presentation.description}</p>
      </div>
      <div
        className={`timer-box focus-timer state-${presentation.tone} ${running ? "is-running" : ""}`}
      >
        <div
          className="timer-ring"
          style={{
            "--timer-progress": `${Math.min(100, Math.max(0, 100 - (s.remaining / (state.prefs.interval * 60)) * 100))}%`,
          }}
        >
          <div className="timer-center">
            <StateIcon size={25} />
            <p>STUDY TIME</p>
            <strong className="timer">{fmtTime(s.seconds)}</strong>
            <span className="hint">
              {running
                ? "In your focus time"
                : s.status === "idle"
                  ? "Ready when you are"
                  : studyStatus(state)}
            </span>
          </div>
        </div>
        <p>
          {state.prefs.interval} min focus <span> / </span>{" "}
          {state.prefs.duration} min break
        </p>
      </div>
      {s.status === "idle" ? (
        <Button onClick={studyRound}>
          <Play size={17} />
          Start Studying
        </Button>
      ) : s.status === "on-break" ? (
        <LinkButton
          to={
            ["pending", "saved"].includes(state.active?.status)
              ? "/confirm"
              : "/activity"
          }
        >
          Return to Break
        </LinkButton>
      ) : (
        <>
          <Button
            onClick={() =>
              setState((st) => ({
                ...st,
                study: { ...st.study, status: running ? "paused" : "studying" },
              }))
            }
          >
            {running ? <Pause size={17} /> : <Play size={17} />}{" "}
            {running ? "Pause Study" : "Resume Study"}
          </Button>
          {s.reminders === "paused" ? (
            <Button
              secondary
              onClick={() =>
                setState((st) => ({
                  ...st,
                  study: {
                    ...st.study,
                    reminders: "on",
                    remaining: st.prefs.interval * 60,
                  },
                }))
              }
            >
              Resume Reminders
            </Button>
          ) : (
            <Button
              secondary
              onClick={() => setModal({ type: "pause-reminders" })}
            >
              Pause Reminders
            </Button>
          )}
        </>
      )}
      <Card title="Next Break Reminder">
        <strong>
          {s.status === "idle"
            ? "Start a session to set a reminder"
            : s.status === "on-break"
              ? "Your break is in progress"
              : s.reminders === "paused"
                ? "Paused for this session"
                : !state.prefs.notifications
                  ? "Notifications are turned off"
                  : `${fmtTime(s.remaining)} remaining`}
        </strong>
        {running && s.reminders !== "paused" && state.prefs.notifications && (
          <p className="hint">
            Next reminder:{" "}
            {new Date(Date.now() + s.remaining * 1000).toLocaleTimeString(
              "en-US",
              { hour: "numeric", minute: "2-digit" },
            )}
            {s.reminders === "delayed" ? " · Delayed" : ""}
          </p>
        )}
        <p className="hint">
          {s.status === "paused"
            ? "Study time and the reminder countdown are both paused."
            : s.reminders === "paused"
              ? "Study time continues while reminders are paused."
              : "Your preferred break: " + state.prefs.activity}
        </p>
      </Card>
      <div className="study-tools">
        <LinkButton secondary to="/study/settings">
          <Settings size={16} />
          Break Settings
        </LinkButton>
        {s.status !== "idle" && (
          <Button secondary onClick={() => setModal({ type: "end-study" })}>
            End Study Session
          </Button>
        )}
      </div>
      <details className="demo">
        <summary>Prototype time controls</summary>
        <p>For testing only. No need to wait for a full study interval.</p>
        <Button
          secondary
          disabled={
            !running || s.reminders === "paused" || !state.prefs.notifications
          }
          onClick={() => {
            setState((st) => ({
              ...st,
              study: { ...st.study, remaining: 0, reminders: "on" },
            }));
            setModal({ type: "reminder" });
          }}
        >
          Simulate Next Reminder
        </Button>
        <Button
          secondary
          disabled={!running}
          onClick={() => setState((st) => tick(st, 300))}
        >
          Advance 5 Minutes
        </Button>
      </details>
      <p className="hint">
        Reminders appear inside this prototype while it is open.
      </p>
    </div>
  );
}
function Activity() {
  const { state, setState, finishActivity, setModal, nav } = useApp();
  const a = state.active;
  if (!a)
    return (
      <>
        <Empty>No activity in progress.</Empty>
        <LinkButton to="/">Back to Home</LinkButton>
      </>
    );
  if (["pending", "saved"].includes(a.status))
    return <Navigate to="/confirm" replace />;
  const presentation = activityPresentation(a),
    MovementIcon = a.category === "study" ? Footprints : Dumbbell;
  return (
    <div
      className={`activity-experience state-${presentation.tone} activity-${a.category}`}
    >
      <span className="state-pill">
        {a.status === "paused" ? (
          <Pause size={15} />
        ) : (
          <MovementIcon size={15} />
        )}{" "}
        {presentation.label}
      </span>
      <div className="activity-intro">
        <span className="eyebrow">
          {categoryName(a.category)}
          {a.usingBackup ? " · BACKUP PLAN" : ""}
        </span>
        <h2>{presentation.title}</h2>
        <p>{presentation.description}</p>
      </div>
      <section
        className={`activity-timer-scene ${a.status === "running" ? "is-moving" : ""}`}
      >
        <div className="movement-orbit" aria-hidden="true">
          <span>
            <MovementIcon size={32} />
          </span>
          <i />
          <i />
        </div>
        <h3>{a.activity || "Your activity"}</h3>
        <p className="timer-label">ELAPSED ACTIVITY TIME</p>
        <strong className="timer">{fmtTime(a.seconds)}</strong>
        <div
          className="activity-time-meter"
          role="progressbar"
          aria-label="Elapsed time toward planned duration"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(presentation.progress)}
        >
          <div style={{ width: `${presentation.progress}%` }} />
        </div>
        <span className="activity-duration-note">
          {a.planned} min planned ·{" "}
          {a.status === "paused"
            ? "timer paused"
            : presentation.reached
              ? "time reached, not yet recorded"
              : "your pace, your movement"}
        </span>
      </section>
      <Button
        disabled={!a.activity.trim()}
        onClick={() =>
          setState((s) => ({
            ...s,
            plans: s.plans.map((p) =>
              p.id === a.planId ? { ...p, status: "In Progress" } : p,
            ),
            active: {
              ...s.active,
              status: a.status === "running" ? "paused" : "running",
            },
          }))
        }
      >
        {a.status === "running" ? <Pause size={17} /> : <Play size={17} />}{" "}
        {a.status === "running"
          ? "Pause Activity"
          : a.status === "paused"
            ? "Resume Activity"
            : "Start Activity"}
      </Button>
      <Button
        secondary={!presentation.reached}
        disabled={a.seconds === 0}
        onClick={() => finishActivity(false)}
      >
        <Check size={17} />
        Finish Activity
      </Button>
      <details className="activity-options">
        <summary>Activity details and other options</summary>
        <Card>
          <Field label="Activity Type">
            <input
              maxLength={70}
              value={a.activity}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  active: { ...s.active, activity: e.target.value },
                }))
              }
            />
          </Field>
          <Row label="Planned Duration" value={`${a.planned} min`} />
          <Row
            label="Activity Status"
            value={
              a.status === "running"
                ? "Activity In Progress"
                : a.status === "paused"
                  ? "Activity Paused"
                  : "Ready to start"
            }
          />
        </Card>
        <Button
          secondary
          disabled={a.seconds === 0}
          onClick={() => setModal({ type: "end-early" })}
        >
          End Early
        </Button>
        <Button secondary onClick={() => setModal({ type: "discard" })}>
          No Activity / Discard
        </Button>
      </details>
      <p className="activity-save-note">
        <Check size={15} />
        Finishing takes you to review. Only saved activity counts.
      </p>
      <details className="demo">
        <summary>Prototype time controls</summary>
        <p>
          Advance the timer for a classroom walkthrough. The final duration
          remains editable.
        </p>
        <Button
          secondary
          disabled={a.status !== "running"}
          onClick={() => setState((s) => tick(s, 60))}
        >
          Advance Activity 1 Minute
        </Button>
      </details>
    </div>
  );
}
function Confirmation() {
  const {
    state,
    setState,
    nav,
    setModal,
    studyRound,
    today,
    leaveSavedActivity,
  } = useApp();
  const a = state.active;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(a ? { ...a } : null);
  if (!a)
    return (
      <>
        <Empty>No activity to confirm.</Empty>
        <LinkButton to="/">Back to Home</LinkButton>
      </>
    );
  if (a.status !== "pending" && a.status !== "saved")
    return <Navigate to="/activity" replace />;
  const save = (e) => {
    e.preventDefault();
    if (state.records.some((r) => r.id === a.id)) return;
    if (
      !draft.activity.trim() ||
      !Number.isFinite(Number(draft.duration)) ||
      Number(draft.duration) <= 0 ||
      Number(draft.duration) > 600 ||
      !["Light", "Moderate"].includes(draft.intensity) ||
      recordDateError(draft.date, today)
    ) {
      setEditing(true);
      return;
    }
    const record = {
      ...draft,
      duration: Number(draft.duration),
      activity: draft.activity.trim(),
    };
    setState((s) => {
      const saved = saveRecord(s, record);
      return saved === s
        ? s
        : { ...saved, active: { ...record, status: "saved" } };
    });
    setEditing(false);
  };
  return (
    <>
      {a.status === "saved" ? (
        <>
          <ActivityReceipt
            record={state.records.find((r) => r.id === a.id) || a}
            records={state.records}
            today={today}
            goal={goalFor(state)}
            pet={state.prefs.pet}
          />
          {a.category === "study" ? (
            <Button
              onClick={() => {
                studyRound();
                setState((s) => ({ ...s, active: null }));
                nav("/study");
              }}
            >
              Continue Studying
            </Button>
          ) : (
            <Button
              onClick={() => {
                setState((s) => ({ ...s, active: null }));
                nav(`/plan/${a.planId}`);
              }}
            >
              Done
            </Button>
          )}
          <Button secondary onClick={() => leaveSavedActivity("/progress")}>
            View Progress
          </Button>
          {a.category === "study" && (
            <Button
              secondary
              onClick={() => {
                setState((s) => ({
                  ...s,
                  active: null,
                  study: {
                    ...s.study,
                    status: "idle",
                    seconds: 0,
                    remaining: s.prefs.interval * 60,
                    reminders: "on",
                  },
                }));
                nav("/");
              }}
            >
              End Study Session
            </Button>
          )}
        </>
      ) : (
        <Form
          onSubmit={save}
          validate={() =>
            editing ? { date: recordDateError(draft.date, today) } : {}
          }
        >
          <Badge>Activity Pending Confirmation</Badge>
          <p>Check what you actually did. Nothing counts until you save.</p>
          {editing ? (
            <ActivityFields draft={draft} setDraft={setDraft} />
          ) : (
            <Card>
              <Row label="Activity Type" value={draft.activity} />
              <Row label="Actual Duration" value={`${draft.duration} min`} />
              {draft.category === "exercise" ? (
                <IntensityField draft={draft} setDraft={setDraft} />
              ) : (
                <Row label="Intensity" value={draft.intensity} />
              )}
              <Row label="Record Source" value={draft.source} />
              <Row label="Completion Status" value={draft.completion} />
              <Row label="Category" value={categoryName(draft.category)} />
            </Card>
          )}
          <p className="hint">
            Self-reported activity. Timer values are suggestions you can
            correct.
          </p>
          <Button type="submit">Save Activity</Button>
          <Button secondary type="button" onClick={() => setEditing((v) => !v)}>
            {editing ? "Review Changes" : "Edit"}
          </Button>
          <Button
            secondary
            type="button"
            onClick={() => setModal({ type: "discard" })}
          >
            Discard / No Activity
          </Button>
          <Button
            secondary
            type="button"
            onClick={() => {
              setState((s) => ({
                ...s,
                active: { ...s.active, status: "paused" },
              }));
              nav("/activity");
            }}
          >
            Back to Activity
          </Button>
        </Form>
      )}
    </>
  );
}
function Plans() {
  const { state, goal, summary, today, nav, planDraft, calendarNow } = useApp();
  const [view, setView] = useState("upcoming");
  const { upcoming, history, groups } = planCollections(
    state.plans,
    today,
    calendarNow,
  );
  return (
    <>
      <section className="exercise-overview">
        <div className="split">
          <span className="eyebrow">THIS WEEK</span>
          <span className="stat-icon">
            <Dumbbell size={21} />
          </span>
        </div>
        <h2>Make movement fit.</h2>
        <p>
          <strong>{summary.moderate}</strong>
          <span> / {goal} min of moderate exercise</span>
        </p>
        <Meter value={summary.moderate} max={goal} label="minutes" />
        {state.prefs.scheduledGoal && (
          <p className="hint">
            Next goal: {state.prefs.scheduledGoal.value} min from{" "}
            {displayDate(state.prefs.scheduledGoal.week)}.
          </p>
        )}
      </section>
      <Button onClick={() => nav("/plan/new")}>
        <Plus size={18} />
        {planDraft ? "Continue Your Draft" : "Create Exercise Plan"}
      </Button>
      {planDraft && (
        <p className="draft-note">
          Unfinished draft: {planDraft.activity || "Untitled activity"}. It has
          not been added to your schedule.
        </p>
      )}
      <div className="segmented" role="group" aria-label="Plan list">
        <button
          aria-pressed={view === "upcoming"}
          onClick={() => setView("upcoming")}
        >
          Upcoming <span>{upcoming.length}</span>
        </button>
        <button
          aria-pressed={view === "history"}
          onClick={() => setView("history")}
        >
          Past plans <span>{history.length}</span>
        </button>
      </div>
      {view === "upcoming" ? (
        groups.length ? (
          groups.map((group) => (
            <section className="plan-group" key={group.key}>
              <div className="section-heading">
                <h2>{group.label}</h2>
                <span className="hint">{group.plans.length}</span>
              </div>
              {group.key === "overdue" && (
                <p className="hint overdue-copy">
                  These times have passed. Open a plan to reschedule, use its
                  backup, or skip it. No activity is assumed.
                </p>
              )}
              {group.plans.map((p) => (
                <PlanCard
                  key={p.id}
                  plan={p}
                  overdue={group.key === "overdue"}
                />
              ))}
            </section>
          ))
        ) : (
          <section className="plans-empty">
            <CalendarDays size={35} />
            <h3>A little plan makes room.</h3>
            <p>Choose a time to move and a simpler backup for a busy day.</p>
            <p className="hint">
              A plan earns credit only after you confirm what you did.
            </p>
          </section>
        )
      ) : history.length ? (
        <>
          <p className="hint history-note">
            Completed, ended early, and skipped plans. Dates below show their
            planned schedules.
          </p>
          {history.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </>
      ) : (
        <section className="plans-empty">
          <Check size={35} />
          <h3>Your past plans will live here.</h3>
          <p>
            Finish or skip a plan to see it here. Nothing disappears from your
            activity history.
          </p>
        </section>
      )}
    </>
  );
}
function PlanCard({ plan: p, overdue = false }) {
  const { nav, today } = useApp();
  return (
    <button
      className={`card plan-card enhanced-plan ${overdue ? "overdue-plan" : ""}`}
      onClick={() => nav(`/plan/${p.id}`)}
    >
      <span className="plan-icon">
        <Dumbbell size={21} />
      </span>
      <div>
        <div className="split">
          <h3>{p.activity}</h3>
          <ChevronRight size={18} />
        </div>
        <p>
          {p.date === today ? "Today" : displayDate(p.date)} · {p.time} ·{" "}
          {p.duration} min
        </p>
        <span className="plan-status-row">
          <Badge>{p.status}</Badge>
          <span className="backup-note">
            Backup: {p.backup} · {p.backupDuration} min
          </span>
        </span>
      </div>
    </button>
  );
}
function PlanEditor() {
  const { state, today, nav, setState, planDraft, setPlanDraft, setNotice } =
    useApp();
  const path = useLocation().pathname;
  const editing = path.endsWith("/edit");
  const id = path.split("/")[2];
  const existing = state.plans.find((p) => p.id === id);
  const [editDraft, setEditDraft, editDraftError] = useSessionDraft(
    `movemore:edit-plan:${id}`,
    (() => {
      const openedAt = new Date();
      return editing
        ? existing
        : planDraft || {
            activity: "Brisk walk",
            date: today,
            time: `${String(openedAt.getHours()).padStart(2, "0")}:${String(openedAt.getMinutes()).padStart(2, "0")}`,
            duration: 20,
            backup: "Indoor stretching",
            backupDuration: 10,
            barrier: "",
          };
    })(),
  );
  const d = editing ? editDraft : planDraft || editDraft;
  const setD = editing ? setEditDraft : setPlanDraft;
  if (!d || (editing && !existing)) return <Empty>Plan not found.</Empty>;
  const change = (k, v) => setD({ ...d, [k]: v });
  return (
    <Form
      validate={() => scheduleErrors(d.date, d.time, today)}
      onSubmit={(e) => {
        e.preventDefault();
        const clean = {
          ...d,
          activity: d.activity.trim(),
          duration: Number(d.duration),
          backupDuration: Number(d.backupDuration),
        };
        if (editing) {
          setState((s) => ({
            ...s,
            plans: s.plans.map((p) =>
              p.id === id
                ? {
                    ...p,
                    activity: clean.activity,
                    date: clean.date,
                    time: clean.time,
                    duration: clean.duration,
                    backup: clean.backup,
                    backupDuration: clean.backupDuration,
                    barrier: clean.barrier,
                  }
                : p,
            ),
          }));
          setEditDraft(null);
          setNotice("Plan updated. Your saved activity records are unchanged.");
          nav(`/plan/${id}`);
        } else {
          setPlanDraft(clean);
          nav("/backup");
        }
      }}
    >
      {editDraftError && (
        <p className="storage-alert" role="alert">
          Your draft could not be saved. Keep this tab open.
        </p>
      )}
      {!editing && (
        <StepProgress
          label="Plan progress"
          steps={["Your plan", "Your backup"]}
          current={0}
        />
      )}
      <p className="draft-note">
        {editing
          ? "Draft saved in this tab until you choose Save Changes."
          : "Step 1 of 2 · Draft saved in this tab as you type."}
      </p>
      <p>
        {editing
          ? "Update your original plan and backup."
          : "Make a plan for movement outside study time."}
      </p>
      <Field label="Activity Type">
        <input
          required
          pattern=".*\S.*"
          maxLength={70}
          value={d.activity}
          onChange={(e) => change("activity", e.target.value)}
        />
      </Field>
      <Field label="Date">
        <input
          required
          type="date"
          name="date"
          min={today}
          value={d.date}
          onInput={(e) => change("date", e.currentTarget.value)}
          onChange={(e) => change("date", e.target.value)}
        />
      </Field>
      <Field label="Time">
        <input
          required
          type="time"
          name="time"
          value={d.time}
          onInput={(e) => change("time", e.currentTarget.value)}
          onChange={(e) => change("time", e.target.value)}
        />
      </Field>
      <Field label="Planned Duration (minutes)">
        <input
          required
          type="number"
          min="1"
          max="600"
          value={d.duration}
          onChange={(e) => change("duration", e.target.value)}
        />
      </Field>
      <div
        className="duration-choices"
        role="group"
        aria-label="Duration shortcuts"
      >
        {[10, 20, 30].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={Number(d.duration) === n}
            onClick={() => change("duration", n)}
          >
            {n} min
          </button>
        ))}
      </div>
      {editing && (
        <>
          <h2>Backup Plan</h2>
          <BackupFields draft={d} setDraft={setD} />
        </>
      )}
      <Button type="submit">{editing ? "Save Changes" : "Next"}</Button>
      <Button
        secondary
        type="button"
        onClick={() => {
          if (editing) setEditDraft(null);
          else setPlanDraft(null);
          nav(editing ? `/plan/${id}` : "/exercise");
        }}
      >
        Cancel
      </Button>
    </Form>
  );
}
function BackupFields({ draft: d, setDraft }) {
  return (
    <>
      <Field label="Possible Barrier (optional)">
        <input
          maxLength={180}
          value={d.barrier}
          onChange={(e) => setDraft({ ...d, barrier: e.target.value })}
        />
      </Field>
      <Field label="Backup Activity Type">
        <input
          required
          name="backup"
          pattern=".*\S.*"
          maxLength={70}
          value={d.backup}
          onChange={(e) => setDraft({ ...d, backup: e.target.value })}
        />
      </Field>
      <Field label="Backup Duration (minutes)">
        <input
          required
          type="number"
          min="1"
          max="600"
          value={d.backupDuration}
          onChange={(e) =>
            setDraft({ ...d, backupDuration: Number(e.target.value) })
          }
        />
      </Field>
    </>
  );
}
function Backup() {
  const {
    planDraft: d,
    setPlanDraft: setD,
    setState,
    nav,
    today,
    setNotice,
  } = useApp();
  if (!d)
    return (
      <>
        <Empty>Create an exercise plan first.</Empty>
        <LinkButton to="/plan/new">Create Exercise Plan</LinkButton>
      </>
    );
  return (
    <Form
      validate={() => {
        const errors = scheduleErrors(d.date, d.time, today);
        return Object.keys(errors).length
          ? {
              backup:
                "Your planned time has passed. Go Back and choose a new time.",
            }
          : {};
      }}
      onSubmit={(e) => {
        e.preventDefault();
        const plan = {
          ...d,
          id: uid(),
          activity: d.activity.trim(),
          backup: d.backup.trim(),
          status: "Planned",
        };
        setState((s) => ({ ...s, plans: [...s.plans, plan] }));
        setD(null);
        setNotice(
          "Plan saved with a backup. Credit is added only after you confirm completed activity.",
        );
        nav(`/plan/${plan.id}`);
      }}
    >
      <StepProgress
        label="Plan progress"
        steps={["Your plan", "Your backup"]}
        current={1}
      />
      <p className="draft-note">
        Step 2 of 2 · Draft saved in this tab as you type.
      </p>
      <Card title="Your Original Plan">
        <p>
          {d.activity} · {d.duration} min
        </p>
        <p>
          {displayDate(d.date)} at {d.time}
        </p>
      </Card>
      <p>
        If plans change, have an activity ready that fits your time and space.
      </p>
      <BackupFields draft={d} setDraft={setD} />
      <Button type="submit">Save Plan</Button>
      <Button
        secondary
        type="button"
        onClick={() => {
          nav("/plan/new");
        }}
      >
        Back
      </Button>
      <Button
        secondary
        type="button"
        onClick={() => {
          setD(null);
          nav("/exercise");
        }}
      >
        Cancel
      </Button>
    </Form>
  );
}
function PlanDetails() {
  const { state, startActivity, setModal, nav } = useApp();
  const id = useLocation().pathname.split("/")[2],
    p = state.plans.find((p) => p.id === id);
  if (!p)
    return (
      <>
        <Empty>Plan not found.</Empty>
        <LinkButton to="/exercise">Back to Exercise</LinkButton>
      </>
    );
  const done = ["Completed", "Ended Early", "Skipped"].includes(p.status);
  const actual = state.records.find((r) => r.planId === p.id);
  return (
    <>
      <Badge>{p.status}</Badge>
      <Card title="Original Exercise Plan">
        <h3>{p.activity}</h3>
        <Row
          label="Scheduled Time"
          value={`${displayDate(p.date)} · ${p.time}`}
        />
        <Row label="Planned Duration" value={`${p.duration} min`} />
        {p.originalDate && (
          <p className="hint">
            Originally {displayDate(p.originalDate)} at {p.originalTime}.{" "}
            {p.status === "Rescheduled"
              ? "Rescheduled and still to do."
              : "Schedule history preserved."}
          </p>
        )}
      </Card>
      <Card title="Backup Activity">
        <h3>{p.backup}</h3>
        <p>{p.backupDuration} minutes</p>
        {p.barrier && <p className="hint">If: {p.barrier}</p>}
      </Card>
      {actual && (
        <Card title="Confirmed Actual Activity">
          <h3>
            {actual.activity}
            {actual.usingBackup ? " · Backup" : ""}
          </h3>
          <p>
            {actual.duration} min · {actual.intensity} · {actual.completion}
          </p>
        </Card>
      )}
      {!done ? (
        <>
          <Button onClick={() => startActivity("exercise", p)}>
            Prepare Activity
          </Button>
          <Button secondary onClick={() => nav(`/plan/${id}/edit`)}>
            Edit Plan
          </Button>
          <Button
            secondary
            onClick={() => setModal({ type: "disruption", plan: p })}
          >
            I Can't Do This Now
          </Button>
        </>
      ) : (
        <>
          <p className="notice">
            {p.status === "Skipped"
              ? "This plan was skipped. No activity or movement points were added."
              : "Your confirmed activity is saved in Activity History."}
          </p>
          <LinkButton secondary to="/history">
            View Activity History
          </LinkButton>
        </>
      )}
      <LinkButton secondary to="/exercise">
        Back to Exercise Plans
      </LinkButton>
    </>
  );
}
function Progress() {
  const { summary, goal, state, today } = useApp();
  return (
    <>
      <div className="progress-intro">
        <span className="stat-icon">
          <Leaf size={22} />
        </span>
        <h2>Every little bit adds up.</h2>
        <p className="subtle">Your pace. Your progress.</p>
      </div>
      <Card title="Your week in movement">
        <WeeklyActivity records={state.records} today={today} />
      </Card>
      <Card title="Study Breaks">
        <Row label="Study Breaks Completed" value={summary.breaks} />
        <Row
          label="Study Break Minutes"
          value={`${summary.breakMinutes} min`}
        />
        <p className="hint">All confirmed study breaks, across all dates.</p>
      </Card>
      <Card title="Weekly Moderate Exercise">
        <strong className="stat">
          {summary.moderate}
          <small> min</small>
        </strong>
        <Row label="Weekly Exercise Goal" value={`${goal} min`} />
        <Meter value={summary.moderate} max={goal} label="minutes" />
        <p className="hint">
          Monday–Sunday. Confirmed moderate planned exercise only; light study
          breaks stay separate.
        </p>
      </Card>
      <Card title="Movement Points">
        <Row label="Total Earned Points" value={summary.total} />
        {state.prefs.pet ? (
          <Row label="Pet Growth Stage" value={`Stage ${summary.stage}`} />
        ) : (
          <Badge>Pet Disabled</Badge>
        )}
        <p className="hint">
          1 confirmed minute = 1 point. Points describe recorded activity, not
          equal health benefits.
        </p>
      </Card>
      {!state.records.length && (
        <Empty>
          No records yet. Add an activity or complete a break to see progress.
        </Empty>
      )}
      <LinkButton to="/history">View Activity History</LinkButton>
      <LinkButton secondary to="/pet">
        {state.prefs.pet ? "View Virtual Pet" : "Virtual Pet · Off"}
      </LinkButton>
    </>
  );
}
function History() {
  const { state, nav } = useApp();
  const [filter, setFilter] = useState("all"),
    [query, setQuery] = useState(""),
    [from, setFrom] = useState(""),
    [to, setTo] = useState("");
  const rangeError = from && to && from > to;
  const list = rangeError
    ? []
    : filterRecords(state.records, { category: filter, query, from, to });
  const filtered = filter !== "all" || query.trim() || from || to;
  const clear = () => {
    setFilter("all");
    setQuery("");
    setFrom("");
    setTo("");
  };
  return (
    <>
      <p className="history-intro">
        A record of what you actually did. Every entry can be corrected.
      </p>
      <LinkButton to="/record/new">
        <Plus size={17} />
        Add Manual Record
      </LinkButton>
      <Field label="Search activities">
        <input
          type="search"
          maxLength={70}
          placeholder="Try walk or stretching"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </Field>
      <details className="history-filters">
        <summary>
          Filter by type or date
          {filter !== "all" || from || to ? " · Active" : ""}
        </summary>
        <Field label="Filter Activity Type">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Activities</option>
            <option value="study">Study Breaks</option>
            <option value="exercise">Planned Exercise</option>
          </select>
        </Field>
        <div className="date-range">
          <Field label="From date">
            <input
              type="date"
              value={from}
              onInput={(e) => setFrom(e.currentTarget.value)}
              onChange={(e) => setFrom(e.target.value)}
            />
          </Field>
          <Field label="To date">
            <input
              type="date"
              value={to}
              onInput={(e) => setTo(e.currentTarget.value)}
              onChange={(e) => setTo(e.target.value)}
            />
          </Field>
        </div>
        {rangeError && (
          <p className="field-error" role="alert">
            Choose an end date on or after the start date.
          </p>
        )}
      </details>
      <div className="section-heading">
        <span className="hint" role="status">
          {list.length} {list.length === 1 ? "activity" : "activities"}
          {filtered ? " found" : " recorded"}
        </span>
        {filtered && (
          <button className="text-button" onClick={clear}>
            Clear filters
          </button>
        )}
      </div>
      {list.length
        ? list.map((r) => (
            <button
              key={r.id}
              className="card history-card"
              onClick={() => nav(`/record/${r.id}`)}
            >
              <div className="split">
                <Badge>{categoryName(r.category)}</Badge>
                <ChevronRight size={17} />
              </div>
              <h3>{r.activity}</h3>
              <p>
                {displayDate(r.date)} · {r.duration} min · {r.intensity}
              </p>
              <span className="hint">
                {r.source} · {r.completion}
              </span>
            </button>
          ))
        : !rangeError && (
            <section className="plans-empty">
              <BookOpen size={31} />
              <h3>
                {filtered
                  ? "No matching activities."
                  : "Your first small step starts here."}
              </h3>
              <p>
                {filtered
                  ? "Try another activity name or adjust your filters."
                  : "Confirm a completed activity or add a manual record to start your history."}
              </p>
              {filtered && (
                <Button secondary onClick={clear}>
                  Show All Activities
                </Button>
              )}
            </section>
          )}
    </>
  );
}
function Record() {
  const { state, setState, nav, today, setNotice } = useApp();
  const id = useLocation().pathname.split("/")[2];
  const isNew = id === "new";
  const record = state.records.find((r) => r.id === id);
  const [editing, setEditing] = useState(isNew),
    [d, setD] = useState(
      record
        ? { ...record }
        : {
            id: uid(),
            activity: "Short walk",
            date: today,
            category: "study",
            duration: 3,
            intensity: "Light",
            source: "Self-reported",
            completion: "Completed",
          },
    );
  if (!isNew && !record)
    return (
      <>
        <Empty>Record not found.</Empty>
        <LinkButton to="/history">Back to History</LinkButton>
      </>
    );
  return (
    <>
      {editing ? (
        <Form
          validate={() => ({ date: recordDateError(d.date, today) })}
          onSubmit={(e) => {
            e.preventDefault();
            setState((s) =>
              saveRecord(s, {
                ...d,
                activity: d.activity.trim(),
                duration: Number(d.duration),
              }),
            );
            nav("/history");
            setNotice(
              isNew
                ? "Manual activity saved. Progress updated."
                : "Progress updated from your corrected record.",
            );
          }}
        >
          <p>
            {isNew
              ? "Record an activity you actually completed."
              : "Correct this record. Its contribution will be recalculated."}
          </p>
          <ActivityFields draft={d} setDraft={setD} category={isNew} />
          <p className="hint">
            Record Source: {d.source}
            {!isNew ? " · Changes are user corrections." : ""}
          </p>
          <Button type="submit">Save</Button>
          <Button
            type="button"
            secondary
            onClick={() => {
              if (isNew) nav("/history");
              else {
                setD({ ...record });
                setEditing(false);
              }
            }}
          >
            Cancel
          </Button>
        </Form>
      ) : (
        <>
          <Card>
            <Row label="Activity Type" value={record.activity} />
            <Row label="Date" value={displayDate(record.date)} />
            <Row label="Duration" value={`${record.duration} min`} />
            <Row label="Intensity" value={record.intensity} />
            <Row
              label="Activity Category"
              value={categoryName(record.category)}
            />
            <Row label="Record Source" value={record.source} />
            <Row label="Movement Points" value={record.duration} />
            <Row label="Completion Status" value={record.completion} />
          </Card>
          <Button onClick={() => setEditing(true)}>Edit</Button>
          <LinkButton secondary to="/history">
            Back to Activity History
          </LinkButton>
        </>
      )}
    </>
  );
}
function Pet() {
  const { state, summary, patchPrefs } = useApp();
  return (
    <>
      <Toggle
        label="Show Virtual Pet"
        checked={state.prefs.pet}
        onChange={(v) => patchPrefs({ pet: v })}
      />
      {state.prefs.pet ? (
        <PetCompanion summary={summary} />
      ) : (
        <section className="card pet-disabled-state">
          <Leaf size={35} />
          <h2>Make this space your own.</h2>
          <p>
            Your companion is hidden. Your activities and {summary.total}{" "}
            movement points are still saved.
          </p>
          <p className="hint">
            Turn your companion back on whenever you like. Your progress will be
            waiting.
          </p>
        </section>
      )}
      <LinkButton secondary to="/progress">
        Back to Progress
      </LinkButton>
    </>
  );
}
function ImportBackup() {
  const { state, setState, setNotice, nav, storageProblem, setPlanDraft } =
    useApp();
  const [candidate, setCandidate] = useState(null),
    [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ack, setAck] = useState(false);
  const input = useRef();
  async function choose(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    setCandidate(null);
    setAck(false);
    setBusy(true);
    try {
      if (file.size > 5 * 1024 * 1024)
        throw new Error("Choose a Move More JSON file smaller than 5 MB.");
      setCandidate({ state: parseImport(await file.text()), name: file.name });
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="import-backup">
      <input
        ref={input}
        type="file"
        accept=".json,application/json"
        onChange={choose}
        hidden
        aria-label="Choose Move More backup"
      />
      <Button
        secondary
        disabled={busy || !!storageProblem}
        onClick={() => input.current.click()}
      >
        {busy ? "Checking backup…" : "Import a Backup"}
      </Button>
      <p className="hint">
        You will review the file before replacing current data. Imported timers
        stay paused.
      </p>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      {candidate && (
        <section className="import-review" aria-label="Review backup">
          <h3>Review backup</h3>
          <p className="hint">{candidate.name}</p>
          <Row
            label="Saved activities"
            value={candidate.state.records.length}
          />
          <Row label="Exercise plans" value={candidate.state.plans.length} />
          <p>
            This replaces your current {state.records.length} activities and{" "}
            {state.plans.length} plans. Download your current data first if you
            want a separate copy. Unfinished activities and plan drafts are
            replaced too.
          </p>
          <label className="restore-check">
            <input
              type="checkbox"
              checked={ack}
              onChange={(e) => setAck(e.target.checked)}
            />
            I understand this replaces the data on this browser.
          </label>
          <Button
            disabled={!ack}
            onClick={() => {
              setState(parseImport(JSON.stringify(candidate.state)));
              setPlanDraft(null);
              try {
                clearPlanDrafts(window.sessionStorage);
                window.sessionStorage.removeItem(SETUP_DRAFT_KEY);
              } catch {}
              setCandidate(null);
              setNotice(
                "Backup restored. Your timers are paused and activity totals have been recalculated.",
              );
              nav(candidate.state.setup ? "/progress" : "/setup");
            }}
          >
            Restore This Backup
          </Button>
          <Button secondary onClick={() => setCandidate(null)}>
            Cancel Import
          </Button>
        </section>
      )}
    </div>
  );
}
function Personal() {
  const { state, setState, goal, patchPrefs, setModal, nav } = useApp();
  return (
    <>
      <DemoAccountCard />
      <Card title="Profile">
        <div className="profile">
          <span className="avatar large">
            {state.prefs.avatar === "icon" ? (
              <UserRound size={30} />
            ) : (
              state.prefs.avatar
            )}
          </span>
          <div>
            <h3>{state.prefs.nickname}</h3>
            <p className="hint">Your space for a little more movement</p>
          </div>
        </div>
        <Button secondary onClick={() => setModal({ type: "profile" })}>
          Edit Profile
        </Button>
      </Card>
      <Card title="Weekly Exercise Goal">
        <Row label="This week's goal" value={`${goal} min`} />
        {state.prefs.scheduledGoal && (
          <p className="hint">
            Scheduled: {state.prefs.scheduledGoal.value} min from{" "}
            {displayDate(state.prefs.scheduledGoal.week)}
          </p>
        )}
        <Button secondary onClick={() => setModal({ type: "goal" })}>
          Edit Weekly Goal
        </Button>
      </Card>
      <Card title="Study Break Preferences">
        <p>
          {state.prefs.interval} min study · {state.prefs.duration} min break
          <br />
          {state.prefs.activity}
        </p>
        <LinkButton secondary to="/study/settings">
          Edit Study Break Preferences
        </LinkButton>
      </Card>
      <Card title="Notification Preferences">
        <Toggle
          label="In-app Break Reminders"
          checked={state.prefs.notifications}
          onChange={(v) => {
            patchPrefs({ notifications: v });
            if (v)
              setState((s) => ({
                ...s,
                study: {
                  ...s.study,
                  remaining: s.prefs.interval * 60,
                  reminders: "on",
                },
              }));
          }}
        />
        <p className="hint">
          No real push notifications. Turning these off keeps study time
          running. Turning them on schedules a future reminder.
        </p>
      </Card>
      <Card title="Virtual Pet Preferences">
        <Toggle
          label="Show Virtual Pet"
          checked={state.prefs.pet}
          onChange={(v) => patchPrefs({ pet: v })}
        />
        <LinkButton secondary to="/pet">
          Open Virtual Pet
        </LinkButton>
      </Card>
      <Card title="Your Data">
        <p className="hint">
          Saved on this browser. Export a copy of your plans, preferences, and
          activity records anytime.
        </p>
        <Button
          secondary
          onClick={() =>
            downloadJson(
              { ...state, exportedAt: new Date().toISOString() },
              `MoveMore-data-${dateKey()}.json`,
            )
          }
        >
          Export My Data
        </Button>
        <ImportBackup />
      </Card>
      <Card title="Device & Data Information">
        <p>
          {state.prefs.device ? "Demo device connected" : "No device connected"}
        </p>
        <Button secondary onClick={() => setModal({ type: "device" })}>
          Device & Data
        </Button>
      </Card>
      <LinkButton secondary to="/history">
        Activity History
      </LinkButton>
      <Button secondary onClick={() => setModal({ type: "help" })}>
        Help / About
      </Button>
    </>
  );
}
export default App;

function Modal() {
  const {
    modal: m,
    setModal,
    state,
    setState,
    patchPrefs,
    nav,
    today,
    goal,
    startActivity,
    finishActivity,
    discard,
    setNotice,
  } = useApp();
  const [d, setD] = useState(() =>
    m.type === "profile"
      ? { nickname: state.prefs.nickname, avatar: state.prefs.avatar }
      : m.type === "goal"
        ? { value: goal, when: "next" }
        : m.type === "reschedule"
          ? { date: m.plan.date, time: m.plan.time }
          : {},
  );
  const dialog = useRef(null),
    opener = useRef(document.activeElement);
  const close = () => setModal(null);
  useEffect(() => {
    const first = dialog.current?.querySelector("button,input,select");
    first?.focus();
    const prev = opener.current;
    return () => prev?.focus();
  }, [m.type]);
  const closeable = !["reminder", "later", "pause-reminders"].includes(m.type);
  const headings = {
    presentation: "Demo controls",
    reminder: "Time for a study break",
    later: "Remind Me Later",
    "pause-reminders": "Pause reminders?",
    disruption: "Plans changed?",
    reschedule: "Reschedule Exercise",
    skip: "Skip this plan?",
    "end-early": "End activity early?",
    discard: "Discard this activity?",
    "leave-activity": "Leave this activity?",
    "end-study": "End study session?",
    profile: "Edit Profile",
    goal: "Edit Weekly Goal",
    device: "Device & Data",
    help: "Help / About",
    reset: "Reset to an empty start?",
    examples: "Load sample data?",
  };
  const updatePlan = (values) =>
    setState((s) => ({
      ...s,
      plans: s.plans.map((p) => (p.id === m.plan.id ? { ...p, ...values } : p)),
    }));
  const { setPlanDraft } = useApp();
  const restore = (examples) => {
    setPlanDraft(null);
    try {
      clearPlanDrafts(window.sessionStorage);
      window.sessionStorage.removeItem(SETUP_DRAFT_KEY);
    } catch {}
    setState(initialState(examples));
    close();
    nav("/setup");
  };
  return (
    <div className="modal-backdrop">
      <section
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="modal"
        onKeyDown={(e) => {
          if (e.key === "Escape" && closeable) close();
          if (e.key === "Tab") {
            const all = [
              ...dialog.current.querySelectorAll("button,input,select,a"),
            ].filter((el) => !el.disabled);
            const first = all[0],
              last = all.at(-1);
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }}
      >
        <div className="split">
          <h2 id="modal-title">{headings[m.type] || "Preferences"}</h2>
          {closeable && (
            <button
              aria-label="Close dialog"
              className="icon-button"
              onClick={close}
            >
              <X size={20} />
            </button>
          )}
        </div>
        {m.type === "presentation" && (
          <div className="presentation-panel">
            <p className="demo-panel-note">
              Presentation shortcuts · local simulation. Finish and confirm
              activities yourself to update progress.
            </p>
            <div className="presentation-counts">
              <span>{state.records.length} saved activities</span>
              <span>{stats(state.records, today).total} movement points</span>
            </div>
            <section className="presentation-group">
              <h3>
                <BookOpen size={17} />
                Study and breaks
              </h3>
              <Button
                disabled={
                  !state.prefs.notifications ||
                  (!!state.active && state.active.status !== "saved")
                }
                onClick={() => {
                  setState((s) => presentationAction(s, "reminder"));
                  nav("/study");
                  setModal({ type: "reminder" });
                }}
              >
                Preview Break Reminder
              </Button>
              {!state.prefs.notifications && (
                <p className="hint">
                  Enable in-app reminders in Personal Center to try this.
                </p>
              )}
              {state.active && state.active.status !== "saved" && (
                <p className="hint">
                  Finish or discard your current activity before starting
                  another break.
                </p>
              )}
              <Button
                secondary
                disabled={
                  state.study.status !== "studying" ||
                  (!!state.active && state.active.status !== "saved")
                }
                onClick={() => {
                  setState((s) => presentationAction(s, "study-forward"));
                  close();
                  nav("/study");
                }}
              >
                Advance Study by 5 Minutes
              </Button>
              <Button
                secondary
                onClick={() => {
                  close();
                  nav("/study");
                }}
              >
                Open Study Session
              </Button>
            </section>
            <section className="presentation-group">
              <h3>
                <Footprints size={17} />
                Activity walkthrough
              </h3>
              <Button
                secondary
                disabled={state.active?.status !== "running"}
                onClick={() => {
                  setState((s) => presentationAction(s, "activity-forward"));
                  close();
                  nav("/activity");
                }}
              >
                Advance Activity by 1 Minute
              </Button>
              {state.active && (
                <Button
                  secondary
                  onClick={() => {
                    close();
                    nav(
                      ["pending", "saved"].includes(state.active.status)
                        ? "/confirm"
                        : "/activity",
                    );
                  }}
                >
                  Return to Current Activity
                </Button>
              )}
              <p className="hint">
                Time shortcuts never add records or points automatically.
              </p>
            </section>
            <section className="presentation-group">
              <h3>
                <Leaf size={17} />
                More to explore
              </h3>
              <div className="presentation-links">
                <Button
                  secondary
                  onClick={() => {
                    close();
                    nav("/pet");
                  }}
                >
                  Companion Looks
                </Button>
                <Button
                  secondary
                  onClick={() => {
                    close();
                    nav("/account/sync");
                  }}
                >
                  Sync Scenarios
                </Button>
              </div>
              <p className="hint">
                Companion looks include labeled previews. Sync scenarios are
                simulated.
              </p>
            </section>
          </div>
        )}
        {m.type === "reminder" && (
          <>
            <div className="break-reminder-art">
              <MovementArt />
              <span className="eyebrow">A LITTLE ROOM TO RESET</span>
            </div>
            <p>
              Step away for {state.prefs.duration} minutes of{" "}
              {state.prefs.activity.toLowerCase()}, or choose a time that works
              better.
            </p>
            <Button onClick={() => startActivity("study")}>
              Prepare Break
            </Button>
            <Button secondary onClick={() => setModal({ type: "later" })}>
              Remind Later
            </Button>
            <Button
              secondary
              onClick={() => setModal({ type: "pause-reminders" })}
            >
              Pause Reminders
            </Button>
          </>
        )}
        {m.type === "later" && (
          <>
            <p>
              Keep your current study session. When should the reminder return?
            </p>
            {[5, 10].map((n) => (
              <Button
                key={n}
                onClick={() => {
                  setState((s) => ({
                    ...s,
                    study: {
                      ...s.study,
                      remaining: n * 60,
                      reminders: "delayed",
                    },
                  }));
                  close();
                  nav("/study");
                }}
              >
                {n} Minutes
              </Button>
            ))}
            <Button secondary onClick={() => setModal({ type: "reminder" })}>
              Back
            </Button>
          </>
        )}
        {m.type === "pause-reminders" && (
          <>
            <p>
              Study time will keep running. Break reminders pause for this
              session until you resume them.
            </p>
            <Button
              onClick={() => {
                setState((s) => ({
                  ...s,
                  study: { ...s.study, reminders: "paused" },
                }));
                close();
                nav("/study");
              }}
            >
              Pause Reminders
            </Button>
            <Button
              secondary
              onClick={() => {
                if (state.study.remaining === 0) setModal({ type: "reminder" });
                else close();
              }}
            >
              Cancel
            </Button>
          </>
        )}
        {m.type === "disruption" && (
          <>
            <p>
              Choose what works for you. Choosing an option alone does not add
              activity points.
            </p>
            <Card title="Your Backup">
              <p>
                {m.plan.backup} · {m.plan.backupDuration} min
              </p>
            </Card>
            <Button onClick={() => startActivity("exercise", m.plan, true)}>
              Use Backup
            </Button>
            <Button
              secondary
              onClick={() => setModal({ type: "reschedule", plan: m.plan })}
            >
              Reschedule
            </Button>
            <Button
              secondary
              onClick={() => setModal({ type: "skip", plan: m.plan })}
            >
              Skip
            </Button>
            <Button secondary onClick={close}>
              Cancel
            </Button>
          </>
        )}
        {m.type === "reschedule" && (
          <Form
            validate={() => scheduleErrors(d.date, d.time, today)}
            onSubmit={(e) => {
              e.preventDefault();
              updatePlan({
                date: d.date,
                time: d.time,
                status: "Rescheduled",
                originalDate: m.plan.originalDate || m.plan.date,
                originalTime: m.plan.originalTime || m.plan.time,
              });
              close();
              setNotice(
                "Plan rescheduled. It is still waiting to be completed.",
              );
            }}
          >
            <Field label="New Date">
              <input
                required
                type="date"
                name="date"
                min={today}
                value={d.date || ""}
                onInput={(e) => setD({ ...d, date: e.currentTarget.value })}
                onChange={(e) => setD({ ...d, date: e.target.value })}
              />
            </Field>
            <Field label="New Time">
              <input
                required
                type="time"
                name="time"
                value={d.time || ""}
                onInput={(e) => setD({ ...d, time: e.currentTarget.value })}
                onChange={(e) => setD({ ...d, time: e.target.value })}
              />
            </Field>
            <Button type="submit">Save</Button>
            <Button secondary type="button" onClick={close}>
              Cancel
            </Button>
          </Form>
        )}
        {m.type === "skip" && (
          <>
            <p>
              This plan will be marked Skipped. No activity will be added. Your
              existing progress stays.
            </p>
            <Button
              onClick={() => {
                updatePlan({ status: "Skipped" });
                close();
              }}
            >
              Confirm Skip
            </Button>
            <Button secondary onClick={close}>
              Cancel
            </Button>
          </>
        )}
        {m.type === "end-early" && (
          <>
            <p>
              You can save the time you actually moved. Review your duration on
              the next screen.
            </p>
            <Button onClick={() => finishActivity(true)}>
              Save Actual Activity
            </Button>
            <Button secondary onClick={discard}>
              No Activity / Discard
            </Button>
            <Button secondary onClick={close}>
              Cancel
            </Button>
          </>
        )}
        {["discard", "leave-activity"].includes(m.type) && (
          <>
            <p>
              Unsaved activity will not count toward your history or growth
              points.
            </p>
            <Button onClick={discard}>Discard Activity</Button>
            <Button secondary onClick={close}>
              Keep Activity
            </Button>
          </>
        )}
        {m.type === "end-study" && (
          <>
            <p>
              Your confirmed activity records will stay saved. Reminders stop
              when you end this session.
            </p>
            <Button
              onClick={() => {
                if (
                  state.active?.category === "study" &&
                  state.active.status !== "saved"
                ) {
                  setModal({ type: "discard" });
                  return;
                }
                setState((s) => ({
                  ...s,
                  active: s.active?.category === "study" ? null : s.active,
                  study: {
                    status: "idle",
                    seconds: 0,
                    remaining: s.prefs.interval * 60,
                    reminders: "on",
                  },
                }));
                close();
                nav("/");
              }}
            >
              End Study Session
            </Button>
            <Button secondary onClick={close}>
              Cancel
            </Button>
          </>
        )}
        {m.type === "profile" && (
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              patchPrefs({ nickname: d.nickname.trim(), avatar: d.avatar });
              close();
            }}
          >
            <Field label="Nickname">
              <input
                autoComplete="nickname"
                required
                pattern=".*\S.*"
                maxLength={30}
                value={d.nickname || ""}
                onChange={(e) => setD({ ...d, nickname: e.target.value })}
              />
            </Field>
            <Field label="Avatar">
              <select
                value={d.avatar}
                onChange={(e) => setD({ ...d, avatar: e.target.value })}
              >
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="icon">Simple profile icon</option>
              </select>
            </Field>
            <Button type="submit">Save</Button>
            <Button secondary type="button" onClick={close}>
              Cancel
            </Button>
          </Form>
        )}
        {m.type === "goal" && (
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              setState((s) =>
                updateWeeklyGoal(s, d.value, d.when || "next", today),
              );
              close();
            }}
          >
            <Field label="Weekly Exercise Goal (minutes)">
              <input
                required
                type="number"
                min="1"
                max="3000"
                value={d.value ?? goal}
                onChange={(e) => setD({ ...d, value: e.target.value })}
              />
            </Field>
            <Field label="Apply change">
              <select
                value={d.when || "next"}
                onChange={(e) => setD({ ...d, when: e.target.value })}
              >
                <option value="next">Starting next week</option>
                <option value="this">This week</option>
              </select>
            </Field>
            <p className="hint">
              {d.when === "this"
                ? "This week's goal line will change. Your recorded minutes and points will stay the same."
                : "Your current weekly goal stays in place until next Monday."}
            </p>
            <Button type="submit">Save</Button>
            <Button secondary type="button" onClick={close}>
              Cancel
            </Button>
          </Form>
        )}
        {m.type === "device" && (
          <>
            <p>
              No real device, permission request, or health data connection is
              used. Records are stored in this browser only.
            </p>
            <Toggle
              label="Demo Device Connection"
              checked={state.prefs.device}
              onChange={(v) => patchPrefs({ device: v })}
            />
            <p className="hint">
              Turning this off stops future demo connection use. It does not
              delete existing self-reported records. No automatic import is
              implemented.
            </p>
            <details className="demo">
              <summary>Prototype data controls</summary>
              <p>For classroom testing. These controls do not earn points.</p>
              <Button
                secondary
                onClick={() => {
                  setState((s) => ({ ...s, dayOffset: s.dayOffset + 1 }));
                  close();
                  nav("/");
                }}
              >
                Preview Next Day · No New Activity
              </Button>
              {state.dayOffset !== 0 && (
                <Button
                  secondary
                  onClick={() => {
                    setState((s) => ({ ...s, dayOffset: 0 }));
                    close();
                  }}
                >
                  Return to Today's Date
                </Button>
              )}
              <Button secondary onClick={() => setModal({ type: "reset" })}>
                Reset to Empty Start
              </Button>
              <Button secondary onClick={() => setModal({ type: "examples" })}>
                Reload Sample Data
              </Button>
            </details>
            <Button onClick={close}>Done</Button>
          </>
        )}
        {["reset", "examples"].includes(m.type) && (
          <>
            <p>
              This replaces all local settings, plans, and activity records{" "}
              {m.type === "examples"
                ? "with the sample data"
                : "with an empty start"}
              . You will return to Initial Setup.
            </p>
            <Button onClick={() => restore(m.type === "examples")}>
              Confirm Reset
            </Button>
            <Button secondary onClick={close}>
              Cancel
            </Button>
          </>
        )}
        {m.type === "help" && (
          <>
            <p>Move More · High-fidelity iteration 01</p>
            <p>
              Take adjustable study breaks, plan exercise with a backup, and
              review your cumulative progress.
            </p>
            <p>
              Only saved activity earns points: 1 minute = 1 point. Every 30
              points unlocks a stage. Light breaks and moderate planned exercise
              are counted separately.
            </p>
            <p>
              Use Activity History to correct a record. Pause Study stops both
              timers; Pause Reminders keeps study time running. Pet preferences
              never erase your records.
            </p>
            <p className="hint">
              No login, push notifications, sensors, sync, or backend. Timer
              controls and device settings are simulations. Local browser
              storage keeps your saved data.
            </p>
            <Button onClick={close}>Done</Button>
          </>
        )}
      </section>
    </div>
  );
}
