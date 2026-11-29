# AirAware AI

**PromptWars — Virtual Urban Air Quality Challenge**

AirAware AI is a full-stack environmental intelligence platform designed to help urban households understand local air quality, plan safer outdoor and indoor activities, and build cleaner daily habits.

This repository currently contains **Task 1: Project Foundation**:
- Modular **React + Vite + TypeScript + Tailwind CSS** frontend with a responsive dark-green environmental dashboard
- Modular **Python + FastAPI** backend with a working `GET /health` endpoint
- Live frontend-to-backend health connection with loading, connected, and error/retry states
- Automated tests for both backend (`pytest`) and frontend (`vitest`)

> **Note:** External services (`Gemini API`, `Open-Meteo Air Quality API`, `OpenAQ`, and `Firebase Firestore`) are intentionally **not connected yet** in Task 1. No fake live AQI numbers or simulated API responses are used anywhere in the app.

---

## Project Structure

```text
AirAware-AI/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── requirements.txt
│   ├── app/
│   │   ├── main.py                # FastAPI app + CORS setup
│   │   ├── core/
│   │   │   └── config.py          # Environment settings
│   │   ├── schemas/
│   │   │   └── health.py          # Pydantic response model
│   │   └── api/
│   │       └── routes/
│   │           └── health.py      # GET /health route
│   └── tests/
│       └── test_health.py         # Automated backend tests
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx                # App layout + state orchestration
        ├── index.css              # Tailwind CSS + dark green theme
        ├── config/
        │   ├── api.ts             # Backend URL configuration
        │   └── navigation.ts      # 7 workspace modules + planned APIs
        ├── services/
        │   └── healthService.ts   # Typed GET /health fetch helper
        ├── hooks/
        │   └── useBackendHealth.ts # Loading, error, connected, retry hook
        ├── components/
        │   ├── layout/            # Sidebar & Header
        │   └── status/            # BackendStatusCard
        └── pages/
            ├── DashboardPage.tsx
            └── ModulePlaceholderPage.tsx
```

---

## Prerequisites

Make sure you have the following installed on your computer:
- **Python 3.11+** (`python --version`)
- **Node.js 18+ / 20+ / 24+** and **npm** (`node -v`, `npm -v`)

---

## Step-by-Step Installation & Running Locally

You will run the **backend** and **frontend** in two separate terminal windows.

### 1. Set Up and Run the Backend (FastAPI)

Open a terminal inside the `backend` folder:

```powershell
cd backend
```

1. **Create a Python virtual environment** (keeps project packages isolated):
   ```powershell
   python -m venv .venv
   ```

2. **Activate the virtual environment**:
   - **Windows (PowerShell):**
     ```powershell
     .\.venv\Scripts\Activate.ps1
     ```
   - **macOS / Linux:**
     ```bash
     source .venv/bin/activate
     ```

3. **Install backend dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

4. *(Optional)* Create a `.env` file from the template if you want custom settings:
   ```powershell
   Copy-Item .env.example .env
   ```

5. **Start the FastAPI development server:**
   ```powershell
   uvicorn app.main:app --reload --port 8000
   ```

6. **Verify the backend is working:**
   Open [http://localhost:8000/health](http://localhost:8000/health) in your browser. You should see JSON similar to:
   ```json
   {
     "status": "ok",
     "service": "AirAware AI Backend",
     "version": "0.1.0",
     "environment": "development",
     "timestamp": "..."
   }
   ```
   Interactive FastAPI API docs are also available at [http://localhost:8000/docs](http://localhost:8000/docs).

---

### 2. Set Up and Run the Frontend (React + Vite)

Open a **second** terminal inside the `frontend` folder:

```powershell
cd frontend
```

1. **Install frontend packages:**
   ```powershell
   npm install
   ```

2. *(Optional)* Copy `.env.example` to `.env.local` if your backend runs on a different URL than `http://localhost:8000`:
   ```powershell
   Copy-Item .env.example .env.local
   ```

3. **Start the Vite development server:**
   ```powershell
   npm run dev
   ```

4. **Open the dashboard in your browser:**
   Visit [http://localhost:5173](http://localhost:5173).
   - You should see the dark-green **AirAware AI** dashboard.
   - The **Backend Connection Active** card should show `Connected` and display the metadata returned by `GET /health`.
   - If you stop the backend server and click **Check Health**, you should see the error state and **Retry Connection** button.

---

## Running Automated Tests

### Backend Tests (`pytest`)
From inside `backend` (with your virtual environment activated):

```powershell
pytest -v
```

### Frontend Tests (`vitest`) & Build Check
From inside `frontend`:

```powershell
npm test
npm run build
```

---

## Security Reminder
- Never commit `.env`, `.env.local`, or Firebase service account JSON files.
- Never place private API keys (such as `GEMINI_API_KEY`) inside `frontend/` or any `VITE_` environment variable, because browser code is public. Private keys belong strictly in `backend/.env`.
