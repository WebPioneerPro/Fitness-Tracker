import React from 'react';
import { X, Dumbbell, Target, Layers, ListOrdered } from 'lucide-react';
import type { Exercise } from '../../types/exercise';
import type { PlanExercise } from '../../types/fitness';
import { FALLBACK_EXERCISE_IMAGE } from '../../data/exercises';

interface ExerciseModalProps {
  exercise: Exercise | PlanExercise | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ExerciseModal: React.FC<ExerciseModalProps> = ({ exercise, isOpen, onClose }) => {
  if (!isOpen || !exercise) return null;

  // Standardize exercise details regardless of whether Exercise or PlanExercise was passed
  const name = exercise.name;
  const targetMuscles = 'target' in exercise ? exercise.target : (exercise as PlanExercise).targetMuscles || 'General';
  const bodyPart = 'bodyPart' in exercise ? exercise.bodyPart : 'Full Body';
  const equipment = 'equipment' in exercise ? exercise.equipment : 'Standard Equipment';
  const gifUrl = exercise.gifUrl;
  const instructions = exercise.instructions || [
    'Maintain proper posture and control throughout the movement.',
    'Exhale on effort (concentric phase) and inhale on return (eccentric phase).',
    'Perform target repetitions with consistent tension and full range of motion.'
  ];
  const secondaryMuscles = 'secondaryMuscles' in exercise ? (exercise as Exercise).secondaryMuscles : [];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-area">
            <h2 className="modal-title">{name}</h2>
            <div className="modal-badges">
              <span className="badge badge-purple">
                <Target size={20} strokeWidth={2} />
                {targetMuscles}
              </span>
              <span className="badge badge-cyan">
                <Dumbbell size={20} strokeWidth={2} />
                {equipment}
              </span>
              {bodyPart && (
                <span className="badge badge-dark">
                  <Layers size={20} strokeWidth={2} />
                  {bodyPart}
                </span>
              )}
            </div>
          </div>
          <button className="icon-btn close-btn" onClick={onClose} aria-label="Close modal" style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* GIF / Visual Representation */}
          {gifUrl ? (
            <div className="exercise-media-container">
              <img
                src={gifUrl}
                alt={name}
                loading="lazy"
                className="exercise-gif"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = FALLBACK_EXERCISE_IMAGE;
                }}
              />
            </div>
          ) : (
            <div className="exercise-media-fallback">
              <Dumbbell size={48} strokeWidth={2} className="text-secondary" />
              <span>No animated demonstration available</span>
            </div>
          )}

          {/* Secondary Muscles */}
          {secondaryMuscles && secondaryMuscles.length > 0 && (
            <div className="detail-section">
              <h4 className="detail-subtitle">Secondary Muscles Worked</h4>
              <div className="tags-container">
                {secondaryMuscles.map((muscle, idx) => (
                  <span key={idx} className="tag-pill">
                    {muscle}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Step-by-Step Instructions */}
          <div className="detail-section">
            <h4 className="detail-subtitle">
              <ListOrdered size={20} strokeWidth={2} />
              Step-by-Step Instructions
            </h4>
            <ol className="instructions-list">
              {instructions.map((step, idx) => (
                <li key={idx} className="instruction-step">
                  <span className="step-number">{idx + 1}</span>
                  <p className="step-text">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <button className="btn btn-secondary w-full" onClick={onClose}>
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
