# Lo-fi V2 Collaboration Guide and V1 User Flow Baseline

Baseline for November 20, 2026, on `Valen_branch` at product commit `c22e7a8`. This guide records how V1 behaved before the proposed V2 fixes. It documents the prototype as it existed then and includes no new features or participant research.

## Collaboration and Review

The team uses the existing V1 prototype in the shared repository to prepare the Lo-fi V2 assignment on `Valen_branch`. After the work is committed to the branch, teammates review the changes and walk through user tasks before merging according to the group's agreement.

The teammates responsible for review and their agents inspect the code. During the walkthrough, check that flows are coherent, actions produce the expected outcomes, and activity records agree with progress totals. First check tasks affected by the changes, then complete one study break and one planned exercise from beginning to end. The 61 detailed cases support further investigation.

The diagrams describe V1 before the changes. The task table lists expected outcomes, including some affected by known issues. The V2 change notes will identify the implemented changes and the tasks to recheck.

## Primary Walkthrough Tasks

Get the latest code from `Valen_branch`, run the site locally, and confirm the branch and commit. Use sample data or create test records. Before using reset, make sure the local test data can be cleared. Teammates can ask their agents to prepare their own environments.

| User task | Steps | Expected result |
|---|---|---|
| 1. Complete Initial Setup | Set study and exercise preferences, decide whether to show the pet, then select Save & Continue. | Home opens. The preferences are saved when the site reopens. |
| 2. Complete a study break | Home → Study → Start Studying. Expand Prototype time controls → Simulate Next Reminder → Start Break → Start Activity → Finish Activity → Save Activity. | The reminder, activity, and confirmation screens follow in order. The break is counted after it is saved. |
| 3. Delay a break reminder | When the reminder appears, select Remind Later and choose 5 or 10 minutes. | Study opens with the new reminder time. Delaying a reminder earns no activity credit. |
| 4. Pause and resume | Try Pause Study and Resume Study, then Pause Reminders and Resume Reminders. | Pausing study stops the study timer. Pausing reminders alone keeps the study timer running. |
| 5. Create an exercise plan | Exercise → Create Exercise Plan → enter the activity and schedule → Next → enter a backup activity → Save Plan. | The plan appears in the list. Creating it adds no exercise minutes. |
| 6. Go back to edit a backup | Enter a backup, go back, then select Next. Test both the header and in-page Back buttons. | Both Back controls preserve the entered values. |
| 7. Handle a disrupted exercise plan | From Plan Details, select I Can't Do This Now. Try Use Backup, Reschedule, and canceling or confirming Skip. | The backup can be started. Rescheduling updates the time. Skipping preserves past progress and earns no completion credit. |
| 8. Complete two different activities in succession | Save Activity → View Progress → open and start another exercise. | The app opens the new activity without returning to the earlier activity's saved screen. |
| 9. Correct an activity record | Progress → View Activity History → open a record → Edit → change the duration → Save. Also try canceling the edit. | Totals reflect the corrected record once. Cancel preserves the original. |
| 10. Check date limits | Enter a future date for a completed activity. Try a past time when rescheduling exercise. | Future activity earns no completion credit. Past plan times show a clear warning or are blocked. |
| 11. Review progress and toggle the pet | Review both activity totals. Turn off the pet on its page, then turn it back on. | The activity totals are separate and understandable. The pet setting leaves records and cumulative progress intact. |
| 12. Change a goal and check navigation | Adjust the weekly goal and verify when it takes effect. Check Back, Cancel, and navigation between pages. | The goal takes effect at the selected time. Navigation works, draft values behave as expected, and results remain consistent. |

Focus on this iteration's changes and include a complete walkthrough of each core flow. Simulated time can shorten the wait during testing. Simulating time checks the interaction without providing evidence of real activity.

## Issue Report Format

Include the user task, the steps taken, the actual result, and the expected result. Add a screenshot when it helps someone reproduce the issue.

```text
User task — Start another exercise after saving a study break.
Steps — Save Activity → View Progress → Exercise → Plan Details → Start Activity.
Actual result — The previous activity's saved screen opens.
Expected result — The selected exercise opens.
Screenshot and notes —
```

## Change Description Format

Describe the original issue, the new behavior, and how to recheck it. This example describes a proposed fix at the baseline stage.

```text
Change — Fix the saved activity that blocks the next activity.
Before — After saving and viewing progress, starting exercise opens the previous saved screen.
After — The new exercise opens. The previous record is preserved and counts once.
Recheck — Save a break → view progress → open an exercise plan → start the exercise.
Verification status — Implementation and verification pending.
```

Use the full diagrams to check behavior and locate changes. The flow IDs and detailed cases help track changes and investigate issues. See `agent-review-notes-en.md` for the technical handoff.

## How to Read the Diagrams

- Start with F00–F01 for entry points, continue to F02–F07 for study and exercise, and use F08–F13 for feedback, settings, and error handling.
- Each node has a stable ID such as `F05-08`. Keep existing IDs when making changes and assign new IDs to new branches.
- A box represents a screen, action, or state. A diamond represents a decision. A double box links to another flow. Red nodes labeled **Issue** mark known defects in the baseline.
- The diagrams are organized around actions and state changes. Screen fields are listed in the notes. Other flows reuse the shared activity, confirmation, and validation diagrams.
- Sources include `src/App.jsx`, `src/model.js`, `src/Form.jsx`, `src/validation.js`, and the project documentation. The November 18 audit reproductions are identified separately. The other branches were checked in the source and await a full browser walkthrough.
- Button labels follow the English interface. `P01–P15` are screen IDs, `Fxx` are flow IDs, and `Txx.yy` are walkthrough case IDs.

## F00 — First Visit, Initialization, and Setup

This flow starts when a user opens the site for the first time or confirms a reset. It saves preferences and opens Home. V1 has no registration, sign-in, or live device authorization.

```mermaid
flowchart TD
  f00a["F00-01 Open the site"] --> f00b{"F00-02 Can the local data be read and does it have the version 1 structure?"}
  f00b -->|"Yes"| f00c["F00-03 Restore preferences, plans, records, and study and activity state"]
  f00b -->|"No or read failure"| f00d["F00-04 Load the default sample data with setup incomplete"]
  f00c --> f00e{"F00-05 Is Initial Setup complete?"}
  f00d --> f00e
  f00e -->|"Yes"| f00h[["F00-08 Open Home or the current valid route. See F01."]]
  f00e -->|"No"| f00f["F00-06 P01 Set the study interval, break length, activity, weekly goal, and pet preference"]
  f00f --> f00g[["F00-07 Save & Continue. Validate in F13."]]
  f00g -->|"Valid"| f00i["F00-09 Save preferences and the initial reminder countdown with zero activity credit"]
  f00i --> f00h
  f00g -->|"Invalid"| f00f
```

Study interval is 1–180 minutes. Break duration is 1–60 minutes. Choose **Short walk**, **Stretching**, **Walk to get water**, or **Gentle movement**. The weekly goal is 1–3,000 minutes. Choose **Yes** or **No** for the pet. The prototype defaults are 45 study minutes, a 3-minute break, and a 60-minute weekly goal. Sample data includes one 3-minute break, 20 minutes of moderate exercise, and one pending plan. **Empty Reset** starts without those samples. Visiting `/setup` directly still opens the form and requires a new pet choice.

## F01 — Home and Global Navigation

```mermaid
flowchart TD
  f01a["F01-01 P02 Home"] --> f01b["F01-02 View today's study breaks, this week's exercise, and cumulative points"]
  f01a --> f01c{"F01-03 Is there an activity to resume?"}
  f01c -->|"Yes, ready/running/paused"| f01d[["F01-04 Return to Activity. Go to F04."]]
  f01c -->|"Yes, pending/saved"| f01e[["F01-05 Return to confirmation or the saved screen. Go to F05."]]
  f01c -->|"No"| f01f["F01-06 Hide the return-to-activity card"]
  f01a --> f01g[["F01-07 Start Studying or View Study Session. Go to F02."]]
  f01a --> f01h{"F01-08 Is there a pending exercise plan?"}
  f01h -->|"Yes"| f01i[["F01-09 View Exercise Plan. Go to F07."]]
  f01h -->|"No"| f01j[["F01-10 Create Exercise Plan. Go to F06."]]
  f01a --> f01k[["F01-11 View Progress. Go to F08."]]
  f01a --> f01l[["F01-12 Select the header avatar to open Personal Center. Go to F10."]]
  f01a --> f01m["F01-13 Bottom navigation for Home, Study, Exercise, and Progress"]
  f01m --> f01g
  f01m --> f01n[["F01-14 Open the Exercise plan list. Go to F07."]]
  f01m --> f01k
```

On V1 Home, **Start Studying** opens Study. Select **Start Studying** there to start the timer. Pending plans are ordered by date and time and include **Planned**, **Rescheduled**, and **In Progress**. V1 has no separate overdue group. With no records today, Home shows an empty state or explains that earlier progress is saved. Setup, Activity, and Confirmation hide the bottom navigation. The avatar on Activity follows the leave-activity flow in F12.

## F02 — Study Settings, Starting, Pausing, Resuming, and Ending

```mermaid
flowchart TD
  f02a["F02-01 P04 Study"] --> f02b{"F02-02 What is the current study state?"}
  f02b -->|"idle"| f02c["F02-03 Start Studying. Begin study and set a new reminder interval."]
  f02b -->|"studying"| f02d["F02-04 Pause Study. Freeze both the study timer and reminder countdown."]
  f02d --> f02e["F02-05 Resume Study. Continue both timers."]
  f02b -->|"paused"| f02e
  f02b -->|"on-break"| f02f[["F02-06 Return to Break. Use the activity state to open F04 or F05."]]
  f02c --> f02g[["F02-07 Reminder timing and choices. See F03."]]
  f02e --> f02g
  f02a --> f02h["F02-08 Break Settings. In P03, edit the interval, duration, and activity."]
  f02h --> f02i{"F02-09 Save or cancel?"}
  f02i -->|"Save with valid values"| f02j["F02-10 Save preferences, reset the interval, and set the reminder state to on"]
  f02i -->|"Cancel or header Back"| f02a
  f02i -->|"Invalid"| f02h
  f02j --> f02a
  f02a -->|"End Study Session while active"| f02k{"F02-11 Confirm ending the session"}
  f02k -->|"Cancel or close"| f02a
  f02k -->|"Confirm with no unsaved break"| f02l["F02-12 Return to idle, reset the timer, keep saved records, and open Home"]
  f02k -->|"Unsaved break exists"| f02m[["F02-13 Confirm discard in F04. Discarding returns to paused Study. End the session again."]]
```

Pausing study freezes both timers. Pausing reminders leaves study timing active. Saving Break Settings resets the interval and sets reminders to on for the session. The global reminder setting still applies. V1 updates study time using a foreground interval and can miss elapsed time while closed or throttled in the background. Ending study leaves an existing non-study activity intact.

## F03 — Break Reminders, Delaying, Pausing, and Resuming

```mermaid
flowchart TD
  f03a["F03-01 Study is running and the countdown reaches zero"] --> f03b{"F03-02 Are reminders on globally and for this session, with no activity or dialog open, and is the user outside Settings?"}
  f03b -->|"No"| f03c["F03-03 Hold the dialog and recheck when conditions are met"]
  f03c --> f03b
  f03b -->|"Yes"| f03d["F03-04 Time for a study break dialog"]
  f03d -->|"Start Break"| f03e[["F03-05 Set study to on-break and create a Ready activity. Go to F04."]]
  f03d -->|"Remind Later"| f03f["F03-06 Choose 5 or 10 Minutes"]
  f03f -->|"Back"| f03d
  f03f -->|"Choose a duration"| f03g["F03-07 Reminder Delayed. Study continues and the countdown resets."]
  f03g -->|"Countdown reaches zero and delayed switches to on"| f03b
  f03d -->|"Pause Reminders"| f03h{"F03-08 Confirm pausing reminders?"}
  f03i["F03-09 Pause Reminders on Study"] --> f03h
  f03h -->|"Confirm"| f03j["F03-10 Pause reminders and keep the study timer running"]
  f03h -->|"Cancel at zero"| f03d
  f03h -->|"Cancel above zero"| f03k["F03-11 Close the dialog and keep the previous state"]
  f03j -->|"Resume Reminders"| f03l["F03-12 Turn reminders on and restart the full interval"]
  f03l --> f03b
```

The reminder, delay choice, and pause confirmation dialogs omit the close button and require an explicit action instead of Escape. See F10 for turning reminders off globally and F11 for simulation. Simulating a reminder awards no activity credit. A real reminder can appear on Home, Exercise, or Progress as well as Study. It waits while another dialog or activity is open.

## F04 — Shared Activity Preparation, Timing, Pausing, Ending Early, and Discarding

Enter from a study reminder, the original exercise plan, or a backup activity. Continue to confirmation or leave without saving.

```mermaid
flowchart TD
  f04a["F04-01 Request a study break or exercise"] --> f04b{"F04-02 Is an activity already active?"}
  f04b -->|"pending or saved"| f04c[["F04-03 Reopen the existing confirmation in F05. A saved task also blocks a new one. Issue A01."]]
  f04b -->|"ready/running/paused"| f04d["F04-04 Return to the existing activity"]
  f04b -->|"None"| f04e["F04-05 P05 Ready with the original or backup activity"]
  f04e --> f04f["F04-06 Edit the activity name. The start control is disabled when the name is blank."]
  f04f -->|"Start Activity"| f04g["F04-07 Start the timer and set the linked plan to In Progress"]
  f04d --> f04f
  f04g -->|"Pause Activity"| f04h["F04-08 Pause and freeze the timer"]
  f04h -->|"Resume Activity"| f04g
  f04g -->|"Finish Activity after more than zero seconds"| f04i[["F04-09 Set the activity to pending and mark it Completed. Go to F05."]]
  f04h -->|"Finish Activity after more than zero seconds"| f04i
  f04g -->|"End Early"| f04j{"F04-10 End Early dialog"}
  f04h -->|"End Early after more than zero seconds"| f04j
  f04j -->|"Save Actual Activity"| f04k[["F04-11 Set the activity to pending and mark it Ended Early. Go to F05."]]
  f04j -->|"Cancel or close"| f04n
  f04j -->|"No Activity / Discard"| f04m["F04-13 Clear the active task and restore the plan's prior status. Return a break to paused Study or exercise to Plan Details."]
  f04e -->|"No Activity / Discard"| f04l{"F04-12 Confirm discard"}
  f04g -->|"Discard, header Back, or avatar"| f04l
  f04h -->|"Discard, header Back, or avatar"| f04l
  f04l -->|"Keep Activity or close"| f04n["F04-14 Keep the activity in its prior state"]
  f04l -->|"Discard Activity"| f04m
```

Returning to an activity, canceling End Early, or choosing **Keep Activity** preserves its Ready, Running, or Paused state. Opening a dialog leaves a running timer active. At zero seconds, **Finish** and **End Early** are disabled. Finishing does not require the planned duration to be reached. The suggested actual duration is at least 0.1 minute and can be corrected later. V1 infers intensity from activity name keywords (A04). Discarding creates no record or points.

## F05 — Activity Confirmation, Editing, Saving, and Leaving Feedback

```mermaid
flowchart TD
  f05a["F05-01 P06 Activity pending confirmation"] --> f05b["F05-02 Review the activity, actual duration, intensity, source, completion status, and category"]
  f05b -->|"Edit"| f05c["F05-03 Edit the name, date, actual duration, and intensity"]
  f05c -->|"Review Changes"| f05b
  f05b -->|"Save Activity"| f05d{"F05-04 Are the values valid and is this record ID unused?"}
  f05c -->|"Save Activity"| f05d
  f05d -->|"Invalid"| f05c
  f05d -->|"Same ID already exists"| f05e["F05-05 Keep the existing entry and award no additional points"]
  f05d -->|"Valid"| f05f["F05-06 Write the record, update the plan's completion status, and recalculate totals"]
  f05f --> f05g["F05-07 Keep the active task as saved and show Activity saved"]
  f05g -->|"Break — Continue Studying"| f05h[["F05-08 Clear the active task and begin a new study interval in F02"]]
  f05g -->|"Break — End Study Session"| f05i["F05-09 Clear the active task, return study to idle, and open Home"]
  f05g -->|"Exercise — Done"| f05j[["F05-10 Clear the active task and return to its plan in F07"]]
  f05g -->|"Header Back"| f05k["F05-11 Clear the active task. Return a break to paused Study or exercise to its plan."]
  f05g -->|"View Progress or avatar"| f05l[["F05-12 Open F08 or F10 and keep the saved active task. Issue A01."]]
  f05b -->|"Back to Activity"| f05m[["F05-13 Pause the activity and return to F04"]]
  f05b -->|"Discard or header Back"| f05n[["F05-14 Confirm discard using F04-12 through F04-14"]]
```

The V1 date field accepts future dates (A02). Editing the activity name leaves the inferred intensity in place. Editing unsaved fields creates no record. The category is fixed on confirmation, and the source is **Self-reported**. Saved actual minutes determine points. Records with the same ID replace a prior contribution. **Review Changes** changes the view. **Save Activity** commits the record.

## F06 — Creating, Adding a Backup, Going Back, and Editing a Plan

```mermaid
flowchart TD
  f06a["F06-01 Select Create Exercise Plan from Home or Exercise"] --> f06b["F06-02 In P08, enter a name, date, time, and planned minutes"]
  f06b -->|"Next with valid inputs"| f06c["F06-03 Keep the draft in memory and open P09"]
  f06b -->|"Cancel"| f06d["F06-04 Clear the draft and return to Exercise with no plan or points"]
  f06c --> f06e["F06-05 Enter an optional barrier, backup activity, and backup minutes"]
  f06e -->|"Save Plan with valid inputs"| f06f["F06-06 Create a Planned item with a new ID, clear the draft, and award no points"]
  f06f --> f06g[["F06-07 Open Plan Details in F07"]]
  f06e -->|"Lower Back"| f06h["F06-08 Preserve the backup entries and return to P08"]
  f06h --> f06b
  f06e -->|"Header Back"| f06i["F06-09 Navigate back without storing backup entries in the draft. Issue A03."]
  f06i --> f06b
  f06e -->|"Cancel"| f06d
  f06j["F06-10 Select Edit Plan from an unfinished plan"] --> f06k["F06-11 Edit the original plan and backup fields in P08"]
  f06k -->|"Save Changes with valid inputs"| f06l["F06-12 Replace the plan with the same ID, keep its status, and award no activity credit"]
  f06l --> f06g
  f06k -->|"Cancel"| f06g
  f06k -->|"Header Back"| f06m["F06-13 Return to Exercise and discard unsaved changes"]
  f06b -->|"Validation fails"| f06b
  f06e -->|"Validation fails"| f06e
  f06k -->|"Validation fails"| f06k
```

The activity name is required, must contain non-whitespace characters, and allows up to 70 characters. Date and time are required. Each duration is a whole number from 1 to 600 minutes. The optional barrier allows up to 180 characters. V1 accepts past dates (A06). A new plan defaults to **Brisk walk**, today at 17:30, for 20 minutes, with **Indoor stretching** for 10 minutes as a backup. There is no intensity field. Header Back from P08 opens Exercise and can leave an earlier in-memory draft. Refreshing P09 loses its draft and prompts the user to create a plan first. See F12. Completed, ended-early, and skipped plans omit the Edit and Start controls.

## F07 — Viewing, Starting, Backups, Rescheduling, Skipping, and Status

```mermaid
flowchart TD
  f07a["F07-01 In P07, view the weekly goal and plan groups"] --> f07b["F07-02 Select a plan to open P10 Plan Details"]
  f07b --> f07c{"F07-03 Is the plan Completed, Ended Early, or Skipped?"}
  f07c -->|"Yes"| f07d["F07-04 Show the actual activity or the skip explanation"]
  f07d --> f07e[["F07-05 Open History in F08 or return to the list"]]
  f07c -->|"No"| f07f{"F07-06 Choose the next action"}
  f07f -->|"Start Activity"| f07g[["F07-07 Use the original activity. Go to F04, then F05."]]
  f07f -->|"Edit Plan"| f07h[["F07-08 Edit the plan in F06-10"]]
  f07f -->|"I Can't Do This Now"| f07i["F07-09 Show the backup and the available options"]
  f07i -->|"Use Backup"| f07j[["F07-10 Use the backup name and duration. Go to F04, then F05."]]
  f07i -->|"Reschedule"| f07k["F07-11 Enter a new date and time"]
  f07k -->|"Save with valid inputs"| f07l["F07-12 Set status to Rescheduled, keep the original time, and award no points"]
  f07k -->|"Cancel or close"| f07b
  f07l --> f07b
  f07i -->|"Skip"| f07m{"F07-13 Confirm skipping?"}
  f07m -->|"Confirm Skip"| f07n["F07-14 Mark Skipped, keep prior progress, award no points, and stay in Plan Details"]
  f07n --> f07b
  f07m -->|"Cancel or close"| f07b
  f07i -->|"Cancel or close"| f07b
  f07g -->|"Save the activity and select Done"| f07b
  f07j -->|"Save the activity and select Done"| f07b
```

The list groups **Planned** with **In Progress**, **Rescheduled** on its own, **Completed** with **Ended Early**, and **Skipped** on its own. Starting the timer changes the status to **In Progress**. Discarding an unsaved activity restores the earlier plan status. A completed backup has a **Backup** label in the actual activity details and **Completed** as the plan status. Rescheduling and skipping award no exercise credit. A light backup adds cumulative points only. Correcting a linked activity can update the plan's completion status. V1 accepts past times when rescheduling (A06) and records the first original time.

## F08 — Progress, History Filters, Record Details, Corrections, and Manual Entry

```mermaid
flowchart TD
  f08a["F08-01 In P11, view all study breaks, this week's moderate exercise, and total points"] --> f08b["F08-02 Select View Activity History to open P12"]
  f08b --> f08c["F08-03 Filter by All, Study Breaks, or Planned Exercise"]
  f08c --> f08d{"F08-04 Are there matching records?"}
  f08d -->|"No"| f08e["F08-05 Show an empty state and keep manual entry available"]
  f08d -->|"Yes"| f08f["F08-06 Sort newest first and select a record to open P13"]
  f08f -->|"Edit"| f08g["F08-07 Edit the name, date, duration, and intensity"]
  f08g -->|"Save with valid inputs"| f08h["F08-08 Replace the same ID, update any linked plan, recalculate totals, and return to History"]
  f08g -->|"Cancel"| f08f
  f08g -->|"Header Back or bottom navigation"| f08i["F08-09 Leave the page and discard unsaved edits without a prompt"]
  f08b -->|"Add Manual Record"| f08j["F08-10 In P13, enter the category, name, date, duration, and intensity"]
  f08e --> f08j
  f08j -->|"Save with valid inputs"| f08k["F08-11 Save a self-reported Completed record with a new ID, recalculate totals, and return to History"]
  f08j -->|"Cancel or header Back"| f08b
  f08h --> f08b
  f08k --> f08b
  f08b -->|"Header Back or Progress tab"| f08a
  f08a --> f08l[["F08-12 View or turn off the pet in F09"]]
```

Study-break counts and minutes cover all dates, while Home shows today's breaks. Weekly exercise counts records in the exercise category at **Moderate** intensity during the current Monday-to-Sunday week. Saved durations contribute to growth points. History has no date-range search, record deletion, or sorting by time of completion. V1 manual entries and corrections accept future dates and immediately affect points and, where applicable, weekly minutes (A02). See F13 for form validation. The category can be chosen for a new manual record and is fixed when editing an existing record.

## F09 — Pet On and Off, Growth, and Standard Progress

```mermaid
flowchart TD
  f09a["F09-01 Open P14 from P11 or Personal Center"] --> f09b{"F09-02 Is Show Virtual Pet enabled?"}
  f09b -->|"On"| f09c["F09-03 Show the placeholder pet, current stage, points earned in the stage, and progress to the next stage"]
  f09b -->|"Off"| f09d["F09-04 Show Pet Disabled and explain that records and points are saved"]
  f09c -->|"Turn off"| f09d
  f09d -->|"Turn back on"| f09c
  f09c --> f09e["F09-05 Growth Explanation explains one point per minute and 30 points per stage"]
  f09d --> f09e
  f09e -->|"Back to Progress or header Back"| f09f[["F09-06 Return to F08. Standard progress remains available."]]
  f09g["F09-07 Save or correct a record"] --> f09h["F09-08 Recalculate total points and stage"]
  f09h --> f09b
  f09i["F09-09 A day with no new activity"] --> f09j["F09-10 Keep records, points, and the pet unchanged"]
  f09j --> f09b
```

In V1, the pet graphic stays the same across stages. Animation, decorations, and a record of unlocked items are outside this build. Correcting a record can lower points or the stage. A missed day leaves those values alone. The progress bar labels points earned in the stage as **points to next stage** even though it reports the accumulated value (A07).

## F10 — Profile, Weekly Goal, and Global Preferences

```mermaid
flowchart TD
  f10a["F10-01 P15 Personal Center"] -->|"Edit Profile"| f10b["F10-02 Enter a nickname and choose S, M, or an icon for the avatar"]
  f10b -->|"Save with valid inputs"| f10c["F10-03 Update the local profile and return to Personal Center"]
  f10b -->|"Cancel or close"| f10a
  f10a -->|"Edit Weekly Goal"| f10d["F10-04 Enter minutes and choose when to apply the change"]
  f10d -->|"This week and valid Save"| f10e["F10-05 Update the base goal and clear the future goal"]
  f10d -->|"Starting next week and valid Save"| f10f["F10-06 Replace the one scheduled goal and keep activity minutes as recorded"]
  f10e --> f10a
  f10f --> f10a
  f10d -->|"Cancel or close"| f10a
  f10a -->|"Edit Study Break Preferences"| f10g[["F10-07 Open study settings in F02. Save and Cancel both return to Study."]]
  f10a -->|"Turn off In-app Break Reminders"| f10h["F10-08 Keep the study timer running and freeze the reminder countdown"]
  f10a -->|"Turn on In-app Break Reminders"| f10i["F10-09 Restart the full reminder interval with reminders on. Missed reminders are not replayed."]
  f10a -->|"Toggle Show Virtual Pet"| f10j["F10-10 Update the pet preference and retain records"]
  f10a -->|"Open Virtual Pet"| f10k[["F10-11 Go to F09"]]
  f10a -->|"Activity History"| f10l[["F10-12 Go to F08"]]
  f10a -->|"Device & Data"| f10m[["F10-13 Go to F11"]]
  f10a -->|"Help / About"| f10n["F10-14 View rules and simulation limits. Done or Close returns to the previous screen."]
  f10a -->|"Header Back"| f10o["F10-15 Return to Home"]
```

The nickname is required, must contain non-whitespace characters, and can have up to 30 characters. Weekly goals are whole numbers from 1 to 3,000 minutes and apply next week by default. Scheduling a goal adds no activity or points. Replacing a scheduled goal after it takes effect can cause the active goal to revert (A05, reproduced in the model). Canceling the profile and goal dialogs leaves fields unchanged. Toggles save immediately. The in-app reminder switch is separate from system push permissions.

## F11 — Classroom Demos, Devices, Simulated Time, and Resetting Data

```mermaid
flowchart TD
  f11a["F11-01 Prototype time controls on Study"] --> f11b["F11-02 Simulate Next Reminder opens the F03 reminder"]
  f11a --> f11c["F11-03 Advance 5 Minutes uses tick for study and any running activity"]
  f11d["F11-04 Prototype time controls on Activity"] --> f11e["F11-05 Advance Activity 1 Minute uses the shared tick function"]
  f11f["F11-06 Device & Data dialog in Personal Center"] --> f11g["F11-07 Demo Device Connection toggle for local demonstration"]
  f11f --> f11h["F11-08 Expand Prototype data controls"]
  f11h -->|"Preview Next Day"| f11i["F11-09 Increase the day offset by one and return to Home. Keep all records."]
  f11h -->|"Return to Today's Date with a nonzero offset"| f11j["F11-10 Reset the day offset, close the dialog, and stay in Personal Center"]
  f11h -->|"Reset to Empty Start"| f11k{"F11-11 Confirm resetting to empty data"}
  f11h -->|"Reload Sample Data"| f11l{"F11-12 Confirm replacing data with samples"}
  f11k -->|"Confirm Reset"| f11m["F11-13 Replace all local state with empty defaults and open F00"]
  f11l -->|"Confirm Reset"| f11n["F11-14 Replace all local state with sample defaults and open F00"]
  f11k -->|"Cancel or close"| f11o["F11-15 Dismiss the dialog, return to Personal Center, and keep the data"]
  f11l -->|"Cancel or close"| f11o
  f11f -->|"Done or close"| f11o
```

Simulate Next Reminder is available when study is running, reminders are active, and global notifications are on. **Advance 5 Minutes** requires a running study timer. **Advance Activity 1 Minute** requires a running activity. They share the same tick function, so both timers advance if both are running. Simulated timing awards no points on its own, though the suggested duration can include simulated time. Mark saved demo entries as test data. Resetting replaces all records and settings. Use resets only with designated test data, and use the pet toggle to test hiding the pet.

## F12 — Header Back, Leaving, Refreshing, and Missing Data

```mermaid
flowchart TD
  f12a["F12-01 Select header Back or the avatar"] --> f12b{"F12-02 Which page is open?"}
  f12b -->|"Activity — Back or avatar"| f12c[["F12-03 Open the F04 discard confirmation. Keep Activity stays on the activity screen."]]
  f12b -->|"Unsaved confirmation — Back"| f12d[["F12-04 Confirm discard in F05"]]
  f12b -->|"Saved confirmation — Back"| f12e[["F12-05 Clear the active task in F05-11"]]
  f12b -->|"Backup — Back"| f12f[["F12-06 Return to the new plan and lose unsaved backup entries (A03)"]]
  f12b -->|"Avatar on other pages"| f12g["F12-07 Open Personal Center. Unsaved forms have no leave prompt."]
  f12b -->|"Plan, new plan, or edit — Back"| f12h["F12-08 Return to Exercise"]
  f12b -->|"Record — Back"| f12i["F12-09 Return to History. Back from History or Pet opens Progress."]
  f12b -->|"Study Settings — Back"| f12j["F12-10 Return to Study. Back elsewhere usually opens Home."]
  f12k["F12-11 Refresh or reopen the site"] --> f12l["F12-12 Restore saved localStorage state. V1 does not reconcile elapsed time."]
  f12l --> f12m["F12-13 Lose page drafts, form edits, dialogs, notices, and the in-memory planDraft"]
  f12n["F12-14 Open a route that requires data directly"] --> f12o{"F12-15 Is the required data available?"}
  f12o -->|"Yes"| f12p["F12-16 Show the screen or redirect based on activity state"]
  f12o -->|"No"| f12q["F12-17 Offer Home for a missing activity, plan creation for a missing backup draft, Exercise for a missing plan, and History for a missing record"]
```

Header **Back** uses a fixed destination. Test browser Back separately because V1 has no shared guard for unsaved edits. `/activity` redirects to `/confirm` for pending or saved activities. `/confirm` redirects to `/activity` for ready, running, or paused activities. An unknown route goes to Home once setup is complete, or to Setup otherwise. Saving is best effort. A failed write displays **Keep this tab open**. Cloud backup is unavailable. Damaged data that passes a shallow version check can still break the app.

## F13 — Shared Form Validation and Dialog Dismissal

```mermaid
flowchart TD
  f13a["F13-01 Select Save, Next, or Continue"] --> f13b["F13-02 Validate all enabled controls"]
  f13b --> f13c{"F13-03 Is a value missing, whitespace-only, malformed, out of range, or off step?"}
  f13c -->|"Yes"| f13d["F13-04 Show English summary and field errors, focus the first invalid field, and stop submission"]
  f13d -->|"Edit field"| f13e["F13-05 Clear the previous error for that field"]
  f13e --> f13a
  f13c -->|"No"| f13f["F13-06 Save or advance in the current flow"]
  f13g["F13-07 Open a dialog"] --> f13h["F13-08 Focus the first focusable control and keep Tab navigation inside the dialog"]
  f13h --> f13i{"F13-09 Is this the reminder, delay choice, or pause reminder dialog?"}
  f13i -->|"Yes"| f13j["F13-10 Use an explicit action to leave. Close and Escape are unavailable."]
  f13i -->|"No"| f13k["F13-11 Use Close or Escape to dismiss pending actions without applying them"]
  f13k --> f13l["F13-12 Try to restore focus to the previous control"]
```

See each flow for numeric limits. Shared validation provides English messages. A syntactically valid date can still be invalid for the task. V1 accepts past reschedules and future completed dates (A02 and A06). Immediate actions such as toggles stay applied after dismissal. Closing a dialog takes the user back to its screen. For example, canceling reschedule returns directly to Plan Details.

## Detailed Walkthrough Checklist

Before testing, record the commit, date, browser, viewport, whether the data was empty or sampled, and the tester. All cases below were pending at this baseline. Record `Pass / Fail / Not tested / Blocked by a known issue` and attach screenshots, actual values, or notes where useful. Judge a fix against its expected outcome.

| Case | Task or branch | Flow step | What to check | Actual result |
|---|---|---|---|---|
| T00.01 | Complete setup and choose Yes for the pet | F00-06 through F00-09 | Preferences save and Home opens. Sample records earn no new activity credit. | Not tested |
| T00.02 | Choose No for the pet, omit the choice, and enter out-of-range values | F00-06/07 and F13 | No saves. Invalid values yield English errors and keep the user in Setup. | Not tested |
| T00.03 | Reopen the site and visit Setup directly | F00-01 through F00-05 | Saved state is restored. Revisiting Setup requires a pet choice. | Not tested |
| T01.01 | Navigate using Home, Study, Exercise, Progress, and the avatar | F01-07 through F01-14 | Routes and activity state remain available. Visiting pages earns no points. | Not tested |
| T01.02 | Select Return to Activity when a task exists | F01-03 through F01-05 | Ready, running, or paused opens Activity. Pending or saved opens Confirmation. | Not tested |
| T01.03 | Open Home with no records or pending plans | F01-02/08 | The empty state offers a next step and displays no fabricated activity. | Not tested |
| T02.01 | Start, Pause Study, and Resume Study | F02-03 through F02-05 | Both timers freeze when study pauses and continue on resume. | Not tested |
| T02.02 | Edit and save break settings | F02-08 through F02-10 | The new interval takes effect and reminders return to on. Earlier records are preserved. | Not tested |
| T02.03 | Edit settings, then Cancel or use header Back | F02-09 | Existing settings are preserved. Both controls return to Study. | Not tested |
| T02.04 | Confirm or cancel End Study | F02-11/12 | Confirm ends study and keeps saved activity. Cancel preserves the current study state. | Not tested |
| T02.05 | End Study with an unsaved break | F02-13 and F04-12 | V1 prompts for discard. Discarding returns to paused Study, where End Study can be selected again. | Not tested |
| T03.01 | Select Start Break as soon as a reminder appears | F03-01 through F03-05 | A named activity opens in Ready at zero activity credit. | Not tested |
| T03.02 | Delay a reminder by 5 or 10 minutes, or go Back | F03-06/07 | Study time is preserved and the selected delay resets the countdown correctly. | Not tested |
| T03.03 | Confirm, cancel, and resume paused reminders | F03-08 through F03-12 | Study continues. Resume begins a full interval. Check cancellation at zero and above zero. | Not tested |
| T03.04 | Reach the reminder time on another page or during a dialog or activity | F03-02/03 | Check global triggering, when reminders are held, and when they appear again. | Not tested |
| T04.01 | Start and pause an original plan, a backup, and a break | F04-05 through F04-08 | Each task has the correct name, planned duration, category, and source. | Not tested |
| T04.02 | Try a blank activity name, finishing at zero seconds, and a normal finish | F04-06/09 | A blank name disables Start. Zero seconds disables Finish. A normal finish opens Confirmation. | Not tested |
| T04.03 | In End Early, save, discard, or cancel | F04-10/11/13/14 | Review before saving. Discard earns no points. Cancel preserves the prior state. | Not tested |
| T04.04 | Use header Back, avatar, or Discard, then choose Keep | F04-12 through F04-14 | Keep preserves the activity. Discard restores the prior plan state or paused Study. | Not tested |
| T04.05 | Start a different activity while a task is active | F04-02 through F04-04 | Unsaved activity is protected. The saved-task blockage is the A01 regression to track. | Not tested |
| T05.01 | Edit before confirmation and select Review Changes | F05-02/03 | Updated name, date, duration, and intensity appear with no points awarded yet. | Not tested |
| T05.02 | Save Activity and attempt to save the same ID again | F05-04 through F05-07 | Each record contributes once. | Not tested |
| T05.03 | After saving a break, use Continue, End, and header Back | F05-08/09/11 | Continue resumes study, End goes to Home with study idle, and Back returns to paused Study. | Not tested |
| T05.04 | Select Done after saving exercise | F05-10 | The associated plan opens, the active task clears, and the activity summary updates. | Not tested |
| T05.05 | Select View Progress after saving, then start a new task | F05-12 and F04-03 | Reproduce A01 in V1. The fix should open the new task without reopening the prior saved screen. | Not tested |
| T05.06 | While unsaved, try Back to Activity, Discard, and header Back | F05-13/14 | Back to Activity returns to a paused task. Discard requires confirmation. An unsaved task earns no points. | Not tested |
| T06.01 | Create and save the original plan and a backup | F06-01 through F06-07 | The new plan is Planned. The barrier can be blank. Planning earns no points. | Not tested |
| T06.02 | Use both Back controls on Backup, then select Next again | F06-08/09 | V1 header Back loses backup entries (A03). Both controls should follow the same preservation policy. | Not tested |
| T06.03 | Cancel during creation, backup setup, or editing | F06-04/11 | Cancel creates no unintended plan. Cancel during editing preserves the previous values. | Not tested |
| T06.04 | Edit and save an existing plan | F06-10 through F06-12 | The same ID is updated, status is preserved, and Home and the plan list agree. | Not tested |
| T06.05 | Navigate away from or refresh an edited draft | F06 and F12-11 through F12-13 | Record how header Back, in-page Back, browser Back, and refresh differ. | Not tested |
| T07.01 | Complete the original plan or its backup | F07-07/10 and F04/F05 | Actual activity stays separate from the original plan. A completed backup is labeled Backup. | Not tested |
| T07.02 | Save, cancel, or enter an invalid value when rescheduling | F07-11/12 | A valid date updates the plan to Rescheduled and creates no record or points. | Not tested |
| T07.03 | Reschedule to an earlier date or time today | F07-11/12 | Reproduce A06 in V1. A fix should block the time or clearly indicate it is overdue. | Not tested |
| T07.04 | Confirm or cancel skipping | F07-13/14 | Skipped remains visible in details and the list. Earlier progress is kept. | Not tested |
| T07.05 | View all four plan groups and closed plan details | F07-01 through F07-05 | Completed, Ended Early, and Skipped plans have no restart control. | Not tested |
| T07.06 | Use a custom activity name and check actual intensity | F04-05 and F05-02/03 | V1 infers intensity from the name (A04). Compare weekly minutes with the actual intensity choice. | Not tested |
| T08.01 | View Progress and try all three History filters | F08-01 through F08-06 | All-time and weekly totals are clear. Empty results still offer a way forward. | Not tested |
| T08.02 | Edit a record's duration, intensity, and date | F08-07/08 | The same ID is replaced, totals are recalculated, and linked plan status is consistent. | Not tested |
| T08.03 | Cancel an edit, use header Back, or switch tabs | F08-07/09 | Cancel restores the original. Leaving shows no prompt and creates no unintended save. | Not tested |
| T08.04 | Manually add a break, light exercise, and moderate exercise | F08-10/11 | All can add cumulative points. The weekly goal counts moderate exercise records only. | Not tested |
| T08.05 | Add or edit an actual record with a future date | F08 and F13 | Reproduce A02 in V1. A fix should prevent any early progress credit. | Not tested |
| T09.01 | Turn the pet off and on from Progress and Personal Center | F09-01 through F09-06 | Both controls agree. Records and standard progress remain available. | Not tested |
| T09.02 | Test 29.9, 30, and 38.2 points and correct a record | F09-07/08 | Points and stages agree. Check earned versus remaining points wording (A07). | Not tested |
| T09.03 | View a day with no new activity | F09-09/10 and F11-09 | A missed day deducts no points and leaves the pet unharmed. | Not tested |
| T10.01 | Edit nickname and avatar, save, cancel, and try invalid input | F10-02/03 | Local profile changes propagate when saved. Cancel preserves existing values. | Not tested |
| T10.02 | Apply a goal this week, schedule it next week, and cancel | F10-04 through F10-06 | Activity minutes stay unchanged. Applying a goal this week clears the future goal. | Not tested |
| T10.03 | Schedule another future goal after the earlier one takes effect | F10-06 | Reproduce A05 in V1. A fix should preserve the active goal. | Not tested |
| T10.04 | Toggle global reminders while study is running or paused | F10-08/09 and F02/F03 | Study and reminders have separate controls. Turning reminders on skips old notifications. | Not tested |
| T10.05 | Open Settings, History, Pet, and Help from Personal Center | F10-07/11 through F10-15 | Verify each Back destination. The header control uses fixed routes. | Not tested |
| T11.01 | Simulate a reminder and advance study and activity timers | F11-01 through F11-05 | Controls are available under the right conditions and award no points themselves. | Not tested |
| T11.02 | Toggle the simulated device | F11-06/07 | The demo requests no real permissions, imports no data, and deletes no records. | Not tested |
| T11.03 | Preview tomorrow and return to today | F11-08 through F11-10 | The displayed date changes, records stay intact, and no activity is added. | Not tested |
| T11.04 | Cancel and confirm an empty reset | F11-11/13/15 | State is replaced only on confirmation, which returns to Setup. | Not tested |
| T11.05 | Cancel and confirm reloading samples | F11-12/14/15 | Confirm replaces existing state with samples and returns to Setup. | Not tested |
| T12.01 | Test header Back and browser Back separately | F12-01 through F12-10 | Record each destination and the effects on drafts and active tasks. | Not tested |
| T12.02 | Refresh Study, Activity, Confirmation, and draft screens | F12-11 through F12-13 | Saved state recovers. V1 does not reconcile elapsed time while closed. | Not tested |
| T12.03 | Open routes with missing prerequisites and an unknown route | F12-14 through F12-17 | The app explains what's missing and offers a way back, without a blank screen or false completion. | Not tested |
| T12.04 | Test a local write failure or damaged state | F12-12 and F00-02 | Identify failure handling and recovery limits. | Not tested |
| T13.01 | Test required fields, whitespace, formats, numeric limits, and steps | F13-01 through F13-06 | Errors appear in English, focus moves correctly, and invalid inputs do not submit. | Not tested |
| T13.02 | Try Tab, Shift+Tab, Escape, and Close in dialogs | F13-07 through F13-12 | Check the three reminder dialogs that require an explicit action, along with the other dialogs. | Not tested |

## Known Issues by Flow, Test Case, and Code

| Audit ID | Baseline issue | Flow and case | Main implementation | Status at baseline |
|---|---|---|---|---|
| A01 | A saved task blocks a new activity | F04-03 / F05-12 and T04.05 / T05.05 | App.jsx startActivity and Confirmation | Unchanged |
| A02 | Future-dated actual records grant credit early | F05 / F08 / F13 and T08.05 | App.jsx ActivityFields, Record, and Confirmation. model.js. | Unchanged |
| A03 | Header Back loses backup entries | F06-09 / F12-06 and T06.02 | App.jsx back, Backup, and planDraft | Unchanged |
| A04 | The app infers intensity from the activity name without asking | F04-05 / F05-03 and T07.06 | App.jsx startActivity and ActivityFields | Pending discussion |
| A05 | Replacing a future goal can revert the active goal | F10-06 and T10.03 | App.jsx goal dialog and model.js goalFor | Unchanged |
| A06 | A reschedule into the past remains pending | F07-11/12 and T07.03 | App.jsx reschedule and PlanEditor | Unchanged |
| A07 | The labels for points earned and remaining are unclear | F09-03 and T09.02 | App.jsx Meter and Pet | Unchanged |

## Detailed Change Record Template

```text
Date / branch / commit
User task — Txx.yy
Flow steps — Fxx-xx → Fxx-xx
Problem and evidence — Classroom feedback ID, developer audit ID, or group decision date
Before — Trigger and previous behavior
After — What the user can do and what happens
Code scope — Files and functions
Verification — Automated test results, browser walkthrough outcomes, and values before and after
Coverage gaps and remaining issues
```

Example proposed at the baseline stage (`F05-12 / T05.05 / A01`). After the user saves an activity and opens Progress, clear the saved task that blocked the next activity. Verify that saving a study break, opening Progress, and starting the original plan works, and that the earlier activity counts once.

## Version Maintenance

Keep this file as the V1 baseline. For V2, add a versioned diagram or clearly mark added, changed, and removed branches. Cite stable IDs in the change notes. If a flow is removed, retain its old ID and explain why. Record technical verification and participant feedback separately. A pass requires an executed test. Keep the interface and collaboration guide in English.
