import type { Exercise, ApiQueryParams } from '../types/exercise';

const WGER_API_URL = 'https://wger.de/api/v2/exerciseinfo/?limit=50&language=2';

const FALLBACK_EXERCISE_IMAGE = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300" fill="none"><rect width="400" height="300" rx="16" fill="%230f172a"/><rect x="40" y="40" width="320" height="220" rx="12" fill="%231e293b" stroke="%23334155" stroke-width="2"/><path d="M120 150H280M120 150V125M120 150V175M280 150V125M280 150V175M160 125V175M240 125V175" stroke="%2338bdf8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="150" r="14" fill="%2338bdf8"/><text x="200" y="235" fill="%2394a3b8" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" font-weight="600">Fitness Tracker Exercise</text></svg>';

// Authentic 20+ real gym exercises for offline fallback dataset
export const MOCK_EXERCISES: Exercise[] = [
  {
    id: '1001',
    name: 'Barbell Bench Press',
    target: 'Chest',
    bodyPart: 'Chest',
    equipment: 'Barbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Lie flat on a bench with feet planted firmly on the floor.',
      'Grasp the barbell with a grip slightly wider than shoulder-width.',
      'Unrack the bar and slowly lower it to your mid-chest.',
      'Press the bar back up explosively to full arm extension.'
    ],
    secondaryMuscles: ['Triceps', 'Shoulders']
  },
  {
    id: '1002',
    name: 'Incline Dumbbell Press',
    target: 'Upper Chest',
    bodyPart: 'Chest',
    equipment: 'Dumbbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Set an incline bench at 30 to 45 degrees.',
      'Sit holding dumbbells on your thighs, kick them up to shoulder level as you lay back.',
      'Press the dumbbells straight up until arms are fully extended.',
      'Lower under control to upper chest level and press back up.'
    ],
    secondaryMuscles: ['Triceps', 'Shoulders']
  },
  {
    id: '1003',
    name: 'Barbell Back Squat',
    target: 'Quadriceps',
    bodyPart: 'Legs',
    equipment: 'Barbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Position bar across upper back/traps, unrack and step back.',
      'Stand with feet shoulder-width apart, toes slightly turned out.',
      'Hinge at hips and bend knees until thighs are parallel to floor or lower.',
      'Drive through mid-foot to return to starting position.'
    ],
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Core']
  },
  {
    id: '1004',
    name: 'Barbell Deadlift',
    target: 'Back',
    bodyPart: 'Back',
    equipment: 'Barbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Stand with feet hip-width apart, barbell over mid-foot.',
      'Hinge at hips to grip the bar outside knees with flat back.',
      'Engage lats and drive through heels to stand upright with bar.',
      'Hinge back down lowering the bar along your shins with control.'
    ],
    secondaryMuscles: ['Hamstrings', 'Glutes', 'Lower Back', 'Traps']
  },
  {
    id: '1005',
    name: 'Bodyweight Pull-ups',
    target: 'Lats',
    bodyPart: 'Back',
    equipment: 'Bodyweight',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Grasp pull-up bar with overhand grip wider than shoulder-width.',
      'Hang with full arm extension, engage scapula.',
      'Pull yourself up until chin clears the bar.',
      'Lower yourself back down with full control.'
    ],
    secondaryMuscles: ['Biceps', 'Rhomboids', 'Rear Deltoids']
  },
  {
    id: '1006',
    name: 'Dumbbell Bicep Curls',
    target: 'Biceps',
    bodyPart: 'Arms',
    equipment: 'Dumbbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Stand upright holding dumbbells at sides, palms facing forward.',
      'Keep upper arms stationary, curl weights up while contracting biceps.',
      'Squeeze at top contraction.',
      'Slowly lower back down to full arm extension.'
    ],
    secondaryMuscles: ['Forearms']
  },
  {
    id: '1007',
    name: 'Dumbbell Lateral Raises',
    target: 'Lateral Deltoids',
    bodyPart: 'Shoulders',
    equipment: 'Dumbbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Stand with feet shoulder-width apart, holding dumbbells at sides.',
      'Raise arms out to sides with slight bend in elbows until shoulder height.',
      'Pause briefly at top position.',
      'Lower dumbbells under control back to starting position.'
    ],
    secondaryMuscles: ['Traps']
  },
  {
    id: '1008',
    name: 'Tricep Dips',
    target: 'Triceps',
    bodyPart: 'Arms',
    equipment: 'Bodyweight',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Grasp parallel bars and support body weight with straight arms.',
      'Lower body by bending elbows until upper arms are parallel to floor.',
      'Keep chest upright for tricep emphasis.',
      'Push back up to starting extended position.'
    ],
    secondaryMuscles: ['Chest', 'Anterior Deltoids']
  },
  {
    id: '1009',
    name: 'Forearm Plank',
    target: 'Abs',
    bodyPart: 'Abs',
    equipment: 'Bodyweight',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Place forearms on floor with elbows directly under shoulders.',
      'Extend legs back with feet hip-width apart resting on toes.',
      'Maintain straight line from head to heels while squeezing core.',
      'Hold position for target duration.'
    ],
    secondaryMuscles: ['Shoulders', 'Glutes']
  },
  {
    id: '1010',
    name: 'Bulgarian Split Squat',
    target: 'Quadriceps',
    bodyPart: 'Legs',
    equipment: 'Dumbbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Stand lunge distance in front of bench, rest rear foot top on bench.',
      'Hold dumbbells at sides and lower back knee toward floor.',
      'Keep front knee tracking over toes at 90 degrees.',
      'Push through front heel to return to top.'
    ],
    secondaryMuscles: ['Glutes', 'Hamstrings']
  },
  {
    id: '1011',
    name: 'Overhead Barbell Press',
    target: 'Anterior Deltoids',
    bodyPart: 'Shoulders',
    equipment: 'Barbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Rack bar at collarbone height, grip bar slightly wider than shoulders.',
      'Unrack bar, brace core, and press bar straight overhead.',
      'Lock out arms with bar directly over ankles/shoulders.',
      'Lower bar back under control to upper chest.'
    ],
    secondaryMuscles: ['Triceps', 'Upper Chest']
  },
  {
    id: '1012',
    name: 'Leg Press',
    target: 'Quadriceps',
    bodyPart: 'Legs',
    equipment: 'Machine',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Sit in machine, place feet shoulder-width apart on sled platform.',
      'Release safety handles and lower sled until knees form 90 degree angle.',
      'Press through full foot to extend legs without locking knees.',
      'Control lowering phase.'
    ],
    secondaryMuscles: ['Glutes', 'Calves']
  },
  {
    id: '1013',
    name: 'Dumbbell Bent-Over Row',
    target: 'Lats',
    bodyPart: 'Back',
    equipment: 'Dumbbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Hinge forward at hips until torso is nearly parallel to floor.',
      'Hold dumbbells with arms extended downward.',
      'Row dumbbells up toward waist, squeezing shoulder blades together.',
      'Lower dumbbells smoothly.'
    ],
    secondaryMuscles: ['Biceps', 'Rear Deltoids']
  },
  {
    id: '1014',
    name: 'Seated Cable Row',
    target: 'Middle Back',
    bodyPart: 'Back',
    equipment: 'Cable',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Sit on row bench with feet on footrests and knees slightly bent.',
      'Grasp handle, keep back upright, and pull handle toward belly button.',
      'Squeeze shoulder blades together at end of movement.',
      'Slowly extend arms back to start position.'
    ],
    secondaryMuscles: ['Biceps', 'Lats']
  },
  {
    id: '1015',
    name: 'Cable Face Pull',
    target: 'Rear Deltoids',
    bodyPart: 'Shoulders',
    equipment: 'Cable',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Attach rope to upper pulley of cable machine.',
      'Grasp rope ends with overhand grip and step back.',
      'Pull rope toward forehead, separating hands as elbows flared out.',
      'Squeeze upper back and external rotators, then return under control.'
    ],
    secondaryMuscles: ['Traps', 'Rotator Cuff']
  },
  {
    id: '1016',
    name: 'Dumbbell Hammer Curl',
    target: 'Brachialis',
    bodyPart: 'Arms',
    equipment: 'Dumbbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Stand holding dumbbells with neutral grip (palms facing each other).',
      'Curl dumbbells up keeping thumbs pointed upward.',
      'Squeeze at peak contraction.',
      'Lower dumbbells under control.'
    ],
    secondaryMuscles: ['Biceps', 'Forearms']
  },
  {
    id: '1017',
    name: 'Skull Crushers',
    target: 'Triceps',
    bodyPart: 'Arms',
    equipment: 'EZ Barbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Lie flat on bench holding EZ curl bar above chest with narrow grip.',
      'Keep upper arms vertical and bend elbows to lower bar toward forehead.',
      'Extend elbows back to starting locked arms position.',
      'Avoid flaring elbows outwards.'
    ],
    secondaryMuscles: ['Forearms']
  },
  {
    id: '1018',
    name: 'Romanian Deadlift',
    target: 'Hamstrings',
    bodyPart: 'Legs',
    equipment: 'Barbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Stand upright holding barbell in front of thighs.',
      'Hinge at hips pushing buttocks back with slight knee bend.',
      'Lower bar along shins until stretch is felt in hamstrings.',
      'Drive hips forward to return to standing upright.'
    ],
    secondaryMuscles: ['Glutes', 'Lower Back']
  },
  {
    id: '1019',
    name: 'Standing Calf Raise',
    target: 'Calves',
    bodyPart: 'Calves',
    equipment: 'Bodyweight',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Stand on edge of step with heels hanging off.',
      'Lower heels below step level for deep calf stretch.',
      'Press up high onto toes, contracting calf muscles.',
      'Pause briefly at peak extension before lowering.'
    ],
    secondaryMuscles: ['Feet']
  },
  {
    id: '1020',
    name: 'Abdominal Crunch',
    target: 'Abs',
    bodyPart: 'Abs',
    equipment: 'Bodyweight',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Lie on back with knees bent and feet flat on floor.',
      'Place fingertips behind head without pulling neck.',
      'Contract abdominals to lift head and shoulder blades off floor.',
      'Pause at top, then lower with control.'
    ],
    secondaryMuscles: ['Obliques']
  },
  {
    id: '1021',
    name: 'Barbell Rollout',
    target: 'Abs',
    bodyPart: 'Abs',
    equipment: 'Barbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Kneel on floor holding loaded barbell on floor in front of you.',
      'Roll barbell forward extending body into straight line.',
      'Squeeze abdominals to pull barbell back toward knees.',
      'Maintain tight core throughout movement.'
    ],
    secondaryMuscles: ['Lats', 'Shoulders']
  },
  {
    id: '1022',
    name: 'Seated Hip Adduction',
    target: 'Adductors',
    bodyPart: 'Legs',
    equipment: 'Machine',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Sit in machine with pads resting against inner thighs.',
      'Squeeze legs together against resistance until pads touch.',
      'Pause briefly, then return to start position under control.'
    ],
    secondaryMuscles: ['Inner Thighs']
  },
  {
    id: '1023',
    name: 'Arnold Press',
    target: 'Shoulders',
    bodyPart: 'Shoulders',
    equipment: 'Dumbbell',
    gifUrl: FALLBACK_EXERCISE_IMAGE,
    instructions: [
      'Sit on upright bench holding dumbbells at chest with palms facing you.',
      'Press dumbbells overhead while rotating wrists so palms face forward at top.',
      'Reverse rotation as you lower dumbbells back to starting position.'
    ],
    secondaryMuscles: ['Triceps', 'Upper Chest']
  }
];

export const MOCK_BODY_PARTS = [
  'Abs',
  'Arms',
  'Back',
  'Calves',
  'Chest',
  'Legs',
  'Shoulders'
];

export const MOCK_EQUIPMENT_LIST = [
  'Barbell',
  'Dumbbell',
  'Cable',
  'Bodyweight',
  'Machine',
  'Kettlebell',
  'EZ Barbell',
  'Swiss Ball'
];

function cleanInstructions(htmlOrText: string): string[] {
  if (!htmlOrText || !htmlOrText.trim()) {
    return ['Perform the exercise with controlled form and full range of motion.'];
  }

  let cleaned = htmlOrText.replace(/<\/(p|li|h[1-6]|div)>/gi, '\n');
  cleaned = cleaned.replace(/<br\s*\/?>/gi, '\n');
  cleaned = cleaned.replace(/<[^>]+>/g, '');
  cleaned = cleaned
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

  const lines = cleaned
    .split(/\n+|\./)
    .map((line) => line.trim())
    .filter((line) => line.length > 5);

  return lines.length > 0
    ? lines
    : ['Perform the exercise with controlled form and full range of motion.'];
}

function normalizeWgerExercise(item: any): Exercise {
  // Wger REST API returns exercise name & description inside translations array
  const englishTrans =
    item.translations?.find((t: any) => t.language === 2 || t.language?.id === 2) ||
    item.translations?.[0];

  let name = englishTrans?.name || item.name;
  if (!name || name === 'Exercise') {
    if (item.category?.name) {
      name = `${item.category.name} Exercise`;
    } else {
      name = 'Exercise';
    }
  }

  // Category name mapping: Abs, Arms, Back, Calves, Chest, Legs, Shoulders
  const bodyPart = item.category?.name || 'Chest';

  // Target muscle: muscles[0].name_en || muscles[0].name || category.name
  const target =
    item.muscles && item.muscles.length > 0
      ? (item.muscles[0].name_en || item.muscles[0].name || bodyPart)
      : bodyPart;

  // Equipment: equipment[0].name || 'Bodyweight'
  const equipment =
    item.equipment && item.equipment.length > 0
      ? item.equipment[0].name
      : 'Bodyweight';

  // Main Image URL: images[0].image or thumbnail or fallback SVG
  let image = FALLBACK_EXERCISE_IMAGE;
  if (item.images && item.images.length > 0) {
    const mainImg = item.images.find((img: any) => img.is_main);
    image = mainImg ? mainImg.image : item.images[0].image;
  }

  // Cleaned English translation instructions
  const descriptionText = englishTrans?.description || item.description || '';
  const instructions = cleanInstructions(descriptionText);

  const secondaryMuscles = item.muscles_secondary
    ? item.muscles_secondary.map((m: any) => m.name_en || m.name)
    : [];

  return {
    id: String(item.id),
    name,
    target,
    bodyPart,
    equipment,
    gifUrl: image,
    instructions,
    secondaryMuscles
  };
}

function filterMockExercises(params?: ApiQueryParams): Exercise[] {
  let results = [...MOCK_EXERCISES];

  if (!params) {
    return results;
  }

  if (params.bodyPart) {
    const bp = params.bodyPart.toLowerCase();
    results = results.filter((ex) => ex.bodyPart.toLowerCase() === bp);
  }

  if (params.target) {
    const tgt = params.target.toLowerCase();
    results = results.filter((ex) => ex.target.toLowerCase().includes(tgt));
  }

  if (params.equipment) {
    const eq = params.equipment.toLowerCase();
    results = results.filter((ex) => ex.equipment.toLowerCase().includes(eq));
  }

  if (params.search) {
    const q = params.search.toLowerCase();
    results = results.filter(
      (ex) =>
        ex.name.toLowerCase().includes(q) ||
        ex.bodyPart.toLowerCase().includes(q) ||
        ex.target.toLowerCase().includes(q) ||
        ex.equipment.toLowerCase().includes(q) ||
        ex.secondaryMuscles.some((m) => m.toLowerCase().includes(q))
    );
  }

  const offset = params.offset || 0;
  const limit = params.limit !== undefined ? params.limit : results.length;

  return results.slice(offset, offset + limit);
}

/**
 * Fetch exercises list with optional filtering and pagination using 100% free open-source Wger REST API
 */
export async function fetchExercises(params?: ApiQueryParams): Promise<Exercise[]> {
  if (typeof window === 'undefined' || !navigator.onLine) {
    return filterMockExercises(params);
  }

  try {
    const response = await fetch(WGER_API_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      console.warn(`Wger API returned ${response.status}. Using fallback dataset.`);
      return filterMockExercises(params);
    }

    const data = await response.json();
    if (!data.results || !Array.isArray(data.results) || data.results.length === 0) {
      return filterMockExercises(params);
    }

    let exercises: Exercise[] = data.results.map(normalizeWgerExercise);

    if (params?.bodyPart) {
      const bp = params.bodyPart.toLowerCase();
      exercises = exercises.filter((ex) => ex.bodyPart.toLowerCase() === bp);
    }

    if (params?.target) {
      const tgt = params.target.toLowerCase();
      exercises = exercises.filter((ex) => ex.target.toLowerCase().includes(tgt));
    }

    if (params?.equipment) {
      const eq = params.equipment.toLowerCase();
      exercises = exercises.filter((ex) => ex.equipment.toLowerCase().includes(eq));
    }

    if (params?.search) {
      const q = params.search.toLowerCase();
      exercises = exercises.filter(
        (ex) =>
          ex.name.toLowerCase().includes(q) ||
          ex.bodyPart.toLowerCase().includes(q) ||
          ex.target.toLowerCase().includes(q) ||
          ex.equipment.toLowerCase().includes(q) ||
          ex.secondaryMuscles.some((m) => m.toLowerCase().includes(q))
      );
    }

    if (exercises.length === 0) {
      return filterMockExercises(params);
    }

    const offset = params?.offset || 0;
    const limit = params?.limit !== undefined ? params.limit : exercises.length;
    return exercises.slice(offset, offset + limit);
  } catch (error) {
    console.warn('Wger API fetch failed, falling back to offline dataset:', error);
    return filterMockExercises(params);
  }
}

/**
 * Fetch a single exercise by ID
 */
export async function fetchExerciseById(id: string): Promise<Exercise | null> {
  const localMatch = MOCK_EXERCISES.find((ex) => ex.id === id);
  if (localMatch) return localMatch;

  if (typeof window === 'undefined' || !navigator.onLine) {
    return null;
  }

  try {
    const response = await fetch(`https://wger.de/api/v2/exerciseinfo/${id}/`);
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    return normalizeWgerExercise(data);
  } catch (error) {
    console.warn(`Failed to fetch exercise ${id} from Wger:`, error);
    return null;
  }
}

/**
 * Fetch list of all exercise body parts
 */
export async function fetchBodyPartList(): Promise<string[]> {
  if (typeof window === 'undefined' || !navigator.onLine) {
    return MOCK_BODY_PARTS;
  }

  try {
    const response = await fetch('https://wger.de/api/v2/exercisecategory/');
    if (!response.ok) return MOCK_BODY_PARTS;
    const data = await response.json();
    if (data.results && Array.isArray(data.results)) {
      const categories = data.results.map((c: any) => c.name).filter(Boolean);
      return categories.length > 0 ? categories : MOCK_BODY_PARTS;
    }
    return MOCK_BODY_PARTS;
  } catch {
    return MOCK_BODY_PARTS;
  }
}

/**
 * Fetch list of all exercise equipment types
 */
export async function fetchEquipmentList(): Promise<string[]> {
  if (typeof window === 'undefined' || !navigator.onLine) {
    return MOCK_EQUIPMENT_LIST;
  }

  try {
    const response = await fetch('https://wger.de/api/v2/equipment/');
    if (!response.ok) return MOCK_EQUIPMENT_LIST;
    const data = await response.json();
    if (data.results && Array.isArray(data.results)) {
      const equipment = data.results.map((e: any) => e.name).filter(Boolean);
      return equipment.length > 0 ? equipment : MOCK_EQUIPMENT_LIST;
    }
    return MOCK_EQUIPMENT_LIST;
  } catch {
    return MOCK_EQUIPMENT_LIST;
  }
}

