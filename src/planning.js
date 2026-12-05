const pending = new Set(["Planned", "In Progress", "Rescheduled"]);
const past = new Set(["Completed", "Ended Early", "Skipped"]);
export function planCollections(plans, today, now = new Date()) {
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const upcoming = plans
    .filter((p) => pending.has(p.status))
    .slice()
    .sort(
      (a, b) =>
        (a.date + a.time).localeCompare(b.date + b.time) ||
        a.id.localeCompare(b.id),
    );
  const history = plans
    .filter((p) => past.has(p.status))
    .slice()
    .sort(
      (a, b) =>
        (b.date + b.time).localeCompare(a.date + a.time) ||
        a.id.localeCompare(b.id),
    );
  const groups = [
    { key: "active", label: "In progress", plans: [] },
    { key: "overdue", label: "Needs a new time", plans: [] },
    { key: "today", label: "Today", plans: [] },
    { key: "later", label: "Coming up", plans: [] },
  ];
  for (const p of upcoming) {
    const key =
      p.status === "In Progress"
        ? "active"
        : p.date < today || (p.date === today && p.time < time)
          ? "overdue"
          : p.date === today
            ? "today"
            : "later";
    groups.find((g) => g.key === key).plans.push(p);
  }
  return { upcoming, history, groups: groups.filter((g) => g.plans.length) };
}
export function filterRecords(
  records,
  { category = "all", query = "", from = "", to = "" } = {},
) {
  const search = query.trim().toLowerCase();
  return records
    .filter(
      (r) =>
        (category === "all" || r.category === category) &&
        (!search || r.activity.toLowerCase().includes(search)) &&
        (!from || r.date >= from) &&
        (!to || r.date <= to),
    )
    .slice()
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || a.activity.localeCompare(b.activity),
    );
}

export const SETUP_DRAFT_KEY = "movemore:setup-draft:v1";
export function loadSetupDraft(storage, prefs) {
  const fallback = { step: 0, draft: { ...prefs, petChoice: "" } };
  try {
    const saved = JSON.parse(storage.getItem(SETUP_DRAFT_KEY));
    const d = saved?.draft;
    if (!d || !Number.isInteger(saved.step) || saved.step < 0 || saved.step > 2)
      return fallback;
    if (
      typeof d.nickname !== "string" ||
      d.nickname.length > 30 ||
      !["", "yes", "no"].includes(d.petChoice)
    )
      return fallback;
    if (
      ![
        "Short walk",
        "Stretching",
        "Walk to get water",
        "Gentle movement",
      ].includes(d.activity)
    )
      return fallback;
    for (const key of ["interval", "duration", "goal"])
      if (
        typeof d[key] !== "number" ||
        !Number.isFinite(d[key]) ||
        d[key] < 0 ||
        d[key] > 3000
      )
        return fallback;
    let step = saved.step;
    if (
      d.interval < 1 ||
      d.interval > 180 ||
      d.duration < 1 ||
      d.duration > 60 ||
      !Number.isInteger(d.interval) ||
      !Number.isInteger(d.duration)
    )
      step = 0;
    else if (
      d.goal < 1 ||
      d.goal > 3000 ||
      !Number.isInteger(d.goal) ||
      !d.petChoice
    )
      step = Math.min(step, 1);
    return {
      step,
      draft: {
        ...prefs,
        nickname: d.nickname,
        activity: d.activity,
        interval: d.interval,
        duration: d.duration,
        goal: d.goal,
        petChoice: d.petChoice,
      },
    };
  } catch {
    return fallback;
  }
}
