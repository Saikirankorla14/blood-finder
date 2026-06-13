import React from 'react';
import './SearchPanel.css';
import { BLOOD_TYPES } from '../data';

export default function SearchPanel({ selectedBlood, setSelectedBlood, location, setLocation, onSearch, loading }) {
  return (
    <div className="search-panel">
      <div className="sp-inner">
        <div className="sp-hero">
          <h1 className="sp-heading">Find blood when every second counts</h1>
          <p className="sp-sub">Search real-time availability at hospitals and connect with registered donors nearby.</p>
        </div>

        <div className="sp-form">
          <div className="sp-row">
            <div className="sp-field">
              <label className="sp-label">Your location</label>
              <div className="sp-input-wrap">
                <span className="sp-input-icon">📍</span>
                <input
                  className="sp-input"
                  type="text"
                  placeholder="City, state or ZIP code..."
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && selectedBlood && onSearch()}
                />
              </div>
            </div>
          </div>

          <div className="sp-field">
            <label className="sp-label">Select blood type needed</label>
            <div className="blood-grid">
              {BLOOD_TYPES.map(bt => (
                <button
                  key={bt}
                  className={`blood-btn ${selectedBlood === bt ? 'selected' : ''}`}
                  onClick={() => setSelectedBlood(bt)}
                  aria-pressed={selectedBlood === bt}
                >
                  <span className="blood-btn-type">{bt}</span>
                  {bt === 'O-' && <span className="blood-btn-tag">Universal</span>}
                  {bt === 'AB+' && <span className="blood-btn-tag">All receive</span>}
                </button>
              ))}
            </div>
          </div>

          <button
            className="search-btn"
            onClick={onSearch}
            disabled={!selectedBlood || loading}
          >
            {loading ? (
              <><span className="spinner" /> Searching...</>
            ) : (
              <>🔍 Search for {selectedBlood || '— select a type'}</>
            )}
          </button>
        </div>

        <div className="sp-tips">
          <div className="tip-card">
            <span className="tip-icon">💡</span>
            <div>
              <strong>O- is the universal donor</strong> — accepted by all blood types in emergencies.
            </div>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🔔</span>
            <div>
              <strong>Register as a donor</strong> — get notified when your blood type is urgently needed nearby.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
