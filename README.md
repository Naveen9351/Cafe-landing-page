# 🚀 DINEVIQ — Official Landing Page & Marketing Website

This repository contains the standalone, high-performance Landing Page and Marketing Platform for **DINEVIQ** (Restaurant & Cafe Operating System).

---

## 📌 Architecture Overview

- **Landing Page Repo (This Repo):** Runs independently on **Port 3001** (`http://localhost:3001`).
- **Main App Repo (`Cafe-Application-FE`):** Runs the core POS, Kitchen Ops, Table Management & Admin Portal on **Port 3000** (`http://localhost:3000`).
- **Connection:** All "Restaurant Login", "Open POS", and "Get Started" buttons link directly to the Main App (`REACT_APP_MAIN_APP_URL/login`).

---

## 🛠️ Quick Start for Developers

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm start
```
The landing page will automatically open on **`http://localhost:3001`**.

---

## ⚙️ Environment Configuration (`.env`)

| Variable | Default (Local) | Production Example | Description |
|---|---|---|---|
| `PORT` | `3001` | - | Local dev server port |
| `REACT_APP_MAIN_APP_URL` | `http://localhost:3000` | `https://app.dineviq.com` | Base URL of the Main App (where Login/Dashboard buttons point) |
| `REACT_APP_API_URL` | `http://localhost:5000/api` | `https://api.dineviq.com/api` | Backend API for demo bookings and contact leads |

---

## 📁 Key Directories & Pages

- `src/components/LandingPage.js` — Main home landing page with Hero, Live Interactive Previews, Benefits, and CTAs.
- `src/components/PricingPage.js` — Subscription tiers, add-on pricing calculator.
- `src/components/BookDemoPage.js` — Interactive calendar/time walkthrough booking.
- `src/components/FeaturePages.js` — Deep-dive pages for POS Billing, KDS, Inventory, CRM, and AI Copilot.
- `src/components/InfoPages.js` — About Us, Careers, Press Kit, Contact.
- `src/components/layout/Navbar.js` & `Footer.js` — Header navigation and footer branding.
- `src/components/interactive/` — Lead capture modal, live KDS simulator.

---

## 🌐 Production Deployment

This project can be deployed independently in 1-click on **Vercel**, **Netlify**, or **Cloudflare Pages**:
- **Root Domain:** e.g., `https://www.dineviq.com`
- Set Environment Variable in Vercel/Netlify:
  `REACT_APP_MAIN_APP_URL = https://app.dineviq.com` (or your main app domain).
