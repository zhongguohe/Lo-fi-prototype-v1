# Iteration 05 Demo Controls and Core Experience

This walkthrough records the December 4, 2026 build. After completing Initial Setup, open the **Demo** menu beside the brand name in the header.

1. Select **Preview Break Reminder** and then **Prepare Break** to see the new break preparation screen.
2. Select **Start Activity**. Open **Demo** again and select **Advance Activity by 1 Minute**. This advances the timer. Activity is recorded only when you save it.
3. Select **Finish Activity**, confirm the actual duration and intensity, and select **Save Activity**. The receipt shows points earned and separate totals for study breaks and exercise. You can then resume studying or open **Progress**.
4. In **Progress**, select **View Virtual Pet**. Try **Say hello** and **Quiet moment** to see the companion's reactions. You can preview three looks. Looks for later stages are marked **Preview only** and unlock when you reach the corresponding stage.
5. Use **Demo → Companion Looks** or **Sync Scenarios** to open the companion or the simulated sync screen in this historical build. While an activity is unfinished, the menu disables the shortcut to start another break.

Timer shortcuts, companion interactions, and appearance previews award no points. Study breaks and planned exercise are tracked separately. Confirm the activity you actually completed. Inputs used in a demo represent test data.

---

# Iteration 04 Account and Sync Walkthrough

Iteration 04, December 4, 2026. Account, email, password reset, and sync interactions were labeled local simulations for classroom and product demonstrations. The public prototype retired these screens on December 9, 2026.

1. Open the iteration 04 prototype and complete Initial Setup. If setup is already complete, the app opens **Home**.
2. Select the avatar in the upper right to open **Personal Center**, then select **Explore Demo Account**.
3. Select **Create Demo Account**, enter a demo nickname, and create the account. The email address and password use fixed demo values.
4. On the account overview, use **Edit Demo Name** to update the demo nickname. Activity records and local profile settings stay as they were.
5. Select **Open Sync Preview**, keep the default **Success** scenario, and select **Run Demo Sync**. The loading state ends with **Demo sync complete**. The displayed activity and plan counts come from the current browser. Cloud sync is simulated.
6. Select **Failure** and run sync to show the error and **Retry Demo Sync**. Switch back to **Success** and run it again to demonstrate recovery.
7. Select **Offline**, then select **Simulate Reconnecting**. This changes the displayed scenario while the computer stays connected.
8. Return to the account screen, select **Preview Password Reset**, and choose **Preview Reset Email**. In the simulated email, select **Preview Reset Link** to preview setting a new demo password. The completion message explains that no real password was changed.
9. Select **Sign Out** and confirm. Saved plans, activity records, and points remain available. Choose **Continue as Guest** to return to the prototype.
10. On the sign-in screen, use **Presentation controls** to enable the failure scenario. Disable it and retry to show a successful sign-in.

To run the archived source on a computer, extract the source package, open the project directory, and run `npm ci` followed by `npm run dev`. Open the address printed in the terminal. The study timer, exercise plans, activity confirmation, record editing, and local import and export are interactive.
