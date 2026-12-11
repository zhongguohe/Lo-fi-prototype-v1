# Lo-fi V2 First Changes and Walkthrough

November 20, 2026. Branch `Valen_branch`. The local work described here was based on V1 commit `c22e7a8` and was recorded before it was committed or pushed.

## Changes

| Change | Previous behavior | V2 behavior | Walkthrough |
| --- | --- | --- | --- |
| Start another activity after saving | Starting new exercise after viewing progress returned to the previous saved screen. | A new activity can start. The previous record remains and counts once. | Save a study break, select **View Progress**, open an exercise plan, and start the activity. |
| Actual activity dates | A future date could grant activity credit early. | Actual records can be saved for today or an earlier date. | In **Add Manual Record**, enter tomorrow's date and check the field error. |
| Back from the backup plan | The header Back control lost entries. The lower Back button retained them. | Both Back controls retain the backup fields. | Edit the backup activity, go back using the header, then select **Next**. Repeat using the lower Back button. |
| Weekly goal | Scheduling another future goal could revert the active goal. | The active goal is preserved. The next goal takes effect the following week. | After 90 minutes takes effect, schedule 120 minutes. The current week stays at 90. |
| Exercise rescheduling | A plan could be moved into the past and still show as pending. | Past dates and earlier times today produce field errors. | Try an earlier date or 00:00 today in **Reschedule**. |
| Pet progress labels | The points earned in the current stage were labeled as points needed. | Points earned and points remaining appear separately. | At 38 total points, check for 8 of 30 in the current stage and 22 to the next stage. |
| Actual exercise intensity | The app inferred the intensity from keywords. Changing it required **Edit**. | **Actual intensity** is required directly on confirmation and for manual exercise records. | Try to save with the field blank, then select an intensity and save. |
| Preparation labels | Several buttons said **Start** before the timer started. | Home uses **Open Study Session**, the reminder uses **Prepare Break**, and plan details uses **Prepare Activity**. | Confirm that **Start Activity** on the preparation screen starts the timer. |
| Saved activity feedback | Points were shown first, and the pet stage could appear even with the pet off. | The activity name, duration, and category appear first. Light exercise has an explanation, and the stage is hidden when the pet is off. | Save **Light** and **Moderate** activities separately and check the feedback and weekly minutes. |

The layout stayed grayscale and the version label changed to V2. The three components, two activity categories, point rules, and optional pet behavior stayed consistent.

## Verification Completed

- All 22 automated tests passed. Tests covered blocking future-dated records and edits, excluding previously saved future records from current totals, scheduling goals across weeks, rejecting past plan times, distinguishing saved and unsaved active tasks, and withholding credit when exercise intensity is blank.
- The production build passed with React Router's existing non-blocking `use client` warnings.
- The developer walkthrough used isolated test data at `127.0.0.1:5173`. Records on `localhost:5173` were preserved.
- Study break. Simulate the reminder, begin the break, advance one minute, save, view progress, and open a new exercise preparation screen. Study breaks went from 3 to 4 minutes, points from 23 to 24, and moderate exercise stayed at 20 minutes.
- Draft. The header Back control preserved **Walk indoors**. The lower Back button preserved **Stretch at desk**. The plan saved successfully.
- Dates. A past reschedule date and 00:00 today were rejected. A future reschedule date saved. A future actual record showed an error and stayed open for editing. After correcting the date to today and saving 14 minutes of **Moderate** exercise, weekly minutes reached 34 and total points reached 38.
- Goals. Schedule 90 minutes, advance the demo date to Monday, and then schedule 120 minutes for the next week. The screen showed 90 for this week and 120 for next week.
- Pet. A total of 38 points showed stage 2, 8 of 30 points in the stage, and 22 points to the next stage.
- Actual intensity. Prepare and time exercise, then finish. Saving without intensity showed the required field error in English. An intensity could be selected directly on confirmation. Saving **Light** increased points from 38 to 39 and kept weekly moderate minutes at 34. A subsequent **Moderate** activity brought the totals to 40 points and 35 weekly moderate minutes.
- Pet off. Open Personal Center from saved feedback and turn off the pet, then start another exercise. Its saved feedback showed the activity and the 40-point total and omitted the stage.
- Manual entry. Switching the category to **Planned Exercise** reset intensity to **Choose intensity** and required an explicit selection to save.
- Preparation. From **Open Study Session**, select **Start Studying**, simulate the reminder, and select **Prepare Break**. The preparation screen showed **Ready** at 00:00. **Start Activity** began timing. Saving the break showed the activity first and hid the stage when the pet was off.

Screenshots in `prototypes/lo-fi-v2/screenshots/` show the developer walkthrough with test data.

## Implementation and Limits

- Activity record and goal helpers are in `src/model.js`.
- Pages, drafts, exits from saved feedback, goal controls, and rescheduling are in `src/App.jsx`.
- Shared English validation messages still come from `src/Form.jsx` and `src/validation.js`.
- Leaving the saved feedback for a study break pauses the study session. The user explicitly resumes it on **Study**.
- Previously saved future-dated records remain available to correct in History and are excluded from progress until their date arrives. Full data migration remains outside this iteration.
- Weekly goals support one current goal and one future goal. Historical goals are unavailable. Moving the demo date backward leaves edits to the goal in place.
- Refresh recovery for drafts, real background timing, broader storage failure handling, physical-phone testing, and a full accessibility review were still pending.

## Approved Core Interactions

The user approved the explicit actual-intensity selection, preparation button labels, and activity-first saved feedback. All three were implemented as described in [Core Interaction Changes](interaction-proposals-zh.md). See [V2 User Flow Changes](flow-changes-v2-zh.md) for the affected flows.

Teammates can start with the changes in the table and use the stable IDs in the [V1 user-flow baseline](user-flow-baseline-zh.md) for detailed walkthroughs.
