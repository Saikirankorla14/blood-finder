# 🩸 BloodLink — Blood Availability Finder

A React web app to find blood availability at nearby hospitals and connect with registered blood donors in an emergency.

## Features

- **🔍 Smart search** — Search by blood type and location with live results
- **🏥 Hospital cards** — See real-time stock levels (Available / Low / Unavailable) for all blood types, with phone and directions
- **🩸 Donor listings** — Browse registered donors by blood type with compatibility matching
- **🗺 Interactive map** — Leaflet map showing all hospitals and donors with color-coded markers
- **🚨 SOS emergency mode** — One-click SOS that alerts all nearby available donors with a live timer
- **💉 Donor registration** — Full form to register as a donor with notification preferences
- **📱 Responsive** — Works on mobile, tablet, and desktop

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Install & run

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

### Build for production

```bash
npm run build
```

## Project structure

```
src/
├── App.js                    # Root component & routing
├── data.js                   # Mock hospitals, donors, blood compatibility
├── components/
│   ├── Header.js             # Navigation & SOS button
│   ├── SearchPanel.js        # Blood type selector & location input
│   ├── Results.js            # Hospital & donor results tabs
│   ├── HospitalCard.js       # Individual hospital card
│   ├── DonorCard.js          # Individual donor card
│   ├── MapView.js            # Leaflet map view
│   ├── DonorRegister.js      # Donor registration form
│   └── SOSBanner.js          # Emergency SOS banner
```

## Connecting to a real backend

Replace the mock data in `src/data.js` with API calls:

- **Hospitals**: Connect to a hospital blood bank API or a national registry
- **Donors**: Use a backend database with geolocation queries (e.g. PostGIS)
- **SOS**: Integrate Twilio SMS or Firebase Cloud Messaging for real push alerts
- **Location**: Use `navigator.geolocation` for auto-detection

## In a real emergency

**Always call 911 first.** Contact your local Red Cross or blood bank:
- American Red Cross: 1-800-RED-CROSS
- AABB Blood Bank Locator: aabb.org

---

Built with React + Leaflet. Map data © OpenStreetMap contributors.
