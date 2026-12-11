# Browser-local public prototype — 2026-12-10

Setup identifies Move More as an SI 684 student project and asks for movement preferences. The simulated device connection has been retired. Personal Center offers optional display customization, local JSON backups, and classroom demo controls. See [project status](../../PROJECT_STATUS.md) for verification.

# Registration-free public demo — 2026-12-09

The course demo continues to feature study, exercise planning, progress, and the optional companion. The simulated account, credential, password-reset, mock email, and sync interfaces are no longer part of the runnable app. The earlier iteration descriptions below are retained as stage history.

---

# Current iteration05 — core experience and presentation

[Study/break states, receipts, companion and Demo panel](iteration-05.md). The current scope remains a high-fidelity interactive prototype; previous local data/account simulation work remains. Older stage notes follow.

---

# Current iteration04 — interactive demo scope

[Account and sync simulation: implementation/verification](iteration-04.md). The user does not need these features connected to real services. Prior activity UI and browser persistence remain functional. [Demo walkthrough](../../docs/hi-fi/demo-walkthrough-zh.md).

---

# Current Hi-fi iteration 03

[Read iteration03 implementation and verification](iteration-03.md). Three-step setup, clearer plan lifecycle views and searchable activity history are now implemented. Prior iteration02 local reliability remains. Earlier sections are historical.

---

# Hi-fi — current iteration 02

The user requested continuing on 2026-12-04. Current code includes the first-iteration visuals plus local reliability, draft recovery, validated JSON import/backup and multi-tab conflict detection. Read [iteration-02.md](iteration-02.md) for current behavior and verification; the iteration-01 account below is historical.

---

# Hi-fi iteration 01 — 2026-12-04

The user explicitly requested moving the current grayscale implementation toward a high-fidelity, ultimately market-ready app. This authorizes the first visual/interaction iteration; no group vote or participant findings are inferred. Shared `src/` is now the runnable Hi-fi implementation on local branch `codex/hifi-foundation-2026-12-04`. The original remote main is the historical grayscale baseline.

## Implemented

- Forest-green / lime / peach visual tokens, shared cards, buttons, form controls, switches, dialogs and navigation; mobile 390 × 844 logical canvas retained, with a branded desktop preview surround.
- Task-first Home: study entry, separate daily study-break / weekly moderate exercise totals, next plan, optional companion preview.
- Study elapsed timer inside a countdown-progress ring; all existing start, pause, reminder and end controls retained.
- Progress weekly bars derive solely from eligible stored records, with separate series for study-break minutes and moderate planned exercise minutes. Accessible daily numeric description; Monday–Sunday; excludes future records.
- Optional illustrated cat companion; original cumulative points, stages, pet-off behavior and no-punishment rule retained.
- New browsers start empty. Sample loading is explicit in Setup or Personal Center; a visible sample-data banner appears when original sample IDs remain.
- Personal Center JSON export downloads plans, records, preferences and current local state. Export does not provide restore/import or cloud backup.
- Shared keyboard focus styles, American English errors and reduced-motion preference retained/supported. Physical-device accessibility remains unverified.

## Visual system

| Token | Value / purpose |
| --- | --- |
| Primary | #174D43 forest green |
| Accent | #D9F88B lime, primary Home action |
| Text | #203D35 |
| Secondary text | #63756C |
| Canvas | #FAFBF7 |
| Peach | #FAE8DA |
| Card radius | 20px; controls 12–14px |
| Type | system sans; body 16px; forms 16px; metadata 11–13px |
| Icons / artwork | existing Lucide; original in-repository SVG movement/cat illustrations, no external image dependency |

The light colors are primarily backgrounds; essential text remains dark. Full contrast and assistive-technology audits are pending, so no accessibility certification is claimed.

## Developer verification — 2026-12-04

- `npm test`: 22 / 22 passing; `npm run build`: successful.
- A fresh archive extraction passed `npm ci`, all 22 tests and the production build; archive CRC and per-file SHA-256 checks passed. Dependencies/builds are excluded from the source ZIP.
- Browser: Chrome via managed Sites preview at the returned local preview URL. Fresh setup showed no records/plans; selected pet on, saved nickname and preferences; Home rendered.
- Study → Start → labeled simulated reminder → Prepare Break → Start Activity → labeled timer advance → Finish → Save Activity → Progress. One 1.1-minute study break appeared and moderate exercise stayed zero.
- Edited that record to 3 minutes: one break and 3 total points, with Friday chart updating to 3 and moderate exercise remaining zero.
- Exercise → Create → future time 18:30 → backup → Save; original and backup appeared in details and next plan on Home. Planning alone added no exercise minutes or points.
- Pet off displayed 3 retained points; turned it on again. JSON export generated a completed browser download event. Its file contents have not been independently parsed.
- Refreshed Home: nickname, one saved break, planned activity and pet preference persisted.
- Visual screenshots inspected for Home, Setup and Study. These were internal QA captures, not user artifacts. Browser error output contained extension-origin metadata errors; no app-origin error was observed in that returned sample. This is not a full console audit.
- Still unverified: physical phones, Safari, screen readers, keyboard-only full flows, closed/background timer accuracy, production/public hosting, multi-device behavior, participant usability and health outcomes. Existing fixed-interval timers are unchanged.

## Preservation and handoff

Before editing shared source, generated a complete allowlisted source archive from the original checkout, retained locally as `outputs/MoveMore-LoFiV2-before-hifi.zip`. Historical V1 source archive evidence is recorded in PROJECT_STATUS; original documents and prior stage folders remain unchanged. Run `python3 scripts/package-project.py` to create `outputs/MoveMore-HiFi-Iteration01.zip`, excluding dependencies, build outputs, local runtime data and Git metadata.

See [the staged roadmap](../../docs/hi-fi/product-roadmap-zh.md) for further work. This is a working first Hi-fi iteration, not a released or market-ready product.
