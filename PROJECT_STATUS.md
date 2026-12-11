# English documentation update

**Implemented and Verified:** The current branch includes English Lo-fi and Hi-fi guides, walkthroughs, and source-document translations. The V1 and V2 review renders all 17 diagrams and preserves their flow identifiers. The English Word copies retain the original document structure, with translated labels in the four information architecture figures. Original files and hashes are recorded in [source provenance](docs/original-documents/README.md).

The second pass checked the English materials against the original text, corrected translated validation and progress rules, and reviewed both Word copies and the visual flowcharts. The working tree on `main` contains the English editions.

---

# Browser-local public prototype — 2026-12-10 (America/Detroit)

**Implemented and Verified (production build tested in Chromium):** The entry page identifies Move More as an SI 684 student project. Setup no longer asks for a name. Personal Center keeps optional display customization, JSON backups, and sample-data controls. The simulated device connection is retired. Existing version 1 backups still restore. The production page blocks network connections and native form submissions with Content Security Policy.

All 66 automated tests and public artifact checks passed. Chromium verified the first-run setup, a reminder and confirmed study break, plan and backup creation, separate progress totals, optional nickname, JSON export and older-backup restore, and `/hifi/`. The app sent no external requests in those flows, and Chromium blocked the test connection. The previous live build matched the repository build, and checked retired URLs returned 404.

**Implemented but Unverified (Safe Browsing outcome):** Search Console did not provide sample URLs. The original trigger and whether Google will clear the browser warning remain unverified.

---

# Registration-free public demo — 2026-12-09

**Implemented and Verified (local build):** Removed the demo account, signup, sign-in, password reset, mock email, and sync screens from the runnable prototype. An artifact check passed on the repository-path production build, including the existing `/hifi/` entry point; all 66 regression tests passed. The study, planning, progress, companion, and local activity storage use the same core app and storage logic.

**Implemented but Unverified (public host):** No deployment or browser-warning clearance was verified as part of these local changes. The warning's specific cause has not been confirmed. Earlier account walkthroughs and verification below are retained as historical records.

---

# Dual preview layouts — 2026-12-04 (America/Detroit)

User authorized retaining both layouts and synchronizing the code to the existing GitHub Hi-fi branch. Default App view centers the phone; Presentation restores the brand panel. Controls sit outside the app and change presentation state only. Small phone widths retain the full viewport layout. **Implemented and Verified:** developer browser checked both desktop modes and unchanged Home totals across switching; 66 regression tests and production build pass. **Implemented but Unverified:** physical-phone layout and assistive technology; responsive rules were inspected, not tested on a physical device. No new activity credit or intervention behavior.

---

# Hi-fi source publication — 2026-12-04 (America/Detroit)

The user explicitly requested upload for classmate review to the existing group repository. **Source upload: Implemented and Verified.** Remote branch `codex/hifi-foundation-2026-12-04`, initial source commit `171ca7245b72d7f1024037088f4a301e122f547a`, has the exact local iteration05 tree `5df6472e46dd437ab1bb740057e0d214166e822e`; fetched and compared with zero differences. Publication documentation is a subsequent update. Main remains grayscale V2; no merge, tag or deployment is included. Historical local-only/no-upload statements below are superseded for this publication task. Physical-device, assistive-technology and participant verification limits remain.

---

# Project status

**Last updated:** 2026-12-04 (America/Detroit)

**Current project phase:** Hi-fi iteration05 — core experience and presentation
**Current task:** user requested the proposed core-experience improvements and continued adjustment. Implemented distinct study/activity states, richer activity receipt, stage-based companion looks/interactions and a unified guarded Demo panel. Existing activity credit and optional-pet rules remain. No GitHub push, backend or release.

## Hi-fi iteration05 — 2026-12-04

| Area | Status | Actual evidence |
| --- | --- | --- |
| Study/focus/paused/due/delayed/quiet presentation | Implemented and Verified | Browser state walkthrough and internal screenshots; pure priority tests |
| Activity ready/running/paused/reached state and preserved confirmation | Implemented and Verified | Browser3-minute target reached without auto-save; paused/resumed; Finish→review→save |
| Separate receipt totals/contribution/stage feedback | Implemented and Verified | Browser3+28=31 points, two study breaks, zero weekly moderate, stage1→2; Light backup +1 with no moderate credit; automated past/current-week branches |
| Companion looks, greeting/rest, future previews and pet off | Implemented and Verified | Browser actual stage vs preview, interactions unchanged points, off retains points; threshold tests |
| Unified Demo panel and unfinished-activity guards | Implemented and Verified | Browser guards/time-forward retained one record/3 points; pure no-credit guard tests |
| Reduced motion / complete assistive-tech matrix | Implemented but Unverified | Reduced-motion CSS/source exists; no OS/device/screen-reader audit |
| Regression/package | Implemented and Verified | 66 tests and production build passed; extracted-package evidence in iteration05 handoff |
| Real accounts/cloud/push | Not Implemented | Intentionally outside current prototype scope |

[Iteration05 full changes and checks](prototypes/hi-fi/iteration-05.md). Browser QA exported/restored the original local test snapshot; synthetic confirmation inputs were reverted. Earlier phase sections remain historical evidence. The prototype is demonstrable, not production-certified.

## Hi-fi iteration 04 — 2026-12-04

| Area | Status | Actual evidence |
| --- | --- | --- |
| Demo signup/signin/loading/error retry | Implemented and Verified | Browser shared required-name error, loading, account overview, forced failed login and successful retry |
| Demo account name and sign-out | Implemented and Verified | Browser changed name, refreshed to retain it, reviewed sign-out; no real credentials collected |
| Demo reset-email/password walkthrough | Implemented and Verified | Browser mock email → local preview link → fixed new password → explicitly simulated completion |
| Simulated sync success/loading/failure/offline/reconnect | Implemented and Verified | Browser all named states; actual local counts remain displayed; no records changed |
| Simulation does not earn activity credit | Implemented and Verified | Automated state-machine tests and browser original one 3-minute break/3 points/zero moderate minutes after account walkthrough |
| Regression/build/source package | Implemented and Verified | 54 tests and build passed; extracted-package verification recorded in iteration04 handoff |
| Live auth, email, cloud upload/device sync | Not Implemented | Intentionally unnecessary for the user-approved prototype scope |
| Physical devices/assistive technology/participants | Implemented but Unverified | No new device/user matrix |

[Full implementation/verification](prototypes/hi-fi/iteration-04.md) and [Chinese demo walkthrough](docs/hi-fi/demo-walkthrough-zh.md). The new demo state is separate from real activity data and stays within the browser tab. Prior production-goal/real-cloud next steps below are historical proposals superseded by the latest user clarification.

## Hi-fi iteration 03 — 2026-12-04

| Area | Status | Evidence and scope |
| --- | --- | --- |
| Three-step setup, explicit choices, review and refresh | Implemented and Verified | Browser required pet-choice validation; refresh at review retained name/rhythm/goal/pet; final save opened app. Automated invalid-draft gating |
| Upcoming/past plans, contextual empty states | Implemented and Verified | Browser two existing plans, empty past list, fresh empty upcoming list; unit tests cover overdue/in-progress/date ordering without credit |
| Process steps, duration shortcut, save and skip feedback | Implemented and Verified | Browser 10-minute shortcut → backup summary → save feedback → skip → retained past plan with zero moderate minutes |
| Name/category/date history filters | Implemented and Verified | Browser missing query, clear, inverted-date error, corrected same-day category results; automated combined inclusive filters |
| Calendar refresh while idle | Implemented but Unverified | Minute/focus/visibility refresh wired; no timed boundary walkthrough |
| Regression/package checks | Implemented and Verified | 44 tests and production build passed; extracted-package result in iteration03 handoff |
| Devices/accessibility/real users | Implemented but Unverified | No physical-device or screen-reader matrix; no participant findings |
| Accounts/cloud/push/release | Not Implemented | Still planned |

[Full iteration03 scope and verification](prototypes/hi-fi/iteration-03.md). Browser QA used developer-created disposable records; exported before setup reset and restored afterward. Historical stage sections below remain evidence, not current product claims.

## Hi-fi iteration 02 — 2026-12-04

| Area | Status | Evidence and scope |
| --- | --- | --- |
| Clock reconciliation and pause semantics | Implemented and Verified | Automated elapsed/paused/delayed/legacy/backward/long-gap cases; browser fully navigated away and returned, 00:15 → 00:20 |
| New/backup/edit plan drafts after refresh | Implemented and Verified | Browser refreshed all three forms and retained edits; save clears draft, original plan status preserved |
| JSON round-trip restore | Implemented and Verified | Actual browser export → file picker → reviewed summary → acknowledged restore; one 3-minute break remained one record with 3 points |
| Storage validation, backup and corruption/denial/quota paths | Implemented and Verified | Automated fixtures; fault UI source inspection only, not browser fault injection |
| Multi-tab change detection and blocking | Implemented and Verified | Browser second tab triggered conflict screen; close/reload restored latest; automated stale-write refusal. Not an atomic multiwriter transaction |
| Export session and retry after failure | Implemented but Unverified | Source exists; browser denied/quota UI not injected |
| Checks and packaging | Implemented and Verified | 36 tests and production build passed; extracted-package result recorded in iteration-02 handoff |
| Physical phones, lockscreen, screen readers | Implemented but Unverified | No device/accessibility matrix completed |
| Accounts, sync, reliable push and market release | Not Implemented | Next-stage work |

See [iteration 02](prototypes/hi-fi/iteration-02.md) for exact implementation, safeguards and remaining limits. One prior valid local snapshot is retained; draft storage is tab-scoped. K02/K03/K06 are improved in this local branch as specified above, not proof of all-platform reliability. Historical first-iteration/V2/V1 sections below are retained.

## Hi-fi iteration 01 — 2026-12-04

| Area | Status | Actual evidence |
| --- | --- | --- |
| Visual system, Home, Study, shared pages/controls | Implemented and Verified | Production build plus browser screenshots/flow walkthrough; 390 × 844 logical frame retained |
| Real-record weekly chart, separate categories | Implemented and Verified | Browser saved a break then corrected its duration to 3; chart/totals showed one break, 3 minutes/points, zero moderate exercise |
| Empty first-run and explicit sample loading | Implemented and Verified | Browser first-run showed no records/plans; existing `initialState(true)` remains for explicit sample loading; sample banner source inspected |
| Exercise original/backup plan | Implemented and Verified | Browser created 18:30 plan with stretching backup; details and Home updated; no extra points |
| Pet illustration and optional control | Implemented and Verified | Browser pet off retained 3 points; on restored illustration |
| JSON export | Partially Implemented | Browser completed download; contents not independently parsed; no restore/import |
| Saved settings/records after refresh | Implemented and Verified | Browser Home refresh retained nickname, saved break, plan and pet |
| Existing model/validation regressions | Implemented and Verified | 22 automated tests passed; production build passed |
| Physical phones, accessibility audit, background timing | Implemented but Unverified | No physical-device matrix, screen-reader audit or background timing test |
| Accounts, cloud sync, real push, release | Not Implemented | Future staged work, not part of iteration 01 |

Full scope and developer verification: [Hi-fi handoff](prototypes/hi-fi/README.md). [Chinese roadmap](docs/hi-fi/product-roadmap-zh.md). A complete pre-edit grayscale source archive is retained at `outputs/MoveMore-LoFiV2-before-hifi.zip`. Prior V1 archive preservation evidence remains below. No participant results or group vote were invented. Historical known issue K02 (fixed-interval timing), K03 draft refresh, K06 storage validation and other production limits remain unless explicitly superseded by older V2 fixes below.

## Current V2 status — 2026-11-20

This section supersedes the historical V1 feature/known-issue status below for the changes listed here. Preserve the V1 evidence as history.

| Area | Status | Current evidence |
| --- | --- | --- |
| A01 / K05 saved-feedback task blocking | Implemented and Verified | Model regression plus browser: saved study break → Progress → a different planned activity opens correctly |
| A02 future actual-record credit | Implemented and Verified | Model guard + exclusion of legacy future records from totals; browser future-date error, valid record saved afterward |
| A03 / part of K03 backup return draft | Implemented and Verified | Browser top Back and bottom Back both retain changed backup text; refresh persistence remains unimplemented |
| A05 / K01 repeated future goals | Implemented and Verified | Model regression and browser simulated Monday: current goal90 retained when following week is scheduled120 |
| A06 past schedules | Implemented and Verified | Shared schedule rules; browser rejects past reschedule date and same-day past time, accepts future date |
| A07 pet stage progress label | Implemented and Verified | Browser shows8/30 earned this stage and22 remaining at38 total points |
| A04 explicit exercise intensity | Implemented and Verified | User approved; model regression and browser: exercise confirmation/manual records require a choice, Light/Moderate credit stays separate |
| Preparation labels and activity-first feedback | Implemented and Verified | User approved; browser verifies explicit preparation, activity summary, light-activity explanation and pet-off feedback without Stage |

- `npm test`: 22 passed. `npm run build`: passed (existing React Router use-client warnings remain non-blocking). Targeted browser checks are in [iteration-01-zh.md](docs/lo-fi-v2/iteration-01-zh.md).
- V1 tracked source snapshot preserved before product edits at the parent workspace's `tmp/SI684-LoFiV1-c22e7a8-before-v2.zip`; it includes original code, lockfile and docs, excluding dependencies and Git metadata.
- No research results or group approvals inferred. Existing unverified phone/accessibility/background-time and shallow-storage-validation limits remain.

## Project summary

### Documentation update — 2026-11-20 (America/New_York)

- Added `docs/lo-fi-v2/user-flow-baseline-zh.md`, a Chinese source-grounded V1 baseline with 14 Mermaid diagrams, stable flow/node/task IDs, unexecuted walkthrough cases, audit references and a future change-log/PR template.
- Added `user-flow-review-zh.html` and `scripts/build-flow-review.py` for a navigable, zoomable view of the same content. The Markdown remains the editable source; the HTML uses a CDN renderer.
- Documentation/render tooling only: `src/`, tests, package files and prototype behavior remain unchanged. This does not mean V2 implementation or participant evaluation has started.
- Browser rendering check: all 14 diagrams loaded; navigation, zoom and source disclosure were checked. This is documentation verification, not a rerun of all product task cases.

Helping University Students Move More During and Beyond Study Time is a SI/HBHE 684 group project for undergraduate/graduate students aged 18+ who study for long periods. It supports short Study Breaks and separate Planned Exercise through (1) Adjustable Study-Break Prompts, (2) Backup Exercise Plans and Rescheduling, and (3) Cumulative Progress Feedback and Optional Virtual Pet.

## How to interpret verification

- **Implemented and Verified:** implementation exists with a relevant passing automated check and/or an explicitly recorded developer browser walkthrough. This does not mean exhaustive coverage or participant evaluation.
- **Implemented but Unverified:** source implementation exists; relevant runtime/device behavior has not been tested.
- **Partially Implemented:** only part of the described behavior is present; see the limitation.
- **Not Implemented:** absent; may be deliberately outside V1 scope.
- **Known Issue:** a concrete defect or discrepancy with evidence is recorded below.

Evidence: **S** = current source inspection; **T** = automated tests rerun for this handoff; **B** = prior local developer browser walkthrough retained in `docs/lo-fi-v1/development-verification.md`; **Z** = fresh extracted-package checks in `docs/lo-fi-v1/handoff-verification.md`. B is historical verification, not a fresh full UI regression in the packaging task. There are no classroom participant findings.

## Completed Work and Current Prototype

15 primary interfaces are functions in `src/App.jsx`; common buttons/cards/dialogs and Context also live there. `Form.jsx`/`validation.js` implement English inline validation. Pure record/date/timer/goal functions are in `model.js`. See the full route map in [information architecture](docs/information-architecture.md).

| ID | Actual interface / component | Status | Evidence and scope |
| --- | --- | --- | --- |
| P01 | Initial Setup / Setup | Implemented and Verified | S, B: explicit pet choice, preferences, save and repeat-visit persistence |
| P02 | Home / Home | Implemented and Verified | S, B: shared totals, pending plan, empty/next-day state |
| P03 | Study Settings / StudySettings | Implemented and Verified | S, B: Save/Cancel; new interval applies after Save |
| P04 | Study Session / Study | Implemented and Verified | S, T, B: start, pause, resume, reminder countdown and session end |
| P05 | Activity Session / Activity | Implemented and Verified | S, T, B: shared study/exercise modes, start/pause/resume/finish/early end |
| P06 | Activity Confirmation / Confirmation | Implemented and Verified | S, T, B: actual record review/edit/save/discard, feedback and return |
| P07 | Exercise Plans / Plans | Implemented and Verified | S, B: grouped status lists and shared goal |
| P08 | Plan Editor / PlanEditor | Implemented and Verified | S, B: new/edit modes, saved and canceled edits |
| P09 | Backup Setup / Backup | Implemented and Verified | S, B: prepared backup saved with plan; draft refresh excluded |
| P10 | Plan Details / PlanDetails | Implemented and Verified | S, B: original/backup/actual summary, reschedule, skip, completion |
| P11 | Progress Overview / Progress | Implemented and Verified | S, T, B: separate statistics and recalculated growth |
| P12 | Activity History / History | Implemented and Verified | S, B: date sorting, category filter, manual entry; no date search |
| P13 | Record Details/Edit / Record | Implemented and Verified | S, T, B: details/edit/manual modes; correction recalculates totals |
| P14 | Virtual Pet / Pet | Implemented and Verified | S, T, B: placeholder, stage, toggle with progress retained |
| P15 | Personal Center / Personal | Implemented and Verified | S, B: profile save/cancel, shared settings, goal/device/help dialogs; K01 applies to repeated future goals |

## Feature status

| Function | Status | Evidence / boundaries |
| --- | --- | --- |
| Flow A including delayed, paused, early-end and confirmed-save branches | Implemented and Verified | S, T, B; in-app simulation only |
| Flow B create/backup/reschedule/skip/actual confirmation | Implemented and Verified | S, T, B; plans alone earn nothing |
| Flow C history/edit/recalculate/pet off/on | Implemented and Verified | S, T, B |
| Records, plan/preference synchronization and growth from unique IDs | Implemented and Verified | S, T, B; no independent-device duplicate detection |
| localStorage persistence and empty/sample reset | Implemented and Verified | S, B; no robust arbitrary-schema migration |
| English required/range/format validation | Implemented and Verified | S, T, B; native browser validation bubbles disabled |
| Logical 390 × 844 frame / fit-to-height desktop preview | Implemented and Verified | S, B; 1280 × 720 preview measured and inspected |
| Responsive CSS on physical phones / actual mobile Safari focus behavior | Implemented but Unverified | CSS and 16px form controls exist; no physical-device/browser matrix |
| Full keyboard/screen-reader accessibility | Implemented but Unverified | Labels, error descriptions and modal focus handling exist; no complete accessibility audit |
| Multiple consecutive future-goal updates | Known Issue | K01; model reproduction in current audit |
| Goal history and reschedule audit history | Partially Implemented | One future goal; first original schedule retained; K01 |
| Source IA's date search / editable default snooze | Partially Implemented | Category filter + date sorting; fixed 5/10 choices |
| Device connection and pet visuals | Partially Implemented | Local explanatory toggle and line icon; no import/decorations |
| Source IA's feedback submission | Not Implemented | Help/About text exists; no submit action |
| Real notifications, detection, sync, accounts, backend, calendar, AI | Not Implemented | Explicitly outside V1 scope |
| Classroom participant testing, walkthrough video artifact | Not Implemented | No participant data or completed video supplied in this project |

## Technical architecture

- JavaScript ES modules, React + React DOM, Vite, React Router DOM, Lucide React; no TypeScript or backend.
- Resolved versions are in `package-lock.json` and [technical architecture](docs/technical-architecture.md); package.json uses compatible version ranges.
- `BrowserRouter` wraps development; production uses `HashRouter` so static-host refresh does not need an SPA fallback. Routes/Navigate/NavLink choose pages. Vite base is set by DEPLOY_BASE_PATH for Pages builds.
- React state and Context own preferences, study, active activity, records, plans and day offset. `planDraft`, current modal and temporary notices are memory-only.
- localStorage key `si684-wireframe-v1`, schema version 1. Stats are derived on render rather than a separate accumulating points counter.
- `npm install` or `npm ci`; `npm run dev`; `npm test`; `npm run build`; `npm run preview`.
- A small vite.config.js now handles repository-base paths. Bundled imports are used; no public folder is needed.

## Known issues and implementation limits

| ID | Issue | Evidence / impact / next action |
| --- | --- | --- |
| K01 | Scheduling another future goal after an earlier scheduled goal has taken effect can revert the current-week goal to the older base goal | Reproduced with `goalFor`: effective scheduled 90 with base 60 → replace future slot → current value becomes 60. Affects goal line, not recorded minutes/points. Fix with agreed effective-date/history model in a separately authorized code task |
| K02 | Browser-tab timing is incremental, not elapsed wall-clock reconciliation | Source timer uses setInterval; background throttling or closing the page freezes/slows time. Prototype limit, not real reminder reliability |
| K03 | New-plan draft is not persisted; header Back from Backup does not commit its local unsaved edits | Source inspection: planDraft is memory-only; explicit in-page Back saves the local draft, header Back only navigates. Refresh loses the draft. No UI repair in packaging scope |
| K04 | Intensity is initially guessed from activity name | Source regex; confirmation allows edits. It can misclassify unfamiliar activity names; no health detection claim. Discuss explicit intensity selection during evaluation |
| K05 | Saved feedback retains an active snapshot until Done/Continue; navigation can leave it pending | Source inspection: startActivity redirects while active exists. This can surprise users starting another task; editing its record elsewhere can leave old feedback text. Prior walkthrough completed normally; unusual navigation combinations are not exhaustively tested |
| K06 | Persisted state validation checks only version and record/plan arrays | Source inspection; malformed same-version storage or multi-tab concurrent writes may cause inconsistent state. No migration or concurrency handling |

Additional limits: no pet unlock ledger, source/device suggestion audit trail, comprehensive date filter, real sync, or physical-device tests. These are not evidence of failed health outcomes. No new scope is implied by this list.

## Open questions

The [decision register](docs/design-decisions.md) separates explicit brief decisions from demo assumptions. Group confirmation is still needed for future intensity entry, target-history semantics, navigation refinements, V2 priorities, later visual design, evaluation protocol and repository licensing/ownership. No group vote is inferred.

## Next steps

1. Review the shared repository and known issues with the group. The owner must enable Pages with GitHub Actions and rerun the workflow before online-demo verification.
2. Run participant tasks using the blank [testing template](docs/lo-fi-v1/testing-notes.md); record observations and distinguish task success from health effectiveness.
3. Recheck known issues and physical phone/browser accessibility before classroom reliance where relevant.
4. Prioritize Lo-fi V2 changes using actual findings and current course requirements; do not preemptively build them.
5. Start Hi-fi only after the group confirms scope and visual direction. Update status, decisions, and changelog after significant work.

## Handoff verification

The maintenance task leaves `src/`, `tests/`, `index.html` and package.json byte-identical to their inspected baseline. Current install/build/test and extracted-ZIP results, package exclusions and archive hashes are recorded in [handoff verification](docs/lo-fi-v1/handoff-verification.md). Historical developer checks remain separate from participant testing.


## Stage organization and Version History

- **Lo-fi V1:** src/ is the current runnable low-fidelity implementation. This ZIP is the complete independent/restorable V1 project snapshot, not a screenshot-only export. Keep stage snapshots before modifying the same src/ for future iterations. The earlier pre-prototypes ZIP is preserved locally under outputs/archive; it is excluded from the new ZIP.
- **2026-11-07 organization update:** prototypes/lo-fi-v1 now holds its README, five actual navigation screenshots, an unfilled feedback template and package verification. README/AGENTS entry paths were updated; existing detailed docs and code remain preserved. Source files, tests, entry HTML and package.json remain unchanged.
- **Design sources:** real DOCX copies are exposed as docs/Problem_Statement.docx, docs/Information_Architecture.docx and docs/Causal_Diagrams.docx. No original Causal_Diagrams.pdf exists in the retained materials, so no PDF substitute was invented. Original filenames/hashes remain in docs/original-documents.
- **Current browser evidence:** on 2026-11-07 normal navigation reached Home, Study, Exercise, Progress and Personal Center and saved actual screenshots. The console error log was empty. These are current navigation/screenshot checks, not a complete re-run of all A/B/C branches or participant sessions. Historical detailed walkthrough evidence remains unchanged.
- **Lo-fi V2:** not started; wait for actual classroom findings and group/course decisions. Stage entry is prototypes/lo-fi-v2/README.md.
- **Hi-fi:** not started; later authorized visual/interaction refinement. Stage entry is prototypes/hi-fi/README.md.
- **Future version control:** after a separately authorized GitHub/Git setup, use reviewed commits and tags such as lofi-v1 and lofi-v2 to preserve stages. No repository, tag, remote upload or deployment was performed here.

The latest organization install/test/build and extracted-package results are in [prototypes/lo-fi-v1/package-verification.md](prototypes/lo-fi-v1/package-verification.md). Existing known issues K01–K06 are retained; no UI, flow or feature fix was included in this organization task. Classroom results remain Not Yet Tested in [feedback.md](prototypes/lo-fi-v1/feedback.md).


## GitHub publication preparation — 2026-11-07

The current user explicitly authorized source/configuration upload to the existing `zhongguohe/Lo-fi-prototype-v1` repository. This supersedes earlier maintenance-only restrictions for this task. The signed-in collaborator Songzbin1 can upload files but cannot manage repository options. The user chose to upload code and configuration first and wait for owner activation of Pages. No new repository, credentials or tag should be created.

Deployment changes are limited to vite.config.js, production HashRouter selection in main.jsx, and a test/build/deploy workflow. No page design, intervention, activity logic or reward rules change. A pre-publication V1 ZIP is preserved locally in outputs/archive.

- Local repository-prefixed production build: passed; 15 tests passed.
- Plain static-server browser preflight: Setup → Home, Study, Exercise, Progress, Personal Center worked at /Lo-fi-prototype-v1/. Refreshing the nested Personal Center hash route restored the correct page. Further checks are recorded in prototypes/lo-fi-v1/github-publication.md.
- **Source upload: Implemented and Verified.** All 61 curated files at commit fcdadfcf6070ce4400d5b2ef4b0c8da79d8a5d38 match the local upload set byte for byte. A fresh copy from the remote tree passed npm ci, all 15 tests, and the repository-prefixed production build.
- **GitHub Actions build: Implemented and Verified.** [Run #1](https://github.com/zhongguohe/Lo-fi-prototype-v1/actions/runs/42413227164) completed the build job successfully. Deploy failed at configure-pages with “Get Pages site failed” / Not Found because Pages is not enabled. No source build failure was observed.
- **Online demo: Implemented but Unverified.** Pending owner Pages enablement, rerun, and real public-URL browser verification. Expected URL alone is not evidence that the site works. Source upload and configuration are complete; owner activation remains external to this task.
- Existing V1 known issues and physical-device/accessibility limits remain. Local preflight and source upload are not participant tests.

### 2026-11-20 — Walkthrough follow-up
New plans now default to today's displayed date and the editor-opening local hour/minute, fixed until edited. Existing drafts retain their values. Past schedules remain rejected at submission. Status: Implemented but Unverified in browser for this default-value change; 22 automated tests and build passed.
