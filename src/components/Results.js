import React, { useState } from 'react';
import './Results.css';
import { HOSPITALS, DONORS, COMPATIBILITY, BLOOD_TYPES } from '../data';
import HospitalCard from './HospitalCard';
import DonorCard from './DonorCard';

export default function Results({ bloodType, location }) {
  const [tab, setTab] = useState('hospitals');
  const [sortBy, setSortBy] = useState('availability');
  const [filterAvailOnly, setFilterAvailOnly] = useState(false);

  const compatible = COMPATIBILITY[bloodType]?.canReceiveFrom || [bloodType];

  const sortedHospitals = [...HOSPITALS].sort((a, b) => {
    const order = { available: 0, low: 1, unavailable: 2 };
    const aStatus = order[a.stock[bloodType]] ?? 2;
    const bStatus = order[b.stock[bloodType]] ?? 2;
    if (sortBy === 'availability') return aStatus - bStatus;
    return 0;
  }).filter(h => !filterAvailOnly || h.stock[bloodType] !== 'unavailable');

  const compatibleDonors = DONORS.filter(d => compatible.includes(d.bloodType));
  const exactDonors = DONORS.filter(d => d.bloodType === bloodType);

  const availCount = HOSPITALS.filter(h => h.stock[bloodType] === 'available').length;
  const lowCount = HOSPITALS.filter(h => h.stock[bloodType] === 'low').length;
  const donorCount = compatibleDonors.filter(d => d.available).length;

  return (
    <div className="results">
      <div className="results-inner">

        <div className="results-header">
          <div className="results-title">
            Results for <span className="blood-highlight">{bloodType}</span> near {location}
          </div>
          <div className="compatibility-note">
            Compatible donors: {compatible.join(', ')}
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-box stat-green">
            <div className="stat-num">{availCount}</div>
            <div className="stat-lbl">Hospitals with stock</div>
          </div>
          <div className="stat-box stat-amber">
            <div className="stat-num">{lowCount}</div>
            <div className="stat-lbl">Low stock</div>
          </div>
          <div className="stat-box stat-blue">
            <div className="stat-num">{donorCount}</div>
            <div className="stat-lbl">Available donors</div>
          </div>
          <div className="stat-box stat-red">
            <div className="stat-num">{exactDonors.length}</div>
            <div className="stat-lbl">Exact type donors</div>
          </div>
        </div>

        {availCount === 0 && (
          <div className="urgent-alert">
            ⚠️ No hospitals currently have <strong>{bloodType}</strong> in stock.
            Activate SOS to alert all nearby donors, or call your regional blood bank immediately.
          </div>
        )}

        <div className="tabs">
          <button className={`tab-btn ${tab === 'hospitals' ? 'active' : ''}`} onClick={() => setTab('hospitals')}>
            🏥 Hospitals ({HOSPITALS.length})
          </button>
          <button className={`tab-btn ${tab === 'donors' ? 'active' : ''}`} onClick={() => setTab('donors')}>
            🩸 Donors ({compatibleDonors.length})
          </button>
        </div>

        {tab === 'hospitals' && (
          <>
            <div className="toolbar">
              <label className="filter-check">
                <input type="checkbox" checked={filterAvailOnly} onChange={e => setFilterAvailOnly(e.target.checked)} />
                Available/Low only
              </label>
              <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="availability">Sort: Availability</option>
                <option value="distance">Sort: Distance</option>
              </select>
            </div>
            <div className="cards-list">
              {sortedHospitals.map(h => (
                <HospitalCard key={h.id} hospital={h} bloodType={bloodType} />
              ))}
            </div>
          </>
        )}

        {tab === 'donors' && (
          <>
            {exactDonors.length > 0 && (
              <div className="donor-section-label">Exact match — {bloodType} donors</div>
            )}
            <div className="cards-list">
              {exactDonors.map(d => (
                <DonorCard key={d.id} donor={d} isExact={true} />
              ))}
            </div>
            {compatible.filter(t => t !== bloodType).length > 0 && (
              <>
                <div className="donor-section-label" style={{marginTop: '1.5rem'}}>
                  Also compatible — {compatible.filter(t => t !== bloodType).join(', ')} donors
                </div>
                <div className="cards-list">
                  {DONORS.filter(d => compatible.includes(d.bloodType) && d.bloodType !== bloodType).map(d => (
                    <DonorCard key={d.id} donor={d} isExact={false} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
