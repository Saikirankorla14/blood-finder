import React, { useState } from 'react';
import './DonorCard.css';

export default function DonorCard({ donor, isExact }) {
  const [requested, setRequested] = useState(false);

  function handleRequest() {
    setRequested(true);
    setTimeout(() => setRequested(false), 4000);
  }

  return (
    <div className={`donor-card ${!donor.available ? 'donor-busy' : ''}`}>
      <div className="donor-avatar">
        {donor.initials}
        {donor.verified && <span className="donor-verified" title="Verified donor">✓</span>}
      </div>

      <div className="donor-info">
        <div className="donor-name">
          {donor.name}
          {isExact && <span className="exact-badge">Exact match</span>}
          {!donor.available && <span className="busy-badge">Busy</span>}
        </div>
        <div className="donor-meta">
          <span className="blood-pill">{donor.bloodType}</span>
          <span>·</span>
          <span>🩸 {donor.donations} donations</span>
          <span>·</span>
          <span>Last donated {donor.lastDonated}</span>
          <span>·</span>
          <span>📍 {donor.distMi} mi away</span>
          {donor.age && <><span>·</span><span>Age {donor.age}</span></>}
        </div>
      </div>

      <div className="donor-action">
        {donor.available ? (
          <button
            className={`request-btn ${requested ? 'requested' : ''}`}
            onClick={handleRequest}
            disabled={requested}
          >
            {requested ? '✓ Request sent' : '💬 Request'}
          </button>
        ) : (
          <span className="unavail-label">Unavailable</span>
        )}
      </div>
    </div>
  );
}
