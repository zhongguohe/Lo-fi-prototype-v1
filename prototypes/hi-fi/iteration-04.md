# Hi-fi iteration 04 — simulated account and sync

2026-12-04 (America/Detroit). The user clarified that a complete demonstrable prototype is sufficient and actual service use is unnecessary. This supersedes the proposed next step of real account/cloud implementation. The account, reset-email, password and sync features below are presentation-only. No backend, credentials service, email provider, database or actual upload was added. Existing activity features and browser persistence remain functional.

## Entry and scope

Personal Center → Explore Demo Account (or Manage Demo Account). Guest mode remains available; account sign-in is not required for study, plans, history or progress. All account screens prominently say "Interactive demo · no real account or cloud upload."

| Route | Presentation behavior |
| --- | --- |
| `/account` | Guest/account overview, fixed demo identity, editable demo display name, sync status and explicit sign-out review |
| `/account/signin` | Prefilled read-only fictional email/password, show/hide non-secret demo password, loading, successful entry, selectable failure and retry |
| `/account/signup` | Local display-name form with shared English validation, fixed fictional credentials, simulated loading and account entry |
| `/account/reset` | Mock reset-email preview → local demo link → fixed new-demo-password preview → simulated completion; no real password change or email |
| `/account/sync` | Local activity/plan counts plus manual success/offline/failure scenarios, loading, simulated receipt, retry and reconnect |

`student@movemore.example` and fixed demo password strings are fictional, read-only examples. No real email or password input is requested, persisted, authenticated or transmitted. Display name and mock receipt state persist only in sessionStorage for the tab. They are not a real account, do not partition records, and are not included in main activity-data exports. Signing out keeps all existing local activity data accessible. A new demo sign-in uses the existing local profile nickname as its initial display name; signup can show a chosen demo name.

`accountDemo.js` is a pure state machine; `DemoAccount.jsx` holds the presentation provider and screens. Sync uses a short local timeout. A small fingerprint detects local changes only; it is not encryption, verification or an authentication primitive. A sync started for an older snapshot cannot declare newer changes fully synced. Reload interrupts unfinished mock syncs; sign-out cancels their timers. These controls never award activity credit or change saved records.

## Verification

- 54 automated tests passed (44 prior plus ten demo-state cases). Production build passed.
- New tests cover fictional identity/no stored password, guest restriction, success lifecycle without activity changes, offline/reconnect, failure/success retry, edits during sync, stale completions after sign-out, validated session restore, change markers and display-name validation.
- Chrome developer walkthrough at managed preview: entered guest account screen; signup empty display name produced English required error; completed demo signup; saw loading and Yoyo Demo account overview.
- Sync: saw loading with disabled controls, success receipt, forced failure/error and retry, success after scenario change, offline disabled sync, simulated reconnect, and account session retained after refresh. Counts remained one saved activity/two plans.
- Reset: previewed email with explicit "No email was sent", followed local reset link, saved fixed demo password and saw "No real password has been created or changed."
- Signed out with review; forced failed sign-in; turned failure off and successfully retried. After account interactions, Progress still showed exactly one break, 3 minutes/points and zero moderate exercise. No existing activity was changed.
- Edited demo display name to Yoyo Demo; refresh retained it. Account overview screenshot inspected internally; email wrapping then improved with a break opportunity after `student@`.
- Actual email/network isolation was established by implementation inspection (no fetch/auth/email/network calls in these modules), not a network-trace audit. No real credentials or external account actions were used. Browser behavior is a developer check, not participant usability evidence.

## Limits and current goal

This deliverable is a complete clickable high-fidelity prototype for these account/sync scenarios. It does not provide actual authentication, remote storage, secure account isolation, email delivery, device sync or app-store publication. Real mobile devices, Safari, screen readers and external user testing remain unverified. Existing localStorage and wall-clock limits from iteration02 remain relevant to real activity flows. The user does not currently require these mock features to work against live services.

## Packaging

`outputs/MoveMore-HiFi-Iteration04.zip` includes runnable source, retained documentation and tests. The existing source-only allowlist excludes dependencies, builds, local activity/session data and credentials. CRC/per-file hash checks are run when packaging. Fresh extraction passed `npm ci`, all 54 tests and the production build on 2026-12-04. CRC and per-file SHA-256 checks passed.

[Chinese demo walkthrough](../../docs/hi-fi/demo-walkthrough-zh.md).
