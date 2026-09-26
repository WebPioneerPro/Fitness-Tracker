import React, { useState, useEffect, useRef } from 'react';
import {
  Dumbbell,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  Info,
  RotateCcw,
  Play,
  PlusCircle,
  Sparkles,
  Search,
  Check
} from 'lucide-react';
import { useFitness } from '../../context/FitnessContext';
import type { WorkoutPlan, WorkoutDay, PlanExercise } from '../../types/fitness';
import type { Exercise } from '../../types/exercise';
import { fetchExercises, MOCK_EXERCISES } from '../../services/exerciseApi';
import { ExerciseModal } from './ExerciseModal';

export const WorkoutPlannerView: React.FC = () => {
  const { activePlan, saveWorkoutPlan, setActivePlanId, workoutLogs, logWorkoutSet } = useFitness();

  const [activeTab, setActiveTab] = useState<'tracker' | 'builder'>('tracker');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [todayDate] = useState<string>(() => new Date().toISOString().split('T')[0]);

  // Rest Timer State (Background Safe using Date.now() timestamp math)
  const [restTimerTargetTime, setRestTimerTargetTime] = useState<number | null>(null);
  const [restTimerTotalDuration, setRestTimerTotalDuration] = useState<number>(60);
  const [restTimerSecondsLeft, setRestTimerSecondsLeft] = useState<number>(0);
  const [isRestTimerActive, setIsRestTimerActive] = useState<boolean>(false);
  const restTimerRef = useRef<number | null>(null);

  // Exercise Detail Modal State
  const [modalExercise, setModalExercise] = useState<Exercise | PlanExercise | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Add Exercise Selector State for Builder
  const [isAddingExerciseToDay, setIsAddingExerciseToDay] = useState<number | null>(null);
  const [exerciseSearchQuery, setExerciseSearchQuery] = useState<string>('');
  const [availableExercises, setAvailableExercises] = useState<Exercise[]>(MOCK_EXERCISES);

  // Local state for actual logged set inputs in Tracker Mode
  const [loggedInputs, setLoggedInputs] = useState<Record<string, { reps: number; weight: number }>>({});

  // Initialize active plan edit state
  const [editingPlan, setEditingPlan] = useState<WorkoutPlan | null>(activePlan);

  useEffect(() => {
    if (activePlan) {
      setEditingPlan(JSON.parse(JSON.stringify(activePlan)));
    }
  }, [activePlan]);

  // Load available exercises for search
  useEffect(() => {
    const loadExercises = async () => {
      const exList = await fetchExercises({ limit: 50 });
      setAvailableExercises(exList.length > 0 ? exList : MOCK_EXERCISES);
    };
    loadExercises();
  }, []);

  // Sync inputs with existing logs for today
  useEffect(() => {
    const initialInputs: Record<string, { reps: number; weight: number }> = {};
    if (activePlan && activePlan.days[selectedDayIndex]) {
      const currentDay = activePlan.days[selectedDayIndex];
      currentDay.exercises.forEach((ex, exIdx) => {
        const log = workoutLogs.find((l) => l.date === todayDate && l.exerciseId === ex.exerciseId);
        ex.sets.forEach((set, sIdx) => {
          const key = `${ex.exerciseId}_ex${exIdx}_set${sIdx}`;
          const existingLoggedSet = log?.sets.find((s) => s.setIndex === sIdx);
          if (existingLoggedSet) {
            initialInputs[key] = {
              reps: existingLoggedSet.actualReps,
              weight: existingLoggedSet.actualWeight,
            };
          } else {
            initialInputs[key] = {
              reps: set.reps,
              weight: set.targetWeight,
            };
          }
        });
      });
    }
    setLoggedInputs(initialInputs);
  }, [activePlan, selectedDayIndex, workoutLogs, todayDate]);

  // Background-Safe Timer Loop using timestamp math
  useEffect(() => {
    if (!isRestTimerActive || !restTimerTargetTime) return;

    const tick = () => {
      const remaining = Math.max(0, Math.ceil((restTimerTargetTime - Date.now()) / 1000));
      setRestTimerSecondsLeft(remaining);

      if (remaining <= 0) {
        setIsRestTimerActive(false);
        setRestTimerTargetTime(null);
        if (typeof window !== 'undefined' && 'vibrate' in navigator) {
          try {
            navigator.vibrate([100, 100, 100, 100, 200]);
          } catch {
            /* ignore */
          }
        }
      }
    };

    tick();
    const interval = window.setInterval(tick, 200);
    restTimerRef.current = interval;

    return () => {
      if (restTimerRef.current) clearInterval(restTimerRef.current);
    };
  }, [isRestTimerActive, restTimerTargetTime]);

  const startRestTimer = (seconds: number) => {
    setRestTimerTotalDuration(seconds);
    setRestTimerSecondsLeft(seconds);
    setRestTimerTargetTime(Date.now() + seconds * 1000);
    setIsRestTimerActive(true);
  };

  const addTimeRestTimer = (extraSeconds: number) => {
    if (!isRestTimerActive || !restTimerTargetTime) {
      startRestTimer(extraSeconds);
    } else {
      const newTarget = restTimerTargetTime + extraSeconds * 1000;
      setRestTimerTargetTime(newTarget);
      setRestTimerTotalDuration((prev) => prev + extraSeconds);
    }
  };

  const skipRestTimer = () => {
    setIsRestTimerActive(false);
    setRestTimerTargetTime(null);
    setRestTimerSecondsLeft(0);
  };

  const handleCompleteSet = (exerciseId: string, exIdx: number, setIndex: number, restSeconds: number = 60) => {
    const key = `${exerciseId}_ex${exIdx}_set${setIndex}`;
    const currentInput = loggedInputs[key] || { reps: 10, weight: 0 };

    logWorkoutSet(todayDate, exerciseId, setIndex, currentInput.reps, currentInput.weight);

    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([50, 80, 50]);
      } catch {
        /* ignore */
      }
    }

    startRestTimer(restSeconds);
  };

  const handleInputChange = (
    exerciseId: string,
    exIdx: number,
    setIndex: number,
    field: 'reps' | 'weight',
    val: number
  ) => {
    const key = `${exerciseId}_ex${exIdx}_set${setIndex}`;
    setLoggedInputs((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || { reps: 10, weight: 0 }),
        [field]: Math.max(0, val),
      },
    }));
  };

  const handleOpenExerciseModal = (exercise: PlanExercise) => {
    setModalExercise(exercise);
    setIsModalOpen(true);
  };

  const handlePlanFieldChange = (field: keyof WorkoutPlan, value: any) => {
    if (!editingPlan) return;
    setEditingPlan({ ...editingPlan, [field]: value });
  };

  const handleDayNameChange = (dayIdx: number, newName: string) => {
    if (!editingPlan) return;
    const updatedDays = [...editingPlan.days];
    updatedDays[dayIdx] = { ...updatedDays[dayIdx], dayName: newName };
    setEditingPlan({ ...editingPlan, days: updatedDays });
  };

  const handleAddDay = () => {
    if (!editingPlan) return;
    if (editingPlan.days.length >= 7) return;
    const newDay: WorkoutDay = {
      dayName: `Day ${editingPlan.days.length + 1}`,
      exercises: [],
    };
    setEditingPlan({ ...editingPlan, days: [...editingPlan.days, newDay] });
  };

  const handleRemoveDay = (dayIdx: number) => {
    if (!editingPlan || editingPlan.days.length <= 1) return;
    const updatedDays = editingPlan.days.filter((_, idx) => idx !== dayIdx);
    setEditingPlan({ ...editingPlan, days: updatedDays });
    if (selectedDayIndex >= updatedDays.length) {
      setSelectedDayIndex(updatedDays.length - 1);
    }
  };

  const handleAddExerciseToDay = (dayIdx: number, exercise: Exercise) => {
    if (!editingPlan) return;
    const newPlanExercise: PlanExercise = {
      exerciseId: exercise.id,
      name: exercise.name,
      targetMuscles: exercise.target,
      bodyPart: exercise.bodyPart,
      equipment: exercise.equipment,
      gifUrl: exercise.gifUrl,
      instructions: exercise.instructions,
      restSeconds: 60,
      sets: [
        { reps: 10, targetWeight: 20 },
        { reps: 10, targetWeight: 20 },
        { reps: 8, targetWeight: 25 },
      ],
    };

    const updatedDays = [...editingPlan.days];
    updatedDays[dayIdx].exercises.push(newPlanExercise);
    setEditingPlan({ ...editingPlan, days: updatedDays });
    setIsAddingExerciseToDay(null);
    setExerciseSearchQuery('');
  };

  const handleRemoveExerciseFromDay = (dayIdx: number, exIdx: number) => {
    if (!editingPlan) return;
    const updatedDays = [...editingPlan.days];
    updatedDays[dayIdx].exercises = updatedDays[dayIdx].exercises.filter((_, idx) => idx !== exIdx);
    setEditingPlan({ ...editingPlan, days: updatedDays });
  };

  const handleSetChange = (
    dayIdx: number,
    exIdx: number,
    setIdx: number,
    field: 'reps' | 'targetWeight' | 'restSeconds',
    val: number
  ) => {
    if (!editingPlan) return;
    const updatedDays = [...editingPlan.days];
    const targetEx = updatedDays[dayIdx].exercises[exIdx];
    if (field === 'restSeconds') {
      targetEx.restSeconds = Math.max(0, val);
    } else {
      targetEx.sets[setIdx] = {
        ...targetEx.sets[setIdx],
        [field]: Math.max(0, val),
      };
    }
    setEditingPlan({ ...editingPlan, days: updatedDays });
  };

  const handleAddSetToExercise = (dayIdx: number, exIdx: number) => {
    if (!editingPlan) return;
    const updatedDays = [...editingPlan.days];
    const targetEx = updatedDays[dayIdx].exercises[exIdx];
    const lastSet = targetEx.sets[targetEx.sets.length - 1] || { reps: 10, targetWeight: 20 };
    targetEx.sets.push({ reps: lastSet.reps, targetWeight: lastSet.targetWeight });
    setEditingPlan({ ...editingPlan, days: updatedDays });
  };

  const handleRemoveSetFromExercise = (dayIdx: number, exIdx: number, setIdx: number) => {
    if (!editingPlan) return;
    const updatedDays = [...editingPlan.days];
    const targetEx = updatedDays[dayIdx].exercises[exIdx];
    if (targetEx.sets.length <= 1) return;
    targetEx.sets = targetEx.sets.filter((_, idx) => idx !== setIdx);
    setEditingPlan({ ...editingPlan, days: updatedDays });
  };

  const handleSavePlan = () => {
    if (editingPlan) {
      saveWorkoutPlan(editingPlan);
      setActivePlanId(editingPlan.id);
      setActiveTab('tracker');
    }
  };

  const currentDay = activePlan?.days[selectedDayIndex] || activePlan?.days[0];

  return (
    <div className="workout-planner-view">
      {/* Rest Timer Floating Countdown Widget */}
      {isRestTimerActive && (
        <div className="rest-timer-widget glass-card">
          <div className="timer-info">
            <Clock className="timer-icon spin-slow" size={20} strokeWidth={2} />
            <div>
              <span className="timer-title">Rest Timer</span>
              <div className="timer-countdown">
                {Math.floor(restTimerSecondsLeft / 60)}:
                {(restTimerSecondsLeft % 60).toString().padStart(2, '0')}
              </div>
            </div>
          </div>

          <div className="timer-progress-bar">
            <div
              className="timer-progress-fill"
              style={{ width: `${(restTimerSecondsLeft / restTimerTotalDuration) * 100}%` }}
            />
          </div>

          <div className="timer-actions">
            <button className="btn-chip" onClick={() => addTimeRestTimer(15)}>
              +15s
            </button>
            <button className="btn-chip btn-chip-danger" onClick={skipRestTimer}>
              Skip
            </button>
          </div>
        </div>
      )}

      {/* Top Header & Mode Toggle */}
      <div className="view-header glass-card">
        <div className="header-info">
          <div className="header-title-row">
            <div className="icon-avatar">
              <Dumbbell size={20} strokeWidth={2} />
            </div>
            <div>
              <h1 className="header-title">{activePlan?.name || 'Workout Split'}</h1>
              <p className="header-subtitle">{activePlan?.description || 'Build and log your routine'}</p>
            </div>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="tab-pill-toggle">
          <button
            className={`tab-toggle-btn ${activeTab === 'tracker' ? 'active' : ''}`}
            onClick={() => setActiveTab('tracker')}
          >
            <Play size={20} strokeWidth={2} />
            Active Workout
          </button>
          <button
            className={`tab-toggle-btn ${activeTab === 'builder' ? 'active' : ''}`}
            onClick={() => setActiveTab('builder')}
          >
            <Sparkles size={20} strokeWidth={2} />
            Edit Plan
          </button>
        </div>
      </div>

      {/* ACTIVE WORKOUT TRACKER MODE */}
      {activeTab === 'tracker' && (
        <div className="tracker-container">
          {/* Workout Days Selector Pills */}
          <div className="days-pill-bar">
            {activePlan?.days.map((day, idx) => (
              <button
                key={idx}
                className={`day-pill-item ${selectedDayIndex === idx ? 'active' : ''}`}
                onClick={() => setSelectedDayIndex(idx)}
              >
                <span className="day-pill-name">{day.dayName}</span>
                <span className="day-pill-count">{day.exercises.length} exercises</span>
              </button>
            ))}
          </div>

          {/* Repeat Weekly Banner */}
          {activePlan?.repeatWeekly && (
            <div className="weekly-repeat-banner">
              <RotateCcw size={20} strokeWidth={2} />
              <span>Weekly Repeat Enabled • Track set completions against target goals</span>
            </div>
          )}

          {/* Exercises List for Selected Day */}
          {currentDay && currentDay.exercises.length > 0 ? (
            <div className="exercise-cards-list">
              {currentDay.exercises.map((exercise, exIdx) => {
                const log = workoutLogs.find((l) => l.date === todayDate && l.exerciseId === exercise.exerciseId);

                return (
                  <div key={exIdx} className="exercise-card glass-card">
                    {/* Exercise Card Header */}
                    <div className="exercise-card-header">
                      <div className="exercise-title-area">
                        <h3 className="exercise-name">{exercise.name}</h3>
                        <div className="exercise-meta-tags">
                          {exercise.targetMuscles && <span className="meta-tag">{exercise.targetMuscles}</span>}
                          {exercise.equipment && <span className="meta-tag">{exercise.equipment}</span>}
                          <span className="meta-tag rest-tag">
                            <Clock size={20} strokeWidth={2} />
                            {exercise.restSeconds || 60}s rest
                          </span>
                        </div>
                      </div>

                      <button
                        className="icon-btn info-btn"
                        onClick={() => handleOpenExerciseModal(exercise)}
                        title="View Exercise Details & Instructions"
                        style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
                      >
                        <Info size={20} strokeWidth={2} />
                      </button>
                    </div>

                    {/* Sets Logging Table / Meter */}
                    <div className="sets-meter-container">
                      <div className="sets-header-row">
                        <span className="col-set">SET</span>
                        <span className="col-target">TARGET</span>
                        <span className="col-input">ACTUAL REPS</span>
                        <span className="col-input">ACTUAL KG</span>
                        <span className="col-action">LOG</span>
                      </div>

                      {exercise.sets.map((setTarget, setIdx) => {
                        const key = `${exercise.exerciseId}_ex${exIdx}_set${setIdx}`;
                        const loggedSet = log?.sets.find((s) => s.setIndex === setIdx);
                        const isCompleted = Boolean(loggedSet);
                        const currentInput = loggedInputs[key] || {
                          reps: setTarget.reps,
                          weight: setTarget.targetWeight,
                        };

                        return (
                          <div
                            key={setIdx}
                            className={`set-row ${isCompleted ? 'completed-row' : ''}`}
                          >
                            <span className="col-set">
                              <span className="set-badge">{setIdx + 1}</span>
                            </span>

                            <span className="col-target text-muted">
                              {setTarget.reps} reps @ {setTarget.targetWeight} kg
                            </span>

                            <div className="col-input">
                              <input
                                type="number"
                                className="meter-input"
                                value={currentInput.reps}
                                onChange={(e) =>
                                  handleInputChange(exercise.exerciseId, exIdx, setIdx, 'reps', parseInt(e.target.value) || 0)
                                }
                              />
                            </div>

                            <div className="col-input">
                              <input
                                type="number"
                                className="meter-input"
                                value={currentInput.weight}
                                onChange={(e) =>
                                  handleInputChange(
                                    exercise.exerciseId,
                                    exIdx,
                                    setIdx,
                                    'weight',
                                    parseFloat(e.target.value) || 0
                                  )
                                }
                              />
                            </div>

                            <div className="col-action">
                              <button
                                className={`check-set-btn ${isCompleted ? 'is-completed' : ''}`}
                                onClick={() =>
                                  handleCompleteSet(exercise.exerciseId, exIdx, setIdx, exercise.restSeconds || 60)
                                }
                                title={isCompleted ? 'Set logged! Click to re-log' : 'Complete set & start rest timer'}
                              >
                                {isCompleted ? <CheckCircle size={20} strokeWidth={2} /> : <Check size={20} strokeWidth={2} />}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state glass-card">
              <Dumbbell size={40} strokeWidth={2} className="empty-icon" />
              <h3>No Exercises Planned for {currentDay?.dayName || 'this day'}</h3>
              <p>Switch to "Edit Plan" mode above to add exercises and customize your routine.</p>
              <button className="btn btn-primary" onClick={() => setActiveTab('builder')}>
                Add Exercises
              </button>
            </div>
          )}
        </div>
      )}

      {/* PLAN BUILDER MODE */}
      {activeTab === 'builder' && editingPlan && (
        <div className="builder-container glass-card">
          <div className="builder-header">
            <h2 className="builder-title">Multi-Day Plan Builder</h2>
            <div className="repeat-toggle-wrapper">
              <label className="switch-label">
                <span>Repeat Weekly</span>
                <input
                  type="checkbox"
                  checked={editingPlan.repeatWeekly ?? true}
                  onChange={(e) => handlePlanFieldChange('repeatWeekly', e.target.checked)}
                />
                <span className="switch-slider" />
              </label>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Plan Name</label>
              <input
                type="text"
                className="form-input"
                value={editingPlan.name}
                onChange={(e) => handlePlanFieldChange('name', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <input
                type="text"
                className="form-input"
                value={editingPlan.description}
                onChange={(e) => handlePlanFieldChange('description', e.target.value)}
              />
            </div>
          </div>

          <div className="days-builder-section">
            <div className="section-title-row">
              <h3>Workout Days ({editingPlan.days.length} / 7)</h3>
              {editingPlan.days.length < 7 && (
                <button className="btn btn-secondary btn-sm" onClick={handleAddDay}>
                  <Plus size={20} strokeWidth={2} /> Add Day
                </button>
              )}
            </div>

            {editingPlan.days.map((day, dayIdx) => (
              <div key={dayIdx} className="day-builder-box">
                <div className="day-box-header">
                  <input
                    type="text"
                    className="day-name-input"
                    value={day.dayName}
                    onChange={(e) => handleDayNameChange(dayIdx, e.target.value)}
                  />

                  <div className="day-box-actions">
                    <button
                      className="icon-btn btn-danger-icon"
                      onClick={() => handleRemoveDay(dayIdx)}
                      disabled={editingPlan.days.length <= 1}
                      title="Remove Day"
                      style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
                    >
                      <Trash2 size={20} strokeWidth={2} />
                    </button>
                  </div>
                </div>

                <div className="day-exercises-builder">
                  {day.exercises.map((ex, exIdx) => (
                    <div key={exIdx} className="exercise-builder-item">
                      <div className="ex-item-header">
                        <div className="ex-item-title font-bold">{ex.name}</div>
                        <div className="ex-rest-setting">
                          <Clock size={20} strokeWidth={2} />
                          <span>Rest: </span>
                          <input
                            type="number"
                            className="input-inline-sm"
                            value={ex.restSeconds || 60}
                            onChange={(e) =>
                              handleSetChange(dayIdx, exIdx, 0, 'restSeconds', parseInt(e.target.value) || 0)
                            }
                          />
                          <span>sec</span>
                        </div>
                        <button
                          className="icon-btn btn-danger-icon"
                          onClick={() => handleRemoveExerciseFromDay(dayIdx, exIdx)}
                          title="Remove Exercise"
                          style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
                        >
                          <Trash2 size={20} strokeWidth={2} />
                        </button>
                      </div>

                      <div className="sets-builder-list">
                        {ex.sets.map((set, setIdx) => (
                          <div key={setIdx} className="set-builder-row">
                            <span className="set-lbl">Set {setIdx + 1}:</span>
                            <div className="field-inline">
                              <label>Reps:</label>
                              <input
                                type="number"
                                className="input-inline"
                                value={set.reps}
                                onChange={(e) =>
                                  handleSetChange(dayIdx, exIdx, setIdx, 'reps', parseInt(e.target.value) || 0)
                                }
                              />
                            </div>
                            <div className="field-inline">
                              <label>Target Weight (kg):</label>
                              <input
                                type="number"
                                className="input-inline"
                                value={set.targetWeight}
                                onChange={(e) =>
                                  handleSetChange(
                                    dayIdx,
                                    exIdx,
                                    setIdx,
                                    'targetWeight',
                                    parseFloat(e.target.value) || 0
                                  )
                                }
                              />
                            </div>
                            {ex.sets.length > 1 && (
                              <button
                                className="icon-btn remove-set-btn"
                                onClick={() => handleRemoveSetFromExercise(dayIdx, exIdx, setIdx)}
                                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
                              >
                                &times;
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          className="btn-link-sm"
                          onClick={() => handleAddSetToExercise(dayIdx, exIdx)}
                        >
                          <Plus size={20} strokeWidth={2} /> Add Set
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="add-ex-trigger-area">
                    {isAddingExerciseToDay === dayIdx ? (
                      <div className="exercise-picker-dropdown glass-card">
                        <div className="picker-search-bar">
                          <Search size={20} strokeWidth={2} />
                          <input
                            type="text"
                            placeholder="Type to search exercises (e.g. Kettlebell, Press, Squat)..."
                            value={exerciseSearchQuery}
                            onChange={(e) => setExerciseSearchQuery(e.target.value)}
                            autoFocus
                          />
                          <button
                            className="icon-btn"
                            onClick={() => {
                              setIsAddingExerciseToDay(null);
                              setExerciseSearchQuery('');
                            }}
                            style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '18px' }}
                          >
                            &times;
                          </button>
                        </div>
                        <div className="picker-results-list">
                          {exerciseSearchQuery.trim().length === 0 ? (
                            <div className="picker-empty-hint p-4 text-center text-muted" style={{ padding: '16px', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
                              Type an exercise name, muscle group, or equipment above to search...
                            </div>
                          ) : (
                            (() => {
                              const q = exerciseSearchQuery.toLowerCase().trim();
                              // Combine availableExercises and MOCK_EXERCISES for comprehensive search
                              const allExMap = new Map<string, Exercise>();
                              [...availableExercises, ...MOCK_EXERCISES].forEach((ex) => {
                                if (!allExMap.has(ex.id)) allExMap.set(ex.id, ex);
                              });

                              const matches = Array.from(allExMap.values()).filter(
                                (ex) =>
                                  ex.name.toLowerCase().includes(q) ||
                                  ex.target.toLowerCase().includes(q) ||
                                  ex.bodyPart.toLowerCase().includes(q) ||
                                  ex.equipment.toLowerCase().includes(q)
                              );

                              if (matches.length === 0) {
                                return (
                                  <div className="picker-empty-hint p-4 text-center text-muted" style={{ padding: '16px', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
                                    No exercises found matching "{exerciseSearchQuery}"
                                  </div>
                                );
                              }

                              return matches.slice(0, 15).map((ex) => (
                                <button
                                  key={ex.id}
                                  className="picker-item-btn"
                                  onClick={() => handleAddExerciseToDay(dayIdx, ex)}
                                >
                                  <div>
                                    <div className="font-semibold">{ex.name}</div>
                                    <div className="text-xs text-muted">
                                      {ex.target} • {ex.equipment}
                                    </div>
                                  </div>
                                  <Plus size={20} strokeWidth={2} />
                                </button>
                              ));
                            })()
                          )}
                        </div>
                      </div>
                    ) : (
                      <button
                        className="btn btn-secondary btn-sm w-full"
                        onClick={() => setIsAddingExerciseToDay(dayIdx)}
                      >
                        <PlusCircle size={20} strokeWidth={2} /> Add Exercise to {day.dayName}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="builder-footer">
            <button className="btn btn-primary" onClick={handleSavePlan}>
              <Check size={20} strokeWidth={2} /> Save Workout Plan
            </button>
          </div>
        </div>
      )}

      {/* Exercise Detail Drawer Modal */}
      <ExerciseModal
        exercise={modalExercise}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
