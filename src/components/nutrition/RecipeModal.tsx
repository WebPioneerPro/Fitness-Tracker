import React from 'react';
import { X, ExternalLink, PlayCircle, Clock, Flame, Utensils, CheckCircle2 } from 'lucide-react';
import type { RecipeItem } from '../../types/nutrition';
import { FALLBACK_MEAL_IMAGE } from '../../services/nutritionApi';

interface RecipeModalProps {
  recipe: RecipeItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, isOpen, onClose }) => {
  if (!isOpen || !recipe) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content glass-card recipe-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{recipe.title}</h2>
            <div className="modal-badges">
              {recipe.isVeg !== undefined && (
                <span className={`badge ${recipe.isVeg ? 'badge-veg' : 'badge-nonveg'}`}>
                  {recipe.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                </span>
              )}
              {recipe.cuisine && <span className="badge badge-amber">{recipe.cuisine}</span>}
              {recipe.category && <span className="badge badge-cyan">{recipe.category}</span>}
              <span className="badge badge-dark">
                <Clock size={20} strokeWidth={2} />
                {recipe.readyInMinutes} mins
              </span>
              {recipe.mealType && <span className="badge badge-purple">{recipe.mealType}</span>}
            </div>
          </div>
          <button className="icon-btn close-btn" onClick={onClose} aria-label="Close modal" style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="modal-body">
          {/* Meal Banner Image */}
          {recipe.image && (
            <div className="recipe-hero-image-wrapper">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="recipe-hero-img"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_MEAL_IMAGE;
                }}
              />
            </div>
          )}

          {/* Macros Summary Cards */}
          <div className="macros-grid">
            <div className="macro-card macro-calories">
              <div className="macro-val">{recipe.calories}</div>
              <div className="macro-lbl">
                <Flame size={20} strokeWidth={2} /> Calories (kcal)
              </div>
            </div>
            <div className="macro-card macro-protein">
              <div className="macro-val">{recipe.protein}g</div>
              <div className="macro-lbl">Protein</div>
            </div>
            <div className="macro-card macro-carbs">
              <div className="macro-val">{recipe.carbs}g</div>
              <div className="macro-lbl">Carbs</div>
            </div>
            <div className="macro-card macro-fat">
              <div className="macro-val">{recipe.fat}g</div>
              <div className="macro-lbl">Fat</div>
            </div>
          </div>

          {/* Youtube or External Link Button */}
          {recipe.youtubeUrl && (
            <a
              href={recipe.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-youtube w-full"
            >
              <PlayCircle size={20} strokeWidth={2} />
              Watch Video Recipe Tutorial
              <ExternalLink size={20} strokeWidth={2} />
            </a>
          )}

          {/* Ingredients List */}
          {recipe.ingredients && recipe.ingredients.length > 0 && (
            <div className="detail-section">
              <h4 className="detail-subtitle">
                <Utensils size={20} strokeWidth={2} />
                Ingredients ({recipe.ingredients.length})
              </h4>
              <ul className="ingredients-grid">
                {recipe.ingredients.map((ing, idx) => (
                  <li key={idx} className="ingredient-item">
                    <CheckCircle2 size={20} strokeWidth={2} className="ing-check" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Instructions List */}
          {recipe.instructions && recipe.instructions.length > 0 && (
            <div className="detail-section">
              <h4 className="detail-subtitle">Preparation & Cooking Steps</h4>
              <ol className="instructions-list">
                {recipe.instructions.map((step, idx) => (
                  <li key={idx} className="instruction-step">
                    <span className="step-number">{idx + 1}</span>
                    <p className="step-text">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary w-full" onClick={onClose}>
            Close Recipe
          </button>
        </div>
      </div>
    </div>
  );
};
