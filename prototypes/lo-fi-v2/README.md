# Lo-fi V2 Prototype Record

On November 23, 2026, the user authorized selecting the reviewed grayscale V2 for `main` and the V2 submission. The color edition is preserved on `codex/color-prototype-2026-11-23` at `39dae0d`. See the [branch decision](../../docs/lo-fi-v2/branch-decision-2026-11-23.md). The current `main` runs the later [high-fidelity prototype](../hi-fi/README.md).

At this stage, the shared `src/` directory contained the first user-authorized V2 repairs and used the earlier grayscale design. The repairs came from a developer audit. Classroom participant findings had yet to be supplied.

Start with [First changes and walkthrough](../../docs/lo-fi-v2/iteration-01-zh.md). The first repair batch and three user-approved interaction adjustments were implemented and verified locally. On November 20, the user authorized branch publication and a pull request to `main`. The [owner handoff](../../docs/lo-fi-v2/owner-handoff-zh.md) records the review, walkthrough, and merge steps for that pull request.

Record actual observations, evidence-linked decisions and verification here. The V1 source snapshot was preserved before this iteration; proposed changes remain separate from approved implementation.

Existing planning notes are retained in [docs/lo-fi-v2](../../docs/lo-fi-v2/README.md). [Project status](../../PROJECT_STATUS.md) is the overall source of progress and issues.

On November 20, 2026, the team added the [V1 flow baseline and walkthrough checklist](../../docs/lo-fi-v2/user-flow-baseline-zh.md) for reviewing V2 changes. The [visual diagram review](../../docs/lo-fi-v2/user-flow-review-zh.html) has navigation and zoom. The baseline records V1 behavior and the checklist records planned checks.

2026-11-20 walkthrough follow-up: new plan time defaults to the local hour/minute when the editor opens (fixed until edited); draft values are preserved. Past schedules remain blocked at save. 22 tests and build passed; this default-value change has not been rechecked in browser.
