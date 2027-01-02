'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Logo from '../layout/Logo';
import { track } from '../../utils/analytics';
import { avoidOptions, buildPlan, questions, validAnswers } from '../../utils/buildPlan';

const STORAGE_KEY = 'workout-plan';
const blank = { focus: 'none', avoid: [] };

// What the plan is for, so we know what people want. Never add the safety answers,
// a stopped plan or the movements to leave out: those say something about health.
const planDetails = ({ goal, level, days, minutes, kit, focus }) => ({
  plan_goal: goal,
  plan_level: ['', 'new', '6_months', '2_years'][level],
  plan_days: days,
  plan_minutes: minutes,
  plan_equipment: { n: 'none', d: 'dumbbells', g: 'gym' }[kit],
  plan_focus: focus,
});

// Storage can be blocked, in which case the plan just is not kept
const save = (answers, swaps) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, swaps })); } catch {}
};
const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return validAnswers(saved?.answers) ? { answers: saved.answers, swaps: saved.swaps || {} } : null;
  } catch { return null; }
};

const optionClass =
  'block cursor-pointer border border-ink bg-white px-4 py-2.5 font-semibold hover:bg-gray-200 peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-600';

function Question({ id, number, label, hint, error, options, selected, onChange, type = 'radio' }) {
  return (
    <fieldset className="border-b border-gray-300 py-6" aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="float-left mb-3 w-full text-xl font-bold leading-snug">{number}. {label}</legend>
      <div className="clear-both">
        {hint && <p className="mb-3 max-w-2xl text-gray-700">{hint}</p>}
        {error && <p id={`${id}-error`} className="mb-3 font-semibold text-primary-700">Choose an answer to continue.</p>}
        <div className="flex flex-wrap gap-2">
          {options.map(([value, text]) => (
            <div key={value} className="relative">
              <input
                type={type}
                id={`${id}-${value}`}
                name={id}
                value={value}
                checked={selected.includes(value)}
                onChange={() => onChange(value)}
                className="peer sr-only"
              />
              <label htmlFor={`${id}-${value}`} className={optionClass}>{text}</label>
            </div>
          ))}
        </div>
      </div>
    </fieldset>
  );
}

function Form({ initial, onBuild }) {
  const [answers, setAnswers] = useState(initial);
  const [adult, setAdult] = useState(null);
  const [health, setHealth] = useState(null);
  const [missing, setMissing] = useState([]);
  const started = useRef(false);

  const stopped = adult === 'no' || health === 'yes';

  const submit = (event) => {
    event.preventDefault();
    const gaps = [
      ...(adult ? [] : ['adult']),
      ...(health ? [] : ['health']),
      ...Object.keys(questions).filter((key) => answers[key] === undefined),
    ];
    setMissing(gaps);
    if (gaps.length) {
      document.querySelector(`input[name="${gaps[0]}"]`)?.focus();
      return;
    }
    if (!stopped) onBuild(answers);
  };

  const answered = (key) => {
    if (!started.current) track('planner_start');
    started.current = true;
    setMissing((list) => list.filter((item) => item !== key));
  };

  return (
    <form id="planner-form" onSubmit={submit} noValidate className="bg-gray-100 px-5 pb-8 pt-6 sm:px-8">
      <h2 className="section-title">Check it’s safe first</h2>
      <Question
        id="adult" number={1} label="Are you 18 or over?" options={[['yes', 'Yes'], ['no', 'No']]}
        selected={[adult]} error={missing.includes('adult')} onChange={(v) => { setAdult(v); answered('adult'); }}
      />
      <Question
        id="health" number={2} label="Do any of these apply to you?"
        hint={
          <>
            Chest pain, dizziness or fainting. A heart condition, high blood pressure or another medical condition that
            exercise could affect. An injury or recent surgery. Pregnancy, or a birth in the last few months. An eating
            disorder, now or recently.
          </>
        }
        options={[['no', 'No, none of them'], ['yes', 'Yes, at least one']]}
        selected={[health]} error={missing.includes('health')} onChange={(v) => { setHealth(v); answered('health'); }}
      />

      <div role="status">
        {stopped && (
          <div className="mt-6 border-y-2 border-ink py-5">
            <h3 className="text-2xl font-bold">This planner isn’t right for you at the moment</h3>
            {health === 'yes' ? (
              <p className="mt-2 max-w-2xl leading-relaxed text-gray-700">
                Talk to your GP or a physio before you start. They can tell you what is safe and what to leave out. For free
                advice at any hour, call Healthline on <a href="tel:0800611116" className="link">0800 611 116</a>. If you have
                chest pain now, call <a href="tel:111" className="link">111</a>.
              </p>
            ) : (
              <p className="mt-2 max-w-2xl leading-relaxed text-gray-700">
                These plans are written for adults. A PE teacher, sports coach or trainer at your gym can set you up with
                something that suits you and check your technique.
              </p>
            )}
          </div>
        )}
      </div>

      {!stopped && (
        <>
          <h2 className="section-title mt-10">Your plan</h2>
          {Object.entries(questions).map(([key, question], index) => (
            <Question
              key={key} id={key} number={index + 3} label={question.label} hint={question.hint} options={question.options}
              selected={[answers[key]]} error={missing.includes(key)}
              onChange={(value) => { setAnswers({ ...answers, [key]: value }); answered(key); }}
            />
          ))}
          <Question
            id="avoid" type="checkbox" number={9} label="Anything you want to leave out?"
            hint="Optional. Pick any that don’t suit you and we’ll use something else. If a movement hurts, see a physio." options={avoidOptions}
            selected={answers.avoid}
            onChange={(value) =>
              setAnswers({
                ...answers,
                avoid: answers.avoid.includes(value) ? answers.avoid.filter((a) => a !== value) : [...answers.avoid, value],
              })
            }
          />
          <button type="submit" className="btn mt-8 w-full text-lg sm:w-auto sm:px-10">Build my plan</button>
          {missing.length > 0 && (
            <p role="alert" className="mt-3 font-semibold text-primary-700">
              {missing.length === 1 ? 'One question still needs' : `${missing.length} questions still need`} an answer.
            </p>
          )}
        </>
      )}
    </form>
  );
}

const restText = (rest) => (rest < 120 ? `${rest} sec` : `${Math.floor(rest / 60)}${rest % 60 ? '½' : ''} min`);

function Exercise({ item, onSwap }) {
  const { exercise, options, key } = item;
  return (
    <li className="grid gap-4 border-b border-gray-200 py-5 md:grid-cols-[1fr_22rem] md:gap-10 print:break-inside-avoid print:grid-cols-[1fr_16rem] print:gap-4 print:py-2">
      <div>
        <h4 className="text-xl font-extrabold leading-tight print:text-base">{exercise.name}</h4>
        <p className="mt-1.5 max-w-xl leading-relaxed text-gray-700 print:mt-0.5 print:text-xs">{exercise.cue}</p>
        {options.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 print:hidden">
            <label htmlFor={`swap-${key}`} className="text-sm text-gray-700">
              Swap<span className="sr-only"> {exercise.name}</span>
            </label>
            <select
              id={`swap-${key}`}
              value={exercise.name}
              onChange={(event) => onSwap(key, event.target.value)}
              className="max-w-full border border-gray-400 bg-white px-2 py-2"
            >
              {options.map((name) => <option key={name}>{name}</option>)}
            </select>
          </div>
        )}
        {/* Space to write the weight used each week */}
        <div aria-hidden="true" className="mt-1 hidden gap-1 print:flex">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((week) => (
            <span key={week} className="h-7 w-9 border border-gray-400 pl-0.5 text-[8px] leading-tight text-gray-600">Wk {week}</span>
          ))}
        </div>
      </div>
      <dl className="grid grid-cols-[3rem_1fr_4.5rem] gap-3">
        {[['Sets', item.sets], [exercise.hold || item.slot === 'cardio' ? 'Time' : 'Reps', item.reps], ['Rest', restText(item.rest)]].map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-gray-600 print:text-xs">{label}</dt>
            <dd className="text-lg font-bold leading-snug print:text-sm">{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

const cardioAdvice = {
  muscle: 'Walk on your other days if you like. It will not cost you muscle.',
  strength: 'Keep the other days easy, such as a walk, so you are fresh for the next session.',
  fatloss: 'Walk for 30 minutes or more on most other days. Training helps you keep muscle, but food decides most of the fat loss.',
  fitness: 'Add a walk, swim or ride on two or three other days, at a pace where you can still talk.',
};

function Plan({ answers, swaps, onSwap, onEdit, headingRef }) {
  const plan = buildPlan(answers, swaps);
  const label = (key) => questions[key].options.find(([value]) => value === answers[key])[1];
  const food = {
    fatloss: ['/calculators/macro/weight-loss/', 'fat-loss macro calculator'],
    muscle: ['/calculators/macro/muscle-gain/', 'muscle-gain macro calculator'],
  }[answers.goal] || ['/calculators/macro/', 'macro calculator'];
  const spare = answers.level === 1 ? '2 or 3' : '1 or 2';

  return (
    <div>
      <div className="mb-5 hidden items-end justify-between border-b-2 border-ink pb-3 print:flex">
        <Logo />
        <span className="font-semibold">www.6pack.co.nz/workout-planner</span>
      </div>
      <h2 ref={headingRef} tabIndex={-1} className="section-title scroll-mt-24 outline-none">Your 8-week plan</h2>
      <p className="mt-3 text-lg text-gray-700">
        {label('goal')}, {answers.days} days a week, {answers.minutes} minutes, {label('kit').toLowerCase()}.
      </p>
      <div className="mt-5 flex flex-wrap gap-3 print:hidden">
        <button type="button" className="btn" onClick={() => { track('planner_print'); window.print(); }}>Print or save as PDF</button>
        <button type="button" className="btn-line" onClick={onEdit}>Change my answers</button>
      </div>
      <p className="mt-3 text-sm text-gray-700 print:hidden">
        This plan is saved in this browser only, so it won’t show up on your other devices.
      </p>

      {plan.notes.map((note) => (
        <p key={note} className="mt-5 max-w-2xl border-l-4 border-ink pl-4 leading-relaxed">{note}</p>
      ))}

      <section className="mt-10 grid gap-8 md:grid-cols-2 md:gap-14 print:mt-4 print:grid-cols-2 print:gap-6 print:text-xs">
        <div>
          <h3 className="text-2xl font-extrabold print:text-base">How to run it</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-gray-700">
            <li><strong>Every session:</strong> warm up for five minutes, then do a lighter set of your first lift.</li>
            <li><strong>Weeks 1 and 2:</strong> start light. Finish each set feeling you could do 3 or 4 more reps.</li>
            <li><strong>Weeks 3 to 8:</strong> work harder. Stop when you have about {spare} good reps left.</li>
            <li><strong>Moving up:</strong> when every set reaches the top of the rep range, add a little weight. If you can’t add weight, lower more slowly or swap to a harder version.</li>
            <li><strong>Other days:</strong> {cardioAdvice[answers.goal]}</li>
          </ol>
        </div>
        <div>
          <h3 className="text-2xl font-extrabold print:text-base">Sets per muscle each week</h3>
          <table className="mt-3 w-full text-left">
            <tbody className="tabular-nums">
              {Object.entries(plan.sets).map(([muscle, sets]) => (
                <tr key={muscle} className="border-b border-gray-200">
                  <th scope="row" className="py-1.5 font-normal print:py-0">{muscle}</th>
                  <td className="py-1.5 text-right font-bold print:py-0">{sets}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {plan.sessions.map((session) => (
        <section key={session.day} className="mt-12 print:mt-6">
          <h3 className="display text-4xl sm:text-5xl print:break-after-avoid print:text-2xl">{session.day}: {session.name[0].toLowerCase() + session.name.slice(1)}</h3>
          <p className="mt-2 text-gray-700 print:text-xs">About {session.minutes} minutes, including the warm-up.</p>
          <ul className="mt-4 border-t-2 border-ink">
            {session.items.map((item) => <Exercise key={item.key} item={item} onSwap={onSwap} />)}
          </ul>
        </section>
      ))}

      <section className="mt-12 max-w-2xl leading-relaxed text-gray-700 print:mt-4 print:text-xs">
        <p>
          <strong className="text-ink">Move the days to suit your week,</strong> but keep the order and the gaps. Stop if you
          feel sharp pain, chest pain or dizziness.
        </p>
        <p className="mt-3 print:hidden">
          Next, set your food with the <Link href={food[0]} data-cta="planner_food" className="link">{food[1]}</Link>
          {answers.kit === 'g' && <>, or <Link href="/gym-finder/" data-cta="planner_gym" className="link">find a gym near you</Link></>}.
        </p>
      </section>
    </div>
  );
}

// The questions are in the prerendered HTML. A saved plan replaces them after load.
export default function WorkoutPlanner() {
  const [plan, setPlan] = useState(null);
  const [editing, setEditing] = useState(true);
  const [moved, setMoved] = useState(0);
  const topRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const saved = load();
    if (!saved) return;
    setPlan(saved);
    setEditing(false);
    track('planner_reopen');
  }, []);

  // After building or editing, bring the new view to the top
  useEffect(() => {
    if (!moved) return;
    topRef.current?.scrollIntoView({ block: 'start' });
    headingRef.current?.focus({ preventScroll: true });
  }, [moved]);

  const show = (next, isEditing) => {
    setPlan(next);
    setEditing(isEditing);
    setMoved((n) => n + 1);
  };

  return (
    <div ref={topRef} className="wrap scroll-mt-20 pb-16">
      {editing ? (
        <Form
          initial={plan?.answers || blank}
          onBuild={(answers) => {
            save(answers, {});
            track('planner_complete', planDetails(answers));
            show({ answers, swaps: {} }, false);
          }}
        />
      ) : (
        <Plan
          {...plan}
          headingRef={headingRef}
          onEdit={() => show(plan, true)}
          onSwap={(key, name) => {
            const swaps = { ...plan.swaps, [key]: name };
            save(plan.answers, swaps);
            track('planner_swap', { exercise: name });
            setPlan({ ...plan, swaps });
          }}
        />
      )}
    </div>
  );
}
