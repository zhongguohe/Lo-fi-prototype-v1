# Updated Goal: A Complete High-Fidelity Prototype for Demonstration

On December 4, 2026, the user confirmed that a working demonstration was sufficient and accepted simulated accounts and sync states. The deliverable changed to a complete set of interfaces and interaction flows for demonstration. Live accounts, email, and cloud storage moved outside that deliverable. The earlier release roadmap remains below as a historical record.

Iteration 04 added simulated sign-in and registration, nickname editing, a password reset email preview, and sync states for loading, success, offline, failure, and retry. All 54 automated tests passed, and a developer walked through the main simulations in a browser. See the [historical demo walkthrough](demo-walkthrough-zh.md).

---

# Move More Roadmap Toward a Product Release

On December 4, 2026, the user described a longer-term goal of developing a release-ready app. This roadmap records what the first iteration delivered and what was still planned at that point.

## Product Scope

Move More supports college and graduate students aged 18 and older who study for long periods. It helps them move briefly during study sessions and make flexible plans for exercise outside study time. Study breaks and moderate-intensity planned exercise are counted separately, and a record counts once the user confirms it. The virtual pet is optional, and taking a day off never deducts points.

## Roadmap and Completion Criteria

| Stage | Planned work | Completion criteria | Status at the first iteration |
| --- | --- | --- | --- |
| 1. High-fidelity foundation | Unify the visual design and build Home, the focus timer, plans, records, a weekly chart driven by saved records, companion illustrations, and data export. | The main flows work. Existing model tests and the build pass, and a developer walks through the flows in a browser. | Complete. See the verification notes. |
| 2. Interaction and local reliability | Shorten setup, recover plan drafts, improve storage validation and migration, handle tab conflicts, reconcile timers using elapsed time, and implement reliable saves, imports, and error states. | Refreshing, backgrounding the app, corrupt storage, repeated actions, and interrupted operations have clear outcomes. Activity earns credit once. | Proposed next. |
| 3. Accounts and cloud data | Choose an account model, isolate each user's data, build a backend and database, handle offline writes and sync conflicts, and support export, deletion, and backup recovery. | Account data is isolated, one account sees consistent data across devices, and backups can be restored. | Pending. |
| 4. Live reminders and device support | Choose mobile web, an installable web app, or a native app. Implement platform-appropriate reminders and permissions. Use device data only where needed. | Tests cover a closed or locked screen, offline use, and denied permissions. The behavior in each condition is documented. | Pending. |
| 5. Small pilot | Observe students completing study breaks, using backup plans, and correcting records. Address reported issues and test readability, keyboard navigation, and screen readers. | The team has evidence from real users, fixes for key issues, and a device test matrix. | Pending. |
| 6. Release preparation | Define data use and retention, account deletion, the privacy notice, security and performance checks, error monitoring, support, and deployment and rollback. | Core actions are reliable, data isolation is verified, recovery is documented, and relevant platform release requirements are confirmed. | Pending. |

## Iteration 02 Progress on December 4, 2026

The app reconciled timers using elapsed time, restored new, backup, and edit drafts after refresh, and validated saved data. It added one prior local checkpoint, a recovery path for damaged data, JSON import review and confirmation, and detection of changes from another tab. All 36 automated tests passed. Browser checks covered draft recovery, timer recovery after navigating away, an export and import round trip, and the multi-tab conflict message.

Atomic concurrent writes, draft recovery across devices, a full version migration strategy, extended background and lock-screen testing on physical devices, and broader failure testing were still pending. Drafts were local to the current tab, and only one checkpoint was kept. These local improvements supported the prototype's existing browser-only data model.

## Recommended Work After Iteration 01

Complete stage 2 first. Browser storage and `setInterval` supported the first walkthrough. A release-ready version would need dependable recovery after refreshes, backgrounding, interrupted drafts, and storage errors. Resolve those failure modes before designing cloud account storage around the same state model.

Break setup into shorter steps, reduce repeated empty states in the exercise list, give the plan editor clear steps and a summary, and document more companion and activity-confirmation states. Use later feedback to guide the changes.

## Iteration 01 Capabilities

The prototype supported creating plans, completing the timer flow, confirming and editing records, seeing weekly trends, toggling the pet, and exporting JSON. First launch started with no activity records. Users could load sample records explicitly.

Accounts, cloud sync, push reminders after closing the page, live device connections, store packages, and monitoring were pending. JSON import and restore arrived in a later iteration. The first high-fidelity build was ready for walkthroughs, with product release criteria still pending.

## Running the Prototype Locally

Use a version of Node.js and npm supported by the project's Vite version. Run the following from the project directory.

```bash
npm ci
npm run dev
```

Open the address printed in the terminal. Complete Initial Setup and begin on **Home**. The **Prototype time controls** disclosure contains shortcuts for demonstration. Activity still requires confirmation. The production build uses hash routing so pages can refresh on a static host.

## Iteration 01 Version

The team developed this iteration on the local branch `codex/hifi-foundation-2026-12-04` and kept both the repository history and a source ZIP from before the changes. This iteration ended locally before publication. Later iterations used the same codebase.

## Iteration 03 Progress on December 4, 2026

Setup moved to three steps for study rhythm, goals and the pet, and final review. Refreshing the current tab restores the draft. Exercise plans gained **Upcoming** and **Past plans** views, with groups for in-progress, overdue, today, and future plans. The editor gained a way to return to drafts, duration shortcuts, and clearer save feedback. Activity History can filter by name, type, and date range. All 44 tests and the build passed. A developer checked the main flows in a browser.

The next proposed work was to define the account and cloud data boundaries and check physical devices and accessibility. Live push reminders, account isolation, and synchronization were still pending.

## Iteration 05 Progress on December 4, 2026

Study, pause, and break-reminder states gained distinct icons and colors. The activity receipt shows separate progress totals and the confirmed activity's contribution. The companion has three growth appearances, interactions, and clearly labeled previews of future looks. A single **Demo** menu in the header brings together presentation shortcuts. Point calculations and the optional companion stayed consistent with earlier stages. All 66 automated checks passed, and a developer checked the main states and safeguards in a browser. The deliverable remained a complete demonstrable prototype.
