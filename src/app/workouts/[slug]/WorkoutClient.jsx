"use client";

import { useState } from "react";

const locations = [["home", "Home"], ["gym", "Gym"]];
const levels = [["beginner", "Beginner"], ["intermediate", "Intermediate"], ["advanced", "Advanced"]];

function Choice({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-1.5 font-medium">{label}</legend>
      <div className="flex">
        {options.map(([key, text]) => (
          <button
            key={key}
            type="button"
            aria-pressed={value === key}
            onClick={() => onChange(key)}
            className={`-ml-px border border-ink px-3.5 py-2.5 font-semibold first:ml-0 sm:px-5 ${
              value === key ? "bg-ink text-white" : "bg-white hover:bg-gray-200"
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

// "3 sets" and "8-12 reps" sit under their own labels, so drop the unit
const withoutUnit = (text) => text.replace(/\s*(sets|reps)$/, "").replace("seconds", "sec").replace("minutes", "min").replace(/(\d)-(\d)/g, "$1–$2");

export default function WorkoutClient({ workout, params }) {
  const [level, setLevel] = useState("beginner");
  const [location, setLocation] = useState("home");

  // Keep all six in the HTML so search engines can read them, and show the chosen one.
  const sessions = levels.flatMap(([l]) => locations.map(([place]) => ({ key: `${l}-${place}`, ...workout.workouts[l]?.[place] })))
    .filter((s) => s.exercises);

  return (
    <div className="wrap">
      <div className="flex flex-wrap gap-x-10 gap-y-5 bg-gray-100 p-5 sm:p-6">
        <Choice label="Where are you training?" options={locations} value={location} onChange={setLocation} />
        <Choice label="Your level" options={levels} value={level} onChange={setLevel} />
      </div>

      {sessions.map((session) => (
        <section key={session.key} hidden={session.key !== `${level}-${location}`} className="mt-10">
          <h2 className="section-title">{session.title}</h2>
          <p className="mt-2 text-lg text-gray-700">
            {session.exercises.length} exercises, {session.duration.replace("-", "–")}
          </p>

          <ol className="mt-5 border-t-2 border-ink">
            {session.exercises.map((exercise, index) => (
              <li key={exercise.name} className="grid gap-4 border-b border-gray-200 py-6 md:grid-cols-[1fr_20rem] md:gap-10">
                <div className="flex gap-4">
                  <span className="display w-9 flex-shrink-0 text-4xl text-primary-600" aria-hidden="true">{index + 1}</span>
                  <div>
                    <h3 className="text-2xl font-extrabold leading-tight">{exercise.name}</h3>
                    <p className="mt-2 max-w-xl leading-relaxed text-gray-700">{exercise.description} {exercise.tips}</p>
                  </div>
                </div>
                <dl className="grid grid-cols-3 gap-3 pl-[3.25rem] md:pl-0">
                  {[["Sets", exercise.sets], ["Reps", exercise.reps], ["Rest", exercise.rest]].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-sm text-gray-600">{label}</dt>
                      <dd className="text-lg font-bold leading-snug">{withoutUnit(value)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <section className="mt-12 grid gap-8 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-2xl font-extrabold">Before you start</h2>
          <p className="mt-2 leading-relaxed text-gray-700">
            Warm up for five to ten minutes, then do an easy set of the first exercise. Move under control rather than
            fast, keep breathing, and stop if you feel sharp pain.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold">When it gets easy</h2>
          <p className="mt-2 leading-relaxed text-gray-700">
            Train your {params.slug} two or three times a week with at least a day between. Once you hit the top of the
            rep range on every set, add weight, pick a harder version or move up a level.
          </p>
        </div>
      </section>
    </div>
  );
}
