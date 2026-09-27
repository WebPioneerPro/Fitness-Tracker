import React from 'react';
import { User } from 'lucide-react';
import { useFitness } from '../../context/FitnessContext';

export const Header: React.FC = () => {
  const { profile } = useFitness();

  const todayStr = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const userName = profile.name || 'Sahup';
  const initialLetter = userName.charAt(0).toUpperCase();

  return (
    <header className="flex-row items-center justify-between" style={{ padding: '0.75rem 0', marginBottom: '1rem' }}>
      {/* User Greeting & Avatar */}
      <div className="flex-row items-center" style={{ gap: '0.85rem' }}>
        <div
          className="flex-row items-center justify-center"
          style={{
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--periwinkle), var(--sky-blue))',
            color: '#0d101b',
            fontWeight: 800,
            fontSize: '1.25rem',
            boxShadow: '0 4px 14px rgba(179, 160, 255, 0.3)',
          }}
        >
          {initialLetter ? initialLetter : <User size={20} strokeWidth={2} />}
        </div>

        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
            {'Hello, ' + userName}
          </h1>
          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {todayStr}
          </p>
        </div>
      </div>
    </header>
  );
};

