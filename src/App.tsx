import React, { useState } from 'react';
import type { TabType } from './components/layout/Navigation';
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { DashboardView } from './components/dashboard/DashboardView';
import { WorkoutPlannerView } from './components/workout/WorkoutPlannerView';
import { NutritionView } from './components/nutrition/NutritionView';
import { ProfileView } from './components/profile/ProfileView';
import './App.css';


export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        {activeTab === 'dashboard' && (
          <DashboardView onNavigateTab={(tab) => setActiveTab(tab)} />
        )}
        {activeTab === 'workouts' && <WorkoutPlannerView />}
        {activeTab === 'nutrition' && <NutritionView />}
        {activeTab === 'profile' && <ProfileView />}
      </main>

      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default App;
