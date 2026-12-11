# Lo-fi V2 Pull Request Handoff

This pull request brings the grayscale V2 changes from `Valen_branch` into `main`. It gives teammates a place to review the changes before they are merged into the shared version.

## Review and Merge

1. Open the pull request. In **Conversation**, read the change summary, test results, and limitations. In **Files changed**, review the diff. You can share the pull request link with your own agent for another review.
2. Run `Valen_branch` and walk through the user tasks before merging. If you already have a local checkout, save any uncommitted work first. For a fresh checkout, run `git clone https://github.com/zhongguohe/Lo-fi-prototype-v1.git` and open the project directory.

   ```bash
   git fetch origin
   git switch Valen_branch
   git pull --ff-only origin Valen_branch
   npm ci
   npm test
   npm run build
   npm run dev
   ```

   Open the **Local** address printed in your terminal. A localhost address points to the computer running the development server.

3. Follow the [iteration changes and walkthrough](iteration-01-zh.md). Prioritize saving a completed study break, completing a planned workout and a backup with an explicit **Light** or **Moderate** intensity, starting a new task after saving, preserving the backup fields with both **Back** controls, and rejecting past plan times and future dates for completed activities. Use **Prototype time controls** to advance timers. With Vite running, open `/docs/lo-fi-v2/user-flow-review-zh.html` to see three V2 diagrams followed by 14 historical V1 diagrams.
4. Report issues in **Conversation** with the steps, actual result, and expected result. Attach a screenshot if it helps. The teammate fixing the issue can push to `Valen_branch` to update this pull request. Coordinate before editing the same branch so that everyone's working changes are preserved.
5. When review and the walkthrough are complete, verify that the destination is `main` and the source is `Valen_branch`. If GitHub reports a conflict, have the teammate responsible for the code resolve it. Once the group agrees to merge, select **Merge pull request** or **Squash and merge**, then confirm. **Close pull request** closes the request without merging. The branch can be kept for reference.
6. After merging, save your local changes, run `git switch main`, and update with `git pull --ff-only origin main`. Record the assignment video from the shared merged version.

## Online Preview and Submission

At the time of this handoff, the Actions workflow ran on pushes to `main` or on manual dispatch. The pull request did not generate an independent preview or check run. After merging, check the test, build, and deployment results in **Actions**. If Pages still needs to be enabled, the repository owner can open **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source, and rerun the workflow. Verify the address shown in GitHub once deployment succeeds.

Merging the pull request, publishing the site, and submitting the assignment in Canvas are separate steps. The group still needs to record and submit the video in Canvas.

## Verification

All 22 automated tests and the production build passed before publication. A developer checked the main flows affected by the changes in a browser. The user subsequently confirmed the rest of the work. The last change, defaulting the plan time to the moment the editor opens, passed the tests and build and remains without a dedicated browser check. Participant findings, testing on physical phones, a full accessibility review, and real elapsed-time testing in the background were still pending.
