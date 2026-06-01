import { useState, useEffect } from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */

// ─── DATA ────────────────────────────────────────────────────────────────────

const phases = [
  {
    id: 1,
    label: 'PHASE 1',
    name: 'Foundation',
    weeks: 'Weeks 1–6',
    color: '#16a34a',
    lightColor: '#dcfce7',
    tagline: 'Build the engine. Establish habits.',
    goal: "Aerobic base, basic movement patterns, fat loss kickstart. You'll go from 1–2x/week to 4 structured sessions.",
    focus: [
      'Zone 2 cardio (conversational pace)',
      'Bodyweight & light resistance',
      'Rowing & ski erg intro',
      'Mobility & recovery',
    ],
    targetLoss: '4–8 lbs',
    nutrition:
      'Cut 300–400 cal/day below maintenance. High protein (1g per lb of bodyweight). Minimize ultra-processed food. Hydrate: 100+ oz water daily.',
    weeklyStructure: [
      {
        day: 'Monday',
        session: 'Strength Foundation',
        duration: '45 min',
        isRest: false,
        exercises: [
          {
            name: 'Goblet Squat',
            sets: 3,
            reps: '12',
            rest: '60 sec',
            notes:
              'Hold dumbbell at chest. Heels shoulder-width. Depth below parallel.',
          },
          {
            name: 'Romanian Deadlift (RDL)',
            sets: 3,
            reps: '12',
            rest: '60 sec',
            notes:
              'Hinge at hips, soft knee bend. Feel hamstring stretch at bottom.',
          },
          {
            name: 'Push-Ups',
            sets: 3,
            reps: '10–15',
            rest: '45 sec',
            notes: 'Full range of motion. Scale to incline if needed.',
          },
          {
            name: 'Ring Row / Inverted Row',
            sets: 3,
            reps: '12',
            rest: '60 sec',
            notes:
              'Body straight, pull chest to bar. Scale angle to difficulty.',
          },
          {
            name: 'Plank',
            sets: 3,
            reps: '30–45 sec',
            rest: '30 sec',
            notes: "Neutral spine. Don't let hips sag.",
          },
          {
            name: 'Dead Bug',
            sets: 3,
            reps: '10 each side',
            rest: '30 sec',
            notes: 'Lower back pressed to floor throughout.',
          },
        ],
      },
      {
        day: 'Tuesday',
        session: 'Zone 2 Cardio',
        duration: '40 min',
        isRest: false,
        exercises: [
          {
            name: 'Easy Run / Walk / Bike / Row',
            sets: 1,
            reps: '30–40 min',
            rest: '—',
            notes:
              'HR 130–150 BPM. You should be able to hold a full conversation. Never gasping.',
          },
        ],
      },
      {
        day: 'Wednesday',
        session: 'REST / Walk',
        duration: 'Active rest',
        isRest: true,
        exercises: [
          {
            name: 'Easy Walk',
            sets: 1,
            reps: '10–15 min',
            rest: '—',
            notes: 'Stretch hips and hamstrings. No structured training today.',
          },
        ],
      },
      {
        day: 'Thursday',
        session: 'Hyrox Skill Work',
        duration: '45 min',
        isRest: false,
        exercises: [
          {
            name: 'SkiErg Technique',
            sets: 4,
            reps: '250m',
            rest: '90 sec',
            notes:
              'Focus on long strokes, engage lats. Keep intensity LOW — learn the movement.',
          },
          {
            name: 'Rowing Technique',
            sets: 4,
            reps: '250m',
            rest: '90 sec',
            notes: 'Legs → hip hinge → arms. Consistent stroke rate ~24 spm.',
          },
          {
            name: 'Sled Push (light)',
            sets: 3,
            reps: '20m',
            rest: '90 sec',
            notes:
              'Low hips, drive with legs. No weight or very light to start.',
          },
          {
            name: 'Box Step-Up',
            sets: 3,
            reps: '10 each leg',
            rest: '60 sec',
            notes: 'Full hip extension at top. Control the descent.',
          },
        ],
      },
      {
        day: 'Friday',
        session: 'REST',
        duration: 'Rest',
        isRest: true,
        exercises: [
          {
            name: 'Full Rest or Gentle Yoga',
            sets: 1,
            reps: '—',
            rest: '—',
            notes: 'Optional 15–20 min yoga or stretching. No cardio.',
          },
        ],
      },
      {
        day: 'Saturday',
        session: 'Long Cardio + Functional',
        duration: '60 min',
        isRest: false,
        exercises: [
          {
            name: 'Easy Cardio (run/bike/row)',
            sets: 1,
            reps: '45 min',
            rest: '—',
            notes: 'Zone 2 pace throughout. Conversational.',
          },
          {
            name: 'Functional Circuit × 2 rounds:',
            sets: 2,
            reps: 'Full circuit',
            rest: '2 min between rounds',
            notes: 'Move through at moderate pace.',
          },
          {
            name: '  → Row',
            sets: 2,
            reps: '200m',
            rest: '—',
            notes: 'Part of circuit.',
          },
          {
            name: '  → Wall Balls',
            sets: 2,
            reps: '20 reps',
            rest: '—',
            notes: '14 lb med ball. Squat below parallel, explode up.',
          },
          {
            name: '  → Burpee Broad Jumps',
            sets: 2,
            reps: '10 reps',
            rest: '—',
            notes: 'Jump as far forward as possible each rep.',
          },
          {
            name: '  → Box Step-Ups',
            sets: 2,
            reps: '20 reps (10 each)',
            rest: '—',
            notes: 'End of circuit. Rest 2 min before next round.',
          },
        ],
      },
      {
        day: 'Sunday',
        session: 'REST',
        duration: 'Rest',
        isRest: true,
        exercises: [
          {
            name: 'Full Rest',
            sets: 1,
            reps: '—',
            rest: '—',
            notes: 'Meal prep. Mindset check-in. Review the week.',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    label: 'PHASE 2',
    name: 'Build',
    weeks: 'Weeks 7–14',
    color: '#b45309',
    lightColor: '#fef9c3',
    tagline: 'Push harder. Build race-specific fitness.',
    goal: 'Increase volume and intensity. Start combining running with functional stations — the core of Hyrox. Lose the next layer of fat.',
    focus: [
      'Running volume increase',
      'Weighted Hyrox movements',
      'Interval training',
      'Functional strength under fatigue',
    ],
    targetLoss: '6–10 lbs',
    nutrition:
      'Same deficit (300–400 cal). Add pre-workout carbs on hard training days. Post-workout protein shake within 30 min. Track calories at least 5 days/week.',
    weeklyStructure: [
      {
        day: 'Monday',
        session: 'Strength — Lower Focus',
        duration: '55 min',
        isRest: false,
        exercises: [
          {
            name: 'Back Squat',
            sets: 4,
            reps: '8',
            rest: '90 sec',
            notes:
              'Bar on traps, chest up, knees tracking toes. Add weight each week.',
          },
          {
            name: 'Romanian Deadlift (RDL)',
            sets: 3,
            reps: '10',
            rest: '75 sec',
            notes: 'Loaded stretch at bottom. Use straps if grip fatigues.',
          },
          {
            name: 'Walking Lunge',
            sets: 3,
            reps: '12 each leg',
            rest: '75 sec',
            notes:
              'Long stride, back knee taps floor lightly. Add DBs when ready.',
          },
          {
            name: 'Sled Push',
            sets: 4,
            reps: '20m',
            rest: '90 sec',
            notes:
              'Moderate weight. Drive through legs. Build weight progressively each week.',
          },
          {
            name: 'Hanging Knee Raise',
            sets: 3,
            reps: '15',
            rest: '45 sec',
            notes: 'Control the movement. No swinging.',
          },
        ],
      },
      {
        day: 'Tuesday',
        session: 'Run Intervals',
        duration: '50 min',
        isRest: false,
        exercises: [
          {
            name: 'Warm-Up Jog',
            sets: 1,
            reps: '10 min easy',
            rest: '—',
            notes: 'Zone 2 pace. Get the legs moving.',
          },
          {
            name: '400m Repeats',
            sets: '6–8',
            reps: '400m at 80% effort',
            rest: '90 sec walk/jog',
            notes:
              'Hard but controlled. Not an all-out sprint. Consistent pace across all reps.',
          },
          {
            name: 'Cool Down Jog',
            sets: 1,
            reps: '10 min easy',
            rest: '—',
            notes: 'Lower HR before stopping. Stretch after.',
          },
        ],
      },
      {
        day: 'Wednesday',
        session: 'Hyrox Skill + Core',
        duration: '50 min',
        isRest: false,
        exercises: [
          {
            name: 'SkiErg',
            sets: 4,
            reps: '500m',
            rest: '90 sec',
            notes: 'Building effort — last set should feel hard.',
          },
          {
            name: 'Row',
            sets: 4,
            reps: '500m',
            rest: '90 sec',
            notes: 'Consistent split time. Aim to match or beat each set.',
          },
          {
            name: 'Farmer Carry',
            sets: 4,
            reps: '30m',
            rest: '60 sec',
            notes: "Heavy DBs/KBs. Tall spine, short steps. Don't shrug.",
          },
          {
            name: 'Sandbag Lunge',
            sets: 3,
            reps: '20m',
            rest: '75 sec',
            notes: 'Sandbag on shoulder or bear hug. Control each step.',
          },
          {
            name: 'Cable Woodchop',
            sets: 3,
            reps: '12 each side',
            rest: '45 sec',
            notes: 'Rotate through core, not arms.',
          },
          {
            name: 'Hollow Hold',
            sets: 3,
            reps: '30 sec',
            rest: '30 sec',
            notes:
              'Lower back pressed down, arms overhead. Regress to bent knees if needed.',
          },
        ],
      },
      {
        day: 'Thursday',
        session: 'Tempo Run or Bike',
        duration: '40 min',
        isRest: false,
        exercises: [
          {
            name: 'Warm-Up',
            sets: 1,
            reps: '5–10 min easy',
            rest: '—',
            notes: 'Easy jog or spin to warm up.',
          },
          {
            name: 'Tempo Effort',
            sets: 1,
            reps: '20–25 min',
            rest: '—',
            notes:
              "HR 155–170 BPM. 'Comfortably hard' — you can speak in short sentences but it's challenging.",
          },
          {
            name: 'Cool Down',
            sets: 1,
            reps: '5 min easy',
            rest: '—',
            notes: 'Walk/easy jog.',
          },
        ],
      },
      {
        day: 'Friday',
        session: 'REST / Mobility',
        duration: 'Recovery',
        isRest: true,
        exercises: [
          {
            name: 'Hip Flexor Stretch',
            sets: 2,
            reps: '60 sec each',
            rest: '—',
            notes: 'Kneeling lunge position. Tuck pelvis under.',
          },
          {
            name: 'Thoracic Rotation',
            sets: 2,
            reps: '10 each side',
            rest: '—',
            notes: 'Open the mid-back. Helps with rowing and ski erg.',
          },
          {
            name: 'Hamstring Floss',
            sets: 2,
            reps: '60 sec each',
            rest: '—',
            notes: 'Doorway or strap stretch. Slow and controlled.',
          },
          {
            name: 'Optional Walk',
            sets: 1,
            reps: '20 min',
            rest: '—',
            notes: 'Easy pace only. Active recovery.',
          },
        ],
      },
      {
        day: 'Saturday',
        session: 'Hyrox Simulation Workout',
        duration: '75–90 min',
        isRest: false,
        exercises: [
          {
            name: '1km Run',
            sets: 1,
            reps: '1,000m',
            rest: '—',
            notes: 'Moderate pace — you have 3 more runs ahead.',
          },
          {
            name: 'SkiErg',
            sets: 1,
            reps: '1,000m',
            rest: '—',
            notes: "Focus on consistent strokes. Don't burn out.",
          },
          {
            name: '1km Run',
            sets: 1,
            reps: '1,000m',
            rest: '—',
            notes: 'Try to maintain same pace as first run.',
          },
          {
            name: 'Sled Push',
            sets: 1,
            reps: '50m',
            rest: '—',
            notes: 'Moderate weight. Drive legs, keep hips low.',
          },
          {
            name: '1km Run',
            sets: 1,
            reps: '1,000m',
            rest: '—',
            notes: 'This is where it gets hard. Keep moving.',
          },
          {
            name: 'Farmer Carry',
            sets: 1,
            reps: '80m',
            rest: '—',
            notes: "Moderate weight. Don't put down if possible.",
          },
          {
            name: '1km Run',
            sets: 1,
            reps: '1,000m',
            rest: '—',
            notes: 'Final push. Everything you have left.',
          },
          {
            name: 'Wall Balls',
            sets: 1,
            reps: '100 reps',
            rest: 'Break as needed',
            notes: "14 lb ball. Break into 10×10 or 5×20. Don't go to failure.",
          },
        ],
      },
      {
        day: 'Sunday',
        session: 'REST',
        duration: 'Rest',
        isRest: true,
        exercises: [
          {
            name: 'Full Rest',
            sets: 1,
            reps: '—',
            rest: '—',
            notes: 'Review the week. Prep food for the week ahead.',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    label: 'PHASE 3',
    name: 'Peak',
    weeks: 'Weeks 15–21',
    color: '#c2410c',
    lightColor: '#ffedd5',
    tagline: 'Simulate the race. Sharpen everything.',
    goal: 'Race-pace training, full team simulations, mental toughness. Your body composition will be close to race-day shape.',
    focus: [
      'Full Hyrox race simulations',
      'Team relay practice',
      'Speed endurance',
      'Mental preparation',
    ],
    targetLoss: '4–6 lbs',
    nutrition:
      'Hold protein high. Reduce deficit slightly (200 cal) to support performance. No dramatic dieting this close to race. Focus on food quality.',
    weeklyStructure: [
      {
        day: 'Monday',
        session: 'Strength — Race Carry-Over',
        duration: '55 min',
        isRest: false,
        exercises: [
          {
            name: 'Front Squat',
            sets: 4,
            reps: '6–8',
            rest: '90 sec',
            notes:
              'Elbows high, upright torso. Mirrors sled posture. Go heavy.',
          },
          {
            name: 'Hex Bar / Trap Bar Deadlift',
            sets: 4,
            reps: '6',
            rest: '2 min',
            notes:
              'Max effort movement. Go as heavy as possible with clean form.',
          },
          {
            name: 'Weighted Step-Up',
            sets: 4,
            reps: '8 each leg',
            rest: '75 sec',
            notes: 'Hold DBs. 20–24" box. Full hip extension at top.',
          },
          {
            name: 'Single-Leg Romanian Deadlift',
            sets: 3,
            reps: '8 each leg',
            rest: '60 sec',
            notes: 'Balance + posterior chain. Use light weight to start.',
          },
          {
            name: 'Pallof Press',
            sets: 3,
            reps: '12 each side',
            rest: '45 sec',
            notes: 'Anti-rotation core. Keep hips square.',
          },
        ],
      },
      {
        day: 'Tuesday',
        session: 'Track / Road Intervals',
        duration: '55 min',
        isRest: false,
        exercises: [
          {
            name: 'Warm-Up Jog',
            sets: 1,
            reps: '10 min',
            rest: '—',
            notes: 'Easy pace.',
          },
          {
            name: '400m Repeats OR 800m Repeats',
            sets: '8–10 × 400m OR 4 × 800m',
            reps: 'at near race pace',
            rest: '60–90 sec',
            notes:
              'Minimal rest. Practice running while tired — Hyrox demands this.',
          },
          {
            name: 'Cool Down',
            sets: 1,
            reps: '5–10 min',
            rest: '—',
            notes: 'Easy walk/jog.',
          },
        ],
      },
      {
        day: 'Wednesday',
        session: 'Active Recovery',
        duration: '30–40 min',
        isRest: true,
        exercises: [
          {
            name: 'Easy Bike or Swim',
            sets: 1,
            reps: '30 min',
            rest: '—',
            notes: 'Zone 1–2 only. Flush the legs.',
          },
          {
            name: 'Foam Roll — Quads, IT Band, Glutes',
            sets: 1,
            reps: '60 sec each area',
            rest: '—',
            notes: 'Slow and deliberate. Pause on tender spots.',
          },
          {
            name: 'Full Stretching Routine',
            sets: 1,
            reps: '15 min',
            rest: '—',
            notes: 'Hip flexors, hamstrings, calves, thoracic spine.',
          },
        ],
      },
      {
        day: 'Thursday',
        session: 'Hyrox Station Drills',
        duration: '60 min',
        isRest: false,
        exercises: [
          {
            name: 'Station Complex × 2–3 rounds:',
            sets: '2–3',
            reps: 'Full complex',
            rest: '3 min between rounds',
            notes:
              'Max effort on each station. This is race-pace conditioning.',
          },
          {
            name: '  → Row',
            sets: '2–3',
            reps: '1,000m',
            rest: '—',
            notes: 'As fast as sustainable. Part of complex.',
          },
          {
            name: '  → Sled Push',
            sets: '2–3',
            reps: '50m',
            rest: '—',
            notes: 'Race weight. No stopping.',
          },
          {
            name: '  → Burpee Broad Jumps',
            sets: '2–3',
            reps: '40m',
            rest: '—',
            notes: 'End of complex. Rest 3 min before next round.',
          },
        ],
      },
      {
        day: 'Friday',
        session: 'REST',
        duration: 'Rest',
        isRest: true,
        exercises: [
          {
            name: 'Full Rest',
            sets: 1,
            reps: '—',
            rest: '—',
            notes: 'Sleep 7–9 hours. This is training.',
          },
        ],
      },
      {
        day: 'Saturday',
        session: 'Full Team Simulation',
        duration: '90–120 min',
        isRest: false,
        exercises: [
          {
            name: 'Full Hyrox Team Format',
            sets: 1,
            reps: 'All 8 stations + 8km run',
            rest: 'As needed between transitions',
            notes:
              'Divide all work between 4 teammates. Practice exact station assignments. Time yourselves.',
          },
          {
            name: '  → Each runner does',
            sets: 1,
            reps: '~2km running',
            rest: '—',
            notes: 'Split however your team agrees.',
          },
          {
            name: '  → Each person handles',
            sets: 1,
            reps: '2 stations',
            rest: '—',
            notes: 'Assign based on individual strengths.',
          },
        ],
      },
      {
        day: 'Sunday',
        session: 'REST',
        duration: 'Rest',
        isRest: true,
        exercises: [
          {
            name: 'Full Rest',
            sets: 1,
            reps: '—',
            rest: '—',
            notes:
              'Debrief the simulation. What needs work? Adjust assignments.',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    label: 'PHASE 4',
    name: 'Taper',
    weeks: 'Weeks 22–24',
    color: '#1d4ed8',
    lightColor: '#dbeafe',
    tagline: 'Trust your training. Arrive fresh.',
    goal: 'Reduce volume by 40–50%, maintain intensity. Let your body absorb all the work. Stay sharp, not tired.',
    focus: [
      'Volume reduction',
      'Race-pace sharpening',
      'Sleep & recovery priority',
      'Mental visualization',
    ],
    targetLoss: '1–2 lbs',
    nutrition:
      'Eat slightly more carbs the 2–3 days before race. No new foods. Race morning: easy-to-digest carbs 2 hours before. Hydrate the day before.',
    weeklyStructure: [
      {
        day: 'Monday',
        session: 'Light Strength',
        duration: '35 min',
        isRest: false,
        exercises: [
          {
            name: 'Front Squat',
            sets: 2,
            reps: '8',
            rest: '90 sec',
            notes:
              'Same movements as Phase 3 — 50% volume. Maintain neuromuscular activation only.',
          },
          {
            name: 'RDL',
            sets: 2,
            reps: '8',
            rest: '75 sec',
            notes: 'Light-moderate weight. Stay fresh.',
          },
          {
            name: 'Step-Up',
            sets: 2,
            reps: '8 each',
            rest: '60 sec',
            notes: 'No need to go heavy. Just move the joints.',
          },
          {
            name: 'Core: Plank + Dead Bug',
            sets: 2,
            reps: '30 sec / 8 each',
            rest: '30 sec',
            notes: 'Maintain body awareness.',
          },
        ],
      },
      {
        day: 'Tuesday',
        session: 'Short Intervals',
        duration: '30 min',
        isRest: false,
        exercises: [
          {
            name: 'Warm-Up',
            sets: 1,
            reps: '5 min easy',
            rest: '—',
            notes: 'Loosen up.',
          },
          {
            name: '400m Repeats',
            sets: 4,
            reps: '400m at race pace',
            rest: '90 sec',
            notes: "Stay sharp. Don't overdo it — 4 reps, not 10.",
          },
          {
            name: 'Cool Down',
            sets: 1,
            reps: '5 min easy',
            rest: '—',
            notes: 'Walk it out.',
          },
        ],
      },
      {
        day: 'Wednesday',
        session: 'REST',
        duration: 'Rest',
        isRest: true,
        exercises: [
          {
            name: 'Full Rest or Walk',
            sets: 1,
            reps: '—',
            rest: '—',
            notes:
              'Keep the legs moving with a short walk if you want. Nothing more.',
          },
        ],
      },
      {
        day: 'Thursday',
        session: 'Quick Station Primer',
        duration: '25 min',
        isRest: false,
        exercises: [
          {
            name: 'Row',
            sets: 1,
            reps: '500m',
            rest: '—',
            notes: 'Just feel the machine. Easy to moderate pace.',
          },
          {
            name: 'Sled Push',
            sets: 1,
            reps: '25m',
            rest: '—',
            notes: 'Light weight. Just activate the pattern.',
          },
          {
            name: 'Wall Balls',
            sets: 1,
            reps: '20 reps',
            rest: '—',
            notes: 'Smooth and controlled. End here.',
          },
        ],
      },
      {
        day: 'Friday',
        session: 'REST',
        duration: 'Rest',
        isRest: true,
        exercises: [
          {
            name: 'Final Full Rest',
            sets: 1,
            reps: '—',
            rest: '—',
            notes: 'Lay out all gear. Eat well. Hydrate. Sleep early.',
          },
        ],
      },
      {
        day: 'Saturday',
        session: 'Race Day Prep / Shakeout',
        duration: 'Race Day',
        isRest: false,
        exercises: [
          {
            name: 'Easy Jog',
            sets: 1,
            reps: '10 min',
            rest: '—',
            notes:
              'If race is Sunday: shakeout only. If race is today: this is your warm-up.',
          },
          {
            name: 'Dynamic Warm-Up',
            sets: 1,
            reps: '5–10 min',
            rest: '—',
            notes:
              'Leg swings, hip circles, arm circles, high knees, butt kicks.',
          },
        ],
      },
      {
        day: 'Sunday',
        session: 'RACE DAY 🏆',
        duration: '🏆',
        isRest: false,
        exercises: [
          {
            name: 'YOU RACE TODAY',
            sets: 1,
            reps: 'All of it',
            rest: '—',
            notes:
              "You've done the work. Trust your training. Run your race. Celebrate with your team.",
          },
        ],
      },
    ],
  },
];

const mealPlan = {
  phases: [
    {
      phaseIdx: 0,
      label: 'PHASE 1',
      name: 'Foundation',
      weeks: 'Weeks 1–6',
      color: '#16a34a',
      lightColor: '#dcfce7',
      goal: 'Fat Loss — Aggressive Cut',
      strategy:
        'Large calorie deficit (500–600 cal/day below maintenance). High protein to protect muscle while your body adjusts to training. Carbs are kept moderate — enough to fuel workouts, not excess. This is where the most significant fat loss happens.',
      badge: '🔥 CUT',
      dayTypes: [
        {
          label: 'Training Day',
          tag: 'Moderate Carb + High Protein',
          color: '#16a34a',
          meals: [
            {
              time: '7:00 AM',
              name: 'Breakfast',
              items: [
                '3 whole eggs + 2 egg whites scrambled',
                '½ cup oats with cinnamon',
                'Black coffee',
              ],
              cals: 440,
              protein: 34,
            },
            {
              time: '10:00 AM',
              name: 'Mid-Morning',
              items: ['Protein shake (30g protein)', '1 medium apple'],
              cals: 220,
              protein: 30,
            },
            {
              time: '12:30 PM',
              name: 'Lunch',
              items: [
                '6 oz grilled chicken breast',
                '1 cup cooked brown rice',
                'Steamed broccoli + olive oil spray',
              ],
              cals: 510,
              protein: 50,
            },
            {
              time: '3:30 PM',
              name: 'Pre-Workout',
              items: ['1 banana', '½ scoop protein powder in water'],
              cals: 180,
              protein: 14,
            },
            {
              time: '7:00 PM',
              name: 'Post-Workout Dinner',
              items: [
                '6 oz 93% lean ground turkey',
                '½ cup sweet potato',
                'Large salad + lemon/vinegar dressing',
              ],
              cals: 520,
              protein: 46,
            },
            {
              time: '9:00 PM',
              name: 'Evening',
              items: ['¾ cup cottage cheese (low fat)', 'Cinnamon + stevia'],
              cals: 140,
              protein: 20,
            },
          ],
          totals: { cals: 2010, protein: 194, carbs: 165, fat: 52 },
        },
        {
          label: 'Rest Day',
          tag: 'Low Carb + High Protein',
          color: '#15803d',
          meals: [
            {
              time: '8:00 AM',
              name: 'Breakfast',
              items: [
                '4 whole eggs',
                '2 slices turkey bacon',
                'Sautéed spinach + mushrooms',
              ],
              cals: 420,
              protein: 38,
            },
            {
              time: '11:00 AM',
              name: 'Mid-Morning',
              items: ['Protein shake (30g)', '1 handful walnuts (small)'],
              cals: 250,
              protein: 30,
            },
            {
              time: '1:00 PM',
              name: 'Lunch',
              items: [
                '6 oz baked salmon',
                'Large mixed greens + avocado ¼',
                'Olive oil + lemon dressing',
              ],
              cals: 480,
              protein: 44,
            },
            {
              time: '4:00 PM',
              name: 'Snack',
              items: ['2 hard-boiled eggs', 'Cucumber slices'],
              cals: 160,
              protein: 14,
            },
            {
              time: '7:00 PM',
              name: 'Dinner',
              items: [
                '6 oz chicken thighs (baked)',
                'Roasted zucchini + bell pepper',
                'No starch today',
              ],
              cals: 420,
              protein: 44,
            },
            {
              time: '9:00 PM',
              name: 'Evening',
              items: ['¾ cup cottage cheese', 'Berries (½ cup)'],
              cals: 150,
              protein: 20,
            },
          ],
          totals: { cals: 1880, protein: 190, carbs: 80, fat: 68 },
        },
      ],
    },
    {
      phaseIdx: 1,
      label: 'PHASE 2',
      name: 'Build',
      weeks: 'Weeks 7–14',
      color: '#b45309',
      lightColor: '#fef9c3',
      goal: 'Fat Loss + Performance Fuel',
      strategy:
        "Moderate deficit (300–400 cal/day). As training intensity increases, carbs are cycled — more on hard days to fuel intervals and simulations, less on easier days. Protein stays high to support muscle maintenance and recovery. You're burning more, so you eat a bit more.",
      badge: '⚡ CYCLE',
      dayTypes: [
        {
          label: 'Hard Training Day',
          tag: 'High Carb + High Protein',
          color: '#b45309',
          meals: [
            {
              time: '7:00 AM',
              name: 'Breakfast',
              items: [
                '2 whole eggs + 4 egg whites',
                '1 cup oats + berries + honey drizzle',
                'Black coffee',
              ],
              cals: 530,
              protein: 40,
            },
            {
              time: '10:00 AM',
              name: 'Mid-Morning',
              items: [
                'Greek yogurt non-fat (plain)',
                '1 banana',
                '1 tsp almond butter',
              ],
              cals: 280,
              protein: 18,
            },
            {
              time: '12:30 PM',
              name: 'Lunch',
              items: [
                '6 oz grilled chicken breast',
                '1.5 cups white rice',
                'Roasted broccoli + olive oil',
                'Hot sauce',
              ],
              cals: 590,
              protein: 52,
            },
            {
              time: '3:30 PM',
              name: 'Pre-Workout (60–90 min before)',
              items: [
                '1 rice cake + 1 tbsp honey',
                'Protein shake (25g)',
                'Electrolyte water',
              ],
              cals: 280,
              protein: 26,
            },
            {
              time: '7:00 PM',
              name: 'Post-Workout Dinner',
              items: [
                '6 oz salmon or 93% ground beef',
                '1 cup sweet potato',
                'Large green salad + olive oil',
              ],
              cals: 630,
              protein: 50,
            },
            {
              time: '9:00 PM',
              name: 'Evening',
              items: ['1 cup cottage cheese', 'Cinnamon + stevia'],
              cals: 180,
              protein: 24,
            },
          ],
          totals: { cals: 2490, protein: 210, carbs: 245, fat: 62 },
        },
        {
          label: 'Light / Rest Day',
          tag: 'Moderate Carb + High Protein',
          color: '#92400e',
          meals: [
            {
              time: '8:00 AM',
              name: 'Breakfast',
              items: [
                '3 whole eggs',
                '1 slice Ezekiel toast',
                'Sliced tomato + black coffee',
              ],
              cals: 390,
              protein: 28,
            },
            {
              time: '11:00 AM',
              name: 'Mid-Morning',
              items: ['Protein shake (30g)', '1 small orange'],
              cals: 220,
              protein: 30,
            },
            {
              time: '1:00 PM',
              name: 'Lunch',
              items: [
                '6 oz tuna (canned in water)',
                '½ cup brown rice',
                'Mixed greens + vinegar dressing',
              ],
              cals: 460,
              protein: 46,
            },
            {
              time: '4:00 PM',
              name: 'Snack',
              items: ['String cheese × 2', '1 apple'],
              cals: 200,
              protein: 14,
            },
            {
              time: '7:00 PM',
              name: 'Dinner',
              items: [
                '6 oz baked chicken thighs',
                'Roasted vegetables (no starch)',
                '½ cup quinoa',
              ],
              cals: 510,
              protein: 46,
            },
            {
              time: '9:00 PM',
              name: 'Evening',
              items: ['¾ cup cottage cheese', 'Berries'],
              cals: 150,
              protein: 20,
            },
          ],
          totals: { cals: 1930, protein: 184, carbs: 150, fat: 58 },
        },
      ],
    },
    {
      phaseIdx: 2,
      label: 'PHASE 3',
      name: 'Peak',
      weeks: 'Weeks 15–21',
      color: '#c2410c',
      lightColor: '#ffedd5',
      goal: 'Performance + Body Recomp',
      strategy:
        'Shift from aggressive cut to body recomposition. Deficit narrows to 150–200 cal/day. You need to perform at race pace — underfueling now hurts training and recovery. Carbs increase around hard sessions, protein stays maxed. The goal is to keep losing fat slowly while gaining race fitness.',
      badge: '🎯 RECOMP',
      dayTypes: [
        {
          label: 'Race-Sim / Hard Day',
          tag: 'High Carb + Max Protein',
          color: '#c2410c',
          meals: [
            {
              time: '7:00 AM',
              name: 'Breakfast',
              items: [
                '3 whole eggs + 3 egg whites',
                '1.5 cups oats + banana + honey',
                'Black coffee',
              ],
              cals: 620,
              protein: 44,
            },
            {
              time: '10:00 AM',
              name: 'Mid-Morning',
              items: [
                'Greek yogurt non-fat',
                '1 cup mixed fruit',
                'Handful granola (light)',
              ],
              cals: 310,
              protein: 20,
            },
            {
              time: '12:30 PM',
              name: 'Lunch',
              items: [
                '7 oz grilled chicken or turkey',
                '1.5 cups white rice',
                'Broccoli + olive oil + lemon',
              ],
              cals: 650,
              protein: 58,
            },
            {
              time: '3:30 PM',
              name: 'Pre-Workout',
              items: [
                '2 rice cakes + honey',
                'Protein shake (25g)',
                'Electrolytes',
              ],
              cals: 330,
              protein: 27,
            },
            {
              time: '7:30 PM',
              name: 'Post-Workout Dinner',
              items: [
                '7 oz salmon or beef (93%)',
                '1 cup sweet potato',
                'Asparagus + olive oil',
              ],
              cals: 680,
              protein: 54,
            },
            {
              time: '9:30 PM',
              name: 'Evening',
              items: ['1 cup cottage cheese', '1 tbsp nut butter'],
              cals: 220,
              protein: 26,
            },
          ],
          totals: { cals: 2810, protein: 229, carbs: 270, fat: 70 },
        },
        {
          label: 'Recovery Day',
          tag: 'Moderate Carb + Recovery Focus',
          color: '#9a3412',
          meals: [
            {
              time: '8:00 AM',
              name: 'Breakfast',
              items: ['3 whole eggs', '½ cup oats + cinnamon', 'Black coffee'],
              cals: 430,
              protein: 28,
            },
            {
              time: '11:00 AM',
              name: 'Mid-Morning',
              items: ['Protein shake (30g)', '1 banana'],
              cals: 240,
              protein: 30,
            },
            {
              time: '1:00 PM',
              name: 'Lunch',
              items: [
                '6 oz grilled chicken',
                '½ cup brown rice',
                'Large salad + olive oil',
              ],
              cals: 500,
              protein: 48,
            },
            {
              time: '4:00 PM',
              name: 'Snack',
              items: ['½ cup cottage cheese', '1 cup berries'],
              cals: 170,
              protein: 16,
            },
            {
              time: '7:00 PM',
              name: 'Dinner',
              items: [
                '6 oz salmon or chicken',
                '1 cup roasted vegetables',
                '¼ avocado',
              ],
              cals: 520,
              protein: 46,
            },
            {
              time: '9:00 PM',
              name: 'Evening',
              items: [
                'Casein protein shake or cottage cheese (30g protein)',
                'Chamomile tea',
              ],
              cals: 170,
              protein: 28,
            },
          ],
          totals: { cals: 2030, protein: 196, carbs: 145, fat: 62 },
        },
      ],
    },
    {
      phaseIdx: 3,
      label: 'PHASE 4',
      name: 'Taper + Race Week',
      weeks: 'Weeks 22–24',
      color: '#1d4ed8',
      lightColor: '#dbeafe',
      goal: 'Carb Load + Performance Peak',
      strategy:
        'End the deficit — eat at or slightly above maintenance. The goal is full glycogen stores on race day. Taper weeks: increase carbs gradually while keeping protein high. Race week: carb load starts 3 days out. Race morning: easy-to-digest carbs 2–3 hours before. No new foods.',
      badge: '🏆 PEAK',
      dayTypes: [
        {
          label: 'Taper Training Day',
          tag: 'Maintenance + Higher Carb',
          color: '#1d4ed8',
          meals: [
            {
              time: '7:00 AM',
              name: 'Breakfast',
              items: [
                '3 whole eggs + 3 egg whites',
                '1 cup oats + berries + honey',
                'Black coffee',
              ],
              cals: 560,
              protein: 42,
            },
            {
              time: '10:00 AM',
              name: 'Mid-Morning',
              items: ['Greek yogurt', '1 cup mixed fruit', '1 tbsp granola'],
              cals: 300,
              protein: 18,
            },
            {
              time: '12:30 PM',
              name: 'Lunch',
              items: [
                '7 oz grilled chicken',
                '1.5 cups white rice',
                'Broccoli + olive oil',
              ],
              cals: 640,
              protein: 56,
            },
            {
              time: '3:30 PM',
              name: 'Pre-Workout',
              items: ['1 rice cake + honey', 'Protein shake (25g)', 'Water'],
              cals: 270,
              protein: 26,
            },
            {
              time: '7:00 PM',
              name: 'Dinner',
              items: [
                '7 oz salmon or lean beef',
                '1 cup pasta or rice',
                'Sautéed vegetables',
              ],
              cals: 680,
              protein: 52,
            },
            {
              time: '9:00 PM',
              name: 'Evening',
              items: ['1 cup cottage cheese', 'Handful berries'],
              cals: 180,
              protein: 24,
            },
          ],
          totals: { cals: 2630, protein: 218, carbs: 260, fat: 64 },
        },
        {
          label: 'Race Morning',
          tag: 'Pre-Race Fuel',
          color: '#1e40af',
          meals: [
            {
              time: '5:00 AM',
              name: 'Wake Up — Hydrate',
              items: [
                '16–20 oz water immediately',
                'Electrolyte tab or powder',
              ],
              cals: 20,
              protein: 0,
            },
            {
              time: '5:30 AM',
              name: 'Pre-Race Meal (2–2.5 hrs before)',
              items: [
                '2 cups oatmeal + honey + banana',
                '2 whole eggs',
                'Strong black coffee',
                'No fiber-heavy vegetables',
              ],
              cals: 600,
              protein: 24,
            },
            {
              time: '~7:30 AM',
              name: '30 Min Before Gun',
              items: [
                '1 energy gel or ½ banana',
                "4–6 oz water — don't overdrink",
              ],
              cals: 100,
              protein: 0,
            },
            {
              time: 'During Race',
              name: 'During Race',
              items: [
                'Energy gel every 40–50 min',
                'Electrolyte drink at stations',
                'Small sips of water only — no chugging',
              ],
              cals: 200,
              protein: 0,
            },
            {
              time: 'Post-Race',
              name: 'Recovery (within 30 min)',
              items: [
                'Protein shake + simple carbs immediately (chocolate milk works great)',
                'Full meal within 1–2 hrs: steak/chicken, rice, vegetables',
                'Celebrate — you earned every bite 🏆',
              ],
              cals: 900,
              protein: 65,
            },
          ],
          totals: { cals: 1820, protein: 89, carbs: 240, fat: 28 },
        },
      ],
    },
  ],
  rules: [
    {
      icon: '💧',
      rule: '100+ oz water daily',
      sub: 'Add electrolytes on all training days',
    },
    {
      icon: '🥩',
      rule: 'Protein at every meal',
      sub: 'Non-negotiable across all 24 weeks',
    },
    {
      icon: '🚫',
      rule: 'Avoid liquid calories',
      sub: 'No soda, juice, or alcohol in training blocks',
    },
    {
      icon: '⏰',
      rule: 'Meal prep Sundays',
      sub: 'Cook proteins + carbs in bulk for the week',
    },
    {
      icon: '📊',
      rule: 'Track 5 days/week',
      sub: 'MyFitnessPal or Cronometer — awareness = results',
    },
    {
      icon: '😴',
      rule: 'Sleep is nutrition',
      sub: '7–9 hrs/night. Poor sleep kills fat loss',
    },
  ],
};

const groceryLists = [
  {
    phaseIdx: 0,
    label: 'PHASE 1',
    name: 'Foundation',
    weeks: 'Weeks 1–6',
    color: '#16a34a',
    lightColor: '#dcfce7',
    note: 'Shop Sunday for the week. Cook proteins in bulk — grill 3–4 lbs chicken at once. Hard-boil a dozen eggs. Pre-portion cottage cheese and snacks.',
    categories: [
      {
        name: 'Proteins',
        icon: '🥩',
        items: [
          {
            name: 'Chicken breast',
            qty: '4–5 lbs',
            note: 'Grill or bake in bulk Sunday',
          },
          {
            name: '93% lean ground turkey',
            qty: '2 lbs',
            note: 'Cook and portion into containers',
          },
          { name: 'Salmon fillets', qty: '1.5 lbs', note: '2–3 dinners' },
          {
            name: 'Chicken thighs (skinless)',
            qty: '2 lbs',
            note: 'Rest day dinners',
          },
          {
            name: 'Eggs (whole)',
            qty: '2 dozen',
            note: 'Scrambled, hard-boiled, snacks',
          },
          { name: 'Turkey bacon', qty: '1 pack', note: 'Rest day breakfasts' },
          {
            name: 'Low-fat cottage cheese',
            qty: '2 large tubs',
            note: 'Evening snack daily',
          },
          {
            name: 'Whey or casein protein powder',
            qty: '1 tub',
            note: '30g per shake, 1–2x/day',
          },
        ],
      },
      {
        name: 'Carbs & Grains',
        icon: '🌾',
        items: [
          {
            name: 'Rolled oats',
            qty: '1 large canister',
            note: 'Breakfast most mornings',
          },
          { name: 'Brown rice', qty: '2 lbs dry', note: 'Lunch carb base' },
          {
            name: 'Sweet potatoes',
            qty: '4–5 medium',
            note: 'Post-workout dinners',
          },
          { name: 'Bananas', qty: '7–8', note: 'Pre-workout fuel' },
          { name: 'Apples', qty: '5–6', note: 'Mid-morning snacks' },
          {
            name: 'Mixed berries (fresh or frozen)',
            qty: '1 bag',
            note: 'Oats + cottage cheese topping',
          },
        ],
      },
      {
        name: 'Vegetables',
        icon: '🥦',
        items: [
          {
            name: 'Broccoli',
            qty: '2 large heads',
            note: 'Steam or roast in batches',
          },
          {
            name: 'Spinach',
            qty: '1 large bag',
            note: 'Eggs, salads, sautéed',
          },
          {
            name: 'Mushrooms',
            qty: '1 pack (8 oz)',
            note: 'Breakfast scrambles',
          },
          { name: 'Zucchini', qty: '3–4 medium', note: 'Roasted side dish' },
          { name: 'Bell peppers (mixed)', qty: '3–4', note: 'Roasted veggies' },
          { name: 'Cucumber', qty: '2', note: 'Rest day snacks' },
          {
            name: 'Mixed greens / salad mix',
            qty: '2 bags',
            note: 'Lunch and dinner salads',
          },
          { name: 'Avocado', qty: '2–3', note: 'Rest day lunches' },
        ],
      },
      {
        name: 'Fats & Flavor',
        icon: '🫒',
        items: [
          { name: 'Olive oil', qty: '1 bottle', note: 'Cooking and dressings' },
          { name: 'Olive oil spray', qty: '1 can', note: 'Lower-cal cooking' },
          {
            name: 'Walnuts (small bag)',
            qty: '1',
            note: 'Rest day snacks — small portions',
          },
          { name: 'Lemons', qty: '4–5', note: 'Dressings + salmon' },
          {
            name: 'Hot sauce / salsa',
            qty: '1 bottle each',
            note: 'Zero-cal flavor boost',
          },
        ],
      },
      {
        name: 'Pantry & Supplements',
        icon: '🧴',
        items: [
          { name: 'Cinnamon', qty: '1 jar', note: 'Oats, cottage cheese' },
          {
            name: 'Stevia or monk fruit sweetener',
            qty: '1 pack',
            note: 'Sweeten without calories',
          },
          {
            name: 'Apple cider vinegar',
            qty: '1 bottle',
            note: 'Salad dressings',
          },
          {
            name: 'Electrolyte powder or tabs',
            qty: '1 box',
            note: 'Training days — critical',
          },
          {
            name: 'Black coffee or ground coffee',
            qty: '1 bag',
            note: 'Pre-workout, daily',
          },
        ],
      },
    ],
  },
  {
    phaseIdx: 1,
    label: 'PHASE 2',
    name: 'Build',
    weeks: 'Weeks 7–14',
    color: '#b45309',
    lightColor: '#fef9c3',
    note: 'Hard training days need more carbs on hand. Add rice cakes and honey to your pantry staples. Prep two protein sources per week — rotate between chicken, beef, and salmon.',
    categories: [
      {
        name: 'Proteins',
        icon: '🥩',
        items: [
          {
            name: 'Chicken breast',
            qty: '4–5 lbs',
            note: 'Primary protein — grill in bulk',
          },
          {
            name: '93% lean ground beef',
            qty: '2 lbs',
            note: 'Hard day dinners',
          },
          {
            name: 'Salmon fillets',
            qty: '1.5 lbs',
            note: '2 dinners per week',
          },
          {
            name: 'Canned tuna (in water)',
            qty: '4–5 cans',
            note: 'Quick lunch protein',
          },
          {
            name: 'Chicken thighs (skinless)',
            qty: '2 lbs',
            note: 'Light day dinners',
          },
          {
            name: 'Eggs (whole)',
            qty: '2 dozen',
            note: 'Breakfast + hard-boiled snacks',
          },
          {
            name: 'Greek yogurt (non-fat, plain)',
            qty: '2 large tubs',
            note: 'Snacks + pre-workout',
          },
          {
            name: 'Low-fat cottage cheese',
            qty: '2 large tubs',
            note: 'Evening snack',
          },
          {
            name: 'Protein powder',
            qty: '1 tub',
            note: 'Pre/post workout shakes',
          },
          { name: 'String cheese', qty: '1 pack', note: 'Light day snacks' },
        ],
      },
      {
        name: 'Carbs & Grains',
        icon: '🌾',
        items: [
          {
            name: 'White rice',
            qty: '3 lbs dry',
            note: 'Hard day carb base — cooks faster than brown',
          },
          { name: 'Brown rice', qty: '2 lbs dry', note: 'Light day carb base' },
          {
            name: 'Rolled oats',
            qty: '1 large canister',
            note: 'Breakfast daily',
          },
          {
            name: 'Rice cakes',
            qty: '2 packs',
            note: 'Pre-workout fuel on hard days',
          },
          {
            name: 'Honey (raw)',
            qty: '1 jar',
            note: 'Rice cakes, oats, pre-workout',
          },
          {
            name: 'Sweet potatoes',
            qty: '5–6 medium',
            note: 'Hard day dinners',
          },
          {
            name: 'Ezekiel bread / whole grain',
            qty: '1 loaf',
            note: 'Light day breakfast',
          },
          { name: 'Bananas', qty: '7–8', note: 'Pre-workout + snacks' },
          {
            name: 'Berries (mixed, frozen OK)',
            qty: '2 bags',
            note: 'Oats, yogurt',
          },
          {
            name: 'Orange or clementines',
            qty: '4–5',
            note: 'Light day snacks',
          },
          { name: 'Quinoa', qty: '1 lb', note: 'Light day dinner grain' },
        ],
      },
      {
        name: 'Vegetables',
        icon: '🥦',
        items: [
          {
            name: 'Broccoli',
            qty: '2–3 heads',
            note: 'Roast big batches Sunday',
          },
          { name: 'Asparagus', qty: '1 bunch', note: 'Quick roasted side' },
          { name: 'Spinach', qty: '1 large bag', note: 'Salads + eggs' },
          { name: 'Mixed greens', qty: '2 bags', note: 'Lunches and dinners' },
          { name: 'Zucchini', qty: '3', note: 'Roasted with dinners' },
          { name: 'Bell peppers', qty: '4–5', note: 'Roasted veggies' },
          { name: 'Tomatoes', qty: '3–4', note: 'Salads, eggs' },
          { name: 'Avocado', qty: '3–4', note: 'Light day lunches' },
        ],
      },
      {
        name: 'Fats & Flavor',
        icon: '🫒',
        items: [
          { name: 'Olive oil', qty: '1 bottle', note: 'Cooking and dressings' },
          {
            name: 'Almond butter (natural)',
            qty: '1 jar',
            note: 'Small amounts on yogurt/snacks',
          },
          { name: 'Lemons', qty: '5–6', note: 'Dressings + salmon' },
          {
            name: 'Hot sauce / salsa',
            qty: '1 each',
            note: 'Flavor without calories',
          },
        ],
      },
      {
        name: 'Pantry & Supplements',
        icon: '🧴',
        items: [
          {
            name: 'Electrolyte powder',
            qty: '1–2 boxes',
            note: 'Mandatory on hard training days',
          },
          { name: 'Black coffee', qty: '1 bag', note: 'Pre-workout daily' },
          {
            name: 'Cinnamon + stevia',
            qty: 'refill as needed',
            note: 'Oats and cottage cheese',
          },
          {
            name: 'Apple cider vinegar',
            qty: '1 bottle',
            note: 'Salad dressings',
          },
        ],
      },
    ],
  },
  {
    phaseIdx: 2,
    label: 'PHASE 3',
    name: 'Peak',
    weeks: 'Weeks 15–21',
    color: '#c2410c',
    lightColor: '#ffedd5',
    note: 'Calories are higher now. Portions of rice and protein both increase. Make sure to have casein protein or cottage cheese stocked every week — slow-digesting protein before bed is key for recovery at this training volume.',
    categories: [
      {
        name: 'Proteins',
        icon: '🥩',
        items: [
          {
            name: 'Chicken breast',
            qty: '5–6 lbs',
            note: 'Main protein — bigger portions now',
          },
          {
            name: 'Salmon fillets',
            qty: '2 lbs',
            note: '2–3 dinners per week',
          },
          {
            name: '93% lean ground beef',
            qty: '2 lbs',
            note: 'Race-sim day dinners',
          },
          {
            name: 'Ground turkey (93%)',
            qty: '1 lb',
            note: 'Alternate protein source',
          },
          {
            name: 'Eggs (whole)',
            qty: '2.5 dozen',
            note: 'Larger breakfast portions this phase',
          },
          {
            name: 'Greek yogurt (non-fat)',
            qty: '2 tubs',
            note: 'Mid-morning snacks',
          },
          {
            name: 'Low-fat cottage cheese',
            qty: '2 tubs',
            note: 'Evening recovery',
          },
          {
            name: 'Casein protein powder',
            qty: '1 tub',
            note: 'Bedtime shake for recovery',
          },
          {
            name: 'Whey protein powder',
            qty: '1 tub',
            note: 'Post-workout shakes',
          },
        ],
      },
      {
        name: 'Carbs & Grains',
        icon: '🌾',
        items: [
          {
            name: 'White rice',
            qty: '4 lbs dry',
            note: 'Higher volume — race-sim days need more',
          },
          {
            name: 'Rolled oats',
            qty: '1 large canister',
            note: '1–1.5 cups at breakfast',
          },
          {
            name: 'Sweet potatoes',
            qty: '6–8 medium',
            note: 'Post-workout carb staple',
          },
          { name: 'Bananas', qty: '8–10', note: 'Pre-workout + breakfast' },
          {
            name: 'Rice cakes',
            qty: '2 packs',
            note: 'Pre-workout on race-sim days',
          },
          { name: 'Honey (raw)', qty: '1 jar', note: 'Oats, rice cakes' },
          {
            name: 'Berries (frozen OK)',
            qty: '2 bags',
            note: 'Yogurt, oats, recovery',
          },
          {
            name: 'Granola (low sugar)',
            qty: '1 small bag',
            note: 'Add to yogurt sparingly',
          },
          { name: 'Brown rice', qty: '1 lb dry', note: 'Recovery day base' },
        ],
      },
      {
        name: 'Vegetables',
        icon: '🥦',
        items: [
          { name: 'Broccoli', qty: '3 heads', note: 'Roast in large batches' },
          {
            name: 'Asparagus',
            qty: '2 bunches',
            note: 'Quick side — roast or steam',
          },
          {
            name: 'Spinach',
            qty: '2 bags',
            note: 'Higher volume salads + eggs',
          },
          {
            name: 'Mixed greens',
            qty: '2–3 bags',
            note: 'Lunch and dinner base',
          },
          { name: 'Zucchini', qty: '4', note: 'Roasted with proteins' },
          { name: 'Avocado', qty: '4–5', note: 'Recovery day healthy fats' },
          { name: 'Bell peppers', qty: '4', note: 'Roasted veggie mix' },
          { name: 'Cucumber', qty: '2', note: 'Salad add-in' },
        ],
      },
      {
        name: 'Fats & Flavor',
        icon: '🫒',
        items: [
          { name: 'Olive oil', qty: '1 bottle', note: 'Cooking, dressings' },
          {
            name: 'Almond butter (natural)',
            qty: '1 jar',
            note: 'Evening snack addition',
          },
          { name: 'Lemons', qty: '6', note: 'Daily use on protein + greens' },
          {
            name: 'Hot sauce / salsa',
            qty: '1 each',
            note: 'Essential flavor',
          },
        ],
      },
      {
        name: 'Pantry & Supplements',
        icon: '🧴',
        items: [
          {
            name: 'Electrolyte powder',
            qty: '2 boxes',
            note: 'Heavy training weeks — use every session',
          },
          {
            name: 'Energy gels (race practice)',
            qty: '8–10 gels',
            note: 'Use during Saturday simulations',
          },
          { name: 'Black coffee', qty: '1 bag', note: 'Daily pre-workout' },
          {
            name: 'Cinnamon + stevia',
            qty: 'refill',
            note: 'Oats, cottage cheese',
          },
        ],
      },
    ],
  },
  {
    phaseIdx: 3,
    label: 'PHASE 4',
    name: 'Taper + Race Week',
    weeks: 'Weeks 22–24',
    color: '#1d4ed8',
    lightColor: '#dbeafe',
    note: "Race week: carb-load starts 3 days out. Stock extra rice, pasta, and oats. On race morning, stick to foods you've already tested — no new foods race day. Have your recovery meal ingredients ready to go the night before.",
    categories: [
      {
        name: 'Proteins',
        icon: '🥩',
        items: [
          {
            name: 'Chicken breast',
            qty: '4 lbs',
            note: 'Main protein — taper volume is slightly reduced',
          },
          {
            name: 'Salmon fillets',
            qty: '1.5 lbs',
            note: 'Omega-3s aid recovery during taper',
          },
          {
            name: 'Lean beef (sirloin or 93% ground)',
            qty: '2 lbs',
            note: 'Race week recovery meal',
          },
          {
            name: 'Eggs (whole)',
            qty: '2 dozen',
            note: 'Daily breakfast + race morning',
          },
          {
            name: 'Greek yogurt (non-fat)',
            qty: '2 tubs',
            note: 'Mid-morning snacks',
          },
          {
            name: 'Low-fat cottage cheese',
            qty: '2 tubs',
            note: 'Evening + taper nights',
          },
          {
            name: 'Whey protein powder',
            qty: '1 tub',
            note: 'Post-race recovery shake',
          },
          {
            name: 'Chocolate milk (optional)',
            qty: '1 quart',
            note: 'Ideal post-race fast recovery drink',
          },
        ],
      },
      {
        name: 'Carbs & Grains',
        icon: '🌾',
        items: [
          {
            name: 'White rice',
            qty: '4 lbs dry',
            note: 'Carb-load staple — easy to digest',
          },
          {
            name: 'Pasta (white/regular)',
            qty: '2 lbs',
            note: 'Race-week carb loading — night before race',
          },
          {
            name: 'Rolled oats',
            qty: '1 canister',
            note: 'Breakfast + race morning',
          },
          {
            name: 'Sweet potatoes',
            qty: '5–6',
            note: 'Pre-race carb building',
          },
          {
            name: 'Bananas',
            qty: '8–10',
            note: 'Pre-workout, pre-race, during race',
          },
          { name: 'Rice cakes', qty: '2 packs', note: 'Pre-workout snack' },
          {
            name: 'Honey (raw)',
            qty: '1 jar',
            note: 'Oats, rice cakes, pre-race meal',
          },
          {
            name: 'Berries (fresh or frozen)',
            qty: '2 bags',
            note: 'Yogurt, oats, carb-loading bowls',
          },
          {
            name: 'Bread (white, easy-digest)',
            qty: '1 loaf',
            note: 'Race-week toast option',
          },
        ],
      },
      {
        name: 'Vegetables',
        icon: '🥦',
        items: [
          {
            name: 'Broccoli',
            qty: '2 heads',
            note: 'Keep volume — reduce fiber race day only',
          },
          { name: 'Asparagus', qty: '1 bunch', note: 'Light roasted side' },
          { name: 'Spinach', qty: '1 bag', note: 'Eggs and salads' },
          { name: 'Mixed greens', qty: '2 bags', note: 'Daily salads' },
          {
            name: 'Avocado',
            qty: '3–4',
            note: 'Healthy fat — avoid race morning',
          },
          { name: 'Zucchini', qty: '3', note: 'Easy roasted veggie' },
        ],
      },
      {
        name: 'Race Day Essentials',
        icon: '🏁',
        items: [
          {
            name: 'Energy gels',
            qty: '6–8',
            note: '1 per 40–50 min during race',
          },
          {
            name: 'Electrolyte tabs or powder',
            qty: '1 box',
            note: 'Mix in water the night before + race morning',
          },
          {
            name: 'Oatmeal packets (plain)',
            qty: '3–4',
            note: 'Backup for race morning if no time to cook',
          },
          {
            name: 'Peanut butter or almond butter',
            qty: '1 small jar',
            note: 'Easy calorie addition if needed pre-race',
          },
          {
            name: 'Water (filtered, extra)',
            qty: '2 gallons',
            note: 'Hydrate day before race — start early',
          },
        ],
      },
      {
        name: 'Pantry & Supplements',
        icon: '🧴',
        items: [
          {
            name: 'Black coffee',
            qty: '1 bag',
            note: 'Race morning — proven performance booster',
          },
          {
            name: 'Cinnamon + stevia',
            qty: 'refill',
            note: 'Oats, cottage cheese',
          },
          { name: 'Olive oil', qty: '1 bottle', note: 'Cooking through taper' },
        ],
      },
    ],
  },
];

const hyroxStations = [
  {
    name: 'SkiErg',
    distance: '1,000m',
    tip: "Long strokes, engage lats. Don't burn arms early.",
  },
  {
    name: 'Sled Push',
    distance: '50m',
    tip: 'Drive with legs, low hips, keep moving.',
  },
  {
    name: 'Sled Pull',
    distance: '50m',
    tip: 'Step back steadily, use legs not just arms.',
  },
  {
    name: 'Burpee Broad Jump',
    distance: '80m',
    tip: "Pace yourself — don't sprint and crash.",
  },
  {
    name: 'Rowing',
    distance: '1,000m',
    tip: 'Legs → hip hinge → arms. Consistent stroke rate.',
  },
  {
    name: "Farmer's Carry",
    distance: '200m',
    tip: "Tall spine, short steps, don't death-grip.",
  },
  {
    name: 'Sandbag Lunges',
    distance: '100m',
    tip: 'Control the descent, protect your knees.',
  },
  {
    name: 'Wall Balls',
    reps: '100 reps',
    tip: "Break early (e.g. 10 sets of 10). Don't go to failure.",
  },
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function HyroxPlan() {
  const [activeTab, setActiveTab] = useState('training');
  const [activePhase, setActivePhase] = useState(0);
  const [expandedDay, setExpandedDay] = useState<number | null>(null);
  const [activeMealPhase, setActiveMealPhase] = useState(0);
  const [activeMealDay, setActiveMealDay] = useState(0);
  const [expandedMeal, setExpandedMeal] = useState<number | null>(null);
  const [activeGroceryPhase, setActiveGroceryPhase] = useState(0);
  const [checkedGrocery, setCheckedGrocery] = useState<Record<string, boolean>>(
    {}
  );
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [activeCheckPhase, setActiveCheckPhase] = useState(0);
  const [checkWeek, setCheckWeek] = useState(1);
  const [storageReady, setStorageReady] = useState(false);

  const phase = phases[activePhase];
  const currentMealPhase = mealPlan.phases[activeMealPhase];
  const mealDay = currentMealPhase.dayTypes[activeMealDay];

  // Load persisted checklist from storage on mount
  useEffect(() => {
    async function loadChecked() {
      try {
        const val = localStorage.getItem('hyrox-checklist');
        if (val) setChecked(JSON.parse(val));
      } catch (e) {}
      try {
        const gr = localStorage.getItem('hyrox-grocery');
        if (gr) setCheckedGrocery(JSON.parse(gr));
      } catch (e) {}
      setStorageReady(true);
    }
    loadChecked();
  }, []);

  // Save workout checklist
  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem('hyrox-checklist', JSON.stringify(checked));
    } catch (e) {}
  }, [checked, storageReady]);

  // Save grocery checklist
  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem('hyrox-grocery', JSON.stringify(checkedGrocery));
    } catch (e) {}
  }, [checkedGrocery, storageReady]);

  // key = "p{phaseIdx}-w{week}-d{dayIdx}" where dayIdx is index in full weeklyStructure (not filtered)
  const toggleCheck = (key: string) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  const toggleGrocery = (key: string) =>
    setCheckedGrocery((prev) => ({ ...prev, [key]: !prev[key] }));

  const getCheckPhase = phases[activeCheckPhase];
  // How many weeks in this phase
  const phaseWeekCounts = [6, 8, 7, 3];
  // Count completed workouts for progress bar — use full weeklyStructure index (di) as key
  const completedThisWeek = getCheckPhase.weeklyStructure.filter(
    (d, di) => !d.isRest && checked[`p${activeCheckPhase}-w${checkWeek}-d${di}`]
  ).length;
  const totalThisWeek = getCheckPhase.weeklyStructure.filter(
    (d) => !d.isRest
  ).length;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#ffffff',
        color: '#1a1a2e',
        fontFamily: "'Poppins',sans-serif",
      }}
    >
      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div
        style={{
          background: 'linear-gradient(160deg,#ffffff 0%,#f4f4f8 100%)',
          borderBottom: '1px solid #e0e0ea',
          padding: '28px 24px 22px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 280,
            height: 280,
            background:
              'radial-gradient(circle,rgba(180,83,9,0.06) 0%,transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 960, margin: '0 auto', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 8,
            }}
          >
            <div
              style={{
                background: '#facc15',
                color: '#080810',
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: 3,
                padding: '4px 10px',
                borderRadius: 2,
              }}
            >
              HYROX TEAM × 4
            </div>
            <div style={{ color: '#999', fontSize: 10, letterSpacing: 2 }}>
              NOV 2026 · 24 WEEKS
            </div>
          </div>
          <h1
            style={{
              fontSize: 'clamp(28px,6vw,52px)',
              fontFamily: "'Poppins',sans-serif",
              letterSpacing: 1,
              fontWeight: 800,
              color: '#0d0d1a',
              margin: '0 0 4px',
              lineHeight: 1.1,
            }}
          >
            COMPETE. LEAN. FINISH.
          </h1>
          <p
            style={{ color: '#888', fontSize: 12, letterSpacing: 1, margin: 0 }}
          >
            YOUR COMPLETE TRAINING + NUTRITION SYSTEM
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '24px 16px' }}>
        {/* ── TOP NAV ─────────────────────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            gap: 6,
            marginBottom: 24,
            borderBottom: '1px solid #e0e0ea',
            paddingBottom: 18,
            flexWrap: 'wrap',
          }}
        >
          {[
            ['TRAINING PLAN', 'training'],
            ['CHECKLIST', 'checklist'],
            ['MEAL PLAN', 'meals'],
            ['GROCERY', 'grocery'],
            ['RACE GUIDE', 'race'],
          ].map(([label, key]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              style={{
                padding: '10px 16px',
                fontSize: 10,
                letterSpacing: 2,
                fontWeight: 700,
                background: activeTab === key ? '#1a1a2e' : 'transparent',
                color: activeTab === key ? '#ffffff' : '#666',
                border: `1px solid ${
                  activeTab === key ? '#1a1a2e' : '#d0d0e0'
                }`,
                borderRadius: 4,
                cursor: 'pointer',
                fontFamily: "'Poppins',sans-serif",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            TRAINING PLAN TAB
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'training' && (
          <div>
            {/* Phase tabs */}
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginBottom: 18,
                flexWrap: 'wrap',
              }}
            >
              {phases.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActivePhase(i);
                    setExpandedDay(null);
                  }}
                  style={{
                    flex: 1,
                    minWidth: 110,
                    padding: '12px 6px',
                    background: activePhase === i ? p.color : '#f4f4f8',
                    color: activePhase === i ? '#ffffff' : '#555',
                    border: `1px solid ${
                      activePhase === i ? p.color : '#d0d0e0'
                    }`,
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontFamily: "'Poppins',sans-serif",
                    fontSize: 10,
                    letterSpacing: 2,
                    fontWeight: 700,
                    transition: 'all 0.2s',
                  }}
                >
                  <div>{p.label}</div>
                  <div style={{ fontSize: 9, marginTop: 3, opacity: 0.8 }}>
                    {p.weeks}
                  </div>
                </button>
              ))}
            </div>

            {/* Phase summary card */}
            <div
              style={{
                background: phase.lightColor,
                border: `1px solid ${phase.color}33`,
                borderLeft: `4px solid ${phase.color}`,
                borderRadius: 8,
                padding: '18px 22px',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 22,
                      fontFamily: "'Poppins',sans-serif",
                      fontWeight: 800,
                      letterSpacing: 0,
                      color: phase.color,
                    }}
                  >
                    {phase.name.toUpperCase()} — {phase.weeks}
                  </div>
                  <div style={{ color: '#555', fontSize: 12, marginTop: 3 }}>
                    {phase.tagline}
                  </div>
                </div>
                <div
                  style={{
                    background: '#fff',
                    border: `1px solid ${phase.color}44`,
                    borderRadius: 4,
                    padding: '8px 14px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: 9, color: '#888', letterSpacing: 2 }}>
                    FAT LOSS TARGET
                  </div>
                  <div
                    style={{
                      color: phase.color,
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    {phase.targetLoss}
                  </div>
                </div>
              </div>
              <p
                style={{
                  color: '#555',
                  fontSize: 12,
                  lineHeight: 1.7,
                  margin: '10px 0 10px',
                }}
              >
                {phase.goal}
              </p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {phase.focus.map((f, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: 10,
                      padding: '3px 10px',
                      background: '#ffffff88',
                      border: `1px solid ${phase.color}33`,
                      borderRadius: 20,
                      color: phase.color,
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Daily workout cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {phase.weeklyStructure.map((day, di) => {
                const open = expandedDay === di;
                return (
                  <div
                    key={di}
                    style={{
                      border: `1px solid ${
                        open
                          ? phase.color + '55'
                          : day.isRest
                          ? '#ebebf2'
                          : '#e0e0ea'
                      }`,
                      borderRadius: 8,
                      overflow: 'hidden',
                      opacity: day.isRest ? 0.6 : 1,
                    }}
                  >
                    {/* Row header — clickable */}
                    <div
                      onClick={() => setExpandedDay(open ? null : di)}
                      style={{
                        display: 'flex',
                        gap: 14,
                        alignItems: 'center',
                        padding: '13px 18px',
                        cursor: 'pointer',
                        background: open ? phase.lightColor : '#f8f8fb',
                        userSelect: 'none',
                      }}
                    >
                      <div style={{ minWidth: 88 }}>
                        <div
                          style={{
                            fontSize: 10,
                            letterSpacing: 2,
                            color: phase.color,
                            fontWeight: 700,
                          }}
                        >
                          {day.day.toUpperCase()}
                        </div>
                        <div
                          style={{ fontSize: 9, color: '#aaa', marginTop: 2 }}
                        >
                          {day.duration}
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: 13,
                            color: day.isRest ? '#bbb' : '#1a1a2e',
                            fontWeight: 600,
                          }}
                        >
                          {day.session}
                        </div>
                        {!open && (
                          <div
                            style={{
                              fontSize: 10,
                              color: '#aaa',
                              marginTop: 2,
                            }}
                          >
                            {day.exercises.length} exercise
                            {day.exercises.length !== 1 ? 's' : ''} — tap to
                            expand
                          </div>
                        )}
                      </div>
                      <div style={{ fontSize: 11, color: '#aaa' }}>
                        {open ? '▲' : '▼'}
                      </div>
                    </div>
                    {/* Expanded exercises */}
                    {open && (
                      <div
                        style={{
                          padding: '0 18px 16px',
                          background: '#ffffff',
                        }}
                      >
                        <div
                          style={{
                            borderTop: `1px solid ${phase.color}22`,
                            paddingTop: 14,
                          }}
                        >
                          {/* Table header */}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: '1fr 70px 80px 70px',
                              gap: 8,
                              marginBottom: 8,
                              padding: '0 0 6px',
                              borderBottom: '1px solid #f0f0f5',
                            }}
                          >
                            {['EXERCISE', 'SETS', 'REPS', 'REST'].map((h) => (
                              <div
                                key={h}
                                style={{
                                  fontSize: 9,
                                  letterSpacing: 2,
                                  color: '#bbb',
                                  fontWeight: 700,
                                }}
                              >
                                {h}
                              </div>
                            ))}
                          </div>
                          {(day.exercises as any[]).map(
                            (ex: any, ei: number) => (
                              <div
                                key={ei}
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: '1fr 70px 80px 70px',
                                  gap: 8,
                                  padding: '8px 0',
                                  borderBottom: '1px solid #f8f8fb',
                                  alignItems: 'start',
                                }}
                              >
                                <div>
                                  <div
                                    style={{
                                      fontSize: 12,
                                      color: '#1a1a2e',
                                      fontWeight: 600,
                                    }}
                                  >
                                    {ex.name}
                                  </div>
                                  {ex.notes && (
                                    <div
                                      style={{
                                        fontSize: 10,
                                        color: '#888',
                                        marginTop: 3,
                                        lineHeight: 1.5,
                                      }}
                                    >
                                      {ex.notes}
                                    </div>
                                  )}
                                </div>
                                <div
                                  style={{
                                    fontSize: 12,
                                    color: phase.color,
                                    fontWeight: 700,
                                  }}
                                >
                                  {ex.sets}
                                </div>
                                <div
                                  style={{
                                    fontSize: 12,
                                    color: '#333',
                                    fontWeight: 600,
                                  }}
                                >
                                  {ex.reps}
                                </div>
                                <div style={{ fontSize: 11, color: '#888' }}>
                                  {ex.rest}
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Nutrition note */}
            <div
              style={{
                marginTop: 14,
                background: '#f8f8fb',
                border: '1px solid #e0e0ea',
                borderRadius: 6,
                padding: '14px 18px',
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: 3,
                  color: '#aaa',
                  marginBottom: 6,
                }}
              >
                NUTRITION NOTE — {phase.label}
              </div>
              <p
                style={{
                  color: '#666',
                  fontSize: 12,
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {phase.nutrition}
              </p>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            CHECKLIST TAB
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'checklist' && (
          <div>
            {/* Phase picker */}
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginBottom: 18,
                flexWrap: 'wrap',
              }}
            >
              {phases.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveCheckPhase(i);
                    setCheckWeek(1);
                  }}
                  style={{
                    flex: 1,
                    minWidth: 100,
                    padding: '10px 6px',
                    background: activeCheckPhase === i ? p.color : '#f4f4f8',
                    color: activeCheckPhase === i ? '#fff' : '#555',
                    border: `1px solid ${
                      activeCheckPhase === i ? p.color : '#d0d0e0'
                    }`,
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontFamily: "'Poppins',sans-serif",
                    fontSize: 10,
                    letterSpacing: 2,
                    fontWeight: 700,
                  }}
                >
                  <div>{p.label}</div>
                  <div style={{ fontSize: 9, opacity: 0.8, marginTop: 2 }}>
                    {p.weeks}
                  </div>
                </button>
              ))}
            </div>

            {/* Week selector */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 18,
              }}
            >
              <div style={{ fontSize: 10, letterSpacing: 2, color: '#888' }}>
                WEEK:
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {Array.from(
                  { length: phaseWeekCounts[activeCheckPhase] },
                  (_, i) => i + 1
                ).map((w) => {
                  // count completed for this week using full day index
                  const wDays = getCheckPhase.weeklyStructure;
                  const done = wDays.filter(
                    (d, di) =>
                      !d.isRest && checked[`p${activeCheckPhase}-w${w}-d${di}`]
                  ).length;
                  const allDone =
                    done === wDays.filter((d) => !d.isRest).length;
                  return (
                    <button
                      key={w}
                      onClick={() => setCheckWeek(w)}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 6,
                        background:
                          checkWeek === w
                            ? getCheckPhase.color
                            : allDone
                            ? getCheckPhase.lightColor
                            : '#f4f4f8',
                        color:
                          checkWeek === w
                            ? '#fff'
                            : allDone
                            ? getCheckPhase.color
                            : '#666',
                        border: `1px solid ${
                          checkWeek === w
                            ? getCheckPhase.color
                            : allDone
                            ? getCheckPhase.color + '55'
                            : '#d0d0e0'
                        }`,
                        fontFamily: "'Poppins',sans-serif",
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                        position: 'relative',
                      }}
                    >
                      {w}
                      {allDone && (
                        <span
                          style={{
                            position: 'absolute',
                            top: -4,
                            right: -4,
                            fontSize: 9,
                          }}
                        >
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ marginBottom: 20 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <div style={{ fontSize: 10, letterSpacing: 2, color: '#888' }}>
                  {getCheckPhase.label} · WEEK {checkWeek} PROGRESS
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: getCheckPhase.color,
                    fontWeight: 700,
                  }}
                >
                  {completedThisWeek}/{totalThisWeek} workouts
                </div>
              </div>
              <div
                style={{
                  height: 8,
                  background: '#f0f0f5',
                  borderRadius: 4,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${
                      totalThisWeek > 0
                        ? (completedThisWeek / totalThisWeek) * 100
                        : 0
                    }%`,
                    background: getCheckPhase.color,
                    borderRadius: 4,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>

            {/* Checklist cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {getCheckPhase.weeklyStructure.map((day, di) => {
                const isActive = !day.isRest;
                const checkKey = `p${activeCheckPhase}-w${checkWeek}-d${di}`;
                const isDone = !!checked[checkKey];
                return (
                  <div
                    key={di}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 14,
                      background: isDone
                        ? getCheckPhase.lightColor
                        : day.isRest
                        ? '#fafafa'
                        : '#ffffff',
                      border: `1px solid ${
                        isDone
                          ? getCheckPhase.color + '44'
                          : day.isRest
                          ? '#f0f0f5'
                          : '#e0e0ea'
                      }`,
                      borderRadius: 8,
                      padding: '14px 18px',
                      opacity: day.isRest ? 0.55 : 1,
                    }}
                  >
                    {/* Checkbox */}
                    <div
                      onClick={() => isActive && toggleCheck(checkKey)}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        flexShrink: 0,
                        border: `2px solid ${
                          isDone
                            ? getCheckPhase.color
                            : isActive
                            ? '#d0d0e0'
                            : '#e8e8e8'
                        }`,
                        background: isDone ? getCheckPhase.color : '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: isActive ? 'pointer' : 'default',
                        marginTop: 1,
                        transition: 'all 0.2s',
                      }}
                    >
                      {isDone && (
                        <span
                          style={{
                            color: '#fff',
                            fontSize: 13,
                            fontWeight: 700,
                            lineHeight: 1,
                          }}
                        >
                          ✓
                        </span>
                      )}
                    </div>
                    {/* Content */}
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: 'flex',
                          gap: 10,
                          alignItems: 'center',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span
                          style={{
                            fontSize: 10,
                            letterSpacing: 2,
                            color: getCheckPhase.color,
                            fontWeight: 700,
                          }}
                        >
                          {day.day.toUpperCase()}
                        </span>
                        <span style={{ fontSize: 9, color: '#bbb' }}>
                          {day.duration}
                        </span>
                        {isDone && (
                          <span
                            style={{
                              fontSize: 9,
                              background: getCheckPhase.color,
                              color: '#fff',
                              padding: '2px 8px',
                              borderRadius: 10,
                              letterSpacing: 1,
                            }}
                          >
                            DONE ✓
                          </span>
                        )}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: day.isRest
                            ? '#bbb'
                            : isDone
                            ? getCheckPhase.color
                            : '#1a1a2e',
                          fontWeight: 600,
                          marginTop: 3,
                          textDecoration: isDone ? 'line-through' : 'none',
                          textDecorationColor: getCheckPhase.color + '88',
                        }}
                      >
                        {day.session}
                      </div>
                      {isActive && (
                        <div
                          style={{
                            marginTop: 6,
                            display: 'flex',
                            gap: 6,
                            flexWrap: 'wrap',
                          }}
                        >
                          {day.exercises
                            .slice(0, 4)
                            .filter((e) => !e.name.startsWith('  →'))
                            .map((ex, ei) => (
                              <span
                                key={ei}
                                style={{
                                  fontSize: 9,
                                  color: '#888',
                                  background: '#f4f4f8',
                                  border: '1px solid #e8e8e8',
                                  padding: '2px 8px',
                                  borderRadius: 10,
                                }}
                              >
                                {ex.name.split('(')[0].trim()}{' '}
                                {ex.sets !== 1
                                  ? `${ex.sets}×${ex.reps}`
                                  : ex.reps}
                              </span>
                            ))}
                          {day.exercises.filter(
                            (e) => !e.name.startsWith('  →')
                          ).length > 4 && (
                            <span
                              style={{
                                fontSize: 9,
                                color: '#bbb',
                                background: '#f4f4f8',
                                border: '1px solid #e8e8e8',
                                padding: '2px 8px',
                                borderRadius: 10,
                              }}
                            >
                              +
                              {day.exercises.filter(
                                (e) => !e.name.startsWith('  →')
                              ).length - 4}{' '}
                              more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Overall phase progress */}
            <div
              style={{
                marginTop: 20,
                background: '#f8f8fb',
                border: '1px solid #e0e0ea',
                borderRadius: 8,
                padding: '18px 22px',
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#aaa',
                  marginBottom: 14,
                }}
              >
                {getCheckPhase.label} — ALL WEEKS OVERVIEW
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {Array.from(
                  { length: phaseWeekCounts[activeCheckPhase] },
                  (_, i) => i + 1
                ).map((w) => {
                  const wDays = getCheckPhase.weeklyStructure;
                  const activeDays = wDays.filter((d) => !d.isRest);
                  const done = wDays.filter(
                    (d, di) =>
                      !d.isRest && checked[`p${activeCheckPhase}-w${w}-d${di}`]
                  ).length;
                  const pct =
                    activeDays.length > 0 ? done / activeDays.length : 0;
                  return (
                    <div
                      key={w}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 4,
                        cursor: 'pointer',
                      }}
                      onClick={() => setCheckWeek(w)}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 8,
                          background: `linear-gradient(180deg, ${
                            getCheckPhase.color
                          }${Math.round(pct * 200 + 20)
                            .toString(16)
                            .padStart(2, '0')}, ${
                            getCheckPhase.color
                          }${Math.round(pct * 150 + 10)
                            .toString(16)
                            .padStart(2, '0')})`,
                          border: `2px solid ${
                            w === checkWeek ? getCheckPhase.color : '#e0e0ea'
                          }`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{
                            fontSize: 9,
                            fontWeight: 700,
                            color: pct > 0.5 ? '#fff' : getCheckPhase.color,
                          }}
                        >
                          {Math.round(pct * 100)}%
                        </span>
                      </div>
                      <span style={{ fontSize: 9, color: '#aaa' }}>Wk {w}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            MEAL PLAN TAB
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'meals' && (
          <div>
            {/* Phase selector */}
            <div
              style={{
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
                marginBottom: 14,
              }}
            >
              {mealPlan.phases.map((mp, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveMealPhase(i);
                    setActiveMealDay(0);
                    setExpandedMeal(null);
                  }}
                  style={{
                    flex: 1,
                    minWidth: 110,
                    padding: '12px 6px',
                    background: activeMealPhase === i ? mp.color : '#f4f4f8',
                    color: activeMealPhase === i ? '#fff' : '#555',
                    border: `1px solid ${
                      activeMealPhase === i ? mp.color : '#d0d0e0'
                    }`,
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontFamily: "'Poppins',sans-serif",
                    fontSize: 10,
                    letterSpacing: 2,
                    fontWeight: 700,
                  }}
                >
                  <div>{mp.label}</div>
                  <div style={{ fontSize: 9, opacity: 0.8, marginTop: 2 }}>
                    {mp.weeks}
                  </div>
                </button>
              ))}
            </div>

            {/* Phase nutrition strategy banner */}
            <div
              style={{
                background: currentMealPhase.lightColor,
                border: `1px solid ${currentMealPhase.color}33`,
                borderLeft: `4px solid ${currentMealPhase.color}`,
                borderRadius: 8,
                padding: '16px 20px',
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 6,
                }}
              >
                <span style={{ fontSize: 18 }}>
                  {currentMealPhase.badge.split(' ')[0]}
                </span>
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontFamily: "'Poppins',sans-serif",
                      fontWeight: 700,
                      letterSpacing: 0,
                      color: currentMealPhase.color,
                    }}
                  >
                    {currentMealPhase.goal}
                  </div>
                  <div
                    style={{ fontSize: 10, color: '#888', letterSpacing: 1 }}
                  >
                    {currentMealPhase.name} · {currentMealPhase.weeks}
                  </div>
                </div>
              </div>
              <p
                style={{
                  color: '#555',
                  fontSize: 12,
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {currentMealPhase.strategy}
              </p>
            </div>

            {/* Day type selector */}
            <div
              style={{
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
                marginBottom: 16,
              }}
            >
              {currentMealPhase.dayTypes.map((d, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveMealDay(i);
                    setExpandedMeal(null);
                  }}
                  style={{
                    flex: 1,
                    minWidth: 140,
                    padding: '11px 10px',
                    background: activeMealDay === i ? d.color : '#ffffff',
                    color: activeMealDay === i ? '#fff' : '#555',
                    border: `1px solid ${
                      activeMealDay === i ? d.color : '#d0d0e0'
                    }`,
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontFamily: "'Poppins',sans-serif",
                    fontSize: 10,
                    letterSpacing: 2,
                    fontWeight: 700,
                  }}
                >
                  <div>{d.label.toUpperCase()}</div>
                  <div
                    style={{
                      fontSize: 9,
                      opacity: 0.75,
                      marginTop: 2,
                      fontWeight: 400,
                    }}
                  >
                    {d.tag}
                  </div>
                </button>
              ))}
            </div>

            {/* Macro tiles */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4,1fr)',
                gap: 8,
                marginBottom: 18,
              }}
            >
              {[
                { label: 'Calories', value: mealDay.totals.cals, unit: 'kcal' },
                {
                  label: 'Protein',
                  value: `${mealDay.totals.protein}g`,
                  unit: '',
                },
                { label: 'Carbs', value: `${mealDay.totals.carbs}g`, unit: '' },
                { label: 'Fat', value: `${mealDay.totals.fat}g`, unit: '' },
              ].map((m, i) => (
                <div
                  key={i}
                  style={{
                    background: '#f8f8fb',
                    border: `1px solid ${mealDay.color}22`,
                    borderRadius: 6,
                    padding: '12px 10px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      color: '#aaa',
                      letterSpacing: 2,
                      marginBottom: 4,
                    }}
                  >
                    {m.label}
                  </div>
                  <div
                    style={{
                      fontSize: 17,
                      color: mealDay.color,
                      fontWeight: 700,
                    }}
                  >
                    {m.value}
                  </div>
                  {m.unit && (
                    <div style={{ fontSize: 9, color: '#aaa' }}>{m.unit}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Macro bar visualization */}
            <div
              style={{
                marginBottom: 20,
                background: '#f8f8fb',
                border: '1px solid #e0e0ea',
                borderRadius: 8,
                padding: '14px 18px',
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: 2,
                  color: '#aaa',
                  marginBottom: 10,
                }}
              >
                MACRO SPLIT
              </div>
              {(() => {
                const p = mealDay.totals.protein * 4;
                const c = mealDay.totals.carbs * 4;
                const f = mealDay.totals.fat * 9;
                const total = p + c + f;
                return (
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        height: 10,
                        borderRadius: 5,
                        overflow: 'hidden',
                        marginBottom: 10,
                      }}
                    >
                      <div
                        style={{
                          width: `${(p / total) * 100}%`,
                          background: mealDay.color,
                        }}
                      />
                      <div
                        style={{
                          width: `${(c / total) * 100}%`,
                          background: '#facc15',
                        }}
                      />
                      <div
                        style={{
                          width: `${(f / total) * 100}%`,
                          background: '#94a3b8',
                        }}
                      />
                    </div>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                      {[
                        {
                          label: 'Protein',
                          pct: Math.round((p / total) * 100),
                          color: mealDay.color,
                        },
                        {
                          label: 'Carbs',
                          pct: Math.round((c / total) * 100),
                          color: '#b45309',
                        },
                        {
                          label: 'Fat',
                          pct: Math.round((f / total) * 100),
                          color: '#64748b',
                        },
                      ].map((bar, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          <div
                            style={{
                              width: 10,
                              height: 10,
                              borderRadius: 2,
                              background: bar.color,
                            }}
                          />
                          <span style={{ fontSize: 10, color: '#555' }}>
                            {bar.label} {bar.pct}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Meal cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {mealDay.meals.map((meal, i) => (
                <div
                  key={i}
                  onClick={() => setExpandedMeal(expandedMeal === i ? null : i)}
                  style={{
                    background: '#f8f8fb',
                    border: `1px solid ${
                      expandedMeal === i ? mealDay.color + '55' : '#e0e0ea'
                    }`,
                    borderRadius: 8,
                    padding: '14px 18px',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{ display: 'flex', gap: 12, alignItems: 'center' }}
                    >
                      <div
                        style={{
                          fontSize: 10,
                          color: mealDay.color,
                          minWidth: 72,
                          fontWeight: 600,
                        }}
                      >
                        {meal.time}
                      </div>
                      <div>
                        <div
                          style={{
                            fontSize: 13,
                            color: '#1a1a2e',
                            fontWeight: 600,
                          }}
                        >
                          {meal.name}
                        </div>
                        {expandedMeal !== i && (
                          <div
                            style={{
                              fontSize: 10,
                              color: '#aaa',
                              marginTop: 2,
                            }}
                          >
                            {meal.items[0]}
                            {meal.items.length > 1
                              ? ` +${meal.items.length - 1} more`
                              : ''}
                          </div>
                        )}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      {meal.cals > 0 && (
                        <div style={{ fontSize: 11, color: '#555' }}>
                          {meal.cals} kcal
                        </div>
                      )}
                      {meal.protein > 0 && (
                        <div style={{ fontSize: 10, color: '#aaa' }}>
                          {meal.protein}g protein
                        </div>
                      )}
                      <div
                        style={{ fontSize: 10, color: '#ccc', marginTop: 4 }}
                      >
                        {expandedMeal === i ? '▲' : '▼'}
                      </div>
                    </div>
                  </div>
                  {expandedMeal === i && (
                    <div
                      style={{
                        marginTop: 12,
                        paddingTop: 12,
                        borderTop: '1px solid #e0e0ea',
                      }}
                    >
                      {meal.items.map((item, j) => (
                        <div
                          key={j}
                          style={{ display: 'flex', gap: 8, marginBottom: 5 }}
                        >
                          <span
                            style={{
                              color: mealDay.color,
                              fontSize: 10,
                              marginTop: 2,
                            }}
                          >
                            →
                          </span>
                          <span style={{ fontSize: 12, color: '#555' }}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Rules */}
            <div
              style={{
                marginTop: 20,
                background: '#f8f8fb',
                border: '1px solid #e0e0ea',
                borderRadius: 8,
                padding: '20px 22px',
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#aaa',
                  marginBottom: 16,
                }}
              >
                NON-NEGOTIABLE NUTRITION RULES
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))',
                  gap: 12,
                }}
              >
                {mealPlan.rules.map((r, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{r.icon}</span>
                    <div>
                      <div
                        style={{
                          fontSize: 12,
                          color: '#1a1a2e',
                          fontWeight: 600,
                        }}
                      >
                        {r.rule}
                      </div>
                      <div
                        style={{ fontSize: 11, color: '#888', marginTop: 2 }}
                      >
                        {r.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            GROCERY TAB
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'grocery' &&
          (() => {
            const gl = groceryLists[activeGroceryPhase];
            const allItems = gl.categories.flatMap((cat, ci) =>
              cat.items.map((_, ii) => `${activeGroceryPhase}-${ci}-${ii}`)
            );
            const checkedCount = allItems.filter(
              (k) => checkedGrocery[k]
            ).length;
            const totalCount = allItems.length;
            return (
              <div>
                {/* Phase selector */}
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    flexWrap: 'wrap',
                    marginBottom: 14,
                  }}
                >
                  {groceryLists.map((g, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveGroceryPhase(i)}
                      style={{
                        flex: 1,
                        minWidth: 110,
                        padding: '12px 6px',
                        background:
                          activeGroceryPhase === i ? g.color : '#f4f4f8',
                        color: activeGroceryPhase === i ? '#fff' : '#555',
                        border: `1px solid ${
                          activeGroceryPhase === i ? g.color : '#d0d0e0'
                        }`,
                        borderRadius: 6,
                        cursor: 'pointer',
                        fontFamily: "'Poppins',sans-serif",
                        fontSize: 10,
                        letterSpacing: 2,
                        fontWeight: 700,
                      }}
                    >
                      <div>{g.label}</div>
                      <div style={{ fontSize: 9, opacity: 0.8, marginTop: 2 }}>
                        {g.weeks}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Header banner */}
                <div
                  style={{
                    background: gl.lightColor,
                    border: `1px solid ${gl.color}33`,
                    borderLeft: `4px solid ${gl.color}`,
                    borderRadius: 8,
                    padding: '14px 20px',
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 15,
                          fontFamily: "'Poppins',sans-serif",
                          fontWeight: 800,
                          letterSpacing: 0,
                          color: gl.color,
                        }}
                      >
                        WEEKLY GROCERY LIST — {gl.name}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: '#666',
                          marginTop: 4,
                          lineHeight: 1.6,
                        }}
                      >
                        {gl.note}
                      </div>
                    </div>
                    <div
                      style={{
                        background: '#fff',
                        border: `1px solid ${gl.color}33`,
                        borderRadius: 6,
                        padding: '8px 14px',
                        textAlign: 'center',
                        minWidth: 90,
                      }}
                    >
                      <div
                        style={{ fontSize: 9, color: '#aaa', letterSpacing: 2 }}
                      >
                        IN CART
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                          color: gl.color,
                          fontWeight: 700,
                        }}
                      >
                        {checkedCount}/{totalCount}
                      </div>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div
                    style={{
                      marginTop: 12,
                      height: 6,
                      background: '#ffffff88',
                      borderRadius: 3,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${
                          totalCount > 0 ? (checkedCount / totalCount) * 100 : 0
                        }%`,
                        background: gl.color,
                        borderRadius: 3,
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>

                {/* Clear + Check All buttons */}
                <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                  <button
                    onClick={() => {
                      const updates: Record<string, boolean> = {};
                      allItems.forEach((k) => {
                        updates[k] = true;
                      });
                      setCheckedGrocery((prev) => ({ ...prev, ...updates }));
                    }}
                    style={{
                      padding: '8px 16px',
                      fontSize: 10,
                      letterSpacing: 2,
                      fontWeight: 700,
                      background: gl.color,
                      color: '#fff',
                      border: 'none',
                      borderRadius: 4,
                      cursor: 'pointer',
                      fontFamily: "'Poppins',sans-serif",
                    }}
                  >
                    ✓ CHECK ALL
                  </button>
                  <button
                    onClick={() => {
                      const updates: Record<string, boolean> = {};
                      allItems.forEach((k) => {
                        updates[k] = false;
                      });
                      setCheckedGrocery((prev) => ({ ...prev, ...updates }));
                    }}
                    style={{
                      padding: '8px 16px',
                      fontSize: 10,
                      letterSpacing: 2,
                      fontWeight: 700,
                      background: '#fff',
                      color: '#888',
                      border: '1px solid #d0d0e0',
                      borderRadius: 4,
                      cursor: 'pointer',
                      fontFamily: "'Poppins',sans-serif",
                    }}
                  >
                    ↺ CLEAR LIST
                  </button>
                </div>

                {/* Category sections */}
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
                >
                  {gl.categories.map((cat, ci) => {
                    const catChecked = cat.items.filter(
                      (_, ii) =>
                        checkedGrocery[`${activeGroceryPhase}-${ci}-${ii}`]
                    ).length;
                    return (
                      <div
                        key={ci}
                        style={{
                          background: '#f8f8fb',
                          border: '1px solid #e0e0ea',
                          borderRadius: 8,
                          overflow: 'hidden',
                        }}
                      >
                        {/* Category header */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '12px 18px',
                            background:
                              catChecked === cat.items.length
                                ? gl.lightColor
                                : '#f4f4f8',
                            borderBottom: '1px solid #e0e0ea',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              gap: 10,
                              alignItems: 'center',
                            }}
                          >
                            <span style={{ fontSize: 18 }}>{cat.icon}</span>
                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 700,
                                color: '#1a1a2e',
                                letterSpacing: 1,
                              }}
                            >
                              {cat.name.toUpperCase()}
                            </span>
                          </div>
                          <span
                            style={{
                              fontSize: 11,
                              color:
                                catChecked === cat.items.length
                                  ? gl.color
                                  : '#aaa',
                              fontWeight: 700,
                            }}
                          >
                            {catChecked}/{cat.items.length}{' '}
                            {catChecked === cat.items.length ? '✓' : ''}
                          </span>
                        </div>
                        {/* Items */}
                        <div style={{ padding: '8px 0' }}>
                          {cat.items.map((item, ii) => {
                            const key = `${activeGroceryPhase}-${ci}-${ii}`;
                            const isChecked = !!checkedGrocery[key];
                            return (
                              <div
                                key={ii}
                                onClick={() => toggleGrocery(key)}
                                style={{
                                  display: 'flex',
                                  gap: 14,
                                  alignItems: 'flex-start',
                                  padding: '10px 18px',
                                  cursor: 'pointer',
                                  background: isChecked
                                    ? `${gl.color}08`
                                    : 'transparent',
                                  borderBottom:
                                    ii < cat.items.length - 1
                                      ? '1px solid #f0f0f5'
                                      : 'none',
                                }}
                              >
                                {/* Checkbox */}
                                <div
                                  style={{
                                    width: 20,
                                    height: 20,
                                    borderRadius: 4,
                                    flexShrink: 0,
                                    border: `2px solid ${
                                      isChecked ? gl.color : '#d0d0e0'
                                    }`,
                                    background: isChecked ? gl.color : '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginTop: 1,
                                    transition: 'all 0.15s',
                                  }}
                                >
                                  {isChecked && (
                                    <span
                                      style={{
                                        color: '#fff',
                                        fontSize: 11,
                                        fontWeight: 700,
                                      }}
                                    >
                                      ✓
                                    </span>
                                  )}
                                </div>
                                {/* Item info */}
                                <div style={{ flex: 1 }}>
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'flex-start',
                                      gap: 8,
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: 13,
                                        color: isChecked ? '#aaa' : '#1a1a2e',
                                        fontWeight: 600,
                                        textDecoration: isChecked
                                          ? 'line-through'
                                          : 'none',
                                        textDecorationColor: '#aaa',
                                      }}
                                    >
                                      {item.name}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: 11,
                                        color: isChecked ? '#ccc' : gl.color,
                                        fontWeight: 700,
                                        whiteSpace: 'nowrap',
                                        flexShrink: 0,
                                      }}
                                    >
                                      {item.qty}
                                    </span>
                                  </div>
                                  {item.note && (
                                    <div
                                      style={{
                                        fontSize: 10,
                                        color: isChecked ? '#ccc' : '#888',
                                        marginTop: 2,
                                        lineHeight: 1.4,
                                      }}
                                    >
                                      {item.note}
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Prep tip */}
                <div
                  style={{
                    marginTop: 16,
                    background: '#f8f8fb',
                    border: '1px solid #e0e0ea',
                    borderRadius: 8,
                    padding: '16px 20px',
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: 3,
                      color: '#aaa',
                      marginBottom: 8,
                    }}
                  >
                    SUNDAY MEAL PREP PRIORITY ORDER
                  </div>
                  {[
                    {
                      step: '1',
                      task: 'Cook all proteins in bulk',
                      detail:
                        'Grill/bake chicken, ground meat, hard-boil eggs first — they take longest',
                    },
                    {
                      step: '2',
                      task: 'Cook carb bases',
                      detail:
                        'Start rice or sweet potatoes while proteins cook — batch for the whole week',
                    },
                    {
                      step: '3',
                      task: 'Roast vegetables',
                      detail:
                        'Sheet pan at 400°F — broccoli, zucchini, peppers all roast together',
                    },
                    {
                      step: '4',
                      task: 'Portion into containers',
                      detail:
                        'Pre-measured meals = no thinking during the week = consistency',
                    },
                    {
                      step: '5',
                      task: 'Mix protein shakes',
                      detail:
                        'Label and refrigerate — grab-and-go for pre/post workout',
                    },
                  ].map((s, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        gap: 12,
                        marginBottom: 10,
                        alignItems: 'flex-start',
                      }}
                    >
                      <div
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: '50%',
                          background: gl.color,
                          color: '#fff',
                          fontSize: 10,
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {s.step}
                      </div>
                      <div>
                        <div
                          style={{
                            fontSize: 12,
                            color: '#1a1a2e',
                            fontWeight: 600,
                          }}
                        >
                          {s.task}
                        </div>
                        <div
                          style={{ fontSize: 11, color: '#888', marginTop: 2 }}
                        >
                          {s.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

        {/* ══════════════════════════════════════════════════════════════════
            RACE GUIDE TAB
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'race' && (
          <div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 3,
                color: '#aaa',
                marginBottom: 14,
              }}
            >
              HYROX TEAM FORMAT — 8 STATIONS + 8KM RUNNING
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
                gap: 10,
                marginBottom: 20,
              }}
            >
              {(hyroxStations as any[]).map((s: any, i: number) => (
                <div
                  key={i}
                  style={{
                    background: '#f8f8fb',
                    border: '1px solid #e0e0ea',
                    borderRadius: 6,
                    padding: '14px 16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        color: '#1a1a2e',
                        fontWeight: 600,
                      }}
                    >
                      {s.name}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: '#b45309',
                        background: 'rgba(250,204,21,0.15)',
                        border: '1px solid rgba(250,204,21,0.4)',
                        padding: '2px 8px',
                        borderRadius: 10,
                      }}
                    >
                      {s.distance || s.reps}
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: '#888', lineHeight: 1.5 }}>
                    {s.tip}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                background: '#f8f8fb',
                border: '1px solid #e0e0ea',
                borderRadius: 8,
                padding: '20px 22px',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#aaa',
                  marginBottom: 14,
                }}
              >
                TEAM STRATEGY (4 PEOPLE)
              </div>
              {[
                {
                  role: 'Assign by strength',
                  detail:
                    'Put your strongest runner on the final lap. Put your heaviest lifter on sled push/pull.',
                },
                {
                  role: 'Divide stations evenly',
                  detail:
                    'Each person handles 2 stations. Agree during Phase 3 simulations — practice the exact split.',
                },
                {
                  role: 'Running split',
                  detail:
                    "8km total = 4 runners × 2km each, or split however your team's strengths dictate.",
                },
                {
                  role: 'Transition speed matters',
                  detail:
                    'Practice hand-offs and station entries. Slow transitions cost time.',
                },
                {
                  role: 'Communicate on race day',
                  detail:
                    "Stay together at start. Cheer each other. Don't let a teammate spiral.",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: '10px 14px',
                    background: '#fff',
                    borderRadius: 6,
                    marginBottom: 8,
                  }}
                >
                  <div style={{ color: '#b45309', fontSize: 13 }}>▸</div>
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        color: '#1a1a2e',
                        fontWeight: 600,
                        marginBottom: 2,
                      }}
                    >
                      {s.role}
                    </div>
                    <div
                      style={{ fontSize: 11, color: '#777', lineHeight: 1.6 }}
                    >
                      {s.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                background: '#f8f8fb',
                border: '1px solid #e0e0ea',
                borderRadius: 8,
                padding: '20px 22px',
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#aaa',
                  marginBottom: 14,
                }}
              >
                RACE DAY TIMELINE
              </div>
              {[
                {
                  time: 'Night Before',
                  action:
                    'Lay out all gear. Eat a carb-heavy dinner. Hydrate. Sleep 8+ hrs.',
                },
                {
                  time: '−3 Hours',
                  action:
                    'Wake up. Eat your pre-race meal (oats + eggs + banana). Coffee.',
                },
                {
                  time: '−90 Min',
                  action:
                    'Arrive at venue. Packet pickup. Walk the course if allowed.',
                },
                {
                  time: '−30 Min',
                  action:
                    'Dynamic warm-up: leg swings, hip circles, light jog, arm circles.',
                },
                {
                  time: '−10 Min',
                  action:
                    'Team huddle. Confirm station assignments. Calm, focused energy.',
                },
                {
                  time: 'RACE',
                  action:
                    'Start conservative. You have 8 stations + running — pace accordingly.',
                },
                {
                  time: 'Post-Race',
                  action:
                    'Protein + carbs within 30 min. Celebrate. You finished Hyrox.',
                },
              ].map((t, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 16,
                    marginBottom: 12,
                    alignItems: 'flex-start',
                  }}
                >
                  <div
                    style={{
                      minWidth: 82,
                      fontSize: 10,
                      color: '#b45309',
                      letterSpacing: 1,
                      fontWeight: 700,
                    }}
                  >
                    {t.time}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      fontSize: 12,
                      color: '#666',
                      lineHeight: 1.6,
                      borderLeft: '1px solid #e0e0ea',
                      paddingLeft: 14,
                    }}
                  >
                    {t.action}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: 28,
            textAlign: 'center',
            color: '#ccc',
            fontSize: 9,
            letterSpacing: 3,
            paddingBottom: 24,
          }}
        >
          HYROX NOV 2026 · 24-WEEK SYSTEM · TRAIN HARD · RACE SMART
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        button { transition: all 0.15s; }
        button:hover { opacity: 0.88; }
      `}</style>
    </div>
  );
}
