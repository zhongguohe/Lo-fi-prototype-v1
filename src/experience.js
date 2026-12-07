import { stats, round, tick, releaseSavedActivity } from "./model.js";
export function studyPresentation(state) {
  const s = state.study;
  if (s.status === "idle")
    return {
      tone: "ready",
      label: "Ready when you are",
      title: "Find a little focus.",
      description:
        "Start your session. A movement break will be waiting along the way.",
    };
  if (s.status === "on-break")
    return {
      tone: "break",
      label: "Room to reset",
      title: "Let your focus take a breather.",
      description:
        "Your study timer is on hold while you move. Review your break before you return.",
    };
  if (s.status === "paused")
    return {
      tone: "paused",
      label: "Study paused",
      title: "A pause is part of the rhythm.",
      description:
        "Study time and your reminder countdown are paused. Pick up when you feel ready.",
    };
  if (!state.prefs.notifications || s.reminders === "paused")
    return {
      tone: "quiet",
      label: "Focus · reminders off",
      title: "A little quiet focus.",
      description:
        "Your study timer is running. Break reminders are paused until you turn them back on.",
    };
  if (s.remaining <= 0)
    return {
      tone: "due",
      label: "Time to move",
      title: "A little movement is calling.",
      description:
        "Your break reminder is ready. Choose a short reset or a better time.",
    };
  if (s.reminders === "delayed")
    return {
      tone: "delayed",
      label: "A little more time",
      title: "Finish your thought.",
      description:
        "Your study timer keeps going. Your delayed break reminder will return shortly.",
    };
  return {
    tone: "focus",
    label: "In your focus time",
    title: "One thing at a time.",
    description:
      "Settle into your work. We’ll make room for a little movement.",
  };
}
export function activityPresentation(activity) {
  const a = activity;
  const reached = Number(a.seconds) >= Number(a.planned) * 60;
  return {
    tone:
      a.status === "paused"
        ? "paused"
        : a.status === "running"
          ? "moving"
          : "ready",
    label:
      a.status === "paused"
        ? "Activity paused"
        : a.status === "running"
          ? reached
            ? "Suggested time reached"
            : "Movement in progress"
          : "Ready to move",
    title:
      a.status === "paused"
        ? "Take your time."
        : a.status === "running"
          ? reached
            ? "Ready to wrap up?"
            : "A little space to move."
          : a.category === "study"
            ? "Step away. Reset a little."
            : "Make this moment yours.",
    description:
      a.status === "paused"
        ? "The activity timer is paused. Resume, or finish and review what you did."
        : reached
          ? "You can keep going or finish now. Nothing is recorded until you confirm."
          : "Start when you’re ready. Pause or finish whenever you need to.",
    progress: Math.min(
      100,
      Math.max(0, (Number(a.seconds) / (Number(a.planned) * 60)) * 100),
    ),
    reached,
  };
}
export const COMPANION_LOOKS = [
  {
    key: "cozy",
    stage: 1,
    name: "Cozy newcomer",
    short: "Cozy",
    description: "A little company for your first small steps.",
  },
  {
    key: "explorer",
    stage: 2,
    name: "Curious explorer",
    short: "Explorer",
    description: "A familiar friend, ready for another little adventure.",
  },
  {
    key: "sunny",
    stage: 4,
    name: "Sunny companion",
    short: "Sunny",
    description: "Growing together, one saved moment at a time.",
  },
];
export function companionLook(stage) {
  const earned = Number.isFinite(Number(stage))
    ? Math.max(1, Number(stage))
    : 1;
  return [...COMPANION_LOOKS].reverse().find((look) => earned >= look.stage);
}
export function activityReceipt(record, records, today) {
  const current = stats(records, today),
    before = stats(
      records.filter((r) => r.id !== record.id),
      today,
    );
  return {
    current,
    before,
    addedPoints: round(current.total - before.total),
    addedModerate: round(current.moderate - before.moderate),
    addedTodayBreaks: current.todayBreaks - before.todayBreaks,
    stageAdvanced: current.stage > before.stage,
    message:
      record.category === "study"
        ? "Study breaks are recorded separately from your weekly exercise goal."
        : record.intensity === "Light"
          ? "Light activity adds movement points. Your weekly moderate exercise minutes stay the same."
          : current.moderate > before.moderate
            ? "Added to your moderate exercise minutes for this week."
            : "Saved in your history. This activity is outside the current week.",
  };
}

// Explicit presentation shortcuts change local timers only; they never save activity.
export function presentationAction(state, action) {
  if (!state.setup) return state;
  if (action === "reminder") {
    if (
      !state.prefs.notifications ||
      (state.active && state.active.status !== "saved")
    )
      return state;
    const next = releaseSavedActivity(state);
    return {
      ...next,
      study: {
        ...next.study,
        status: "studying",
        remaining: 0,
        reminders: "on",
      },
    };
  }
  if (action === "study-forward") {
    if (
      state.study.status !== "studying" ||
      (state.active && state.active.status !== "saved")
    )
      return state;
    return tick(state, 300);
  }
  if (action === "activity-forward") {
    if (state.active?.status !== "running") return state;
    return {
      ...state,
      active: { ...state.active, seconds: state.active.seconds + 60 },
    };
  }
  return state;
}
