import type { Exercise } from '../types/exercise';

export const FALLBACK_EXERCISE_IMAGE = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300" fill="none"><rect width="400" height="300" rx="16" fill="%23f1f5f9"/><rect x="40" y="40" width="320" height="220" rx="12" fill="%23e2e8f0" stroke="%23cbd5e1" stroke-width="2"/><path d="M120 150H280M120 150V125M120 150V175M280 150V125M280 150V175M160 125V175M240 125V175" stroke="%23b3a0ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="140" r="14" fill="%23b3a0ff"/><text x="200" y="235" fill="%23475569" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" font-weight="600">Fitness Routine Guide</text></svg>';

const IMG_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';

export const CURATED_EXERCISES: Exercise[] = [
  // MAIN WORKOUT EXERCISES
  {
    id: 'ex-goblet-squat',
    name: 'Dumbbell Goblet Squat',
    target: 'Quadriceps',
    bodyPart: 'Legs',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Goblet_Squat/0.jpg`,
    instructions: [
      'Hold a single dumbbell vertically against your chest with palms under the top weight cap.',
      'Stand with feet slightly wider than hip-width apart, toes pointed slightly outward.',
      'Inhale as you lower your hips back and down, keeping chest upright and elbows tucked inside your knees.',
      'Lower until thighs are at least parallel to the floor.',
      'Drive through your heels to return to standing, contracting glutes at the top.'
    ],
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Core']
  },
  {
    id: 'ex-rdl',
    name: 'Dumbbell Romanian Deadlift',
    target: 'Hamstrings',
    bodyPart: 'Legs',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Dumbbell_Romanian_Deadlift/0.jpg`,
    instructions: [
      'Hold a pair of dumbbells in front of your thighs with an overhand grip.',
      'Stand upright with feet hip-width apart and a slight, soft bend in your knees.',
      'Hinge at your hips, pushing your buttocks backward while lowering the dumbbells along your shins.',
      'Keep your back flat and shoulder blades engaged throughout the lowering phase.',
      'Stop when you feel a strong stretch in your hamstrings, then squeeze glutes to return upright.'
    ],
    secondaryMuscles: ['Glutes', 'Lower Back', 'Forearms']
  },
  {
    id: 'ex-one-arm-row',
    name: 'One-Arm Dumbbell Row',
    target: 'Lats',
    bodyPart: 'Back',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/One-Arm_Dumbbell_Row/0.jpg`,
    instructions: [
      'Place your right knee and right hand firmly on a flat bench for support.',
      'Keep your back flat and body parallel to the floor, holding a dumbbell in your left hand.',
      'Pull the dumbbell up toward your hip, keeping your elbow close to your side and squeezing your lats.',
      'Lower the dumbbell under full control to full arm extension without twisting your torso.',
      'Complete repetitions for one arm before switching to the other side.'
    ],
    secondaryMuscles: ['Biceps', 'Rhomboids', 'Rear Deltoids']
  },
  {
    id: 'ex-lat-raise',
    name: 'Dumbbell Lateral Raise',
    target: 'Lateral Deltoids',
    bodyPart: 'Shoulders',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Side_Lateral_Raise/0.jpg`,
    instructions: [
      'Stand upright holding dumbbells at your sides with palms facing inward.',
      'Maintain a subtle bend in your elbows and a firm core.',
      'Raise both arms out to the sides until elbows and weights reach shoulder height.',
      'Pause briefly at peak contraction without swinging or shrugging your shoulders.',
      'Lower dumbbells slowly back down along your sides.'
    ],
    secondaryMuscles: ['Traps', 'Upper Chest']
  },
  {
    id: 'ex-plank',
    name: 'Plank',
    target: 'Abs',
    bodyPart: 'Abs',
    equipment: 'Bodyweight',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Plank/0.jpg`,
    instructions: [
      'Place your forearms on the ground with elbows aligned directly beneath your shoulders.',
      'Extend your legs behind you, resting on the balls of your feet.',
      'Engage your abdominals, glutes, and quads to form a straight line from head to heels.',
      'Keep your gaze downward to maintain a neutral neck position.',
      'Hold the static bridge position firmly while breathing steadily.'
    ],
    secondaryMuscles: ['Shoulders', 'Glutes', 'Lower Back']
  },
  {
    id: 'ex-floor-press',
    name: 'Dumbbell Floor Press',
    target: 'Chest',
    bodyPart: 'Chest',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Dumbbell_Bench_Press/0.jpg`,
    instructions: [
      'Lie flat on the floor with knees bent and feet flat on the ground.',
      'Hold dumbbells at chest level with upper arms resting on the floor at a 45-degree angle.',
      'Press the dumbbells straight up overhead until your arms are fully extended.',
      'Squeeze chest muscles at the top position.',
      'Lower the dumbbells back down until your triceps gently touch the floor.'
    ],
    secondaryMuscles: ['Triceps', 'Anterior Deltoids']
  },
  {
    id: 'ex-pullover',
    name: 'Dumbbell Pullover',
    target: 'Lats & Chest',
    bodyPart: 'Chest',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Bent-arm_Dumbbell_Pullover/0.jpg`,
    instructions: [
      'Lie back on a bench or floor holding one dumbbell vertically with both hands over your chest.',
      'Keep a slight bend in your elbows throughout the movement.',
      'Lower the dumbbell backward over your head in an arc until your upper arms align with your torso.',
      'Feel a deep stretch in your lats and chest.',
      'Pull the dumbbell back up overhead along the same arc to the starting position.'
    ],
    secondaryMuscles: ['Triceps', 'Serratus Anterior']
  },
  {
    id: 'ex-shoulder-press',
    name: 'Seated Dumbbell Shoulder Press',
    target: 'Anterior Deltoids',
    bodyPart: 'Shoulders',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Dumbbell_Shoulder_Press/0.jpg`,
    instructions: [
      'Sit upright on a bench with back support, holding dumbbells at ear level with palms facing forward.',
      'Brace your core and press the dumbbells straight up overhead until arms extend fully.',
      'Avoid clacking the dumbbells together at the top.',
      'Lower the weights under control back to ear level.'
    ],
    secondaryMuscles: ['Triceps', 'Upper Chest']
  },
  {
    id: 'ex-rear-delt-flye',
    name: 'Dumbbell Rear Delt Flye',
    target: 'Rear Deltoids',
    bodyPart: 'Shoulders',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Seated_Rear_Delt_Raise/0.jpg`,
    instructions: [
      'Bend forward at your hips until your torso is nearly parallel to the floor, knees soft.',
      'Let dumbbells hang straight down under your shoulders with palms facing each other.',
      'Raise your arms out to the sides, squeezing your rear deltoids and upper back.',
      'Lower the dumbbells slowly back down without bouncing.'
    ],
    secondaryMuscles: ['Rhomboids', 'Traps']
  },
  {
    id: 'ex-lunges',
    name: 'Dumbbell Lunges',
    target: 'Quadriceps',
    bodyPart: 'Legs',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Dumbbell_Lunges/0.jpg`,
    instructions: [
      'Stand tall holding dumbbells at your sides.',
      'Step forward with your right leg and lower your hips until both knees form 90-degree angles.',
      'Ensure front knee stays directly above ankle and back knee hovers just off the floor.',
      'Push through front heel to step back to starting position.',
      'Alternate legs for target repetitions.'
    ],
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Calves']
  },
  {
    id: 'ex-sumo-squat',
    name: 'Dumbbell Sumo Squat',
    target: 'Inner Thighs & Glutes',
    bodyPart: 'Legs',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Plie_Dumbbell_Squat/0.jpg`,
    instructions: [
      'Stand with a wide stance, feet angled 45 degrees outward.',
      'Hold a heavy dumbbell hanging vertically between your legs with both hands.',
      'Lower your hips back and down, keeping knees tracking over toes and chest elevated.',
      'Lower until thighs are parallel to the ground.',
      'Press through heels and inner thighs to stand up tall.'
    ],
    secondaryMuscles: ['Quadriceps', 'Adductors', 'Hamstrings']
  },
  {
    id: 'ex-bicep-curl',
    name: 'Dumbbell Bicep Curl',
    target: 'Biceps',
    bodyPart: 'Arms',
    equipment: 'Dumbbell',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Dumbbell_Bicep_Curl/0.jpg`,
    instructions: [
      'Stand upright holding dumbbells at sides with palms facing forward.',
      'Keep upper arms tucked close to your torso.',
      'Curl the dumbbells upward while contracting your biceps until weights reach shoulder level.',
      'Squeeze at the top contraction.',
      'Slowly lower the dumbbells back down to full arm extension.'
    ],
    secondaryMuscles: ['Forearms', 'Brachialis']
  },
  {
    id: 'ex-leg-raises',
    name: 'Lying Leg Raises',
    target: 'Lower Abs',
    bodyPart: 'Abs',
    equipment: 'Bodyweight',
    categoryType: 'main',
    gifUrl: `${IMG_BASE}/Flat_Bench_Lying_Leg_Raise/0.jpg`,
    instructions: [
      'Lie flat on your back on a mat with legs fully extended and hands under your glutes for support.',
      'Keep lower back pressed against the floor.',
      'Raise your legs together toward the ceiling until they form a 90-degree angle with your torso.',
      'Slowly lower your legs back down until heels hover just above the floor without touching.',
      'Repeat with full abdominal tension.'
    ],
    secondaryMuscles: ['Hip Flexors', 'Core']
  },

  // WARMUP MOVEMENTS
  {
    id: 'warm-walking-pad',
    name: 'WalkingPad',
    target: 'Cardio & Full Body',
    bodyPart: 'Cardio',
    equipment: 'Machine',
    categoryType: 'warmup',
    gifUrl: `${IMG_BASE}/Treadmill_Walking/0.jpg`,
    instructions: [
      'Step onto WalkingPad treadmill at a brisk walking speed (3 - 5 km/h).',
      'Maintain upright posture and swing arms naturally.',
      'Walk steadily for 5 to 10 minutes to elevate core temperature and heart rate.'
    ],
    secondaryMuscles: ['Legs', 'Heart']
  },
  {
    id: 'warm-ankle-rotation',
    name: 'Ankle Rotation',
    target: 'Ankles',
    bodyPart: 'Legs',
    equipment: 'Bodyweight',
    categoryType: 'warmup',
    gifUrl: `${IMG_BASE}/Ankle_Circles/0.jpg`,
    instructions: [
      'Stand on one foot or sit upright on a chair.',
      'Lift one foot slightly off the floor.',
      'Rotate your ankle in full circular motions clockwise 10 times, then counter-clockwise 10 times.',
      'Switch to the other foot.'
    ],
    secondaryMuscles: ['Calves', 'Shins']
  },
  {
    id: 'warm-quad-stretch',
    name: 'Quadriceps Stretch',
    target: 'Quadriceps',
    bodyPart: 'Legs',
    equipment: 'Bodyweight',
    categoryType: 'warmup',
    gifUrl: `${IMG_BASE}/Standing_Elevated_Quad_Stretch/0.jpg`,
    instructions: [
      'Stand tall next to a wall or chair for balance support.',
      'Bend your right knee behind you and grasp your right ankle with your right hand.',
      'Gently pull your heel toward your glutes, keeping knees close together and hips forward.',
      'Hold stretch for 20-30 seconds, then switch legs.'
    ],
    secondaryMuscles: ['Hip Flexors']
  },
  {
    id: 'warm-cat-cow',
    name: 'Cat & Cow Stretch',
    target: 'Spine & Core',
    bodyPart: 'Back',
    equipment: 'Bodyweight',
    categoryType: 'warmup',
    gifUrl: `${IMG_BASE}/Cat_Cow/0.jpg`,
    instructions: [
      'Start on all fours with hands under shoulders and knees under hips.',
      'Cow: Inhale, arch your back downward, tilt tailbone up, and look forward.',
      'Cat: Exhale, round your spine toward the ceiling, tucking your chin and pelvis.',
      'Flow smoothly between both positions for 10-12 repetitions.'
    ],
    secondaryMuscles: ['Abs', 'Neck']
  },
  {
    id: 'warm-shoulder-rotations',
    name: 'Shoulder Rotations',
    target: 'Rotator Cuff',
    bodyPart: 'Shoulders',
    equipment: 'Bodyweight',
    categoryType: 'warmup',
    gifUrl: `${IMG_BASE}/Arm_Circles/0.jpg`,
    instructions: [
      'Stand tall with feet shoulder-width apart.',
      'Make big forward circular arm rotations for 10 reps.',
      'Reverse directions making backward arm rotations for 10 reps.',
      'Keeps shoulder joints lubricated and warm.'
    ],
    secondaryMuscles: ['Chest', 'Upper Back']
  },
  {
    id: 'warm-wrist-rotation',
    name: 'Wrist Rotation',
    target: 'Wrists & Forearms',
    bodyPart: 'Arms',
    equipment: 'Bodyweight',
    categoryType: 'warmup',
    gifUrl: `${IMG_BASE}/Wrist_Circles/0.jpg`,
    instructions: [
      'Extend arms out in front or interlock your fingers.',
      'Rotate wrists in smooth circles clockwise for 15 seconds.',
      'Reverse direction counter-clockwise for 15 seconds.',
      'Flex and extend wrists gently to prepare for dumbbell gripping.'
    ],
    secondaryMuscles: ['Forearms']
  },

  // COOLDOWN MOVEMENTS
  {
    id: 'cool-lying-quad',
    name: 'Lying Quad Stretch',
    target: 'Quadriceps',
    bodyPart: 'Legs',
    equipment: 'Bodyweight',
    categoryType: 'cooldown',
    gifUrl: `${IMG_BASE}/All_Fours_Quad_Stretch/0.jpg`,
    instructions: [
      'Lie on your side on a yoga mat.',
      'Bend your top knee back and hold your top ankle with your hand.',
      'Pull ankle toward glutes while keeping hips stacked vertically.',
      'Hold position for 30 seconds per leg.'
    ],
    secondaryMuscles: ['Hip Flexors']
  },
  {
    id: 'cool-seated-hamstring',
    name: 'Seated Hamstring Stretch',
    target: 'Hamstrings',
    bodyPart: 'Legs',
    equipment: 'Bodyweight',
    categoryType: 'cooldown',
    gifUrl: `${IMG_BASE}/Seated_Hamstring_Stretch/0.jpg`,
    instructions: [
      'Sit on floor with one leg extended straight and opposite foot against inner thigh.',
      'Hinge at hips to reach hands toward extended foot with flat back.',
      'Hold stretch deeply for 30 seconds per leg while taking slow deep breaths.'
    ],
    secondaryMuscles: ['Calves', 'Lower Back']
  },
  {
    id: 'cool-scorpion',
    name: 'Scorpion Stretch',
    target: 'Hip Flexors & Spine',
    bodyPart: 'Back',
    equipment: 'Bodyweight',
    categoryType: 'cooldown',
    gifUrl: `${IMG_BASE}/Scorpion_Stretch/0.jpg`,
    instructions: [
      'Lie face down on floor with arms extended out to sides forming a T shape.',
      'Lift left leg up and reach foot across body to touch floor behind right leg.',
      'Keep shoulders flat against floor.',
      'Hold for 20 seconds, then repeat on opposite side.'
    ],
    secondaryMuscles: ['Glutes', 'Abs']
  },
  {
    id: 'cool-child-pose',
    name: "Child's Pose",
    target: 'Lats & Lower Back',
    bodyPart: 'Back',
    equipment: 'Bodyweight',
    categoryType: 'cooldown',
    gifUrl: `${IMG_BASE}/Child_Pose/0.jpg`,
    instructions: [
      'Kneel on floor with big toes touching and knees spread wide.',
      'Sit hips back onto heels while extending arms forward on the floor.',
      'Rest forehead on mat and sink chest down deeply.',
      'Hold position for 45-60 seconds while relaxing full body.'
    ],
    secondaryMuscles: ['Shoulders', 'Hips']
  },
  {
    id: 'cool-triceps-stretch',
    name: 'Triceps Stretch',
    target: 'Triceps',
    bodyPart: 'Arms',
    equipment: 'Bodyweight',
    categoryType: 'cooldown',
    gifUrl: `${IMG_BASE}/Overhead_Triceps_Stretch/0.jpg`,
    instructions: [
      'Raise right arm overhead and bend elbow placing right hand on upper back.',
      'Use left hand to gently pull right elbow downward behind head.',
      'Hold for 25-30 seconds, then switch arms.'
    ],
    secondaryMuscles: ['Lats', 'Shoulders']
  },
  {
    id: 'cool-shoulder-stretch',
    name: 'Shoulder Stretch',
    target: 'Deltoids',
    bodyPart: 'Shoulders',
    equipment: 'Bodyweight',
    categoryType: 'cooldown',
    gifUrl: `${IMG_BASE}/Side_Wrist_Pull/0.jpg`,
    instructions: [
      'Bring right arm horizontally across chest.',
      'Use left arm or hand to draw right arm close to body above elbow.',
      'Keep shoulder down away from ear and hold for 30 seconds per side.'
    ],
    secondaryMuscles: ['Upper Back']
  },
  {
    id: 'cool-shavasana',
    name: 'Shavasana',
    target: 'Full Body Relaxation',
    bodyPart: 'Full Body',
    equipment: 'Bodyweight',
    categoryType: 'cooldown',
    gifUrl: `${IMG_BASE}/Corpse_Pose/0.jpg`,
    instructions: [
      'Lie flat on back on a mat with legs naturally spread and arms relaxed at sides, palms facing up.',
      'Close eyes, release all muscular tension, and focus on slow natural breathing.',
      'Remain still for 2-5 minutes to restore heart rate and recover nervous system.'
    ],
    secondaryMuscles: ['Mind & Recovery']
  }
];
