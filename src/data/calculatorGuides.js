// Supporting content for the six main calculator pages (/calculators/<name>/).
// Same shape as the landing pages in calculatorLandingPages.js, and rendered by
// the same component (CalculatorGuide), which also emits the FAQPage schema.

export const calculatorGuides = {
  bmi: {
    sections: [
      {
        heading: 'How BMI is calculated',
        body: 'BMI is your weight in kilograms divided by your height in metres squared. Someone who is 1.75 m tall and weighs 75 kg has a BMI of 75 ÷ (1.75 × 1.75) = 24.5. The formula is the same for men and women, and for any adult age.',
      },
      {
        heading: 'What BMI cannot tell you',
        body: 'BMI only knows your height and weight, so it cannot separate muscle from fat or show where you carry fat. A muscular rugby player can land in the overweight range while lean, and an older person who has lost muscle can look normal while carrying too much fat. Ethnicity also affects how BMI relates to health risk. Treat it as a quick screen, then check it against your waist measurement and body fat percentage.',
      },
      {
        heading: 'BMI and visible abs',
        body: 'If your goal is a six pack, BMI is the wrong number to chase. Two people with the same BMI can differ widely in body fat, and body fat is what decides whether your abs show. Use the body fat calculator to set that target instead.',
      },
    ],
    faqs: [
      { question: 'What is a healthy BMI?', answer: 'For most adults, 18.5 to 24.9 is classed as the healthy range, 25 to 29.9 as overweight, and 30 or more as obese. These are population guidelines, not a diagnosis.' },
      { question: 'Is BMI different for men and women?', answer: 'No. The formula and the adult categories are the same, even though women naturally carry more body fat than men at the same BMI.' },
      { question: 'Is BMI accurate if I lift weights?', answer: 'Often not. Extra muscle raises your BMI without raising your health risk in the same way. Body fat percentage and waist size tell you more.' },
      { question: 'Can I use this BMI calculator for children?', answer: 'No. Children and teenagers need age- and sex-specific growth charts. Talk to your GP or Well Child provider.' },
    ],
    relatedCalculators: ['body-fat', 'ideal-weight', 'bmr'],
    relatedArticles: ['7-fat-loss-lies-keeping-you-overweight-science-backed-truth', 'weight-loss-women-science-based-sustainable-results'],
  },

  bmr: {
    sections: [
      {
        heading: 'BMR, TDEE and which one to use',
        body: 'BMR is the energy your body uses at complete rest. TDEE is BMR multiplied by an activity factor, and it estimates what you burn in a normal day. Plan your eating around TDEE. Eating at your BMR when you are active usually means a much bigger deficit than you intended.',
      },
      {
        heading: 'The formula behind your result',
        body: 'We use the Mifflin-St Jeor equation. For men: (10 × weight in kg) + (6.25 × height in cm) − (5 × age) + 5. For women the final number is −161 instead of +5. A 30-year-old man who is 180 cm and 80 kg gets 800 + 1,125 − 150 + 5 = 1,780 calories a day.',
      },
      {
        heading: 'Converting calories to kilojoules',
        body: 'New Zealand food labels use kilojoules. Multiply calories by 4.184 to convert, so 2,000 calories is about 8,370 kJ. Knowing your daily target in kJ makes the nutrition panel on the packet much quicker to use.',
      },
    ],
    faqs: [
      { question: 'How many calories should I eat to lose weight?', answer: 'Start about 10–20% below your TDEE, then adjust based on your average weight over two to three weeks. Faster is not better: large deficits make it harder to keep muscle and stick to the plan.' },
      { question: 'Which activity level should I choose?', answer: 'Choose based on your whole week, including your job, not just your hardest sessions. If you are between two levels, pick the lower one, because most people overestimate their activity.' },
      { question: 'Can I increase my BMR?', answer: 'A little. Your BMR depends mostly on your body size and how much lean mass you have, so building and keeping muscle helps. No food or supplement changes it dramatically.' },
      { question: 'How accurate is a BMR calculator?', answer: 'It is an estimate based on averages, and real people vary. Use it as a starting point and let your own weight trend correct it.' },
    ],
    relatedCalculators: ['macro', 'body-fat', 'bmi'],
    relatedArticles: ['7-fat-loss-lies-keeping-you-overweight-science-backed-truth', 'nutrition-timing-optimal-performance-recovery'],
  },

  macro: {
    sections: [
      {
        heading: 'What macros are',
        body: 'Macros are protein, carbohydrate and fat, the three nutrients that supply most of your energy. Protein and carbohydrate have about 4 calories (17 kJ) per gram, and fat has about 9 (37 kJ). Your calorie total drives weight change. Your macro split affects muscle, training energy and how full you feel.',
      },
      {
        heading: 'Set protein first',
        body: 'If you lift weights, protein is the macro worth getting right. A 2018 meta-analysis of 49 trials found that muscle gains from extra protein levelled off at around 1.6 g per kg of bodyweight a day. For an 80 kg person that is about 130 g. Going somewhat higher is reasonable while losing fat.',
      },
      {
        heading: 'Hitting your macros with a normal NZ shop',
        body: 'You do not need specialty food. Eggs, chicken, mince, canned tuna, Greek yoghurt, milk, tofu and lentils cover protein. Oats, rice, kūmara, potatoes and fruit cover carbs. Build each meal around a protein source, add vegetables and carbs, and keep an eye on oils and spreads, which add up quickly.',
      },
    ],
    faqs: [
      { question: 'What is the best macro split for fat loss?', answer: 'There is no single best split. A moderate calorie deficit with enough protein matters most. Divide the remaining calories between carbs and fat in whatever way you can stick to.' },
      { question: 'Do I have to hit my macros exactly?', answer: 'No. Getting within about 5–10 g of your protein target and close to your calories on most days is enough.' },
      { question: 'Should I track macros or just calories?', answer: 'If you only want the scale to move, calories are enough. If you also want to keep or build muscle, track calories and protein.' },
      { question: 'Do macros change on rest days?', answer: 'They do not have to. Keeping the same targets every day is simpler, and your weekly average is what counts.' },
    ],
    relatedCalculators: ['bmr', 'body-fat', 'ideal-weight'],
    relatedArticles: ['nutrition-timing-optimal-performance-recovery', 'complete-guide-building-muscle-science-backed-strategies'],
  },

  'body-fat': {
    sections: [
      {
        heading: 'How this calculator works',
        body: 'It uses the U.S. Navy method, which estimates body fat from your height, neck and waist, plus hips for women. All you need is a flexible tape measure. Measure in the morning, keep the tape level and snug, and take each measurement twice.',
      },
      {
        heading: 'What body fat percentage shows abs?',
        body: 'As a rough guide, many men see clear abs somewhere around 10–14% body fat, and many women around 16–22%. Genetics, muscle size and where you store fat all shift that, so two people at the same percentage can look quite different.',
      },
      {
        heading: 'Track the trend, not one reading',
        body: 'Any home method can be out by several percentage points. Measure the same way every two to four weeks and watch the direction. A shrinking waist while your lifts hold steady is a strong sign that you are losing fat and keeping muscle.',
      },
    ],
    faqs: [
      { question: 'What is a healthy body fat percentage?', answer: 'Common guide ranges are 14–24% for men and 21–31% for women who are not athletes. Athletes are often lower. Very low body fat can harm your hormones, mood and bone health.' },
      { question: 'How accurate is the tape measure method?', answer: 'It is usually within a few percentage points of a lab method such as DEXA for most people, and less reliable if you are very lean or very muscular.' },
      { question: 'Why do women need to measure their hips?', answer: 'Women tend to store more fat around the hips and thighs, so the formula needs that measurement to give a sensible estimate.' },
      { question: 'How fast can I lower my body fat?', answer: 'Losing about 0.5–1% of your bodyweight a week is a sensible pace if you want to keep muscle.' },
    ],
    relatedCalculators: ['macro', 'bmr', 'bmi'],
    relatedArticles: ['7-fat-loss-lies-keeping-you-overweight-science-backed-truth', 'complete-guide-building-muscle-science-backed-strategies'],
  },

  'one-rep-max': {
    sections: [
      {
        heading: 'How your one-rep max is estimated',
        body: 'Enter a weight and how many reps you managed, and the calculator averages two standard formulas, Brzycki and Epley. If you squat 100 kg for 5 reps, Brzycki gives 112.5 kg and Epley gives 116.7 kg, so your estimated max is about 115 kg.',
      },
      {
        heading: 'Get a more accurate estimate',
        body: 'Use a hard set of two to six reps with good form. Estimates drift as reps climb, because high-rep sets depend more on fitness and pain tolerance than on strength. Use a recent set, done when you were fresh.',
      },
      {
        heading: 'Turning your max into a programme',
        body: 'Most programmes set weights as a percentage of your max. Around 85% and up builds maximum strength, and roughly 65–85% is a practical range for muscle growth. Re-estimate every four to six weeks so the weights keep pace with you.',
      },
    ],
    faqs: [
      { question: 'Do I need to test my real one-rep max?', answer: 'Not unless you compete. An estimate from a submaximal set is safer, less tiring and accurate enough for planning your training.' },
      { question: 'Which exercises does this work for?', answer: 'It works best for big barbell lifts such as the squat, bench press, deadlift and overhead press. It is less useful for small isolation exercises.' },
      { question: 'How often should I recalculate?', answer: 'Every four to six weeks, or whenever your working sets start to feel clearly easier.' },
      { question: 'What if I did more than 10 reps?', answer: 'You will still get a number, but treat it as a rough guess. Add weight and use a set of six reps or fewer for a better estimate.' },
    ],
    relatedCalculators: ['macro', 'bmr', 'body-fat'],
    relatedArticles: ['deadlift-mastery-perfect-form-avoid-mistakes', 'complete-guide-building-muscle-science-backed-strategies'],
  },

  'ideal-weight': {
    sections: [
      {
        heading: 'Where these formulas come from',
        body: 'The Devine, Robinson, Miller and Hamwi formulas all start from a base weight at five feet (152.4 cm) and add a set amount for each extra inch. They were developed mainly for clinical uses such as medicine dosing, not to define how you should look.',
      },
      {
        heading: 'Why you get a range',
        body: 'Each formula gives a different answer, which is a useful reminder that no single ideal weight exists. We show the average, the spread between formulas, and the weight range that matches a healthy BMI for your height. The BMI range is usually the more practical guide.',
      },
      {
        heading: 'A better target than a number on the scale',
        body: 'Two people at the same weight can look and perform very differently. If you care about looking lean, set a body fat goal. If you care about health, watch your waist, fitness and blood pressure as well as your weight.',
      },
    ],
    faqs: [
      { question: 'What is the ideal weight for my height?', answer: 'For most adults it is a range, not one number. A healthy BMI of 18.5–24.9 works out to about 57–76 kg for someone who is 175 cm tall.' },
      { question: 'Does the calculator account for muscle?', answer: 'No. None of these formulas know your body composition, so muscular people often weigh more than their result and are perfectly healthy.' },
      { question: 'Should my ideal weight change with age?', answer: 'The formulas do not change with age. For older adults, keeping muscle and strength usually matters more than reaching a low weight.' },
      { question: 'How quickly should I move towards my goal weight?', answer: 'Aim to lose around 0.5–1% of your bodyweight a week. If you have a medical condition, check with your GP first.' },
    ],
    relatedCalculators: ['bmi', 'body-fat', 'bmr'],
    relatedArticles: ['weight-loss-women-science-based-sustainable-results', 'complete-beginners-guide-fitness-start-journey-right-way'],
  },
};
