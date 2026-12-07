import React from "react";
import { weekKey, shiftDate, recordDateError } from "./model";
import { companionLook } from "./experience";

export function MoveMark({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="10" fill="currentColor" />
      <path
        d="m8 21 5-11 4 8 5-8 2 11"
        stroke="#D9F88B"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function MovementArt() {
  return (
    <svg
      className="movement-art"
      viewBox="0 0 200 190"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="106" cy="94" r="73" fill="#CEE9B1" />
      <ellipse cx="111" cy="169" rx="65" ry="9" fill="#153F37" opacity=".12" />
      <path
        d="M50 147c-7-14-9-25-6-37 13 7 17 22 17 37M158 150c-1-18 5-28 18-33 2 17-3 28-18 33"
        fill="#679879"
      />
      <path
        d="m107 107-9 29-29 22M118 111l19 23 19 22"
        stroke="#194E44"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path d="m104 65-10 33 30 9 5-24" fill="#FCF9ED" />
      <path
        d="m100 74-23 18-21-6M124 76l20 18 20-13"
        stroke="#E7A680"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="119" cy="47" r="16" fill="#E7A680" />
      <path
        d="M103 46c-5-19 25-28 31-10 2 9-4 13-4 13l-5-13-22 10Z"
        fill="#223E35"
      />
      <path
        d="m59 162 14-8M150 159l16 2"
        stroke="#FCF9ED"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="m40 54 5-9M164 47l9 5M68 28l3-10"
        stroke="#679879"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function PetArt({ compact = false, stage = 1, mood = "content" }) {
  const look = companionLook(stage);
  return (
    <svg
      className={compact ? "pet-art compact" : "pet-art"}
      viewBox="0 0 240 200"
      fill="none"
      role="img"
      aria-label={`${look.name} cat companion, ${mood}, beside a little plant`}
    >
      <ellipse cx="116" cy="177" rx="80" ry="11" fill="#D2DBC3" />
      <g
        transform={
          look.key === "cozy" ? "translate(12 17) scale(.89)" : undefined
        }
      >
        <path
          d="M154 154c50 12 57-30 35-29-14 0-5 21-30 14"
          stroke="#DF9675"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M65 153c-7-24 1-57 39-61 35-4 61 20 58 52l-2 22H72Z"
          fill="#EFAF88"
        />
        <path
          d="M66 72 64 29l34 22c11-3 23-3 33 0l33-22-3 45c10 15 3 45-45 46-47 0-62-26-50-48Z"
          fill="#F6C29E"
        />
        <path d="m72 45 2 22 16-10M154 44l-17 13 16 10" fill="#DF9675" />
        {mood === "resting" ? (
          <path
            d="M85 84h14m33 0h14"
            stroke="#453D34"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : mood === "happy" ? (
          <path
            d="M85 83q7-8 13 0M132 83q7-8 13 0"
            stroke="#453D34"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ) : (
          <>
            <ellipse cx="92" cy="82" rx="4" ry="6" fill="#453D34" />
            <ellipse cx="139" cy="82" rx="4" ry="6" fill="#453D34" />
            <circle cx="93" cy="80" r="1.4" fill="#FFF" />
            <circle cx="140" cy="80" r="1.4" fill="#FFF" />
          </>
        )}
        <path d="m110 90 5 4 5-4" fill="#A46759" />
        <path
          d="M115 94q-7 9-13 2m13-2q7 9 13 2"
          stroke="#A46759"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="80" cy="94" rx="8" ry="4" fill="#EC9A83" />
        <ellipse cx="151" cy="94" rx="8" ry="4" fill="#EC9A83" />
        <path
          d="M91 148v20m36-20v20"
          stroke="#D79572"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {look.key !== "cozy" && (
          <>
            <path
              d="M77 113q37 14 74 0l-7 16q-33 9-59-2Z"
              fill={look.key === "sunny" ? "#427F6B" : "#83A96E"}
            />
            <path
              d="m136 124 12 17 8-14-13-10Z"
              fill={look.key === "sunny" ? "#306C59" : "#6F965C"}
            />
          </>
        )}
        {look.key === "sunny" && (
          <g transform="translate(159 49)">
            <ellipse rx="6" ry="13" fill="#FFF2AB" />
            <ellipse rx="6" ry="13" transform="rotate(60)" fill="#FFF2AB" />
            <ellipse rx="6" ry="13" transform="rotate(120)" fill="#FFF2AB" />
            <circle r="5" fill="#D0A661" />
          </g>
        )}
      </g>
      <path
        d="M37 166v-37m0 22c-22-1-22-20-22-20 22-1 22 20 22 20m0-8c0-19 18-21 18-21 1 17-18 21-18 21"
        stroke="#668B60"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M23 159h29l-4 19H27Z" fill="#FAFBF2" />
      {look.key === "sunny" && (
        <g transform="translate(37 123)">
          <circle cy="-7" r="6" fill="#EDC77C" />
          <circle cx="-7" r="6" fill="#EDC77C" />
          <circle cx="7" r="6" fill="#EDC77C" />
          <circle cy="7" r="6" fill="#EDC77C" />
          <circle r="4" fill="#A38347" />
        </g>
      )}
      {mood === "resting" && (
        <text
          x="178"
          y="56"
          fill="#6D8861"
          fontSize="19"
          fontFamily="sans-serif"
          aria-hidden="true"
        >
          z z
        </text>
      )}
    </svg>
  );
}
export function WeeklyActivity({ records, today }) {
  const days = Array.from({ length: 7 }, (_, i) =>
    shiftDate(weekKey(today), i),
  );
  const data = days.map((day) => ({ day, study: 0, exercise: 0 }));
  records
    .filter((r) => !recordDateError(r.date, today))
    .forEach((r) => {
      const d = data.find((d) => d.day === r.date);
      if (!d) return;
      if (r.category === "study") d.study += Number(r.duration);
      if (r.category === "exercise" && r.intensity === "Moderate")
        d.exercise += Number(r.duration);
    });
  const max = Math.max(15, ...data.flatMap((d) => [d.study, d.exercise]));
  return (
    <div className="weekly-chart">
      <div className="chart-legend">
        <span>
          <i />
          Study breaks
        </span>
        <span>
          <i />
          Moderate exercise
        </span>
      </div>
      <div
        className="chart-bars"
        role="img"
        aria-label={data
          .map(
            (d, i) =>
              `${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i]}: ${d.study} study-break minutes, ${d.exercise} moderate exercise minutes`,
          )
          .join("; ")}
      >
        {data.map((d, i) => (
          <div
            className={`chart-day ${d.day === today ? "today" : ""}`}
            key={d.day}
          >
            <div className="bar-pair">
              <i style={{ height: `${(d.study / max) * 68}px` }} />
              <i style={{ height: `${(d.exercise / max) * 68}px` }} />
            </div>
            <span>{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
          </div>
        ))}
      </div>
      <p className="hint">
        Minutes recorded this week · bars scale to your activity.
      </p>
    </div>
  );
}
