import React, { useState } from 'react';
import './HospitalCard.css';
import { BLOOD_TYPES } from '../data';

const STATUS_META = {
  available: { label: 'Available', cls: 'avail', icon: '✅' },
  low:       { label: 'Low stock', cls: 'low',   icon: '⚠️' },
  unavailable:{ label: 'Unavailable', cls: 'none', icon: '❌' },
};

function Stars({ rating }) {
  return (
    <span className="stars">
      {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
      <span className="rating-num">{rating}</span>
    </span>
  );
}

export default function HospitalCard({ hospital, bloodType }) {
  const [expanded, setExpanded] = useState(false);
  const status = hospital.stock[bloodType] || 'unavailable';
  const meta = STATUS_META[status];

  return (
    <div className={`hosp-card ${meta.cls}`}>
      <div className="hosp-top">
        <div className="hosp-main">
          <div className="hosp-name">
            {hospital.verified && <span className="verified-dot" title="Verified hospital" />}
            {hospital.name}
          </div>
          <div className="hosp-address">{hospital.address}</div>
          <div className="hosp-meta">
            <Stars rating={hospital.rating} />
            <span className="dot-sep">·</span>
            <span>{hospital.beds} beds</span>
            <span className="dot-sep">·</span>
            <span className="hosp-hours">{hospital.hours}</span>
            <span className="dot-sep">·</span>
            <span className="updated">Updated {hospital.lastUpdated}</span>
          </div>
        </div>
        <div className="hosp-status">
          <span className={`status-badge status-${meta.cls}`}>
            {meta.icon} {meta.label}
          </span>
          {bloodType && (
            <div className="hosp-blood-type">{bloodType}</div>
          )}
        </div>
      </div>

      <div className="blood-availability">
        {BLOOD_TYPES.map(bt => {
          const s = hospital.stock[bt];
          if (!s || s === 'unavailable') return null;
          return (
            <span
              key={bt}
              className={`avail-tag avail-${s} ${bt === bloodType ? 'highlight' : ''}`}
              title={`${bt}: ${s}`}
            >
              {bt}
            </span>
          );
        })}
      </div>

      <div className="hosp-actions">
        <a href={`tel:${hospital.phone}`} className="h-btn h-btn-primary">
          📞 {hospital.phone}
        </a>
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(hospital.address)}`}
          target="_blank"
          rel="noreferrer"
          className="h-btn"
        >
          🗺 Get directions
        </a>
        <button className="h-btn" onClick={() => setExpanded(e => !e)}>
          {expanded ? '▲ Less info' : '▼ All blood types'}
        </button>
      </div>

      {expanded && (
        <div className="all-types">
          <div className="all-types-title">Full blood bank inventory</div>
          <div className="all-types-grid">
            {BLOOD_TYPES.map(bt => {
              const s = hospital.stock[bt];
              const m = STATUS_META[s] || STATUS_META.unavailable;
              return (
                <div key={bt} className={`type-row type-${m.cls} ${bt === bloodType ? 'type-highlight' : ''}`}>
                  <span className="type-name">{bt}</span>
                  <span className="type-status">{m.icon} {m.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
