import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchPanel from './components/SearchPanel';
import Results from './components/Results';
import MapView from './components/MapView';
import DonorRegister from './components/DonorRegister';
import SOSBanner from './components/SOSBanner';
import './App.css';

export default function App() {
  const [activeView, setActiveView] = useState('search');
  const [selectedBlood, setSelectedBlood] = useState('');
  const [location, setLocation] = useState('Dayton, Ohio');
  const [hasResults, setHasResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  useEffect(() => {
    const L = document.createElement('script');
    L.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    document.head.appendChild(L);
  }, []);

  function handleSearch() {
    if (!selectedBlood) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setHasResults(true);
      setActiveView('search');
    }, 900);
  }

  return (
    <div className="app">
      <Header
        activeView={activeView}
        setActiveView={v => { setActiveView(v); if (v !== 'search') {} }}
        sosActive={sosActive}
        setSosActive={setSosActive}
      />

      {sosActive && (
        <SOSBanner
          bloodType={selectedBlood}
          onDismiss={() => setSosActive(false)}
        />
      )}

      <main className="main">
        {activeView === 'search' && (
          <>
            <SearchPanel
              selectedBlood={selectedBlood}
              setSelectedBlood={setSelectedBlood}
              location={location}
              setLocation={setLocation}
              onSearch={handleSearch}
              loading={loading}
            />
            {hasResults && (
              <Results bloodType={selectedBlood} location={location} />
            )}
            {!hasResults && (
              <div className="empty-state">
                <div className="empty-icon">🩸</div>
                <div className="empty-title">Select a blood type and search</div>
                <div className="empty-sub">We'll show hospitals with available stock and nearby registered donors.</div>
              </div>
            )}
          </>
        )}

        {activeView === 'map' && (
          <MapView selectedBlood={selectedBlood} />
        )}

        {activeView === 'register' && (
          <DonorRegister />
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">🩸 <strong>BloodLink</strong> — Connecting donors and hospitals in real time</div>
          <div className="footer-note">In a life-threatening emergency, always call <strong>911</strong> first. Blood availability data is for demonstration purposes.</div>
        </div>
      </footer>
    </div>
  );
}
