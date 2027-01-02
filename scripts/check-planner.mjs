// Builds a plan for every combination of answers and fails if any plan breaks a
// rule. Run with: npm run check:planner
import { buildPlan, questions, avoidOptions, usable, validAnswers } from '../src/utils/buildPlan.js';

let combos = Object.entries(questions).reduce(
  (list, [key, q]) => list.flatMap((a) => q.options.map(([value]) => ({ ...a, [key]: value }))),
  [{}]
);
const avoidSets = avoidOptions.reduce((list, [value]) => [...list, ...list.map((a) => [...a, value])], [[]]);
combos = combos.flatMap((a) => avoidSets.map((avoid) => ({ ...a, avoid })));

const problems = new Map();
const stats = { shortest: Infinity, fewest: Infinity };
const needed = ['Chest', 'Back', 'Quads', 'Hamstrings and glutes'];
let swaps = 0;
const count = ({ sets }, m) =>
  m === 'legs' ? sets.Quads + sets['Hamstrings and glutes'] : m === 'arms' ? sets.Shoulders + sets['Biceps and triceps'] : sets[m];

for (const [n, answers] of combos.entries()) {
  const fail = (why) => { if (!problems.has(why)) problems.set(why, { n: 0, answers }); problems.get(why).n++; };
  if (!validAnswers(answers)) fail('answers rejected by validAnswers');
  const plan = buildPlan(answers);
  if (plan.sessions.length !== answers.days) fail('wrong number of sessions');
  for (const session of plan.sessions) {
    const lifts = session.items.filter((i) => i.slot !== 'cardio');
    stats.shortest = Math.min(stats.shortest, session.minutes / answers.minutes);
    stats.fewest = Math.min(stats.fewest, lifts.length);
    if (lifts.length < 3) fail(`${session.name} has fewer than 3 exercises`);
    if (session.minutes > answers.minutes) fail('session over the chosen time');
    if (session.minutes < answers.minutes * 0.7) fail(`${session.name} uses under 70% of ${answers.minutes} minutes`);
    if (new Set(session.items.map((i) => i.exercise?.name)).size !== session.items.length) fail('repeated exercise in a session');
    if (new Set(session.items.map((i) => i.slot)).size !== session.items.length) fail('repeated slot in a session');
    for (const item of session.items) {
      if (!item.exercise) fail(`empty slot: ${item.slot}`);
      else if (!usable(item.exercise, answers)) fail(`unsuitable exercise: ${item.exercise.name}`);
      if (new Set(item.options).size !== item.options.length) fail(`duplicate swap option in ${item.slot}`);
    }
  }
  // Every offered swap has to be applied. Sampled, because it rebuilds the plan each time.
  if (n % 97 === 0) {
    plan.sessions.forEach((session, s) => session.items.forEach((item, i) => item.options.forEach((name) => {
      const changed = buildPlan(answers, { [item.key]: name }).sessions[s];
      if (changed.items[i].exercise.name !== name) fail('swap not applied');
      if (new Set(changed.items.map((x) => x.exercise.name)).size !== changed.items.length) fail('swap repeats an exercise');
      if (changed.minutes > answers.minutes * 1.15) fail('swap makes the session far too long');
      swaps++;
    })));
  }
  for (const muscle of needed) if (!plan.sets[muscle]) fail(`no sets for ${muscle}`);
  if (!plan.sets['Abs and core'] && (answers.minutes > 30 || (answers.focus === 'none' && answers.goal !== 'strength'))) fail('no core work');
  // Hamstrings and glutes are two muscle groups counted together, so they get more room
  for (const [muscle, n] of Object.entries(plan.sets)) if (n > (muscle.includes('and glutes') ? 26 : 22)) fail(`too many weekly sets: ${muscle}`);
  const focus = { abs: 'Abs and core', chest: 'Chest', back: 'Back', legs: 'legs', arms: 'arms' }[answers.focus];
  // A focus can only add sets if that muscle is not already getting plenty
  if (focus && count(plan, focus) < 12 && count(plan, focus) <= count(buildPlan({ ...answers, focus: 'none' }), focus) && answers.minutes > 30) fail(`focus on ${answers.focus} adds no sets`);
}

console.log(`${combos.length} combinations and ${swaps} swaps checked. Fewest lifts in a session: ${stats.fewest}. Least time used: ${Math.round(stats.shortest * 100)}%.`);
for (const [why, { n, answers }] of problems) console.log(`FAIL ${why} (${n}) e.g. ${JSON.stringify(answers)}`);
process.exit(problems.size ? 1 : 0);
