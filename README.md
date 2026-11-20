<div align="center">

<!-- Animated Header Wave Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=312E81,4338CA,6366F1,A855F7&height=200&section=header&text=Eventy%20%E2%80%A2%20Event%20Platform&fontSize=40&fontAlignY=38&fontColor=ffffff&desc=Centralized%20Event%20Management%2C%20Ticketing%20%26%20Attendee%20Analytics%20Platform&descAlignY=58&descAlign=50&descSize=15&animation=twinkling" width="100%" alt="Eventy Banner" />

<!-- Animated Typing SVG -->
<p align="center">
  <a href="https://eventy.vercel.app">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=19&duration=2500&pause=1000&color=6366F1&center=true&vCenter=true&multiline=false&width=620&height=42&lines=%F0%9F%8E%AB+Multi-Tier+Ticketing+%26+Seat+Quotas;%F0%9F%97%BA%EF%B8%8F+Interactive+Leaflet+Venue+Maps;%E2%9C%89%EF%B8%8F+Automated+Nodemailer+Ticket+Dispatch;%F0%9F%93%8A+Real-Time+Revenue+Analytics+Dashboard" alt="Eventy Capabilities" />
  </a>
</p>

<!-- Tech Stack Badges -->
[![Live Application](https://img.shields.io/badge/Live%20Demo-eventy.vercel.app-4338CA?style=for-the-badge&logo=vercel&logoColor=white)](https://eventy.vercel.app)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.1-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Material UI v7](https://img.shields.io/badge/Material--UI-v7.3-007FFF?style=for-the-badge&logo=mui&logoColor=white)](https://mui.com/)
[![Leaflet Maps](https://img.shields.io/badge/Leaflet-Interactive_Maps-199900?style=for-the-badge&logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

<!-- Animated Skill Icons -->
<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,mui,nodejs,express,mongodb,leaflet,git&theme=dark" alt="Core Technologies" />
</p>

**[Explore Live Demo](https://eventy.vercel.app)** • **[System Architecture](#-system-architecture)** • **[Features](#-key-features)** • **[Local Setup](#-getting-started)**

</div>

---

## 🏛️ System Architecture

```mermaid
flowchart TD
  subgraph Client ["Client & Presentation (MUI v7 & Leaflet)"]
    direction TB
    PORTAL["Event Discovery Portal & Filter Search"]
    MAP["Interactive Leaflet Map (Geosearch & Venue Pins)"]
    CHECKOUT["Multi-Tier Ticket Reservation & Seat Quotas"]
  end

  subgraph ServiceLayer ["API & Business Domain"]
    direction TB
    AUTH["JWT Session Controller & Role-Based Guards"]
    TICKET_SVC["Quota Management Engine & Concurrency Safety"]
    MAIL_SVC["Nodemailer Ticket Confirmation & PDF Dispatch"]
  end

  subgraph Database ["Persistence Layer"]
    direction TB
    EVENTS[("Events & Venue Coordinates Collection")]
    BOOKINGS[("Bookings & Attendees Collection")]
    USERS[("Users & Admin Roles Collection")]
  end

  Client --> ServiceLayer
  ServiceLayer --> Database
```

---

## ✨ Key Features

### 🎟️ Comprehensive Event Discovery & Ticketing
- Browse cultural, tech, and entertainment events with dynamic category filtering.
- Multi-tier ticket configurations: Early Bird, General Admission, VIP, and Student Passes.
- Real-time remaining seat counters and automated sell-out triggers.

### 🗺️ Interactive Leaflet Map & Venue Geolocation
- Embedded **Leaflet & OpenStreetMap** integration.
- Pinpoint event locations with latitude/longitude coordinates, zoom controls, and custom map markers.
- Geosearch autocomplete to easily find venues and directions.

### 📊 Real-Time Administrative Analytics
- Administrative dashboard tracking ticket velocity, gross revenue, and registration demographics.
- Interactive charts visualizing ticket tier distributions.
- One-click attendee roster export (CSV / PDF).

### ✉️ Automated Email Dispatch (Nodemailer)
- Instant booking confirmation sent directly to the attendee's email.
- Contains event details, date/time, venue address, and unique ticket reservation ID.

### 🔒 Secure Authentication & Data Integrity
- Passwords hashed with **bcryptjs**.
- Protected administrative endpoints secured with **JSON Web Tokens (JWT)**.
- Input validation and sanitization using structured Mongoose schemas.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (or 20+)
- MongoDB Atlas or local MongoDB instance

### Installation
```bash
git clone https://github.com/ga5e8je99/eventy.git
cd eventy
npm install
```

### Environment Configuration
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📄 License
This project is licensed under the MIT License.
