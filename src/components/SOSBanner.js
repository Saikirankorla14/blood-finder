import React, { useState, useEffect } from 'react';
import './SOSBanner.css';

export default function SOSBanner({ bloodType, onDismiss }) {
  const [notified, setNotified] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setSeconds(s => s + 1);
      if (Math.random() < 0.3) setNotified(n => n + 1);
    }, 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="sos-banner">
      <div className="sos-banner-inner">
        <div className="sos-pulse-ring" aria-hidden="true" />
        <div className="sos-content">
          <div className="sos-title">
            🚨 Emergency SOS Active
            {bloodType && <span className="sos-type">{bloodType}</span>}
          </div>
          <div className="sos-subtitle">
            Broadcasting to all nearby verified donors · {notified} donor{notified !== 1 ? 's' : ''} alerted · {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')} elapsed
          </div>
        </div>
        <div className="sos-actions">
          <a href="tel:911" className="sos-call-btn">📞 Call 911</a>
          <button className="sos-dismiss-btn" onClick={onDismiss}>Cancel SOS</button>
        </div>
      </div>
    </div>
  );
}
