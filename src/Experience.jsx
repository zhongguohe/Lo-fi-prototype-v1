import React, { useState, useRef } from "react";
import {
  Check,
  Footprints,
  Dumbbell,
  Heart,
  Leaf,
  LockKeyhole,
  Hand,
} from "lucide-react";
import { PetArt } from "./Visuals";
import { activityReceipt, COMPANION_LOOKS, companionLook } from "./experience";
import { round } from "./model";

export function ActivityReceipt({ record, records, today, goal, pet }) {
  const receipt = activityReceipt(record, records, today),
    summary = receipt.current;
  return (
    <div className="activity-receipt" role="status">
      <section className="receipt-celebration" aria-labelledby="saved-heading">
        <span className="celebration-mark" aria-hidden="true">
          <Check size={31} />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="eyebrow">A MOMENT MADE FOR YOU</span>
        <h2 id="saved-heading">Activity saved</h2>
        <p className="receipt-subtitle">
          {record.category === "study"
            ? "A little movement. A fresh start."
            : "You made room to move."}
        </p>
        <h3>{record.activity}</h3>
        <div className="receipt-duration">
          <strong>{record.duration}</strong>
          <span>
            {Number(record.duration) === 1 ? "minute" : "minutes"} recorded
          </span>
        </div>
        <span className="badge">
          {record.category === "study" ? "Study break" : "Planned exercise"} ·{" "}
          {record.intensity}
          {record.completion === "Ended Early" ? " · Ended early" : ""}
        </span>
      </section>
      <div className="receipt-totals">
        <section>
          <span className="stat-icon">
            <Footprints size={19} />
          </span>
          <strong>
            {summary.todayBreaks}
            <small> today</small>
          </strong>
          <span>Study breaks</span>
          {receipt.addedTodayBreaks > 0 && (
            <span className="receipt-change">
              +{receipt.addedTodayBreaks} break recorded
            </span>
          )}
        </section>
        <section>
          <span className="stat-icon">
            <Dumbbell size={19} />
          </span>
          <strong>
            {summary.moderate}
            <small> / {goal} min</small>
          </strong>
          <span>Moderate this week</span>
          {receipt.addedModerate > 0 && (
            <span className="receipt-change">
              +{receipt.addedModerate} min recorded
            </span>
          )}
        </section>
      </div>
      <p className="receipt-context">
        <Check size={16} />
        {receipt.message}
      </p>
      <section className={`receipt-growth ${pet ? "with-pet" : ""}`}>
        {pet && <PetArt compact stage={summary.stage} mood="happy" />}
        <div>
          <span className="eyebrow">
            {pet && receipt.stageAdvanced
              ? "A NEW STAGE TO EXPLORE"
              : "YOUR CUMULATIVE MOVEMENT"}
          </span>
          <strong>
            +{receipt.addedPoints} movement{" "}
            {receipt.addedPoints === 1 ? "point" : "points"}
          </strong>
          <p>
            {summary.total} total points{pet ? ` · Stage ${summary.stage}` : ""}
          </p>
          {pet && receipt.stageAdvanced && (
            <span className="receipt-change">
              Stage {receipt.before.stage} → {summary.stage}
            </span>
          )}
        </div>
      </section>
      <p className="receipt-note">
        Saved once to your history. You can correct this record anytime.
      </p>
    </div>
  );
}
export function PetCompanion({ summary }) {
  const scene = useRef();
  const showScene = () =>
    scene.current?.closest(".content")?.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  const [preview, setPreview] = useState(null),
    [mood, setMood] = useState("content");
  const stage = preview ?? summary.stage,
    look = companionLook(stage),
    isPreview = preview !== null;
  const message =
    mood === "happy"
      ? "A little hello goes a long way. Your companion is glad you're here."
      : mood === "resting"
        ? "A quiet moment together. Rest belongs in your rhythm, too."
        : look.description;
  return (
    <div className="companion-experience">
      <section
        ref={scene}
        className={`companion-scene look-${look.key} mood-${mood}`}
      >
        <span className="companion-scene-label">
          {isPreview
            ? `Appearance preview · Stage ${look.stage}`
            : `YOUR COMPANION · STAGE ${summary.stage}`}
        </span>
        <div className="companion-art-wrap" key={`${look.key}-${mood}`}>
          <PetArt stage={stage} mood={mood} />
          {mood === "happy" && (
            <Heart
              className="greeting-heart"
              size={23}
              fill="currentColor"
              aria-hidden="true"
            />
          )}
        </div>
        <h2>{look.name}</h2>
        <p role="status">{message}</p>
        {isPreview && (
          <span className="preview-only">
            Preview only · your earned stage is {summary.stage}
          </span>
        )}
      </section>
      <div className="companion-actions">
        <button
          type="button"
          onClick={() => {
            setMood("happy");
            showScene();
          }}
        >
          <Hand size={19} />
          Say hello
        </button>
        <button
          type="button"
          onClick={() => {
            setMood("resting");
            showScene();
          }}
        >
          <Leaf size={19} />
          Quiet moment
        </button>
      </div>
      <p className="companion-no-credit">
        These little interactions don't change your movement points.
      </p>
      <section className="card companion-progress">
        <div className="split">
          <h2>Your shared growth</h2>
          <span className="badge">Stage {summary.stage}</span>
        </div>
        <div className="data-row">
          <span>Saved movement points</span>
          <strong>{summary.total}</strong>
        </div>
        <div
          className="meter"
          role="progressbar"
          aria-label="Points earned in this stage"
          aria-valuemin={0}
          aria-valuemax={30}
          aria-valuenow={round(summary.total % 30)}
        >
          <div style={{ width: `${((summary.total % 30) / 30) * 100}%` }} />
        </div>
        <p className="hint">
          {summary.next} points to Stage {summary.stage + 1}. Each confirmed
          minute contributes one point.
        </p>
      </section>
      <div className="section-heading">
        <h2>Growing, at your pace</h2>
        <span className="hint">3 looks to explore</span>
      </div>
      <div
        className="companion-gallery"
        role="group"
        aria-label="Companion appearance previews"
      >
        {COMPANION_LOOKS.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={look.key === item.key}
            onClick={() => {
              setPreview(item.stage);
              setMood("content");
              showScene();
            }}
          >
            <PetArt compact stage={item.stage} />
            <strong>{item.short}</strong>
            <span>
              {summary.stage >= item.stage ? (
                <>
                  <Check size={11} />
                  Unlocked
                </>
              ) : (
                <>
                  <LockKeyhole size={11} />
                  Stage {item.stage}
                </>
              )}
            </span>
          </button>
        ))}
      </div>
      {isPreview && (
        <button
          type="button"
          className="button secondary"
          onClick={() => {
            setPreview(null);
            setMood("content");
            showScene();
          }}
        >
          Back to My Companion
        </button>
      )}
      <p className="companion-reassurance">
        <Heart size={16} />
        No daily streak to keep. Missing a day never removes saved activity or
        harms your companion.
      </p>
    </div>
  );
}
