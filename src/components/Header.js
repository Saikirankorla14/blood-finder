import React from 'react';
import './Header.css';

export default function Header({ activeView, setActiveView, sosActive, setSosActive }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">🩸</span>
          <span className="logo-text">BloodLink</span>
        </div>

        <nav className="nav">
          {['search', 'map', 'register'].map(v => (
            <button
              key={v}
              className={`nav-btn ${activeView === v ? 'active' : ''}`}
              onClick={() => setActiveView(v)}
            >
              {v === 'search' && '🔍 Search'}
              {v === 'map' && '🗺 Map'}
              {v === 'register' && '💉 Become a Donor'}
            </button>
          ))}
        </nav>

        <button
          className={`sos-btn ${sosActive ? 'sos-active' : ''}`}
          onClick={() => setSosActive(s => !s)}
          title="Emergency SOS - Alert nearby donors"
        >
          {sosActive ? '🚨 SOS ACTIVE' : '🆘 SOS Emergency'}
        </button>
      </div>
    </header>
  );
}
