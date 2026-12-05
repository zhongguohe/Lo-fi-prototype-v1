# Hi-fi iteration 02 — local reliability

Date: 2026-12-04, America/Detroit. User explicitly said to continue after the first Hi-fi iteration and its proposed local reliability stage. No group vote or participant findings are inferred. Work remains on `codex/hifi-foundation-2026-12-04`; no GitHub push, merge or release.

## Implementation

- `reliability.js` validates complete version-1 snapshots before loading/importing. It rejects unsupported versions, invalid dates/statuses/durations, invalid rendered values and duplicate IDs atomically. Prior valid v1 exports remain accepted; legacy string plan durations are normalized. Pending activities may contain an empty activity name while being edited. Old running sessions without a trustworthy timestamp become paused.
- `useLocalApp.js` reconciles running timers against `clockAt` on elapsed-time updates, visibility/focus changes, reload and before user state transitions. Fractions of a second are retained internally and displayed as whole seconds. Study pause, reminder pause, notifications-off and activity pause preserve their distinct meanings. No elapsed time automatically saves an activity or earns points.
- A gap over six hours, backward clock or missing timestamp pauses running timers and shows a review notice rather than assigning the entire gap as activity. This is a conservative product safeguard, not a health recommendation. Shorter wall-clock changes cannot be distinguished from real elapsed time by this local implementation.
- New-plan and backup drafts use sessionStorage in this browser tab. Existing-plan drafts are keyed by plan ID; Save/Cancel clears them. Partial/empty fields recover after refresh. Editing applies only editable fields to the current plan, preserving its current completion state. Backup-step expired-time validation remains. Drafts do not survive closing the browser tab reliably and are not cloud data.
- Before changes to records, plans or preferences, one previous valid snapshot is saved under a local backup key. This is one checkpoint, not a full history. Main-file parse failure blocks writes; recovery offers the previous valid backup, raw JSON download or an empty start that keeps the unreadable bytes in a separate recovery slot. Failed writes show a persistent unsaved-session message with export/retry; in-memory timers can continue.
- Save operations compare the previously observed stored bytes and listen for other-tab changes. Conflicts block further edits in the stale tab; the user can export that tab's in-memory data and load latest after closing the other tab. This is conservative conflict detection, not transactional multiwriter synchronization: localStorage's check/write pair is not atomic across simultaneous tabs.
- Personal Center now supports JSON import (5 MB max): validate, show record/plan counts, explicit replacement checkbox, restore or cancel. Invalid files do not replace records. Imports pause running timers, reset the demo-day offset, clear plan drafts and recalculate totals from preserved IDs/categories. Export → import was exercised through the actual browser download/file picker.
- Removed the unused shallow `readState` loader so the runnable app has one validation/recovery path.

## Verification

Automated: 36 Node tests passed (22 prior + 14 reliability cases), production build passed. New coverage includes elapsed-time catch-up and no double count; pause/resume; reminder settings; reload with active activity; long/backward/legacy clocks; prior-export compatibility; invalid data and duplicate IDs; corrupt/blocked/quota storage; previous-checkpoint preservation; stale-write rejection; import pause/category/ID preservation; partial draft recovery; malformed values that could otherwise crash rendering.

Browser developer walkthrough, Chrome, returned managed preview URL:

1. Loaded original iteration-01 records: one 3-minute break, zero moderate exercise, original planned walk and nickname/pet remained.
2. New plan: typed Campus walk draft and 19:45; refreshed step 1 and retained both. Proceeded to backup, typed Desk stretches draft, refreshed step 2 and retained it. Back → Next retained the draft; Save created one plan.
3. Existing-plan edit: changed title to Campus walk edited, refreshed and retained the edit, then saved.
4. Resumed existing study timer at 00:15; navigated fully away to about:blank; returned after about five seconds and saw 00:20, reminder 44:54. Paused afterward. This verifies a brief fully unloaded page, not a physical-device sleep/lockscreen matrix.
5. Exported actual local JSON; selected that download in Import a Backup. Summary showed 1 activity and 2 plans, with restore disabled until acknowledgement. Confirmed restore; Progress still showed one 3-minute break, 3 points and zero moderate exercise.
6. Opened a second same-origin app tab. Original tab visibly blocked with the conflict screen; closed second tab and loaded latest to resume with records retained.

Corrupt/quota/denied storage and long gaps were tested through pure automated fixtures, not by changing browser production storage. Invalid-file UI and recovery-button UI were source-inspected but have not received a browser fault-injection walkthrough. Import/download success and ordinary conflict recovery were browser verified. No participant results, full accessibility audit, physical phones, Safari, background push delivery or cloud sync testing is claimed.

## Packaging

`python3 scripts/package-project.py` produces `outputs/MoveMore-HiFi-Iteration02.zip` using the existing allowlist, CRC and per-file SHA-256 checks. Source excludes dependencies, build outputs, browser data and secrets. Fresh extraction passed `npm ci`, all 36 tests, and the production build on 2026-12-04. Archive CRC and per-file SHA-256 checks passed.

## Next stage

Shorter onboarding, clearer plan-list empty states and lifecycle interactions; further storage/clock/device testing; then account/data-isolation and synchronization design. True notifications, production backend, app-store artifacts and market release remain unimplemented. The six-hour guard, session drafts and single local checkpoint do not by themselves establish production readiness.
