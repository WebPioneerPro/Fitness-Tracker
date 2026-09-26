export interface MealPlanRequest {
  targetCalories: number;
  timeFrame?: 'day' | 'week';
  diet?: string;
  cuisine?: string;
  exclude?: string;
}

export interface RecipeSearchParams {
  query?: string;
  cuisine?: string;
  maxReadyTime?: number;
  targetCalories?: number;
  maxCalories?: number;
  minProtein?: number;
  type?: string;
}

export interface RecipeItem {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  sourceUrl?: string;
  youtubeUrl?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  cuisine?: string;
  category?: string;
  isVeg?: boolean;
  ingredients?: string[];
  instructions?: string[];
  mealType?: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
}

export interface MealPlanResponse {
  meals: RecipeItem[];
  nutrients: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}
