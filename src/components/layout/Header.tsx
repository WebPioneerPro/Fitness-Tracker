import React, { useState } from 'react';
import { Search, Flame, User } from 'lucide-react';
import { useFitness } from '../../context/FitnessContext';

export const Header: React.FC = () => {
  const { profile } = useFitness();
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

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
            cursor: 'pointer',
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

      {/* Action Bar & Search Trigger */}
      <div className="flex-row items-center" style={{ gap: '0.75rem' }}>
        {showSearch ? (
          <div className="flex-row items-center" style={{ background: '#f1f5f9', borderRadius: '12px', padding: '0.35rem 0.65rem', border: '1px solid var(--border-color)' }}>
            <Search size={20} strokeWidth={2} color="var(--text-secondary)" style={{ marginRight: '0.4rem' }} />
            <input
              type="text"
              placeholder="Search workouts, meals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              onBlur={() => !searchQuery && setShowSearch(false)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                width: '160px',
              }}
            />
          </div>
        ) : (
          <button
            type="button"
            className="flex-row items-center justify-center"
            onClick={() => setShowSearch(true)}
            aria-label="Search"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#ffffff',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <Search size={20} strokeWidth={2} />
          </button>
        )}

        {/* PWA Status / Streak Badge */}
        <div
          className="flex-row items-center"
          style={{
            gap: '0.4rem',
            background: '#f0ebff',
            border: 'none',
            color: '#5b21b6',
            padding: '0.4rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 700,
          }}
        >
          <Flame size={20} strokeWidth={2} color="#d97706" fill="#fef3c7" />
          <span>Offline Ready</span>
        </div>
      </div>
    </header>
  );
};

