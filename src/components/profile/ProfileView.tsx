import React, { useState } from 'react';
import {
  User,
  Scale,
  Droplets,
  Save,
  Plus,
  RotateCcw,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import { useFitness } from '../../context/FitnessContext';
import { EmptyState } from '../common/EmptyState';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.65rem 0.85rem',
  borderRadius: '10px',
  background: '#ffffff',
  border: '1px solid var(--border-color)',
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
  outline: 'none',
  fontFamily: 'inherit',
};

export const ProfileView: React.FC = () => {
  const {
    profile,
    updateProfile,
    weightLogs,
    addWeightLog,
    deleteWeightLog,
    addWaterIntake,
    resetWaterIntake,
    getTodayWaterIntake,
  } = useFitness();

  const [formData, setFormData] = useState({
    name: profile.name || '',
    age: profile.age || 28,
    gender: profile.gender || 'male',
    heightCm: profile.heightCm || 178,
    weightKg: profile.weightKg || 75,
    targetWeightKg: profile.targetWeightKg || 72,
    workoutsPerWeekGoal: profile.workoutsPerWeekGoal || 4,
    dailyCalorieGoal: profile.dailyCalorieGoal || 2400,
    defaultCuisine: profile.defaultCuisine || 'Indian',
    dailyWaterGoalMl: profile.dailyWaterGoalMl || 3000,
    activityLevel: profile.activityLevel || 'moderate',
    goal: profile.goal || 'gain_muscle',
  });

  const [profileSuccessMsg, setProfileSuccessMsg] = useState(false);
  const todayStr = new Date().toISOString().split('T')[0];
  const [logDate, setLogDate] = useState(todayStr);
  const [logWeight, setLogWeight] = useState<string>(profile.weightKg ? String(profile.weightKg) : '75');
  const [logBodyFat, setLogBodyFat] = useState<string>('');
  const [weightSuccessMsg, setWeightSuccessMsg] = useState(false);

  const todayWater = getTodayWaterIntake();
  const waterGoal = formData.dailyWaterGoalMl || 3000;
  const waterPercent = Math.min(100, Math.round((todayWater / waterGoal) * 100));

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: formData.name,
      age: Number(formData.age),
      gender: formData.gender as any,
      heightCm: Number(formData.heightCm),
      weightKg: Number(formData.weightKg),
      targetWeightKg: Number(formData.targetWeightKg),
      workoutsPerWeekGoal: Number(formData.workoutsPerWeekGoal),
      dailyCalorieGoal: Number(formData.dailyCalorieGoal),
      defaultCuisine: formData.defaultCuisine,
      dailyWaterGoalMl: Number(formData.dailyWaterGoalMl),
      activityLevel: formData.activityLevel as any,
      goal: formData.goal as any,
    });
    setProfileSuccessMsg(true);
    setTimeout(() => setProfileSuccessMsg(false), 2000);
  };

  const handleAddWeightLog = (e: React.FormEvent) => {
    e.preventDefault();
    const weightNum = parseFloat(logWeight);
    if (isNaN(weightNum) || weightNum <= 0) return;

    const fatNum = logBodyFat ? parseFloat(logBodyFat) : undefined;
    addWeightLog(weightNum, fatNum, logDate);
    updateProfile({ weightKg: weightNum });

    setWeightSuccessMsg(true);
    setTimeout(() => setWeightSuccessMsg(false), 2000);
    setLogBodyFat('');
  };

  const goalFormatted = profile.goal ? profile.goal.replace('_', ' ').toUpperCase() : 'FITNESS';
  const subtitleText = `Goal: ${goalFormatted} | ${profile.workoutsPerWeekGoal || 4} Workouts per week | Calorie Target: ${profile.dailyCalorieGoal} kcal`;
  const waterProgressLabel = `${todayWater} of ${waterGoal} ml`;
  const initialLetter = profile.name ? profile.name.charAt(0).toUpperCase() : '';

  const conicGrad = `conic-gradient(#60a5fa ${waterPercent * 3.6}deg, #e2e8f0 0deg)`;

  return (
    <div className="profile-container">
      {/* Header Banner */}
      <section className="glass-card flex-row items-center" style={{ padding: '1.5rem', gap: '1rem' }}>
        <div
          className="flex-row items-center justify-center"
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--periwinkle), var(--sky-blue))',
            color: '#0d101b',
            fontWeight: 800,
            fontSize: '1.5rem',
            boxShadow: '0 4px 14px rgba(179, 160, 255, 0.3)',
            flexShrink: 0,
          }}
        >
          {initialLetter ? <span>{initialLetter}</span> : <User size={20} strokeWidth={2} />}
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
            {profile.name || 'User Profile'}
          </h2>
          <p style={{ margin: '2px 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {subtitleText}
          </p>
        </div>
      </section>

      {/* Grid: Profile Form & Water Meter */}
      <div className="grid-auto">
        {/* 1. Profile Form Card */}
        <section className="glass-card flex-col" style={{ padding: '1.5rem', gap: '1.2rem' }}>
          <div className="flex-row items-center justify-between">
            <div className="flex-row items-center" style={{ gap: '0.6rem' }}>
              <User size={20} strokeWidth={2} color="#6d28d9" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>Profile & Fitness Goals</h3>
            </div>
            {profileSuccessMsg && (
              <span className="flex-row items-center" style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: 700, gap: '0.3rem' }}>
                <CheckCircle2 size={20} strokeWidth={2} /> Saved!
              </span>
            )}
          </div>

          <form onSubmit={handleProfileSubmit} className="flex-col" style={{ gap: '1rem' }}>
            <div className="grid-2col">
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={inputStyle}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  Age (Years)
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                  style={inputStyle}
                  required
                />
              </div>
            </div>

            <div className="grid-2col">
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  Workouts / Week Goal
                </label>
                <select
                  value={formData.workoutsPerWeekGoal}
                  onChange={(e) => setFormData({ ...formData, workoutsPerWeekGoal: Number(e.target.value) })}
                  style={inputStyle}
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                    <option key={num} value={num} style={{ background: '#ffffff', color: '#0d101b' }}>
                      {num + (num === 1 ? ' day / week' : ' days / week')}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  Calorie Budget (kcal)
                </label>
                <input
                  type="number"
                  step="50"
                  value={formData.dailyCalorieGoal}
                  onChange={(e) => setFormData({ ...formData, dailyCalorieGoal: Number(e.target.value) })}
                  style={inputStyle}
                  required
                />
              </div>
            </div>

            <div className="grid-2col">
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  Default Cuisine
                </label>
                <select
                  value={formData.defaultCuisine}
                  onChange={(e) => setFormData({ ...formData, defaultCuisine: e.target.value })}
                  style={inputStyle}
                >
                  <option value="Indian" style={{ background: '#ffffff', color: '#0d101b' }}>Indian</option>
                  <option value="Mediterranean" style={{ background: '#ffffff', color: '#0d101b' }}>Mediterranean</option>
                  <option value="High Protein" style={{ background: '#ffffff', color: '#0d101b' }}>High Protein</option>
                  <option value="Keto & Low Carb" style={{ background: '#ffffff', color: '#0d101b' }}>Keto & Low Carb</option>
                  <option value="Global Healthy" style={{ background: '#ffffff', color: '#0d101b' }}>Global Healthy</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  Height (cm)
                </label>
                <input
                  type="number"
                  value={formData.heightCm}
                  onChange={(e) => setFormData({ ...formData, heightCm: Number(e.target.value) })}
                  style={inputStyle}
                  required
                />
              </div>
            </div>

            <div className="grid-2col">
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  Target Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.targetWeightKg}
                  onChange={(e) => setFormData({ ...formData, targetWeightKg: Number(e.target.value) })}
                  style={inputStyle}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  Primary Fitness Goal
                </label>
                <select
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value as any })}
                  style={inputStyle}
                >
                  <option value="lose_weight" style={{ background: '#ffffff', color: '#0d101b' }}>Lose Weight</option>
                  <option value="maintain" style={{ background: '#ffffff', color: '#0d101b' }}>Maintain Weight</option>
                  <option value="gain_muscle" style={{ background: '#ffffff', color: '#0d101b' }}>Gain Muscle</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary flex-row items-center justify-center" style={{ marginTop: '0.5rem', width: '100%', gap: '0.5rem' }}>
              <Save size={20} strokeWidth={2} />
              <span>Save Profile Changes</span>
            </button>
          </form>
        </section>

        {/* 2. Water Intake Meter Card */}
        <section className="glass-card flex-col" style={{ padding: '1.5rem', gap: '1.2rem' }}>
          <div className="flex-row items-center justify-between">
            <div className="flex-row items-center" style={{ gap: '0.6rem' }}>
              <Droplets size={20} strokeWidth={2} color="#2563eb" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>Water Intake Meter</h3>
            </div>
            <span className="badge-gradient" style={{ fontSize: '0.75rem' }}>
              {waterProgressLabel}
            </span>
          </div>

          <div
            className="flex-col items-center"
            style={{
              background: '#f8fafc',
              borderRadius: '20px',
              padding: '1.5rem',
              border: '1px solid var(--border-color)',
              gap: '1rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              className="flex-row items-center justify-center"
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: conicGrad,
                boxShadow: '0 4px 16px rgba(96, 165, 250, 0.25)',
                position: 'relative',
              }}
            >
              <div
                className="flex-col items-center justify-center"
                style={{
                  width: '84px',
                  height: '84px',
                  borderRadius: '50%',
                  background: '#ffffff',
                }}
              >
                <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0d101b' }}>{waterPercent + '%'}</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Goal Progress</span>
              </div>
            </div>

            <div className="flex-col" style={{ width: '100%', gap: '0.4rem' }}>
              <div className="flex-row justify-between" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>0 ml</span>
                <span>{'Target: ' + waterGoal + ' ml'}</span>
              </div>
              <div style={{ width: '100%', height: '10px', background: '#e2e8f0', borderRadius: '5px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: waterPercent + '%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #60a5fa, #818cf8)',
                    borderRadius: '5px',
                    transition: 'width 0.4s ease-in-out',
                  }}
                />
              </div>
            </div>

            <div className="grid-3col" style={{ width: '100%', marginTop: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-secondary flex-row items-center justify-center"
                style={{ padding: '0.55rem', fontSize: '0.8rem', gap: '0.3rem' }}
                onClick={() => addWaterIntake(250)}
              >
                <Plus size={20} strokeWidth={2} /> 250ml
              </button>
              <button
                type="button"
                className="btn btn-secondary flex-row items-center justify-center"
                style={{ padding: '0.55rem', fontSize: '0.8rem', gap: '0.3rem' }}
                onClick={() => addWaterIntake(500)}
              >
                <Plus size={20} strokeWidth={2} /> 500ml
              </button>
              <button
                type="button"
                className="btn btn-secondary flex-row items-center justify-center"
                style={{ padding: '0.55rem', fontSize: '0.8rem', gap: '0.3rem', color: '#e11d48' }}
                onClick={() => resetWaterIntake()}
              >
                <RotateCcw size={20} strokeWidth={2} /> Reset
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* 3. Weight Tracker & Body Fat Caliper Log */}
      <section className="glass-card flex-col" style={{ padding: '1.5rem', gap: '1.25rem' }}>
        <div className="flex-row items-center justify-between">
          <div className="flex-row items-center" style={{ gap: '0.6rem' }}>
            <Scale size={20} strokeWidth={2} color="#16a34a" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
              Weight Tracker & Caliper Measurement
            </h3>
          </div>
          {weightSuccessMsg && (
            <span className="flex-row items-center" style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: 700, gap: '0.3rem' }}>
              <CheckCircle2 size={20} strokeWidth={2} /> Logged!
            </span>
          )}
        </div>

        <form
          onSubmit={handleAddWeightLog}
          style={{
            background: '#f8fafc',
            padding: '1rem',
            borderRadius: '16px',
            border: '1px solid var(--border-color)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.75rem',
            alignItems: 'end',
          }}
        >
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>Log Date (e.g. every 5th day)</label>
            <input
              type="date"
              value={logDate}
              onChange={(e) => setLogDate(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              placeholder="e.g. 75.0"
              value={logWeight}
              onChange={(e) => setLogWeight(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>Body Fat % (Calipers optional)</label>
            <input
              type="number"
              step="0.1"
              placeholder="e.g. 15.8"
              value={logBodyFat}
              onChange={(e) => setLogBodyFat(e.target.value)}
              style={inputStyle}
            />
          </div>

          <button type="submit" className="btn btn-primary flex-row items-center justify-center" style={{ padding: '0.65rem 1rem', fontSize: '0.85rem', gap: '0.4rem' }}>
            <Plus size={20} strokeWidth={2} />
            <span>Add Entry</span>
          </button>
        </form>

        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '0 0 0.75rem 0', color: 'var(--text-secondary)' }}>
            {'Historical Log Entries (' + weightLogs.length + ')'}
          </h4>

          {weightLogs.length === 0 ? (
            <EmptyState
              icon={Scale}
              title="No Weight Logs Recorded"
              description="You have no historical weight logs yet. Use the form above to record your current weight."
            />
          ) : (
            <div className="flex-col" style={{ gap: '0.5rem' }}>
              {[...weightLogs].reverse().map((log, index, arr) => {
                const prevLog = arr[index + 1];
                const diff = prevLog ? (log.weight - prevLog.weight).toFixed(1) : null;

                return (
                  <div
                    key={log.id || log.date}
                    className="flex-row items-center justify-between"
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '12px',
                      background: '#ffffff',
                      border: '1px solid var(--border-color)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <div className="flex-row items-center" style={{ gap: '0.75rem' }}>
                      <div
                        className="flex-row items-center justify-center"
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '10px',
                          background: '#dcfce7',
                          color: '#16a34a',
                          fontWeight: 700,
                        }}
                      >
                        <Scale size={20} strokeWidth={2} />
                      </div>
                      <div>
                        <span style={{ fontWeight: 700, display: 'block', color: 'var(--text-primary)' }}>{log.weight + ' kg'}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          {log.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex-row items-center" style={{ gap: '0.75rem' }}>
                      {log.bodyFatPercentage !== undefined && (
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#6d28d9' }}>
                            {log.bodyFatPercentage + '% BF'}
                          </span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>
                            Caliper Log
                          </span>
                        </div>
                      )}

                      {diff !== null && (
                        <span
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            padding: '0.2rem 0.5rem',
                            borderRadius: '8px',
                            background: Number(diff) <= 0 ? '#dcfce7' : '#ffe4e6',
                            color: Number(diff) <= 0 ? '#16a34a' : '#e11d48',
                          }}
                        >
                          {(Number(diff) > 0 ? '+' + diff : diff) + ' kg'}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => deleteWeightLog(log.id || log.date)}
                        title="Delete log entry"
                        style={{
                          border: 'none',
                          background: 'transparent',
                          cursor: 'pointer',
                          color: '#94a3b8',
                          padding: '0.25rem',
                        }}
                      >
                        <Trash2 size={16} strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
