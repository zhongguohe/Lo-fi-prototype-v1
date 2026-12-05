import { useCallback, useEffect, useRef, useState } from "react";
import { STORAGE_KEY } from "./model.js";
import {
  BACKUP_KEY,
  DAMAGED_KEY,
  loadLocal,
  reconcileClock,
  parseImport,
  writeLocal,
  readDraft,
} from "./reliability.js";

export function useLocalApp() {
  const [boot] = useState(() => {
    try {
      return loadLocal(window.localStorage);
    } catch {
      return loadLocal(null);
    }
  });
  const [state, renderState] = useState(boot.state);
  const [problem, setProblem] = useState(boot.problem);
  const latestRaw = useRef(boot.raw),
    savedState = useRef(boot.state),
    problemRef = useRef(problem);
  problemRef.current = problem;
  const setState = useCallback(
    (action) =>
      renderState((previous) => {
        if (["corrupt", "conflict"].includes(problemRef.current?.kind))
          return previous;
        const now = Date.now(),
          current = reconcileClock(previous, now);
        return {
          ...(typeof action === "function" ? action(current) : action),
          clockAt: now,
        };
      }),
    [],
  );
  useEffect(() => {
    if (problem) return;
    try {
      const previous = savedState.current;
      const backup =
        previous.records !== state.records ||
        previous.plans !== state.plans ||
        previous.prefs !== state.prefs;
      const result = writeLocal(window.localStorage, state, latestRaw.current, {
        backup,
      });
      if (result.conflict) {
        setProblem({ kind: "conflict" });
        return;
      }
      latestRaw.current = result.raw;
      savedState.current = state;
    } catch {
      setProblem({ kind: "unavailable" });
    }
  }, [state, problem]);
  useEffect(() => {
    const advance = () =>
      renderState((previous) => {
        if (
          ["corrupt", "conflict"].includes(problemRef.current?.kind) ||
          !(
            previous.study.status === "studying" ||
            previous.active?.status === "running"
          )
        )
          return previous;
        return reconcileClock(previous);
      });
    const id = setInterval(advance, 1000);
    document.addEventListener("visibilitychange", advance);
    window.addEventListener("focus", advance);
    window.addEventListener("pagehide", advance);
    const changed = (e) => {
      if (
        e.storageArea === window.localStorage &&
        (e.key === STORAGE_KEY || e.key === null) &&
        e.newValue !== latestRaw.current
      )
        setProblem({ kind: "conflict" });
    };
    window.addEventListener("storage", changed);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", advance);
      window.removeEventListener("focus", advance);
      window.removeEventListener("pagehide", advance);
      window.removeEventListener("storage", changed);
    };
  }, []);
  const retrySave = () => {
    try {
      const result = writeLocal(window.localStorage, state, latestRaw.current);
      if (result.conflict) {
        setProblem({ kind: "conflict" });
        return;
      }
      latestRaw.current = result.raw;
      savedState.current = state;
      setProblem(null);
    } catch {
      setProblem({ kind: "unavailable" });
    }
  };
  const recover = (useBackup) => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw !== latestRaw.current) {
        setProblem({ kind: "conflict" });
        return;
      }
      const next = useBackup
        ? parseImport(window.localStorage.getItem(BACKUP_KEY))
        : loadLocal({ getItem: () => null }).state;
      if (raw !== null) window.localStorage.setItem(DAMAGED_KEY, raw);
      const encoded = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, encoded);
      latestRaw.current = encoded;
      savedState.current = next;
      renderState(next);
      setProblem(null);
    } catch {
      setProblem((p) => ({
        ...p,
        message:
          "Recovery could not be saved. Download your data before continuing.",
      }));
    }
  };
  return {
    state,
    setState,
    problem,
    retrySave,
    recover,
    downloadRaw: () => latestRaw.current,
  };
}

export const PLAN_DRAFT_KEY = "movemore:plan-draft:v1";
export function useSessionDraft(key, initial = null) {
  const [draft, renderDraft] = useState(() => {
    try {
      return readDraft(window.sessionStorage, key) || initial;
    } catch {
      return initial;
    }
  });
  const [error, setError] = useState(false);
  const setDraft = useCallback(
    (value) => {
      renderDraft(value);
      try {
        if (value === null) window.sessionStorage.removeItem(key);
        else window.sessionStorage.setItem(key, JSON.stringify(value));
        setError(false);
      } catch {
        setError(true);
      }
    },
    [key],
  );
  return [draft, setDraft, error];
}
