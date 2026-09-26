import React from 'react';
import { LayoutDashboard, Dumbbell, Utensils, User } from 'lucide-react';

export type TabType = 'dashboard' | 'workouts' | 'nutrition' | 'profile';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} strokeWidth={2} /> },
    { id: 'workouts', label: 'Workouts', icon: <Dumbbell size={20} strokeWidth={2} /> },
    { id: 'nutrition', label: 'Nutrition', icon: <Utensils size={20} strokeWidth={2} /> },
    { id: 'profile', label: 'Profile', icon: <User size={20} strokeWidth={2} /> },
  ];

  return (
    <nav className="nav-tabs" aria-label="Main Navigation">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            className={`nav-tab ${isActive ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            style={{ border: 'none', cursor: 'pointer' }}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

