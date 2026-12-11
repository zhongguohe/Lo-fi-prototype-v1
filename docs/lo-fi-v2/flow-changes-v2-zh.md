# V2 User Flow Changes — November 20, 2026

This document describes the changes implemented in the local Lo-fi V2 build on November 20, 2026. See the [complete V1 flow diagrams](user-flow-baseline-zh.md) for comparison. A flow ID refers to the same task or interaction step in both versions.

## Changes in This Iteration

| Flow step | V2 behavior | What to check |
| --- | --- | --- |
| F01-07 | Home shows `Open Study Session` before a study session starts. | Open the study page and confirm that the timer starts only after selecting `Start Studying`. |
| F03-05 | The break reminder offers `Prepare Break`. | Open the activity preparation screen and confirm that the timer still shows zero. |
| F04-03 / F05-12 | Leaving the saved-activity screen clears the active task. After a study break, the study session pauses. | Select `View Progress`, then start a new exercise activity. |
| F05-02/03 | Planned exercise requires an `Actual intensity` selection directly on the confirmation screen. | Try saving with the field blank. Then verify the progress totals after saving `Light` and `Moderate` exercise separately. |
| F05-07 | The saved-activity screen shows the activity name, actual duration, and category first. | Look for an explanation when a light activity is saved. Turn off the pet and confirm that the stage is hidden. |
| F06-09 | Both the header and footer `Back` controls preserve the backup plan fields. | Use each `Back` control, then return to the backup step and confirm that the entered values are still there. |
| F07-07 | Plan Details offers `Prepare Activity`. | Open the preparation screen. Confirm that the timer starts only after selecting `Start Activity`. |
| F07-11/12 | Creating, editing, or rescheduling a plan checks its date and time. | Try a past date and a time earlier today. Both should show a validation error. |
| F08-10/11 | Manual entries for completed activity accept dates up to today. Exercise entries require an explicit intensity selection. | Confirm that invalid entries leave the record count and point total unchanged. |
| F09-03 | The pet shows points earned in the current stage and points needed for the next stage separately. | At 38 total points, confirm that the display shows 8 of 30 points for this stage and 22 points to the next stage. |
| F10-06 | Scheduling a future weekly goal preserves the goal already in effect. | Once the 90-minute goal takes effect, schedule 120 minutes for the next week. Confirm that the current goal remains 90 minutes. |

## Confirming and Saving Planned Exercise

```mermaid
flowchart TD
  v2a["F07-07 Prepare Activity"] --> v2b["F04-05 Get ready with the timer at zero"]
  v2b -->|"Start Activity"| v2c["F04-07 Time the activity"]
  v2c -->|"Finish Activity or end early and review"| v2d["F05-02 Review actual activity and choose Actual intensity"]
  v2d --> v2e{"Is Light or Moderate selected, with a valid date and duration?"}
  v2e -->|"No"| v2f["Show field errors in English. Save nothing and award no points."]
  v2f --> v2d
  v2e -->|"Yes"| v2g["F05-06 Save once and recalculate progress"]
  v2g --> v2h["F05-07 Show activity name, actual duration, and category before points"]
  v2h -->|"Light"| v2i["Explain that Light adds to cumulative progress and contributes 0 minutes to the weekly moderate total"]
  v2h -->|"Moderate"| v2j["Count the confirmed exercise toward weekly moderate minutes if it falls in the current week"]
  v2i --> v2k["F05-12 View Progress, then start another activity"]
  v2j --> v2k
```

## Starting Another Task After Saving

```mermaid
flowchart TD
  nexta["F05-07 Activity saved"] -->|"View Progress or open Personal Center"| nextb["Clear the active task and keep the saved record"]
  nextb --> nextc{"Was this a study break?"}
  nextc -->|"Yes"| nextd["Pause the study session and keep the elapsed study time"]
  nextc -->|"No"| nexte["Keep the previous study session state"]
  nextd --> nextf["F07-07 Open another plan and select Prepare Activity"]
  nexte --> nextf
  nextf --> nextg["Open the preparation screen for the new activity"]
  nextd -->|"Return to Study and select Resume Study"| nexth["Resume the study timer and the reminder countdown"]
```

## Returning to a Draft and Validating Dates

```mermaid
flowchart TD
  drafta["F06-05 Fill in the backup plan"] -->|"Header or in-page Back"| draftb["F06-08/09 Return to the original plan with backup entries preserved"]
  draftb -->|"Next"| drafta
  plana["F07-11 Choose a new date and time for the plan"] --> planb{"Valid time on a future date, or today at the current minute or later?"}
  planb -->|"Yes"| planc["F07-12 Save the new schedule with zero activity credit"]
  planb -->|"No"| pland["Show a field error and preserve the values for correction"]
  recorda["F08-10 Enter a completed activity manually"] --> recordb{"Is the activity dated today or earlier?"}
  recordb -->|"Yes"| recordc["Validate intensity and actual duration before saving"]
  recordb -->|"No"| recordd["Show a field error and award no activity credit"]
```

This document draws on the V2 source code, 22 automated tests, and the developer's browser walkthrough for this iteration. Classroom feedback, testing on physical phones, and a full accessibility review are still pending.
