# Branch Decision for the Grayscale V2 and Color Edition

On November 23, 2026, the user reported that the group had chosen the reviewed grayscale V2 for submission. The user asked to keep the updated color edition on its own branch and use the grayscale V1-to-V2 progression on `main`.

| Location | Purpose |
| --- | --- |
| `main` | Shared code for the assignment, using the reviewed grayscale V2. |
| `Valen_branch` and PR #1 | Source of the grayscale V2 changes and the conflict resolution for the merge to `main`. |
| `codex/color-prototype-2026-11-23` | Complete color Prototype 2 at commit `39dae0d`, available for independent design work or a later pull request. |

The color branch was pushed and verified before the pull request conflicts were resolved. The grayscale source code, styles, dependencies, tests, and workflow matched the previously reviewed commit `457e138`. This branch decision is the documentation added at that point. The color edition's offline HTML, builder, styles, and dedicated features are available on its branch.

A regular merge preserved both histories. The `main` history includes the earlier color iteration and the decision to restore the grayscale runnable prototype.

Draft recovery after refresh, elapsed-time handling in the background, full accessibility checks, and testing on physical phones were still pending. The group remained responsible for recording the video, submitting it in Canvas, and confirming the receipt.

All 22 automated tests, the production build, and `git diff --check` passed. The source, tests, dependencies, entry point, workflow, and scripts matched `457e138`. This branch decision added no features. Browser verification for the grayscale interactions comes from the earlier documented checks and carries the same limits.
