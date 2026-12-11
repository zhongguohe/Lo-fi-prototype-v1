# Move More — SI 684 high-fidelity prototype

[Open the interactive prototype](https://zhongguohe.github.io/Lo-fi-prototype-v1/). The previously shared `/hifi/` link opens the same app. This is a course prototype. No sign-in is needed, and activity data stays in the browser.

The current `main` branch is the high-fidelity version. The notes below document earlier iterations and branch decisions.

---

# Preview layouts — December 4, 2026

Desktop opens in centered **App view**. Use the buttons below the phone to switch to **Presentation**, which retains the brand introduction. Switching preserves the current screen, drafts and timers; refreshing returns to App view. At phone widths (450px and below), the app fills the viewport and outer controls/branding are hidden. On narrower tablet windows the introduction is hidden to preserve room for the app.

---

# Hi-fi review branch — December 4, 2026

Iteration05 source is uploaded to [`codex/hifi-foundation-2026-12-04`](https://github.com/zhongguohe/Lo-fi-prototype-v1/tree/codex/hifi-foundation-2026-12-04) for classmates to review. The uploaded source tree was verified byte-for-byte against the local iteration05. At that point, main retained grayscale V2 and this branch was source-only. That historical setup has since been replaced by the current high-fidelity deployment.

To run this version with Node.js 20.19+ or a compatible newer version:

```bash
git clone --branch codex/hifi-foundation-2026-12-04 --single-branch https://github.com/zhongguohe/Lo-fi-prototype-v1.git
cd Lo-fi-prototype-v1
npm ci
npm run dev
```

Open the Local URL printed in Terminal. For a walkthrough, use [Demo walkthrough](docs/hi-fi/demo-walkthrough-zh.md). Start empty or explicitly load sample data; header **Demo** controls shorten timer demonstrations. Accounts and sync are labeled simulations. Saved activity stays in each browser.

---

# Move More — High-fidelity interactive prototype, iteration05

**Current 2026-12-04:** Clearer focus/paused/break/reminder states; new movement timer scene; detailed saved-activity receipt; three earned companion looks with greeting/quiet interactions and labeled previews; unified guarded **Demo** controls in the app header. Existing planning, local persistence and simulated account features remain.

Run `npm ci`, then `npm run dev`. [Current changes and 66-test/browser verification](prototypes/hi-fi/iteration-05.md). [Demo walkthrough](docs/hi-fi/demo-walkthrough-zh.md). Activity contributes only after confirmation; pet previews/interactions and timer shortcuts never add points. Real account/cloud operation is not required for this user-approved prototype. No GitHub push or release.

Earlier stage notes below remain as history.

---

# Move More — High-fidelity interactive prototype, iteration04

**Current scope (2026-12-04):** The user clarified that a complete demonstrable prototype is sufficient; real account/cloud operation is unnecessary. Added simulated sign-in/signup, editable demo name, password-reset/email preview and success/loading/offline/error/retry sync states. No live credentials, network upload or account isolation. The existing study/planning/history/local-data features remain functional.

Run `npm ci`, then `npm run dev`. Personal Center → Explore Demo Account. [Historical demo walkthrough](docs/hi-fi/demo-walkthrough-zh.md). [Implementation, 54 tests, browser verification and limits](prototypes/hi-fi/iteration-04.md). No GitHub push, public deployment or app-store release.

Older stage descriptions below are retained as history.

---

# Move More — High-fidelity iteration 03

**Current 2026-12-04:** Three-step setup with same-tab refresh recovery; grouped upcoming/past exercise plans and draft continuation; clearer planning feedback; activity search and date/category filters. Original category/confirmation/pet rules and iteration02 reliability remain. Run `npm ci` then `npm run dev`. [Current behavior, tests and limits](prototypes/hi-fi/iteration-03.md).

44 automated tests and the production build pass. Source remains local on the dedicated Hi-fi branch; no account/backend/cloud notifications or public release. Earlier README sections below are retained stage history.

---

# Move More — High-fidelity iteration 02

**Current as of 2026-12-04:** The second local iteration adds elapsed-time timer recovery, refresh-safe plan drafts, validated storage with recovery/checkpoints, JSON import review and conflict detection between tabs. First-iteration visuals remain. Run `npm ci`, then `npm run dev`; see [iteration-02 implementation and checks](prototypes/hi-fi/iteration-02.md).

Use one tab for editing. Drafts survive refresh in that tab; saved plans/records persist on this browser. Export backups from Personal Center. Accounts, cloud sync, real push and a public release remain future work. Historical sections below remain as version evidence.

---

# Move More — High-fidelity iteration 01

**Current as of 2026-12-04:** The user requested a step-by-step upgrade from the grayscale V2 toward a market-ready product. The runnable `src/` now implements the first Hi-fi iteration on local branch `codex/hifi-foundation-2026-12-04`. Start with `npm ci` then `npm run dev`. No cloud account, real push delivery, GitHub push or public release is included in this iteration.

See [Hi-fi implementation and verification](prototypes/hi-fi/README.md), [the product roadmap](docs/hi-fi/product-roadmap-zh.md), and [project status](PROJECT_STATUS.md). The historical README below describes the retained grayscale baseline; its stage statements do not describe the current local Hi-fi branch.

---

# SI684 Health Technology — Grayscale Lo-fi V2

## Current version decision — 2026-11-23

The group selected reviewed grayscale V2 for the V2 submission. Main follows the grayscale V1 → V2 progression. The color edition is preserved intact at [`codex/color-prototype-2026-11-23`](https://github.com/zhongguohe/Lo-fi-prototype-v1/tree/codex/color-prototype-2026-11-23), commit `39dae0d42e37f25152d216bc13f835bc0ec1498a`. No Canvas submission is claimed. See [branch decision](docs/lo-fi-v2/branch-decision-2026-11-23.md). Earlier local-iteration/publication notes below are historical.

**Helping University Students Move More During and Beyond Study Time**  
**Course:** SI/HBHE 684 — Prototyping and Evaluation of Consumer Health Technologies

A group design project for undergraduate and graduate students aged 18+ who study for long periods. We explore how to interrupt prolonged sitting with short **Study Breaks**, and how to arrange and complete **Planned Exercise** outside study. These behaviors remain separate in the records and progress statistics.

## Core features and current stage

1. **Adjustable Study-Break Prompts:** settings, study timer, reminder delay/pause/resume, activity confirmation.
2. **Backup Exercise Plans and Rescheduling:** original plan plus backup; use backup, choose a new time or skip; confirm actual movement before credit.
3. **Cumulative Progress Feedback and Optional Virtual Pet:** classified totals, editable history/manual records and optional pet without missed-day punishment.

Current stage: **Lo-fi Prototype V2 — local iteration in progress on Valen_branch**. The first batch repairs confirmed V1 interaction and data issues while retaining the grayscale mobile wireframe. Fifteen interfaces connect Home, Study, Exercise, Progress and header-entry Personal Center. Classroom participant findings and the V2 walkthrough video have not been supplied. See [V2 changes and walkthrough](docs/lo-fi-v2/iteration-01-zh.md); V1 source materials remain preserved.

## Open the interactive prototype

Install Node.js 20.19+ or a supported newer version compatible with Vite, and npm. In this project's root folder, run:

```bash
npm install
npm run dev
```

Open the Local URL printed by the terminal (usually `http://localhost:5173`) and keep the terminal running. **Double-clicking index.html does not run this React app.** A localhost URL reaches only your own computer; other group members must run their downloaded/cloned copy until the repository owner enables the prepared GitHub Pages deployment.

```bash
npm test
npm run build
npm run preview
```

For a clean checkout, `npm ci` uses the included lockfile. No .env, API key, account or backend is required. Downloads from the npm registry are needed to install dependencies.

## Where to look

| Material | Location |
| --- | --- |
| Current runnable code | [src/](src/) — one shared React/Vite/JavaScript application |
| V1 goals, flows, actual screenshots and blank feedback | [prototypes/lo-fi-v1/](prototypes/lo-fi-v1/README.md) |
| Current V2 iteration | [prototypes/lo-fi-v2/](prototypes/lo-fi-v2/README.md) — changes, verification and pending decisions |
| Future Hi-fi | [prototypes/hi-fi/](prototypes/hi-fi/README.md) — not started |
| Design sources | [docs/README.md](docs/README.md) — real DOCX files; original causal PDF unavailable |
| Progress / issues / version preservation | [PROJECT_STATUS.md](PROJECT_STATUS.md) |
| New Codex task instructions | [AGENTS.md](AGENTS.md) |
| Detailed IA / flows / decisions | [IA](docs/information-architecture.md), [flows](docs/user-flows.md), [decisions](docs/design-decisions.md) |

## Project structure

```text
SI684-Health-Technology/
├── README.md, AGENTS.md, PROJECT_STATUS.md, CHANGELOG.md
├── docs/                  # Design sources and retained detailed records
│   ├── Problem_Statement.docx
│   ├── Information_Architecture.docx
│   └── Causal_Diagrams.docx  # No original PDF supplied
├── prototypes/
│   ├── lo-fi-v1/          # README, screenshots, feedback, package checks
│   ├── lo-fi-v2/README.md
│   └── hi-fi/README.md
├── src/                   # Existing pages, Context, model, Form, styles, entry
├── tests/
├── scripts/
├── package.json, package-lock.json, index.html
└── .gitignore
```

Vite uses vite.config.js to support a repository-specific deployment base path. No public assets are required. Existing docs stage archives remain available; prototypes is the concise stage/artifact entry and does not duplicate src.

## Limits and preservation

English grayscale mobile wireframe; logical 390 × 844 canvas, proportional desktop preview, responsive phone CSS. Timers, in-app reminders, device toggle, sample data and pet visuals are demonstrations. Records are self-reported and stored only in each browser's localStorage. There is no real push/sensing/sync, login, backend, AI. Pages is prepared but awaits owner setup and verification. Pet-off preserves saved records.

The first V2 batch repairs effective future-goal replacement, saved-feedback navigation, future-record credit, backup-step return behavior and schedule validation. Unsaved plan drafts remain memory-only, and initial intensity guessing awaits an interaction decision. Physical phones, full accessibility and background timing remain unverified. See PROJECT_STATUS and the V2 iteration record; developer checks do not establish health effectiveness.

The complete `SI684-Health-Technology-LoFiV1.zip` is a restorable V1 source snapshot. Keep it before editing the shared src for later stages. Once Git is set up separately, reviewed commits and tags such as `lofi-v1` / `lofi-v2` can preserve versions; the repository already belongs to the group; this publication task uploads source/configuration without creating a new repository or tag. Pages activation remains an owner action. Group members can clone/download, install and run the same commands above. Uploading source alone will not publish a clickable app.

To regenerate the source-only archive with Python 3: `python3 scripts/package-project.py`. It writes to outputs/, includes docs and prototypes with a hash manifest, and excludes dependencies/builds/Git metadata/work/environment secrets. Keep participant-sensitive raw data outside the distributable project.


## Shared GitHub repository and browser demo

Group repository: [zhongguohe/Lo-fi-prototype-v1](https://github.com/zhongguohe/Lo-fi-prototype-v1). The user authorized uploading the code and Pages configuration, then waiting for the owner to activate Pages. **An online demo has not yet been verified.**

Owner: Settings → Pages → Source → GitHub Actions, then run the Pages workflow on main. The expected address after successful deployment is `https://zhongguohe.github.io/Lo-fi-prototype-v1/`; do not treat it as available before the workflow and a real browser check succeed. Details are in [github-pages.md](docs/github-pages.md).

Production uses hash routes, e.g. `#/progress`, to make refresh work on static hosting. Development keeps the original routes. Each person's local records are independent; opening the website does not synchronize group data.
