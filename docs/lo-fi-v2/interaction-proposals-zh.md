# Approved Core Interaction Changes

On November 20, 2026, the user approved the three changes below. They were implemented and verified locally using the existing grayscale design. The record reflects the user's authorization.

## 1. Users Confirm Exercise Intensity

Previously, the app inferred **Light** or **Moderate** from the activity name. Users had to select **Edit** to change the suggestion.

In the planned exercise **Activity Confirmation** screen, show a required **Actual intensity** field with the initial prompt **Choose intensity** and the choices **Light** and **Moderate**. Require a selection before saving. The helper reads **Only moderate planned exercise counts toward your weekly goal.** The user makes the choice on the existing confirmation screen after the activity.

Intensity is self-reported. Study breaks and weekly moderate exercise remain separate totals. The explicit intensity choice also applies when entering a **Planned Exercise** record manually.

The tradeoff is one more choice when saving exercise in exchange for clearer totals. A browser walkthrough confirmed that both exercise confirmation and manual entry required a choice, and that **Light** and **Moderate** contributed to the correct totals.

## 2. Preparation Button Labels

The preparation screens retain the manual timer start. These labels describe the screen the user opens next.

| Location | Previous label | Approved label |
| --- | --- | --- |
| Home before a study session starts | Start Studying | Open Study Session |
| Break reminder | Start Break | Prepare Break |
| Plan Details | Start Activity | Prepare Activity |
| Activity preparation | Start Activity | Start Activity |

Users still decide when to start timing and can leave the preparation screen.

## 3. Saved Feedback Leads With the Activity

Previously, the **Activity saved** screen emphasized growth points first.

Show **Activity saved** followed by the actual activity name, duration, and category. For example, **Short walk · 3 min · Study Break**. Then show the growth points earned and the cumulative total. For light planned exercise, display **This activity adds to your cumulative progress. Light activity does not add to your weekly moderate exercise minutes.** When the pet is off, hide its stage and keep ordinary cumulative progress visible.

The point rules, record fields, and exit controls stayed the same. Browser checks confirmed the new order, the light-exercise explanation, and the hidden stage when the pet was off.

## Defects Fixed in the First Batch

The first batch fixed the blocked next task after saving, future-dated activity records, lost backup form entries on Back, effective weekly goals, past dates and times when rescheduling, and pet stage progress labels. These fixes received targeted checks and are documented separately from the three interaction decisions.
