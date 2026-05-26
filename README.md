# 🌿 AgroShield360 — AI-Powered Climate-Smart Agricultural Platform

> Detect crop diseases, access weather intelligence, monitor farm analytics, and connect with agrovets — all from your phone.

---

## 🗂️ Project Structure

```
agroshield360/
├── frontend/          # React + Vite + TypeScript (deploy to Vercel)
└── backend/           # Node.js + Express (deploy to Render)
```

---

## 🚀 Quick Start

### 1. Clone and install

```bash
# Frontend
cd frontend
npm install
cp .env.example .env        # Fill in your Firebase keys
npm run dev                 # http://localhost:5173

# Backend
cd backend
npm install
cp .env.example .env        # Fill in your API keys
npm run dev                 # http://localhost:3001
```

---

## 🔧 Environment Variables

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_API_KEY` | Firebase Web API Key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase Messaging Sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase App ID |
| `VITE_API_URL` | Backend API URL (e.g. `https://agroshield360-api.onrender.com/api`) |

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `OPENROUTER_API_KEY` | OpenRouter API Key from https://openrouter.ai |
| `OPENROUTER_MODEL` | Vision model: `nvidia/nemotron-nano-12b-v2-vl:free` |
| `OPENROUTER_MODEL_TEXT` | Text model: `arcee-ai/trinity-large-preview:free` |
| `FIREBASE_PROJECT_ID` | Firebase Project ID |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Firebase Admin SDK JSON (single-line) |
| `OPENWEATHER_API_KEY` | OpenWeatherMap key (optional — falls back to mock) |
| `ALLOWED_ORIGINS` | Comma-separated allowed origins |

---

## ☁️ Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build
# Push to GitHub and connect repo to Vercel
# Set all VITE_* environment variables in Vercel dashboard
```

### Backend → Render

1. Push `backend/` to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add all env variables from `render.yaml`

---

## 🔥 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Google + Email/Password
4. Enable **Firestore Database** (start in test mode, then add rules)
5. Create a **Web App** → copy keys to `frontend/.env`
6. Generate a **Service Account** key → copy JSON to `backend/.env`

### Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /scans/{scanId} {
      allow read, write: if request.auth != null
        && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null
        && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

---

## 🌟 Features

| Feature | Status |
|---------|--------|
| 🔐 Firebase Auth (Google + Email) | ✅ |
| 🌿 AI Crop Disease Detection | ✅ |
| 📊 Farm Analytics Dashboard | ✅ |
| 🌦️ Weather Intelligence | ✅ |
| 📍 Agrovet Locator | ✅ |
| 🔔 Real-time Scan History | ✅ |
| 🤖 AI Recommendations (OpenRouter) | ✅ |
| 📱 Mobile Responsive | ✅ |
| ⚡ Code Splitting & Lazy Loading | ✅ |
| 🔒 Secure API (token-verified) | ✅ |

---

## 🏗️ Architecture

```
Frontend (Vercel)
├── React + Vite + TypeScript
├── Tailwind CSS (CSS variables design system)
├── Framer Motion (animations)
├── Zustand (state: auth, scans, notifications)
├── TanStack Query (server state)
├── React Hook Form + Zod (form validation)
├── Firebase Client SDK (auth + real-time Firestore)
└── Axios (API calls with auth interceptor)

Backend (Render)
├── Express.js + Helmet + CORS
├── Firebase Admin SDK (token verification)
├── OpenRouter API (AI vision + text models)
├── OpenWeatherMap API (weather data)
└── Rate limiting + input validation
```

---

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with weather preview, features, CTA |
| `/auth` | Sign In / Create Account with animated tabs |
| `/dashboard` | Overview: stats, recent scans, quick actions |
| `/dashboard/detect` | AI disease detection with image upload |
| `/dashboard/history` | Searchable + filterable scan history |
| `/dashboard/analytics` | Charts: activity, health, disease distribution |
| `/dashboard/weather` | Full weather widget + farming advisories |
| `/dashboard/agrovets` | Nearby agrovet locator with map |

---

## 🎨 Design System

Colors, typography, shadows, and radii are all defined as CSS custom properties in `src/index.css`, making global theme changes a single-file update. No hardcoded hex values anywhere in components.

Key tokens:
- `--color-earth` / `--color-leaf` / `--color-sky` (primary palette)
- `--color-mist` / `--color-fog` (backgrounds)
- `--shadow-soft` / `--shadow-card` / `--shadow-float`
- `--radius-sm` through `--radius-xl`

---

## 📄 License

MIT — Built for African Agriculture 🌍
# Leag-website.
