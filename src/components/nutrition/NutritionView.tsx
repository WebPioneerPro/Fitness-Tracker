import React, { useState, useEffect } from 'react';
import {
  Apple,
  Sparkles,
  Calendar,
  Utensils,
  Flame,
  Clock,
  RefreshCw,
  Plus,
  Info,
  ChevronLeft,
  ChevronRight,
  Search,
  Check
} from 'lucide-react';
import { useFitness } from '../../context/FitnessContext';
import type { RecipeItem } from '../../types/nutrition';
import { searchMeals, FALLBACK_MEAL_IMAGE } from '../../services/nutritionApi';
import { RecipeModal } from './RecipeModal';

export const NutritionView: React.FC = () => {
  const { profile, dailyMealPlans, generateMealPlanForDate, updateMealPlanForDate } = useFitness();

  const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState<boolean>(false);

  // Available recipes for custom override picker
  const [recipeSearchQuery, setRecipeSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<RecipeItem[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [swappingMealType, setSwappingMealType] = useState<'Breakfast' | 'Lunch' | 'Dinner' | null>(null);

  // Recipe Modal state
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeItem | null>(null);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState<boolean>(false);

  // On-demand search for custom meal override picker
  useEffect(() => {
    if (!recipeSearchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const results = await searchMeals(recipeSearchQuery);
        setSearchResults(results);
      } catch {
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [recipeSearchQuery]);

  // Generate plan for selected date if not present
  useEffect(() => {
    if (!dailyMealPlans[selectedDate]) {
      handleGeneratePlan();
    }
  }, [selectedDate]);

  const currentPlan = dailyMealPlans[selectedDate];

  // One-Click 3-Meal Plan Generator (Strictly Indian Meals)
  const handleGeneratePlan = async () => {
    setLoading(true);
    try {
      await generateMealPlanForDate(selectedDate, {
        targetCalories: profile.dailyCalorieGoal || 2000,
        cuisine: 'indian',
      });
    } catch (error) {
      console.warn('Failed to generate meal plan:', error);
    } finally {
      setLoading(false);
    }
  };

  // Single-Day Custom Override: Replace a specific meal for ONLY the selected date
  const handleSwapMeal = (replacementRecipe: RecipeItem) => {
    if (!swappingMealType || !currentPlan) return;

    const mealTypes: ('Breakfast' | 'Lunch' | 'Dinner')[] = ['Breakfast', 'Lunch', 'Dinner'];
    const targetIdx = mealTypes.indexOf(swappingMealType);

    const updatedMeals = [...currentPlan.meals];
    const newMealItem: RecipeItem = {
      ...replacementRecipe,
      mealType: swappingMealType,
    };

    if (targetIdx >= 0 && targetIdx < updatedMeals.length) {
      updatedMeals[targetIdx] = newMealItem;
    } else {
      updatedMeals.push(newMealItem);
    }

    // Applies changes ONLY to current selectedDate!
    updateMealPlanForDate(selectedDate, updatedMeals);
    setSwappingMealType(null);
    setRecipeSearchQuery('');
  };

  // Open recipe details modal
  const handleOpenRecipeModal = (recipe: RecipeItem) => {
    setSelectedRecipe(recipe);
    setIsRecipeModalOpen(true);
  };

  // Helper date navigation
  const handleDateChange = (offsetDays: number) => {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() + offsetDays);
    setSelectedDate(current.toISOString().split('T')[0]);
  };

  // Calculate totals
  const totalCalories = currentPlan?.nutrients.calories || currentPlan?.meals.reduce((s, m) => s + m.calories, 0) || 0;
  const totalProtein = currentPlan?.nutrients.protein || currentPlan?.meals.reduce((s, m) => s + m.protein, 0) || 0;
  const totalCarbs = currentPlan?.nutrients.carbs || currentPlan?.meals.reduce((s, m) => s + m.carbs, 0) || 0;
  const totalFat = currentPlan?.nutrients.fat || currentPlan?.meals.reduce((s, m) => s + m.fat, 0) || 0;
  const calorieGoal = profile.dailyCalorieGoal || 2000;
  const caloriePercent = Math.min(100, Math.round((totalCalories / calorieGoal) * 100));

  const mealSlots: ('Breakfast' | 'Lunch' | 'Dinner')[] = ['Breakfast', 'Lunch', 'Dinner'];

  return (
    <div className="nutrition-view">
      {/* Top Header */}
      <div className="view-header glass-card">
        <div className="header-info">
          <div className="header-title-row">
            <div className="icon-avatar icon-amber">
              <Apple size={20} strokeWidth={2} />
            </div>
            <div>
              <h1 className="header-title">Indian 3-Meal Planner</h1>
              <p className="header-subtitle">One-click plan generator & single-day custom meal overrides</p>
            </div>
          </div>
        </div>

        {/* Date Selector controls */}
        <div className="date-picker-row">
          <button className="icon-btn" onClick={() => handleDateChange(-1)} title="Previous Day" style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
            <ChevronLeft size={20} strokeWidth={2} />
          </button>
          <div className="date-badge">
            <Calendar size={20} strokeWidth={2} />
            <span>{selectedDate === new Date().toISOString().split('T')[0] ? 'Today' : selectedDate}</span>
          </div>
          <button className="icon-btn" onClick={() => handleDateChange(1)} title="Next Day" style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
            <ChevronRight size={20} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Main Grid: Macros Summary & Plan Generator Bar */}
      <div className="nutrition-dashboard-grid">
        {/* Calorie & Macro Target Progress Card */}
        <div className="macro-summary-card glass-card">
          <div className="card-top-row">
            <div>
              <span className="card-lbl">Daily Calorie Target</span>
              <div className="calorie-count">
                {totalCalories} <span className="text-sm font-normal text-muted">/ {calorieGoal} kcal</span>
              </div>
            </div>
            <button
              className="btn btn-primary btn-sm"
              onClick={handleGeneratePlan}
              disabled={loading}
            >
              <Sparkles size={20} strokeWidth={2} />
              {loading ? 'Generating...' : 'Regenerate 3-Meal Plan'}
            </button>
          </div>

          <div className="calorie-bar-container">
            <div className="calorie-bar-fill" style={{ width: `${caloriePercent}%` }} />
          </div>

          {/* Individual Macro Meters */}
          <div className="macros-breakdown-row">
            <div className="macro-box">
              <span className="macro-name">Protein</span>
              <span className="macro-amount">{totalProtein}g</span>
            </div>
            <div className="macro-box">
              <span className="macro-name">Carbs</span>
              <span className="macro-amount">{totalCarbs}g</span>
            </div>
            <div className="macro-box">
              <span className="macro-name">Fat</span>
              <span className="macro-amount">{totalFat}g</span>
            </div>
          </div>
        </div>

        {/* 3-Meal Slots List (Breakfast, Lunch, Dinner) */}
        <div className="meals-list-container">
          {mealSlots.map((slotName, idx) => {
            const recipe = currentPlan?.meals[idx] || currentPlan?.meals.find((m) => m.mealType === slotName);

            return (
              <div key={slotName} className="meal-card glass-card">
                <div className="meal-card-header">
                  <div className="slot-badge-row">
                    <span className="badge badge-purple">{slotName}</span>
                    {recipe?.isVeg !== undefined && (
                      <span className={`badge ${recipe.isVeg ? 'badge-veg' : 'badge-nonveg'}`}>
                        {recipe.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                      </span>
                    )}
                    {recipe?.cuisine && <span className="badge badge-amber">{recipe.cuisine}</span>}
                  </div>

                  {/* Single-day custom override button */}
                  <button
                    className="btn btn-secondary btn-xs flex-row items-center"
                    onClick={() => {
                      setSwappingMealType(slotName);
                      setRecipeSearchQuery('');
                    }}
                    title="Customize/Override meal for this specific date"
                    style={{ gap: '0.3rem', border: 'none', cursor: 'pointer' }}
                  >
                    <RefreshCw size={14} strokeWidth={2} />
                    Customize Meal
                  </button>
                </div>

                {recipe ? (
                  <div className="meal-card-content">
                    {recipe.image && (
                      <div className="meal-thumb-wrapper" onClick={() => handleOpenRecipeModal(recipe)}>
                        <img
                          src={recipe.image}
                          alt={recipe.title}
                          className="meal-thumb"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_MEAL_IMAGE;
                          }}
                        />
                      </div>
                    )}

                    <div className="meal-details">
                      <h3
                        className="meal-title clickable"
                        onClick={() => handleOpenRecipeModal(recipe)}
                        title="Click to view full recipe"
                      >
                        {recipe.title}
                      </h3>

                      <div className="meal-stats-row">
                        <span className="stat-pill">
                          <Flame size={14} strokeWidth={2} />
                          {recipe.calories} kcal
                        </span>
                        <span className="stat-pill font-mono">P: {recipe.protein}g</span>
                        <span className="stat-pill font-mono">C: {recipe.carbs}g</span>
                        <span className="stat-pill font-mono">F: {recipe.fat}g</span>
                        <span className="stat-pill">
                          <Clock size={14} strokeWidth={2} />
                          {recipe.readyInMinutes}m
                        </span>
                      </div>

                      <div className="meal-actions">
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleOpenRecipeModal(recipe)}
                          style={{ border: 'none', cursor: 'pointer' }}
                        >
                          <Info size={20} strokeWidth={2} />
                          View Recipe & Details
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="empty-meal-slot">
                    <Utensils size={24} strokeWidth={2} className="text-muted" />
                    <span>No {slotName} meal set for {selectedDate}</span>
                    <button className="btn btn-primary btn-sm" onClick={() => setSwappingMealType(slotName)} style={{ border: 'none', cursor: 'pointer' }}>
                      <Plus size={20} strokeWidth={2} /> Add {slotName}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* SINGLE-DAY CUSTOM OVERRIDE MEAL PICKER MODAL */}
      {swappingMealType && (
        <div className="modal-backdrop" onClick={() => setSwappingMealType(null)}>
          <div className="modal-content glass-card picker-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2 className="modal-title">Customize {swappingMealType}</h2>
                <p className="text-xs text-muted">
                  Search by meal name or country/cuisine (e.g., "Thai", "Paneer", "Curry", "Italian")
                </p>
              </div>
              <button
                className="icon-btn"
                onClick={() => setSwappingMealType(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '18px' }}
              >
                &times;
              </button>
            </div>

            <div className="picker-search-bar">
              <Search size={20} strokeWidth={2} />
              <input
                type="text"
                placeholder="Search meal name or country (e.g. Thai, Paneer, Curry, Biryani)..."
                value={recipeSearchQuery}
                onChange={(e) => setRecipeSearchQuery(e.target.value)}
                autoFocus
              />
            </div>

            <div className="recipe-results-list">
              {recipeSearchQuery.trim().length === 0 ? (
                <div className="picker-empty-hint p-4 text-center text-muted" style={{ padding: '20px', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
                  Type a meal name or cuisine/country above (e.g., "Thai", "Indian", "Paneer", "Curry") to search...
                </div>
              ) : isSearching ? (
                <div className="picker-empty-hint p-4 text-center text-muted" style={{ padding: '20px', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
                  Searching recipes...
                </div>
              ) : searchResults.length === 0 ? (
                <div className="picker-empty-hint p-4 text-center text-muted" style={{ padding: '20px', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
                  No meals found matching "{recipeSearchQuery}"
                </div>
              ) : (
                searchResults.map((r) => (
                  <div key={r.id} className="recipe-picker-card glass-card">
                    {r.image && (
                      <img
                        src={r.image}
                        alt={r.title}
                        className="picker-recipe-img"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_MEAL_IMAGE;
                        }}
                      />
                    )}
                    <div className="picker-recipe-info">
                      <div className="flex-row items-center gap-2" style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <h4 className="font-bold">{r.title}</h4>
                        {r.isVeg !== undefined && (
                          <span className={`badge ${r.isVeg ? 'badge-veg' : 'badge-nonveg'}`}>
                            {r.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                          </span>
                        )}
                        {r.cuisine && <span className="badge badge-amber">{r.cuisine}</span>}
                      </div>
                      <div className="text-xs text-muted" style={{ marginTop: '2px' }}>
                        {r.calories} kcal | P: {r.protein}g C: {r.carbs}g F: {r.fat}g
                      </div>
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => handleSwapMeal(r)} style={{ border: 'none', cursor: 'pointer' }}>
                      <Check size={20} strokeWidth={2} /> Select
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recipe Modal */}
      <RecipeModal
        recipe={selectedRecipe}
        isOpen={isRecipeModalOpen}
        onClose={() => setIsRecipeModalOpen(false)}
      />
    </div>
  );
};
