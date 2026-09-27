import React, { useState } from 'react';
import {
  Dumbbell,
  Utensils,
  Droplets,
  Scale,
  Plus,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import { useFitness } from '../../context/FitnessContext';

interface DashboardViewProps {
  onNavigateTab: (tab: 'dashboard' | 'workouts' | 'nutrition' | 'profile') => void;
}

const getFormattedDateStr = (d: Date): string => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getDayName = (d: Date): string => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[d.getDay()];
};

const generateDatePills = (baseDate: Date) => {
  const pills = [];
  for (let offset = -3; offset <= 3; offset++) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + offset);
    pills.push({
      day: getDayName(d),
      dateNum: String(d.getDate()),
      dateStr: getFormattedDateStr(d),
      isToday: getFormattedDateStr(d) === getFormattedDateStr(new Date()),
    });
  }
  return pills;
};

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigateTab }) => {
  const {
    profile,
    workoutPlans,
    activePlan,
    dailyMealPlans,
    getTodayWaterIntake,
    addWaterIntake,
    weightLogs,
  } = useFitness();

  const todayStr = getFormattedDateStr(new Date());
  const [centerDate, setCenterDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(todayStr);

  const datePills = generateDatePills(centerDate);

  const shiftDays = (days: number) => {
    setCenterDate((prev) => new Date(prev.getFullYear(), prev.getMonth(), prev.getDate() + days));
  };

  const resetToToday = () => {
    const now = new Date();
    setCenterDate(now);
    setSelectedDate(getFormattedDateStr(now));
  };

  const currentWorkoutPlan = activePlan || workoutPlans[0];
  const activeMealPlan = dailyMealPlans[selectedDate] || dailyMealPlans[todayStr] || Object.values(dailyMealPlans)[0];

  const todayWater = getTodayWaterIntake();
  const waterGoal = profile.dailyWaterGoalMl || 3000;
  const latestWeight = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : profile.weightKg || 75;

  return (
    <div className="dashboard-container">
      {/* 1. Horizontal Date Bar with Week Navigation */}
      <section className="flex-column" style={{ gap: '0.5rem' }}>
        <div className="flex-row items-center justify-between" style={{ padding: '0 0.25rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {centerDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </span>
          <div className="flex-row items-center" style={{ gap: '0.4rem' }}>
            {getFormattedDateStr(centerDate) !== todayStr && (
              <button
                type="button"
                onClick={resetToToday}
                className="flex-row items-center"
                style={{
                  padding: '0.25rem 0.6rem',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  borderRadius: '12px',
                  background: 'rgba(179, 160, 255, 0.15)',
                  color: 'var(--text-primary)',
                  border: 'none',
                  cursor: 'pointer',
                  gap: '0.25rem',
                }}
              >
                <Calendar size={13} /> Today
              </button>
            )}
            <button
              type="button"
              onClick={() => shiftDays(-7)}
              title="Previous Week"
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'var(--bg-card)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronLeft size={16} color="var(--text-primary)" />
            </button>
            <button
              type="button"
              onClick={() => shiftDays(7)}
              title="Next Week"
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'var(--bg-card)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronRight size={16} color="var(--text-primary)" />
            </button>
          </div>
        </div>

        <div className="flex-row" style={{ gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {datePills.map((item) => {
            const isSelected = selectedDate === item.dateStr;
            return (
              <button
                key={item.dateStr}
                type="button"
                className={isSelected ? 'pill-item active' : 'pill-item'}
                onClick={() => setSelectedDate(item.dateStr)}
                style={{ border: 'none', cursor: 'pointer', position: 'relative' }}
              >
                <span style={{ fontSize: '0.75rem', opacity: isSelected ? 0.9 : 0.7 }}>{item.day}</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 800 }}>{item.dateNum}</span>
                {item.isToday && !isSelected && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '4px',
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      background: '#ff9e2c',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Your Plan Cards */}
      <section className="grid-auto">
        {/* Workout Plan Card (Pastel Yellow) */}
        <div
          className="flex-col justify-between"
          style={{
            background: '#fff3d6',
            borderRadius: '24px',
            padding: '1.5rem',
            color: '#0d101b',
            boxShadow: '0 8px 20px rgba(255, 243, 214, 0.8)',
          }}
        >
          <div>
            <div className="flex-row items-center justify-between" style={{ marginBottom: '0.75rem' }}>
              <div className="flex-row items-center" style={{ gap: '0.4rem' }}>
                <Dumbbell size={20} strokeWidth={2} color="#0d101b" />
                <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase' }}>Workout Routine</span>
              </div>
              <span style={{ background: 'rgba(13, 16, 27, 0.08)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700, color: '#0d101b' }}>
                {currentWorkoutPlan ? 'Active Plan' : 'No Plan'}
              </span>
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.4rem 0', color: '#0d101b' }}>
              {currentWorkoutPlan ? currentWorkoutPlan.name : 'No Active Workout Plan'}
            </h3>
            <p style={{ fontSize: '0.82rem', fontWeight: 600, margin: 0, opacity: 0.85, color: '#334155' }}>
              {currentWorkoutPlan
                ? `${currentWorkoutPlan.days.length} Days Split • ${currentWorkoutPlan.description}`
                : 'Create a custom workout plan to start tracking your sets and progress.'}
            </p>
          </div>

          <button
            type="button"
            className="flex-row items-center justify-center"
            onClick={() => onNavigateTab('workouts')}
            style={{
              marginTop: '1.25rem',
              padding: '0.65rem 1rem',
              borderRadius: '16px',
              background: '#0d101b',
              color: '#ffffff',
              border: 'none',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              gap: '0.4rem',
            }}
          >
            <span>{currentWorkoutPlan ? 'Start Workout Session' : '+ Create Workout Plan'}</span>
            <ArrowRight size={20} strokeWidth={2} />
          </button>
        </div>

        {/* Nutrition Plan Card (Sky Blue) */}
        <div
          className="flex-col justify-between"
          style={{
            background: '#e0eeff',
            borderRadius: '24px',
            padding: '1.5rem',
            color: '#0d101b',
            boxShadow: '0 8px 20px rgba(224, 238, 255, 0.8)',
          }}
        >
          <div>
            <div className="flex-row items-center justify-between" style={{ marginBottom: '0.75rem' }}>
              <div className="flex-row items-center" style={{ gap: '0.4rem' }}>
                <Utensils size={20} strokeWidth={2} color="#0d101b" />
                <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase' }}>Meal Strategy</span>
              </div>
              <span style={{ background: 'rgba(13, 16, 27, 0.08)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700, color: '#0d101b' }}>
                {profile.defaultCuisine || 'Indian'}
              </span>
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.4rem 0', color: '#0d101b' }}>
              High Protein Macro Plan
            </h3>
            <p style={{ fontSize: '0.82rem', fontWeight: 600, margin: 0, opacity: 0.85, color: '#334155' }}>
              {`Target: ${activeMealPlan?.nutrients?.calories || profile.dailyCalorieGoal || 2400} kcal • ${activeMealPlan?.meals?.length || 3} Balanced Meals`}
            </p>
          </div>

          <button
            type="button"
            className="flex-row items-center justify-center"
            onClick={() => onNavigateTab('nutrition')}
            style={{
              marginTop: '1.25rem',
              padding: '0.65rem 1rem',
              borderRadius: '16px',
              background: '#0d101b',
              color: '#ffffff',
              border: 'none',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              gap: '0.4rem',
            }}
          >
            <span>View Meal Schedule</span>
            <ArrowRight size={20} strokeWidth={2} />
          </button>
        </div>
      </section>

      {/* 4. Quick Action Grid */}
      <section className="grid-auto">
        {/* Quick Water Add */}
        <div className="glass-card flex-row items-center justify-between" style={{ padding: '1.25rem' }}>
          <div className="flex-row items-center" style={{ gap: '0.85rem' }}>
            <div
              className="flex-row items-center justify-center"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: '#e0eeff',
                color: '#2563eb',
              }}
            >
              <Droplets size={20} strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Water Intake</span>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
                {todayWater + ' / ' + waterGoal + ' ml'}
              </h4>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => addWaterIntake(250)}
            style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem', gap: '0.3rem', border: 'none', cursor: 'pointer' }}
          >
            <Plus size={20} strokeWidth={2} /> +250ml
          </button>
        </div>

        {/* Quick Weight Widget */}
        <div
          className="glass-card flex-row items-center justify-between"
          onClick={() => onNavigateTab('profile')}
          style={{ padding: '1.25rem', cursor: 'pointer' }}
        >
          <div className="flex-row items-center" style={{ gap: '0.85rem' }}>
            <div
              className="flex-row items-center justify-center"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: '#dcfce7',
                color: '#16a34a',
              }}
            >
              <Scale size={20} strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Current Weight</span>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
                {`${latestWeight} kg`}
              </h4>
            </div>
          </div>

          <span className="flex-row items-center" style={{ fontSize: '0.75rem', color: '#6d28d9', fontWeight: 700, gap: '0.2rem' }}>
            <span>Log</span>
            <ArrowRight size={20} strokeWidth={2} />
          </span>
        </div>
      </section>
    </div>
  );
};
