import React, { useEffect, useRef } from 'react';
import './MapView.css';
import { HOSPITALS, DONORS } from '../data';

export default function MapView({ selectedBlood }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (mapInstanceRef.current) return;

    const L = window.L;
    if (!L) return;

    const map = L.map(mapRef.current, {
      center: [39.7589, -84.1916],
      zoom: 12,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    const statusColor = { available: '#27ae60', low: '#e67e22', unavailable: '#95a5a6' };

    HOSPITALS.forEach(h => {
      const status = selectedBlood ? (h.stock[selectedBlood] || 'unavailable') : 'available';
      const color = statusColor[status];

      const icon = L.divIcon({
        className: '',
        html: `<div style="
          background:${color};
          color:#fff;
          border-radius:10px;
          padding:5px 9px;
          font-size:12px;
          font-weight:700;
          white-space:nowrap;
          box-shadow:0 2px 8px rgba(0,0,0,0.25);
          border:2px solid #fff;
          font-family:sans-serif;
        ">🏥 ${h.name.split(' ').slice(0,2).join(' ')}</div>`,
        iconAnchor: [0, 0],
      });

      const popup = `
        <div style="font-family:sans-serif;min-width:180px;">
          <strong style="font-size:14px;">${h.name}</strong><br/>
          <span style="font-size:12px;color:#666;">${h.address}</span><br/>
          <span style="margin-top:6px;display:inline-block;padding:3px 8px;background:${color};color:#fff;border-radius:4px;font-size:12px;font-weight:600;">
            ${selectedBlood ? selectedBlood + ' — ' + status : 'View details'}
          </span><br/>
          <a href="tel:${h.phone}" style="font-size:12px;color:#c0392b;margin-top:6px;display:block;">📞 ${h.phone}</a>
        </div>
      `;

      L.marker([h.lat, h.lng], { icon }).addTo(map).bindPopup(popup);
    });

    DONORS.forEach(d => {
      const isMatch = !selectedBlood || d.bloodType === selectedBlood;
      if (!isMatch) return;

      const icon = L.divIcon({
        className: '',
        html: `<div style="
          width:32px;height:32px;
          background:${d.available ? '#c0392b' : '#95a5a6'};
          color:#fff;
          border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          font-size:11px;font-weight:700;
          border:2px solid #fff;
          box-shadow:0 2px 6px rgba(0,0,0,0.2);
          font-family:sans-serif;
        ">${d.bloodType}</div>`,
        iconAnchor: [16, 16],
      });

      const popup = `
        <div style="font-family:sans-serif;">
          <strong>${d.name}</strong> (${d.bloodType})<br/>
          <span style="font-size:12px;color:#666;">${d.distMi} mi away · ${d.donations} donations</span><br/>
          <span style="font-size:12px;color:${d.available ? '#27ae60' : '#e67e22'};">
            ${d.available ? '✅ Available' : '⚠️ Busy'}
          </span>
        </div>
      `;

      L.marker([d.lat, d.lng], { icon }).addTo(map).bindPopup(popup);
    });

    const legend = L.control({ position: 'bottomright' });
    legend.onAdd = () => {
      const div = L.DomUtil.create('div');
      div.innerHTML = `
        <div style="background:#fff;padding:10px 14px;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,0.15);font-family:sans-serif;font-size:12px;">
          <div style="font-weight:700;margin-bottom:6px;">Legend</div>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><div style="width:12px;height:12px;border-radius:50%;background:#27ae60;"></div> Available</div>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><div style="width:12px;height:12px;border-radius:50%;background:#e67e22;"></div> Low stock</div>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><div style="width:12px;height:12px;border-radius:50%;background:#95a5a6;"></div> Unavailable</div>
          <div style="display:flex;align-items:center;gap:6px;"><div style="width:12px;height:12px;border-radius:50%;background:#c0392b;"></div> 🩸 Donor</div>
        </div>
      `;
      return div;
    };
    legend.addTo(map);

    mapInstanceRef.current = map;
  }, [selectedBlood]);

  return (
    <div className="map-view">
      <div className="map-header">
        <div className="map-title">
          🗺 Live map
          {selectedBlood && <span className="map-blood-tag">{selectedBlood}</span>}
        </div>
        <div className="map-hint">Click markers for details · Green = available · Orange = low stock · Red dots = donors</div>
      </div>
      <div ref={mapRef} className="map-container" />
    </div>
  );
}
