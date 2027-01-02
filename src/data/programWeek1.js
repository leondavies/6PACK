// The free first week of the 12-week six pack program: [exercise, reps, seconds of rest].
// Two sets of everything. Only week 1 belongs here, because this repository is public.
const abs = { rest: 60 };
const lift = { rest: 90 };
const row = (name, reps, { rest }) => ({ name, reps, rest });

export const week1 = {
  gym: [
    { day: 'Monday', items: [row('Goblet squat', '8–12', lift), row('Machine chest press', '8–12', lift), row('Seated cable row', '8–12', lift), row('Dumbbell Romanian deadlift', '8–12', lift), row('Reverse crunch', '8–15', abs), row('Side plank', '20–30 sec', abs)] },
    { day: 'Wednesday', items: [row('Cable pull-through', '8–12', lift), row('Seated dumbbell press', '8–12', lift), row('Lat pulldown', '8–12', lift), row('Dumbbell step-up', '8–12', lift), row('Crunch', '8–15', abs), row('Dead bug', '6–12', abs)] },
    { day: 'Friday', items: [row('Leg press', '8–12', lift), row('Dumbbell bench press', '8–12', lift), row('Chest-supported row', '8–12', lift), row('Dumbbell glute bridge', '8–12', lift), row('Reverse crunch', '8–15', abs), row('Plank', '20–30 sec', abs)] },
  ],
  home: [
    { day: 'Monday', items: [row('Slow bodyweight squat', '8–15', lift), row('Incline push-up', '6–15', lift), row('One-arm backpack row', '8–12', lift), row('Backpack glute bridge', '10–15', lift), row('Reverse crunch', '8–15', abs), row('Side plank', '20–30 sec', abs)] },
    { day: 'Wednesday', items: [row('Backpack Romanian deadlift', '8–12', lift), row('Backpack overhead press', '8–12', lift), row('Backpack pullover', '10–15', lift), row('Split squat', '8–12', lift), row('Crunch', '8–15', abs), row('Dead bug', '6–12', abs)] },
    { day: 'Friday', items: [row('Backpack squat', '8–12', lift), row('Knee push-up', '6–15', lift), row('Bent-over backpack row', '8–12', lift), row('Towel hamstring curl', '6–12', lift), row('Reverse crunch', '8–15', abs), row('Plank', '20–30 sec', abs)] },
  ],
};
