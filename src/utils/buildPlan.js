import { exercises } from '../data/exercises.js';

// Turns questionnaire answers into a weekly plan. Pure and deterministic: the
// same answers always give the same plan, so `npm run check:planner` can test
// every combination.

export const questions = {
  goal: {
    label: 'What is your main goal?',
    options: [
      ['muscle', 'Build muscle'],
      ['strength', 'Get stronger'],
      ['fatloss', 'Lose fat'],
      ['fitness', 'General fitness'],
    ],
  },
  level: {
    label: 'How long have you been lifting regularly?',
    options: [[1, 'I’m new to it'], [2, '6 months or more'], [3, '2 years or more']],
  },
  days: {
    label: 'How many days a week can you train?',
    options: [[2, '2'], [3, '3'], [4, '4'], [5, '5']],
  },
  minutes: {
    label: 'How long is each session?',
    options: [[30, '30 min'], [45, '45 min'], [60, '60 min']],
  },
  kit: {
    label: 'What can you train with?',
    hint: 'No gym gear means bodyweight and a backpack you can load with books or bottles.',
    options: [['n', 'No gym gear'], ['d', 'Dumbbells'], ['g', 'Full gym']],
  },
  focus: {
    label: 'Want extra work on anything?',
    options: [
      ['none', 'No, keep it even'],
      ['abs', 'Abs'],
      ['chest', 'Chest'],
      ['back', 'Back'],
      ['legs', 'Legs'],
      ['arms', 'Shoulders and arms'],
    ],
  },
};

export const avoidOptions = [
  ['jumping', 'Jumping'],
  ['overhead', 'Overhead pressing'],
  ['knee', 'Deep knee bending'],
  ['hinge', 'Bending over with weight'],
];

// Slots are in order of importance: short sessions keep the first few.
const sessions = {
  fullA: { name: 'Full body A', type: 'full', slots: ['squat', 'hpush', 'hpull', 'hinge', 'coreflex', 'vpush', 'biceps', 'calf'] },
  fullB: { name: 'Full body B', type: 'full', slots: ['hinge', 'hpush', 'vpull', 'lunge', 'corestab', 'vpush', 'triceps', 'calf'] },
  fullC: { name: 'Full body C', type: 'full', slots: ['squat', 'vpush', 'hpull', 'glute', 'hpush', 'coreflex', 'biceps', 'triceps'] },
  upperA: { name: 'Upper body A', type: 'upper', slots: ['hpush', 'hpull', 'vpush', 'vpull', 'triceps', 'biceps', 'sidedelt'] },
  upperB: { name: 'Upper body B', type: 'upper', slots: ['hpull', 'hpush', 'vpull', 'vpush', 'biceps', 'triceps', 'chest2'] },
  lowerA: { name: 'Lower body A', type: 'lower', slots: ['squat', 'hinge', 'coreflex', 'lunge', 'calf', 'glute'] },
  lowerB: { name: 'Lower body B', type: 'lower', slots: ['hinge', 'squat', 'corestab', 'glute', 'lunge', 'calf'] },
};

// Spaced so the same muscles are never trained on back-to-back days
const weeks = {
  2: [['Monday', 'fullA'], ['Thursday', 'fullB']],
  3: [['Monday', 'fullA'], ['Wednesday', 'fullB'], ['Friday', 'fullC']],
  4: [['Monday', 'upperA'], ['Tuesday', 'lowerA'], ['Thursday', 'upperB'], ['Friday', 'lowerB']],
  5: [['Monday', 'upperA'], ['Tuesday', 'lowerA'], ['Thursday', 'fullA'], ['Saturday', 'upperB'], ['Sunday', 'lowerB']],
};

const focusSlots = {
  none: {},
  abs: { full: ['coreflex', 'corestab'], upper: ['corestab'], lower: ['coreflex'] },
  chest: { full: ['hpush', 'chest2'], upper: ['hpush', 'chest2'] },
  back: { full: ['hpull', 'vpull'], upper: ['hpull', 'vpull'] },
  legs: { full: ['squat', 'lunge'], upper: ['glute'], lower: ['squat', 'lunge', 'glute'] },
  arms: { full: ['biceps', 'triceps', 'sidedelt'], upper: ['sidedelt', 'biceps', 'triceps'] },
};

// If a slot has nothing usable, try these instead
const fallbacks = { vpush: ['sidedelt', 'chest2'] };

const compound = new Set(['squat', 'hinge', 'lunge', 'glute', 'hpush', 'vpush', 'hpull', 'vpull']);
// Lifts worth loading heavily when the goal is strength
const heavy = new Set(['squat', 'hinge', 'hpush', 'vpush', 'hpull', 'vpull']);
const core = new Set(['coreflex', 'corestab']);

const muscleOf = {
  squat: 'Quads', lunge: 'Quads', hinge: 'Hamstrings and glutes', glute: 'Hamstrings and glutes',
  hpush: 'Chest', chest2: 'Chest', hpull: 'Back', vpull: 'Back', vpush: 'Shoulders', sidedelt: 'Shoulders',
  biceps: 'Biceps and triceps', triceps: 'Biceps and triceps', coreflex: 'Abs and core', corestab: 'Abs and core',
};
const mainMuscles = ['Chest', 'Back', 'Quads', 'Hamstrings and glutes'];

const WARM_UP = 5 * 60;
const CHANGEOVER = 45;

export const usable = (exercise, { kit, level, avoid }) =>
  exercise.kit.includes(kit) && level >= exercise.min && level <= exercise.max && !exercise.avoid.some((a) => avoid.includes(a));

const optionsFor = (slot, answers) => exercises.filter((e) => e.slot === slot && usable(e, answers));

function prescribe(exercise, { goal, level, minutes }) {
  const isMain = compound.has(exercise.slot);
  const isHeavy = goal === 'strength' && heavy.has(exercise.slot) && !exercise.side && !exercise.bw;
  if (exercise.slot === 'cardio') return { reps: '30 sec hard', rest: 30, work: 30 };

  let reps;
  if (exercise.hold) reps = level === 1 ? '20–30 sec' : '30–45 sec';
  else if (exercise.bw) reps = level === 1 ? '6–12' : '8–15';
  else if (!isMain) reps = '10–15';
  else if (isHeavy) reps = level === 1 ? '6–8' : '4–6';
  else if (goal === 'muscle' || goal === 'strength') reps = level === 1 ? '8–12' : '6–10';
  else reps = '8–12';

  let rest = 60;
  if (isMain) rest = minutes === 30 ? 75 : 90;
  if (isHeavy) rest = minutes === 30 ? 120 : 150;
  if (isMain && goal === 'muscle' && minutes > 30) rest = 120;

  return { reps: exercise.side ? `${reps} each side` : reps, rest, work: exercise.side ? 75 : 40 };
}

const seconds = ({ sets, work, rest }) => sets * (work + rest) + CHANGEOVER;
const total = (items) => WARM_UP + items.reduce((sum, item) => sum + seconds(item), 0);

function buildSession(key, index, answers, swaps, timesUsed) {
  const { name, type, slots } = sessions[key];
  const { goal, level, days, minutes, focus } = answers;
  // Under an hour there is only room for two without losing core or back work
  const focused = (focusSlots[focus][type] || []).slice(0, minutes === 60 ? 3 : 2);

  // Keep the main lifts, then the focus slots, then everything else. Full body
  // sessions put core after the first focus slot so a busy plan never loses it.
  const wanted = [
    ...new Set(
      type === 'full'
        ? [...slots.slice(0, 3), ...focused.slice(0, 1), ...(focused.length > 1 ? slots.filter((s) => core.has(s)) : []), ...focused, ...slots]
        : [...slots.slice(0, 2), ...focused, ...slots]
    ),
  ];
  const resolved = [];
  for (const slot of wanted) {
    const match = [slot, ...(fallbacks[slot] || [])].find(
      (s) => optionsFor(s, answers).length && !resolved.includes(s) && (s === slot || !wanted.includes(s))
    );
    if (match) resolved.push(match);
  }

  const limit = minutes * 60;
  const maxExercises = { 30: 5, 45: 6, 60: 7 }[minutes];
  const picked = [];
  const pick = (slot) => {
    // Substitutes are there for people avoiding a movement, so they come last
    const all = optionsFor(slot, answers);
    const options = all.some((e) => !e.sub) ? all.filter((e) => !e.sub) : all;
    // Use something new before repeating a lift from earlier in the week
    const fewest = Math.min(...options.map((e) => timesUsed[e.name] || 0));
    return options.find((e) => (timesUsed[e.name] || 0) === fewest);
  };

  const cardio = [];
  if ((goal === 'fatloss' || goal === 'fitness') && minutes >= 45) {
    const exercise = pick('cardio');
    cardio.push({ exercise, slot: 'cardio', sets: 6, ...prescribe(exercise, answers) });
  }

  for (const slot of resolved) {
    if (picked.length === maxExercises) break;
    const exercise = pick(slot);
    const item = { exercise, slot, sets: 2, ...prescribe(exercise, answers) };
    if (total([...picked, item, ...cardio]) <= limit) picked.push(item);
  }

  // Spend any time left on extra sets. Focus slots go first and get the most.
  const addSets = (items, target) => {
    for (let sets = 3; sets <= target; sets++) {
      for (const item of items) {
        if (item.sets === sets - 1 && total([...picked, ...cardio]) + item.work + item.rest <= limit) item.sets = sets;
      }
    }
  };
  const focusItems = picked.filter((i) => focused.includes(i.slot));
  addSets(focusItems, 3);
  // With three or more days, one focus lift per session gets a fourth set, or it adds up to too much.
  // Abs are already in all five sessions of a five-day week, so they get none.
  for (const item of days === 5 && focus === 'abs' ? [] : focusItems) {
    addSets([item], 4);
    if (days > 2 && item.sets === 4) break;
  }
  addSets(picked, 3);
  if (level === 3) addSets(picked.filter((i) => compound.has(i.slot)), 4);

  // Big lifts first, core near the end, cardio last
  const rank = ({ slot }) => (compound.has(slot) ? 0 : core.has(slot) ? 2 : 1);
  const items = [...picked.sort((a, b) => rank(a) - rank(b)), ...cardio];
  items.forEach(({ exercise }) => { timesUsed[exercise.name] = (timesUsed[exercise.name] || 0) + 1; });

  const swapped = items.map((item) => {
    const choice = swaps[`${index}:${item.slot}`];
    const options = optionsFor(item.slot, answers);
    const exercise = options.find((e) => e.name === choice) || item.exercise;
    return { ...item, exercise, ...prescribe(exercise, answers), key: `${index}:${item.slot}`, options: options.map((e) => e.name) };
  });

  return { name, items: swapped, minutes: Math.ceil(total(swapped) / 60) };
}

export function buildPlan(answers, swaps = {}) {
  const timesUsed = {};
  const plan = weeks[answers.days].map(([day, key], index) => ({
    day,
    ...buildSession(key, index, answers, swaps, timesUsed),
  }));

  const sets = Object.fromEntries([...new Set(Object.values(muscleOf))].map((m) => [m, 0]));
  plan.forEach(({ items }) => items.forEach(({ slot, sets: n }) => { if (muscleOf[slot]) sets[muscleOf[slot]] += n; }));

  const notes = [];
  const missed = Object.keys(sets).filter((m) => sets[m] === 0);
  if (missed.length) {
    notes.push(`There is no time for separate exercises for: ${missed.map((m) => m.toLowerCase()).join('; ')}. Pressing and pulling still train your shoulders and arms. Pick longer sessions if you want more.`);
  }
  const lowest = Math.min(...mainMuscles.map((m) => sets[m]));
  if (answers.goal === 'muscle' && answers.level > 1 && lowest < 10) {
    notes.push('Some muscles get fewer than the 10 or so weekly sets suggested for growth. You can still build muscle on this, but longer sessions or another day would help.');
  }
  if (answers.goal === 'strength' && answers.kit === 'n') {
    notes.push('You will get stronger on this, but heavy weights are the best way to build maximum strength. If that is the aim, join a gym or buy dumbbells when you can.');
  }

  return { sessions: plan, sets, notes };
}

// Checks answers loaded from the browser, in case the questions have changed since
export function validAnswers(answers) {
  return Boolean(
    answers &&
      Object.entries(questions).every(([key, q]) => q.options.some(([value]) => value === answers[key])) &&
      Array.isArray(answers.avoid) &&
      answers.avoid.every((a) => avoidOptions.some(([value]) => value === a))
  );
}
