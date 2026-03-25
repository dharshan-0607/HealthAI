# HealthAI - Modern Health Platform

A deployable full-stack HealthTech web application built with React, Tailwind CSS, Vite, and Flask.

## Quick Start (Local Development)

### Frontend (React + Vite)
1. `cd frontend`
2. `npm install`
3. `npm run dev`
4. Open the displayed local address (e.g. `http://localhost:5173`)

### Backend (Flask API)
1. `cd backend`
2. `pip install -r requirements.txt`
3. `python app.py`
4. Ensure the server is running on `http://localhost:5000`

---

## Deployment Instructions

### 1. Deploy Frontend (Vercel)
1. Push this entire repository to GitHub.
2. Log into [Vercel](https://vercel.com).
3. Click **Add New Project** and import the GitHub repository.
4. Set the **Framework Preset** to `Vite`.
5. Set the **Root Directory** to `frontend`.
6. Click **Deploy**.

### 2. Deploy Backend (Render)
1. Log into [Render](https://render.com).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository.
4. Set the **Root Directory** to `backend`.
5. Set the environment to **Python 3**.
6. Build Command: `pip install -r requirements.txt && python train_model.py`
7. Start Command: `gunicorn app:app` 
8. Click **Create Web Service**.

> **Important**: Once the backend is deployed on Render, update the `fetch` URL in `frontend/src/pages/Analysis.jsx` from `http://localhost:5000/api/analyze` to your new Render URL.
