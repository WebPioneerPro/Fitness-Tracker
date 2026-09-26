import type { RecipeItem, MealPlanResponse } from '../types/nutrition';

const THEMEALDB_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

function isOnline(): boolean {
  return typeof window !== 'undefined' ? navigator.onLine : true;
}

export const MOCK_INDIAN_RECIPES: RecipeItem[] = [
  {
    id: 52785,
    title: 'Dal Makhani',
    image: 'https://www.themealdb.com/images/media/meals/wuvtwr1511823532.jpg',
    readyInMinutes: 25,
    servings: 2,
    sourceUrl: 'https://www.themealdb.com/meal/52785-Dal-Makhani',
    youtubeUrl: 'https://www.youtube.com/watch?v=dalmakhani',
    calories: 450,
    protein: 18,
    carbs: 52,
    fat: 16,
    cuisine: 'Indian',
    category: 'Vegetarian',
    isVeg: true,
    ingredients: ['Black Lentils', 'Kidney Beans', 'Butter', 'Cream', 'Garam Masala', 'Tomatoes'],
    instructions: ['Soak black lentils overnight.', 'Pressure cook lentils and beans until tender.', 'Prepare tomato and spice gravy in butter.', 'Simmer with cream and cilantro for 15 mins.']
  },
  {
    id: 52824,
    title: 'Butter Chicken',
    image: 'https://www.themealdb.com/images/media/meals/wyw7p41511854270.jpg',
    readyInMinutes: 30,
    servings: 2,
    sourceUrl: 'https://www.themealdb.com/meal/52824-Butter-Chicken',
    youtubeUrl: 'https://www.youtube.com/watch?v=butterchicken',
    calories: 580,
    protein: 42,
    carbs: 18,
    fat: 34,
    cuisine: 'Indian',
    category: 'Chicken',
    isVeg: false,
    ingredients: ['Chicken Breast', 'Yogurt', 'Garam Masala', 'Tomato Puree', 'Butter', 'Cream', 'Ginger-Garlic Paste'],
    instructions: ['Marinate chicken pieces in spiced yogurt for 30 minutes.', 'Grill or sear chicken until lightly charred.', 'Prepare rich spiced tomato butter sauce.', 'Simmer cooked chicken in sauce until velvety.']
  },
  {
    id: 52835,
    title: 'Matar Paneer',
    image: 'https://www.themealdb.com/images/media/meals/xxpqsy1511452222.jpg',
    readyInMinutes: 25,
    servings: 2,
    sourceUrl: 'https://www.themealdb.com/meal/52835-Matar-Paneer',
    youtubeUrl: 'https://www.youtube.com/watch?v=matarpaneer',
    calories: 440,
    protein: 22,
    carbs: 24,
    fat: 26,
    cuisine: 'Indian',
    category: 'Vegetarian',
    isVeg: true,
    ingredients: ['Paneer (Cottage Cheese)', 'Green Peas (Matar)', 'Tomatoes', 'Onions', 'Garam Masala', 'Fresh Cream'],
    instructions: [
      'Sauté chopped onions, ginger, garlic, and tomato puree until oil separates.',
      'Add spices including turmeric, coriander, and garam masala.',
      'Add green peas and water, cook until peas are tender.',
      'Add paneer cubes and simmer for 5 minutes, top with cream and cilantro.'
    ]
  },
  {
    id: 52834,
    title: 'Paneer Tikka',
    image: 'https://www.themealdb.com/images/media/meals/xxpqsy1511452222.jpg',
    readyInMinutes: 20,
    servings: 2,
    sourceUrl: 'https://www.themealdb.com/meal/52834-Paneer-Tikka',
    calories: 420,
    protein: 26,
    carbs: 14,
    fat: 28,
    cuisine: 'Indian',
    category: 'Vegetarian',
    isVeg: true,
    ingredients: ['Paneer (Cottage Cheese)', 'Bell Peppers', 'Onions', 'Hung Curd', 'Kashmiri Red Chili', 'Garam Masala'],
    instructions: ['Cut paneer, peppers, and onions into uniform cubes.', 'Marinate in spiced hung curd mixture for 20 mins.', 'Thread onto skewers and grill at high heat.', 'Serve hot with mint chutney and lemon wedges.']
  },
  {
    id: 52844,
    title: 'Chana Masala',
    image: 'https://www.themealdb.com/images/media/meals/xxpqsy1511452222.jpg',
    readyInMinutes: 20,
    servings: 2,
    sourceUrl: 'https://www.themealdb.com/meal/52844-Chana-Masala',
    calories: 380,
    protein: 16,
    carbs: 58,
    fat: 10,
    cuisine: 'Indian',
    category: 'Vegetarian',
    isVeg: true,
    ingredients: ['Chickpeas', 'Onions', 'Tomatoes', 'Amchur (Mango Powder)', 'Ginger', 'Chana Masala Spices'],
    instructions: ['Cook chickpeas until tender.', 'Prepare tangy onion-tomato gravy with amchur.', 'Simmer chickpeas in gravy for 10 minutes.', 'Serve hot with steamed rice or roti.']
  },
  {
    id: 52850,
    title: 'Chicken Biryani',
    image: 'https://www.themealdb.com/images/media/meals/qwtrqq1511817454.jpg',
    readyInMinutes: 40,
    servings: 2,
    sourceUrl: 'https://www.themealdb.com/meal/52850-Chicken-Biryani',
    calories: 650,
    protein: 45,
    carbs: 68,
    fat: 22,
    cuisine: 'Indian',
    category: 'Chicken',
    isVeg: false,
    ingredients: ['Basmati Rice', 'Chicken Thighs', 'Fried Onions', 'Mint', 'Saffron Milk', 'Biryani Spices'],
    instructions: ['Marinate chicken with spices, yogurt, and herbs.', 'Parboil basmati rice with whole spices.', 'Layer chicken and rice in heavy pot.', 'Dum cook on low heat for 25 minutes.']
  },
  {
    id: 52851,
    title: 'Palak Paneer',
    image: 'https://www.themealdb.com/images/media/meals/xxpqsy1511452222.jpg',
    readyInMinutes: 25,
    servings: 2,
    sourceUrl: 'https://www.themealdb.com/meal/52851-Palak-Paneer',
    calories: 440,
    protein: 22,
    carbs: 16,
    fat: 32,
    cuisine: 'Indian',
    category: 'Vegetarian',
    isVeg: true,
    ingredients: ['Spinach', 'Paneer (Cottage Cheese)', 'Garlic', 'Green Chilies', 'Cream', 'Cumin'],
    instructions: ['Blanch fresh spinach leaves and blend into smooth puree.', 'Sauté garlic, green chilies, and cumin in ghee.', 'Add spinach puree and simmer with spices.', 'Fold in pan-fried paneer cubes and finish with fresh cream.']
  },
  {
    id: 52852,
    title: 'Oats Upma',
    image: 'https://www.themealdb.com/images/media/meals/wyty1511823727.jpg',
    readyInMinutes: 15,
    servings: 2,
    sourceUrl: 'https://www.themealdb.com/meal/52852-Oats-Upma',
    calories: 290,
    protein: 10,
    carbs: 44,
    fat: 8,
    cuisine: 'Indian',
    category: 'Breakfast',
    isVeg: true,
    ingredients: ['Rolled Oats', 'Mustard Seeds', 'Curry Leaves', 'Mixed Vegetables', 'Green Chilies', 'Cashews'],
    instructions: ['Dry roast rolled oats until aromatic.', 'Temper mustard seeds, curry leaves, and green chilies in oil.', 'Sauté chopped carrots, peas, and onions.', 'Add water, bring to boil, stir in roasted oats until fluffy.']
  }
];

export const FALLBACK_MEAL_IMAGE = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300" fill="none"><rect width="400" height="300" rx="16" fill="%23fff7ed"/><rect x="30" y="30" width="340" height="240" rx="12" fill="%23ffedd5" stroke="%23fed7aa" stroke-width="2"/><circle cx="200" cy="140" r="50" fill="%23f97316" opacity="0.15"/><path d="M180 140C180 125 190 115 200 115C210 115 220 125 220 140C220 155 210 165 200 165C190 165 180 155 180 140Z" fill="%23f97316"/><text x="200" y="225" fill="%23c2410c" font-family="system-ui, sans-serif" font-size="15" text-anchor="middle" font-weight="700">Delicious Meal</text></svg>';

function cleanMealInstructions(rawInstructions: string): string[] {
  if (!rawInstructions || !rawInstructions.trim()) {
    return ['Prepare ingredients as listed.', 'Cook over medium heat until done.', 'Serve warm.'];
  }

  const rawLines = rawInstructions.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const steps: string[] = [];

  for (const line of rawLines) {
    // Skip standalone step headers like "step 1", "STEP 2:", "1."
    if (/^step\s*\d+[:\s\-\.]*$/i.test(line) || /^\d+[\.\)]\s*$/i.test(line)) {
      continue;
    }

    // Clean inline "step 1: ", "STEP 2 - ", "1. " from sentence start
    const cleanedLine = line.replace(/^step\s*\d+[:\s\-\.]*/i, '').replace(/^\d+[\.\)]\s*/, '').trim();
    if (cleanedLine.length > 3) {
      steps.push(cleanedLine);
    }
  }

  return steps.length > 0 ? steps : ['Prepare ingredients as listed.', 'Cook over medium heat until done.', 'Serve warm.'];
}

function normalizeMealDBItem(meal: any): RecipeItem {
  const ingredients: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push(measure && measure.trim() ? `${measure.trim()} ${ing.trim()}` : ing.trim());
    }
  }

  const titleLower = (meal.strMeal || '').toLowerCase();
  const mealIdNum = parseInt(meal.idMeal) || 50000;
  const category = meal.strCategory || 'General';
  const cuisine = meal.strArea || meal.strCategory || 'Indian';

  let calories = 450;
  let protein = 25;
  let carbs = 45;
  let fat = 18;

  if (titleLower.includes('chicken') || titleLower.includes('tikka') || titleLower.includes('meat') || titleLower.includes('mutton') || titleLower.includes('lamb')) {
    calories = 550 + (mealIdNum % 100);
    protein = 40 + (mealIdNum % 12);
    carbs = 20 + (mealIdNum % 25);
    fat = 22 + (mealIdNum % 10);
  } else if (titleLower.includes('prawn') || titleLower.includes('seafood') || titleLower.includes('fish') || titleLower.includes('shrimp')) {
    calories = 440 + (mealIdNum % 80);
    protein = 36 + (mealIdNum % 10);
    carbs = 22 + (mealIdNum % 20);
    fat = 14 + (mealIdNum % 8);
  } else if (titleLower.includes('paneer') || titleLower.includes('cheese')) {
    calories = 460 + (mealIdNum % 80);
    protein = 24 + (mealIdNum % 8);
    carbs = 20 + (mealIdNum % 20);
    fat = 26 + (mealIdNum % 8);
  } else if (titleLower.includes('dal') || titleLower.includes('chana') || titleLower.includes('lentil') || titleLower.includes('curry')) {
    calories = 390 + (mealIdNum % 80);
    protein = 16 + (mealIdNum % 8);
    carbs = 52 + (mealIdNum % 15);
    fat = 12 + (mealIdNum % 6);
  } else if (titleLower.includes('biryani') || titleLower.includes('rice')) {
    calories = 620 + (mealIdNum % 80);
    protein = 38 + (mealIdNum % 10);
    carbs = 65 + (mealIdNum % 15);
    fat = 20 + (mealIdNum % 8);
  } else if (titleLower.includes('oats') || titleLower.includes('upma')) {
    calories = 290 + (mealIdNum % 40);
    protein = 10 + (mealIdNum % 4);
    carbs = 44 + (mealIdNum % 10);
    fat = 8 + (mealIdNum % 4);
  } else {
    calories = 350 + (mealIdNum % 300);
    protein = 15 + (mealIdNum % 35);
    carbs = 25 + (mealIdNum % 40);
    fat = 8 + (mealIdNum % 18);
  }

  let thumbUrl = meal.strMealThumb && meal.strMealThumb.trim() ? meal.strMealThumb.trim() : FALLBACK_MEAL_IMAGE;

  // Auto-upgrade invalid or broken paneer image URLs to real TheMealDB Matar Paneer URL
  if (thumbUrl.includes('xxrxqt1564580044.jpg') || (titleLower.includes('paneer') && !thumbUrl.startsWith('http'))) {
    thumbUrl = 'https://www.themealdb.com/images/media/meals/xxpqsy1511452222.jpg';
  }

  // Determine Veg vs Non-Veg
  const nonVegKeywords = [
    'chicken', 'beef', 'pork', 'mutton', 'lamb', 'prawn', 'fish', 'seafood',
    'shrimp', 'crab', 'egg', 'turkey', 'bacon', 'ham', 'meat', 'steak'
  ];
  const ingredientsStr = (ingredients || []).join(' ').toLowerCase();
  const catLower = category.toLowerCase();

  let isVeg = true;
  if (
    catLower.includes('chicken') ||
    catLower.includes('beef') ||
    catLower.includes('pork') ||
    catLower.includes('seafood') ||
    catLower.includes('lamb') ||
    catLower.includes('goat')
  ) {
    isVeg = false;
  } else if (nonVegKeywords.some((kw) => titleLower.includes(kw) || ingredientsStr.includes(kw))) {
    isVeg = false;
  }

  return {
    id: mealIdNum,
    title: meal.strMeal || 'Delicious Meal',
    image: thumbUrl,
    readyInMinutes: 20 + (mealIdNum % 15),
    servings: 2,
    sourceUrl: meal.strSource || `https://www.themealdb.com/meal/${meal.idMeal}`,
    youtubeUrl: meal.strYoutube || undefined,
    calories,
    protein,
    carbs,
    fat,
    cuisine,
    category,
    isVeg,
    ingredients: ingredients.length > 0 ? ingredients : ['Standard Spices', 'Gravy/Base', 'Main Ingredient'],
    instructions: cleanMealInstructions(meal.strInstructions || '')
  };
}

export async function fetchIndianRecipes(): Promise<RecipeItem[]> {
  if (!isOnline()) {
    return MOCK_INDIAN_RECIPES;
  }

  try {
    // TheMealDB filter.php?a=Indian endpoint returns meals: null.
    // Instead, query search.php across core Indian dish terms and filter by strArea & dish keywords.
    const searchTerms = ['curry', 'masala', 'tikka', 'paneer', 'biryani', 'dal', 'korma'];
    const responses = await Promise.allSettled(
      searchTerms.map((term) => fetch(`${THEMEALDB_BASE_URL}/search.php?s=${term}`))
    );

    const mealMap = new Map<string, any>();

    for (const res of responses) {
      if (res.status === 'fulfilled' && res.value.ok) {
        try {
          const data = await res.value.json();
          if (data && data.meals && Array.isArray(data.meals)) {
            for (const m of data.meals) {
              if (m && m.idMeal && !mealMap.has(m.idMeal)) {
                mealMap.set(m.idMeal, m);
              }
            }
          }
        } catch {
          /* ignore json parse error */
        }
      }
    }

    const rawMeals = Array.from(mealMap.values());
    if (rawMeals.length === 0) {
      return MOCK_INDIAN_RECIPES;
    }

    const normalized = rawMeals.map(normalizeMealDBItem);

    // Prioritize dishes with strArea === 'Indian' or Indian culinary keywords
    const indianMatches = normalized.filter((item) => {
      const area = (item.cuisine || '').toLowerCase();
      const title = item.title.toLowerCase();
      return (
        area === 'indian' ||
        title.includes('masala') ||
        title.includes('tikka') ||
        title.includes('paneer') ||
        title.includes('biryani') ||
        title.includes('dal') ||
        title.includes('korma') ||
        title.includes('curry') ||
        title.includes('naan') ||
        title.includes('roti')
      );
    });

    return indianMatches.length > 0 ? indianMatches : normalized.slice(0, 10);
  } catch (error) {
    console.warn('TheMealDB fetch failed, falling back to mock Indian recipes:', error);
    return MOCK_INDIAN_RECIPES;
  }
}

export async function searchMeals(query: string): Promise<RecipeItem[]> {
  const q = query.trim().toLowerCase();
  if (!q) {
    return [];
  }

  if (!isOnline()) {
    return MOCK_INDIAN_RECIPES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        (r.cuisine && r.cuisine.toLowerCase().includes(q)) ||
        (r.category && r.category.toLowerCase().includes(q))
    );
  }

  try {
    const res = await fetch(`${THEMEALDB_BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Search failed');
    const data = await res.json();

    const results: RecipeItem[] = [];
    if (data.meals && Array.isArray(data.meals)) {
      results.push(...data.meals.map(normalizeMealDBItem));
    }

    // Also search mock recipes for additional matches
    const mockMatches = MOCK_INDIAN_RECIPES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        (r.cuisine && r.cuisine.toLowerCase().includes(q)) ||
        (r.category && r.category.toLowerCase().includes(q))
    );

    const resultMap = new Map<number, RecipeItem>();
    [...results, ...mockMatches].forEach((item) => {
      if (!resultMap.has(item.id)) resultMap.set(item.id, item);
    });

    return Array.from(resultMap.values());
  } catch (error) {
    console.warn('TheMealDB search failed:', error);
    return MOCK_INDIAN_RECIPES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        (r.cuisine && r.cuisine.toLowerCase().includes(q)) ||
        (r.category && r.category.toLowerCase().includes(q))
    );
  }
}

export async function generate3MealPlan(_targetCalories: number = 2000, _cuisine: string = 'Indian'): Promise<MealPlanResponse> {
  const allRecipes = await fetchIndianRecipes();
  
  const breakfast = allRecipes[0] || MOCK_INDIAN_RECIPES[0];
  const lunch = allRecipes[1] || MOCK_INDIAN_RECIPES[1];
  const dinner = allRecipes[2] || MOCK_INDIAN_RECIPES[2];

  const meals = [
    { ...breakfast, mealType: 'Breakfast' as const },
    { ...lunch, mealType: 'Lunch' as const },
    { ...dinner, mealType: 'Dinner' as const }
  ];

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = meals.reduce((sum, m) => sum + m.fat, 0);

  return {
    meals,
    nutrients: {
      calories: totalCalories,
      protein: totalProtein,
      carbs: totalCarbs,
      fat: totalFat
    }
  };
}

export const generateIndianMealPlan = generate3MealPlan;

