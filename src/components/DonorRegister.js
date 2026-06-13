import React, { useState } from 'react';
import './DonorRegister.css';
import { BLOOD_TYPES } from '../data';

export default function DonorRegister() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', bloodType: '', age: '', city: '',
    lastDonated: '', notifications: true, available: true,
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.email.trim() || !form.email.includes('@')) e.email = 'Valid email required';
    if (!form.bloodType) e.bloodType = 'Select your blood type';
    if (!form.age || form.age < 18 || form.age > 65) e.age = 'Age must be between 18 and 65';
    if (!form.city.trim()) e.city = 'City is required';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  }

  function update(field, val) {
    setForm(f => ({ ...f, [field]: val }));
    setErrors(e => ({ ...e, [field]: undefined }));
  }

  if (submitted) {
    return (
      <div className="register-page">
        <div className="register-inner">
          <div className="success-card">
            <div className="success-icon">🩸</div>
            <h2 className="success-title">You're registered, {form.name.split(' ')[0]}!</h2>
            <p className="success-sub">
              Thank you for registering as a <strong>{form.bloodType}</strong> donor in {form.city}.
              You'll receive alerts when your blood type is urgently needed nearby.
            </p>
            <div className="success-info">
              <div className="info-row-reg"><span>📱 Phone</span><span>{form.phone}</span></div>
              <div className="info-row-reg"><span>📧 Email</span><span>{form.email}</span></div>
              <div className="info-row-reg"><span>🩸 Blood type</span><span>{form.bloodType}</span></div>
              <div className="info-row-reg"><span>📍 Location</span><span>{form.city}</span></div>
              <div className="info-row-reg"><span>🔔 Notifications</span><span>{form.notifications ? 'Enabled' : 'Disabled'}</span></div>
            </div>
            <button className="register-btn" onClick={() => { setSubmitted(false); setForm({ name:'',phone:'',email:'',bloodType:'',age:'',city:'',lastDonated:'',notifications:true,available:true }); }}>
              Register another donor
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      <div className="register-inner">
        <div className="register-hero">
          <h1 className="register-heading">Become a donor</h1>
          <p className="register-sub">Register to receive emergency alerts when your blood type is critically needed near you. You can save up to 3 lives per donation.</p>
        </div>

        <div className="register-layout">
          <form className="register-form" onSubmit={handleSubmit} noValidate>

            <div className="form-section">
              <div className="form-section-title">Personal details</div>
              <div className="form-row">
                <div className="form-group">
                  <label>Full name *</label>
                  <input
                    type="text" placeholder="Jane Smith"
                    value={form.name} onChange={e => update('name', e.target.value)}
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="err-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>Age *</label>
                  <input
                    type="number" placeholder="25" min="18" max="65"
                    value={form.age} onChange={e => update('age', e.target.value)}
                    className={errors.age ? 'error' : ''}
                  />
                  {errors.age && <span className="err-msg">{errors.age}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone number *</label>
                  <input
                    type="tel" placeholder="(555) 000-0000"
                    value={form.phone} onChange={e => update('phone', e.target.value)}
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <span className="err-msg">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email" placeholder="jane@email.com"
                    value={form.email} onChange={e => update('email', e.target.value)}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="err-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>City / location *</label>
                <input
                  type="text" placeholder="Dayton, OH"
                  value={form.city} onChange={e => update('city', e.target.value)}
                  className={errors.city ? 'error' : ''}
                />
                {errors.city && <span className="err-msg">{errors.city}</span>}
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-title">Blood information</div>

              <div className="form-group">
                <label>Your blood type *</label>
                {errors.bloodType && <span className="err-msg">{errors.bloodType}</span>}
                <div className="blood-select-grid">
                  {BLOOD_TYPES.map(bt => (
                    <button
                      key={bt} type="button"
                      className={`blood-sel-btn ${form.bloodType === bt ? 'selected' : ''}`}
                      onClick={() => update('bloodType', bt)}
                    >
                      {bt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Last donation date (optional)</label>
                <input
                  type="date"
                  value={form.lastDonated}
                  onChange={e => update('lastDonated', e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-title">Preferences</div>
              <div className="toggle-group">
                <label className="toggle-label">
                  <span>🔔 Send me emergency alerts via SMS</span>
                  <input type="checkbox" checked={form.notifications} onChange={e => update('notifications', e.target.checked)} />
                  <span className="toggle-track"><span className="toggle-thumb" /></span>
                </label>
                <label className="toggle-label">
                  <span>✅ I'm currently available to donate</span>
                  <input type="checkbox" checked={form.available} onChange={e => update('available', e.target.checked)} />
                  <span className="toggle-track"><span className="toggle-thumb" /></span>
                </label>
              </div>
            </div>

            <button type="submit" className="register-btn">
              💉 Register as a donor
            </button>
          </form>

          <div className="register-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-icon">❤️</div>
              <h3>Why donate?</h3>
              <ul>
                <li>One donation can save up to 3 lives</li>
                <li>Blood is needed every 2 seconds</li>
                <li>Only 37% of people are eligible to donate</li>
                <li>O- is accepted by all blood types</li>
                <li>Platelets last only 5 days after donation</li>
              </ul>
            </div>
            <div className="sidebar-card sidebar-card-red">
              <div className="sidebar-icon">🚨</div>
              <h3>Eligibility basics</h3>
              <ul>
                <li>Age 18–65</li>
                <li>Weight ≥ 110 lbs</li>
                <li>In good general health</li>
                <li>No recent illness or surgery</li>
                <li>Wait 56 days between whole blood donations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
