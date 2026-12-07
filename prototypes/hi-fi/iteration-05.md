# Hi-fi iteration05 — core states, feedback and companion

2026-12-04 (America/Detroit). User accepted improving the core study/break experience, saved-activity feedback, pet appearance/interactions, clarity and presentation controls, then asked to continue adjusting. Current scope remains an interactive high-fidelity prototype with simulated account/cloud features. No external deployment, backend or push is included.

## What changed

- Study states now have distinct text, icon and coordinated palette: ready, active focus (forest green), paused (lavender), break (peach), reminder due (lime), quiet/reminders off and delayed reminder. The existing state model and timing rules remain. Primary study controls appear before supplementary reminder information; Break Settings and End Study share a compact tools row.
- Activity gets a dedicated movement scene, elapsed-time meter and visible ready/running/paused/time-reached states. The timer reaching planned time never saves or completes activity. Start/pause/resume and Finish remain direct actions; details, End Early and discard stay available in an expandable options section. The break reminder has an original movement illustration.
- Saved feedback now shows activity name, confirmed duration/category/intensity, separate daily break and weekly moderate totals, the saved record's contribution, cumulative movement points and optional stage advancement. It derives from the current saved record; old-week and light exercise do not claim current-week moderate credit. The view scrolls to its beginning after saving so the confirmation is visible. Labels use Movement Points consistently in related progress views.
- Small one-shot confirmation animation and gentle movement/companion animation respect reduced-motion CSS. These are visual states, not health-effect claims.
- Pet appearance uses three original SVG looks at earned stages1,2,4: Cozy newcomer, Curious explorer (scarf), Sunny companion (scarf/blossoms). Underlying stages remain one stage per30 saved points; stages beyond4 retain the Sunny look, rather than pretending every stage has unique artwork. Home and saved feedback use the actual current look.
- Say hello and Quiet moment change only transient expressions/message. Future appearance previews clearly state the user's earned stage and keep locked labels. Preview/interaction can scroll the art into view; returning resets to the actual earned appearance. No feeding costs, extra points, streak penalties or changed pet-off behavior were added.
- A top-header Demo entry opens a unified presentation dialog: preview a break reminder, advance study5 minutes, advance activity1 minute, return to the unfinished activity, open companion looks or sync scenarios. Shortcuts never save records or earn points. Unfinished activity blocks a new break or study fast-forward; reminder preview respects disabled notification preferences. Original collapsed prototype controls remain available for prior walkthroughs.

## Verification

Automated: 66 tests passed (54 prior +12 experience/presentation cases), production build passed. Coverage includes state priority, due vs disabled/delayed reminders, reached-time display without record mutation, earned-stage look thresholds, receipt category/date calculations, true stage crossing, exactly-once model totals, future credit exclusion, current-week moderate increments, and presentation guards/no implicit credit.

Chrome developer walkthrough at managed preview:

1. Saved the pre-test local QA state through actual JSON export. Inspected paused study layout; moved main action ahead of supplementary information. Resumed focus, paused reminders (quiet), resumed reminders, simulated a due reminder, delayed it5 minutes and verified delayed copy.
2. Prepared a break, inspected ready scene; started, advanced1 minute, paused/resumed and advanced past3 planned minutes. The page showed "Suggested time reached" and "not yet recorded"; Finish opened pending confirmation.
3. Edited this synthetic QA duration to28 minutes and explicitly saved to exercise the stage crossing: original3 points +28 =31, two study breaks, weekly moderate0, stage1→2. New receipt and explorer artwork rendered. This is developer test input, not a real activity claim or participant result.
4. Pet: greeting/quiet interactions and Sunny appearance preview; preview explicitly said earned stage2 and total stayed31. Pet off kept31 points. Progress still showed two breaks and zero moderate minutes.
5. Turned pet off, prepared original plan's stretching backup, advanced1 minute, chose actual intensity Light and saved. New feedback showed +1 point, total32, weekly moderate0, and no pet/stage component. After the scroll fix, saved heading was visible at the top.
6. Restored the pre-test export: one saved3-minute break, two original plans, earned stage1 and original preferences returned. Previewed Sunny at stage4; it displayed "Preview only · your earned stage is1" and still3 points; returned to current companion and greeted it.
7. Unified Demo: showed one saved activity/3 points. Preview Break Reminder opened correct normal flow. While a break ran, the reminder and study-forward actions were disabled. Advanced activity1 minute; the dialog still showed one saved activity/3 points. Discarded unsaved test activity and restored the pre-test export again.

Internal screenshots inspected: paused/focus study, break-ready scene, earned-stage receipt, pet scene/appearance preview and pet-off light receipt. No screenshots were saved as user artifacts. No participant findings or full device/accessibility audit are claimed. Reduced-motion handling is source-inspected; no OS preference/device matrix was exercised. Current-week moderate and past-week receipt branches are automated checks rather than new browser exercises.

## Handoff and scope

Source-only archive: `outputs/MoveMore-HiFi-Iteration05.zip`, with allowlist/CRC/per-file SHA-256 checks. Fresh extraction passed `npm ci`, all66 tests and the production build on 2026-12-04. Archive CRC and per-file SHA-256 checks passed. Local runtime data, dependencies and build outputs are excluded. No main activity schema, points parameter, intervention component, target population or pet visibility contract changed. Existing clock/storage concurrency limitations remain documented in iteration02. Account/cloud flows remain explicitly simulated as agreed in iteration04.
