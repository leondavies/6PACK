// Exercise library for the workout planner (src/utils/buildPlan.js).
//
// Each row: [name, kit, levels, cue, options]
//   kit     which equipment answers can use it: n = no gym gear, d = dumbbells, g = full gym
//   levels  'min-max', where 1 = new, 2 = 6 months or more, 3 = 2 years or more
//   options avoid: movements that rule it out ('jumping', 'overhead', 'knee', 'hinge')
//           side: done one side at a time
//           hold: measured in seconds, not reps
//           bw:   bodyweight only, so reps go up instead of weight
//           sub:  a substitute, only picked when nothing else in the slot is usable
// Rows are in order of preference within each slot. Every slot needs at least one
// usable row for every kit, level and set of avoided movements, unless buildPlan
// has a fallback for it. Run `npm run check:planner` after any change.

const rows = {
  squat: [
    ['Goblet squat', 'd', '1-3', 'Hold one dumbbell against your chest. Sit down between your hips and keep your heels on the floor.', { avoid: ['knee'] }],
    ['Leg press', 'g', '1-1', 'Lower until your knees are at about 90 degrees. Keep your lower back on the pad.', { avoid: ['knee'] }],
    ['Barbell back squat', 'g', '2-3', 'Brace before you go down. Set the safety bars just below your lowest point.', { avoid: ['knee'] }],
    ['Backpack squat', 'n', '1-3', 'Hug a loaded backpack to your chest and sit down between your hips.', { avoid: ['knee'] }],
    ['Slow bodyweight squat', 'n', '1-3', 'Take four seconds to lower, pause for one, then stand up.', { avoid: ['knee'], bw: true }],
    ['Dumbbell front squat', 'd', '2-3', 'Rest a dumbbell on each shoulder and keep your elbows up.', { avoid: ['knee'] }],
    ['Leg press', 'g', '2-3', 'Lower until your knees are at about 90 degrees. Keep your lower back on the pad.', { avoid: ['knee'] }],
    ['Goblet squat', 'g', '1-3', 'Hold one dumbbell against your chest. Sit down between your hips and keep your heels on the floor.', { avoid: ['knee'] }],
    ['Barbell front squat', 'g', '3-3', 'Keep your elbows high so the bar stays on your shoulders.', { avoid: ['knee'] }],
    ['High box squat', 'ndg', '1-3', 'Sit back to a seat well above knee height, touch it lightly and stand up. Hold weight if you need it harder.', { sub: true }],
  ],
  hinge: [
    ['Dumbbell Romanian deadlift', 'd', '1-3', 'Push your hips back with a slight knee bend. Stop when you feel your hamstrings stretch.', { avoid: ['hinge'] }],
    ['Dumbbell Romanian deadlift', 'g', '1-1', 'Push your hips back with a slight knee bend. Stop when you feel your hamstrings stretch.', { avoid: ['hinge'] }],
    ['Barbell Romanian deadlift', 'g', '2-3', 'Keep the bar close to your legs and push your hips back. Stop when your hamstrings stretch.', { avoid: ['hinge'] }],
    ['Deadlift', 'g', '2-3', 'Start with the bar over the middle of your feet. Brace, then push the floor away.', { avoid: ['hinge'] }],
    ['Backpack Romanian deadlift', 'n', '1-3', 'Hold a loaded backpack by its straps, push your hips back and keep your back flat.', { avoid: ['hinge'] }],
    ['Single-leg Romanian deadlift', 'nd', '2-3', 'Hinge on one leg with your hips level. Touch a wall for balance if you need it.', { avoid: ['hinge'], side: true }],
    ['Cable pull-through', 'g', '1-2', 'Face away from a low cable. Push your hips back, then squeeze your glutes to stand.', { avoid: ['hinge'] }],
    ['Towel hamstring curl', 'nd', '1-3', 'Lie on your back with your heels on a towel on a smooth floor. Lift your hips, slide your heels out and pull them back.', { bw: true, sub: true }],
    ['Leg curl machine', 'g', '1-3', 'Line your knee up with the pivot. Lower the weight slower than you lifted it.'],
  ],
  lunge: [
    ['Reverse lunge', 'n', '1-3', 'Step back and lower under control. Hold a backpack once bodyweight is easy.', { avoid: ['knee'], side: true }],
    ['Dumbbell reverse lunge', 'dg', '1-3', 'Step back, lower under control and push up through your front foot.', { avoid: ['knee'], side: true }],
    ['Bulgarian split squat', 'ndg', '2-3', 'Put your back foot on a chair or bench. Most of your weight stays on the front leg.', { avoid: ['knee'], side: true }],
    ['Split squat', 'nd', '1-2', 'Keep both feet planted and lower straight down. Hold a wall if you wobble.', { avoid: ['knee'], side: true }],
    ['Dumbbell step-up', 'dg', '1-3', 'Use a knee-height step. Push through the top foot, not the bottom one.', { avoid: ['knee'], side: true }],
    ['Low step-up', 'ndg', '1-3', 'Use a normal stair. Step up slowly and lower for three seconds.', { side: true, sub: true }],
  ],
  glute: [
    ['Dumbbell glute bridge', 'd', '1-3', 'Lie on your back with a dumbbell across your hips. Lift until your body is straight and pause.'],
    ['Barbell hip thrust', 'g', '2-3', 'Rest your upper back on a bench and pad the bar. Tuck your chin and lift your hips.'],
    ['Dumbbell glute bridge', 'g', '1-1', 'Lie on your back with a dumbbell across your hips. Lift until your body is straight and pause.'],
    ['Backpack glute bridge', 'n', '1-3', 'Lie on your back with a loaded backpack on your hips. Lift, pause, then lower slowly.'],
    ['Single-leg glute bridge', 'nd', '2-3', 'Keep your hips level as you lift. Pause for a second at the top.', { side: true, bw: true }],
    ['Cable kickback', 'g', '1-3', 'Hold the frame and push one leg straight back without arching your lower back.', { side: true }],
  ],
  hpush: [
    ['Dumbbell floor press', 'd', '1-3', 'Lie on the floor and lower until your upper arms touch it. Press straight up.'],
    ['Machine chest press', 'g', '1-1', 'Set the handles level with the middle of your chest. Do not let the weights slam.'],
    ['Barbell bench press', 'g', '2-3', 'Keep your feet planted and shoulder blades pulled back. Use safety bars or a spotter.'],
    ['Dumbbell bench press', 'g', '1-3', 'Lower to the sides of your chest with your elbows at about 45 degrees.'],
    ['Incline push-up', 'nd', '1-1', 'Put your hands on a bench or sturdy table. Keep your body in one straight line.', { bw: true }],
    ['Push-up', 'nd', '2-3', 'Lower your chest to just above the floor with your elbows at about 45 degrees.', { bw: true }],
    ['Knee push-up', 'nd', '1-1', 'Keep a straight line from your knees to your head. Do not let your hips sag.', { bw: true }],
    ['Feet-raised push-up', 'nd', '2-3', 'Put your feet on a chair. Keep your stomach tight so your back does not dip.', { bw: true }],
    ['Backpack push-up', 'n', '3-3', 'Wear a loaded backpack high on your back with the straps tight.'],
    ['Incline dumbbell press', 'g', '2-3', 'Set the bench to about 30 degrees. Lower to your upper chest.'],
  ],
  chest2: [
    ['Dumbbell floor fly', 'd', '1-3', 'Keep a soft bend in your elbows and open your arms until they touch the floor.'],
    ['Cable fly', 'g', '1-3', 'Keep a soft bend in your elbows and bring your hands together in front of your chest.'],
    ['Pec deck', 'g', '1-3', 'Keep your shoulder blades on the pad. Stop when your chest stretches.'],
    ['Slow incline push-up', 'n', '1-1', 'Hands on a sturdy table. Lower for four seconds, then push up.', { bw: true }],
    ['Wall push-up', 'n', '1-1', 'Stand an arm’s length from a wall and lower your chest to it.', { bw: true }],
    ['Wide push-up', 'n', '2-3', 'Set your hands wider than your shoulders. Stop if the front of your shoulder hurts.', { bw: true }],
    ['Pause push-up', 'n', '2-3', 'Hold for two seconds just above the floor on every rep.', { bw: true }],
    ['Dumbbell squeeze press', 'd', '1-3', 'Press two dumbbells together hard the whole way up and down.'],
  ],
  vpush: [
    ['Seated dumbbell press', 'dg', '1-3', 'Press from shoulder height to straight overhead. Keep your ribs down.', { avoid: ['overhead'] }],
    ['Barbell overhead press', 'g', '2-3', 'Squeeze your glutes, move your head back to clear the bar and press straight up.', { avoid: ['overhead'] }],
    ['Backpack overhead press', 'n', '1-3', 'Hold the sides of a loaded backpack at your chest and press it overhead.', { avoid: ['overhead'] }],
    ['Pike push-up', 'n', '2-3', 'Lift your hips high and lower the top of your head towards the floor.', { avoid: ['overhead'], bw: true }],
    ['One-arm dumbbell press', 'd', '1-3', 'Stand tall and do not lean away from the weight.', { avoid: ['overhead'], side: true }],
    ['Machine shoulder press', 'g', '1-3', 'Start with the handles at about chin height. Keep your back on the pad.', { avoid: ['overhead'] }],
  ],
  sidedelt: [
    ['Dumbbell lateral raise', 'dg', '1-3', 'Lift out to the sides to shoulder height. Go light and do not swing.'],
    ['Bottle lateral raise', 'n', '1-3', 'Use two full drink bottles. Lift to shoulder height and lower for three seconds.'],
    ['Cable lateral raise', 'g', '1-3', 'Stand side-on to a low cable and lift to shoulder height.', { side: true }],
    ['Backpack front raise', 'n', '1-3', 'Hold a light backpack with both hands and lift it to shoulder height.'],
    ['Dumbbell rear raise', 'dg', '2-3', 'Hinge forward and lift your arms out wide. Lead with your elbows.', { avoid: ['hinge'] }],
  ],
  hpull: [
    ['One-arm dumbbell row', 'd', '1-3', 'Support yourself with one hand on a chair. Pull your elbow towards your hip.', { side: true }],
    ['Seated cable row', 'g', '1-3', 'Sit tall and pull to your stomach. Do not rock back and forth.'],
    ['One-arm backpack row', 'n', '1-3', 'Support yourself with one hand on a chair. Pull the backpack towards your hip.', { side: true }],
    ['Bent-over dumbbell row', 'd', '1-3', 'Hinge forward with a flat back and pull both dumbbells to your waist.', { avoid: ['hinge'] }],
    ['Bent-over backpack row', 'n', '1-3', 'Hinge forward with a flat back and pull the backpack to your stomach.', { avoid: ['hinge'] }],
    ['Barbell row', 'g', '2-3', 'Hinge forward, brace and pull the bar to your stomach without jerking.', { avoid: ['hinge'] }],
    ['Chest-supported row', 'g', '1-3', 'Keep your chest on the pad and squeeze your shoulder blades together.'],
    ['One-arm dumbbell row', 'g', '1-3', 'Support yourself with one hand on a bench. Pull your elbow towards your hip.', { side: true }],
  ],
  vpull: [
    ['Lat pulldown', 'g', '1-3', 'Pull the bar to your upper chest and let it rise slowly.'],
    ['Pull-up', 'g', '3-3', 'Start from straight arms and pull until your chin clears the bar.', { bw: true }],
    ['Assisted pull-up', 'g', '1-2', 'Use the machine or a band. Reduce the help as you get stronger.'],
    ['Dumbbell pullover', 'd', '1-3', 'Lie on the floor and lower one dumbbell behind your head with nearly straight arms.'],
    ['Backpack pullover', 'n', '1-3', 'Lie on the floor and lower a light backpack behind your head with nearly straight arms.'],
    ['Face-down pulldown', 'nd', '1-3', 'Lie on your front with your arms ahead. Lift your chest slightly and pull your elbows to your ribs.', { bw: true }],
    ['Close-grip pulldown', 'g', '1-3', 'Use the V-handle and pull your elbows down to your sides.'],
  ],
  biceps: [
    ['Dumbbell curl', 'dg', '1-3', 'Keep your elbows by your sides and lower the weight slowly.'],
    ['Backpack curl', 'n', '1-3', 'Hold the top handle or both straps. Keep your elbows by your sides.'],
    ['Hammer curl', 'dg', '1-3', 'Curl with your palms facing each other.'],
    ['Cable curl', 'g', '1-3', 'Use a low cable and keep your elbows still.'],
    ['One-arm bottle curl', 'n', '1-3', 'Put several full bottles in a strong bag. Lower for four seconds.', { side: true }],
  ],
  triceps: [
    ['Cable pushdown', 'g', '1-3', 'Pin your elbows to your sides and push down until your arms are straight.'],
    ['Lying dumbbell triceps extension', 'dg', '1-3', 'Point your elbows at the ceiling. Bend only at the elbow.'],
    ['Lying backpack triceps extension', 'n', '1-3', 'Hold a light backpack above your chest. Bend only at the elbow.'],
    ['Close-hands push-up', 'nd', '2-3', 'Put your hands under your chest and keep your elbows close.', { bw: true }],
    ['Close-hands knee push-up', 'nd', '1-1', 'From your knees, keep your hands under your chest and your elbows close.', { bw: true }],
    ['Dumbbell kickback', 'dg', '1-3', 'Support yourself on a chair. Keep your upper arm still and straighten your elbow.', { side: true }],
  ],
  calf: [
    ['Machine calf raise', 'g', '1-3', 'Pause at the top and get a full stretch at the bottom.'],
    ['Dumbbell calf raise', 'dg', '1-3', 'Stand with your toes on a step. Pause at the top of every rep.'],
    ['Step calf raise', 'n', '1-1', 'Stand with your toes on a stair and hold the rail. Use both legs.', { bw: true }],
    ['Single-leg calf raise', 'nd', '1-3', 'Use a stair and hold the rail. Get a full stretch at the bottom.', { side: true, bw: true }],
  ],
  coreflex: [
    ['Cable crunch', 'g', '2-3', 'Kneel and curl your ribs towards your hips. Do not just bow forward.'],
    ['Reverse crunch', 'ndg', '1-2', 'Curl your hips off the floor. Lower them slowly.', { bw: true }],
    ['Lying leg raise', 'nd', '3-3', 'Press your lower back into the floor. Stop lowering when it starts to lift.', { bw: true }],
    ['Hanging knee raise', 'g', '2-3', 'Curl your hips up at the top instead of only lifting your legs.', { bw: true }],
    ['Crunch', 'ndg', '1-1', 'Lift your shoulder blades off the floor and lower slowly. Do not pull on your neck.', { bw: true }],
    ['Bicycle crunch', 'nd', '1-3', 'Go slowly and turn your shoulders, not just your elbows.', { bw: true }],
    ['Dumbbell crunch', 'd', '2-3', 'Hold a dumbbell on your chest and curl your ribs towards your hips.'],
    ['V-up', 'n', '3-3', 'Lift your legs and chest at the same time. Bend your knees to make it easier.', { bw: true }],
  ],
  corestab: [
    ['Dead bug', 'ndg', '1-1', 'Lower the opposite arm and leg while your lower back stays on the floor.', { side: true, bw: true }],
    ['Cable press-out', 'g', '1-3', 'Stand side-on to the cable, press it out from your chest and do not let it turn you.', { side: true }],
    ['Hollow hold', 'nd', '2-3', 'Press your lower back into the floor and lift your shoulders and legs. Bend your knees if your back lifts.', { hold: true }],
    ['Side plank', 'ndg', '1-3', 'Keep your hips high. Start from your knees if you need to.', { side: true, hold: true }],
    ['Plank', 'ndg', '1-2', 'Squeeze your glutes and stop when your hips start to drop.', { hold: true }],
    ['One-sided carry', 'dg', '1-3', 'Walk with a heavy dumbbell in one hand and stay upright.', { side: true, hold: true }],
    ['Long plank', 'ndg', '3-3', 'Move your elbows a little further forward than a normal plank.', { hold: true }],
  ],
  cardio: [
    ['Exercise bike', 'g', '1-3', 'Pedal hard, then spin easily.'],
    ['Fast step-ups', 'nd', '1-3', 'Use a normal stair and swap your lead leg halfway.'],
    ['Skater hops', 'nd', '2-3', 'Hop side to side and land softly on one foot.', { avoid: ['jumping'] }],
    ['Skipping', 'nd', '1-3', 'Stay on the balls of your feet. No rope is fine.', { avoid: ['jumping'] }],
    ['Mountain climbers', 'nd', '1-3', 'Hands under your shoulders. Drive your knees in without bouncing your hips.'],
    ['Rowing machine', 'g', '1-3', 'Push with your legs first, then pull.', { avoid: ['knee', 'hinge'] }],
    ['Incline treadmill walk', 'g', '1-3', 'Walk fast on a steep slope without holding the rails.'],
    ['Shadow boxing', 'nd', '1-3', 'Stay light on your feet and keep your hands up.'],
  ],
};

export const exercises = Object.entries(rows).flatMap(([slot, list]) =>
  list.map(([name, kit, levels, cue, options = {}]) => {
    const [min, max] = levels.split('-').map(Number);
    return { name, slot, kit, min, max, cue, avoid: [], side: false, hold: false, bw: false, sub: false, ...options };
  })
);
