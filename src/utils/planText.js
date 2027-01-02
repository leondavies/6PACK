// Wording shared by the plan on the page and the plan in the email

const otherDays = {
  muscle: 'Walk on your other days if you like. It will not cost you muscle.',
  strength: 'Keep the other days easy, such as a walk, so you are fresh for the next session.',
  fatloss: 'Walk for 30 minutes or more on most other days. Training helps you keep muscle, but food decides most of the fat loss.',
  fitness: 'Add a walk, swim or ride on two or three other days, at a pace where you can still talk.',
};

export const howToRun = ({ goal, level }) => [
  ['Every session:', 'warm up for five minutes, then do a lighter set of your first lift.'],
  ['Weeks 1 and 2:', 'start light. Finish each set feeling you could do 3 or 4 more reps.'],
  ['Weeks 3 to 8:', `work harder. Stop when you have about ${level === 1 ? '2 or 3' : '1 or 2'} good reps left.`],
  ['Moving up:', 'when every set reaches the top of the rep range, add a little weight. If you can’t add weight, lower more slowly or swap to a harder version.'],
  ['Other days:', otherDays[goal]],
];

export const restText = (rest) => (rest < 120 ? `${rest} sec` : `${Math.floor(rest / 60)}${rest % 60 ? '½' : ''} min`);

export const sessionTitle = ({ day, name }) => `${day}: ${name[0].toLowerCase()}${name.slice(1)}`;
