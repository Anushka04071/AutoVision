# AutoVision — AI Traffic Surveillance & Speed Monitoring

AutoVision is an AI-powered traffic monitoring system that detects vehicles from a live camera feed, tracks their movement, estimates their speed, and alerts you when a vehicle crosses the speed limit.

It comes with a **FastAPI + YOLOv8** backend for real-time video processing and a **Next.js** dashboard for viewing live stats, speed alerts, charts, and detection logs.

---

## Key Features

- **Live Vehicle Detection:** Uses **YOLOv8** (`yolov8n.pt`) to detect cars, motorcycles, buses, and trucks from a camera feed.
- **Vehicle Tracking:** Tracks each vehicle across frames using **DeepSORT** (`deep-sort-realtime`) with a unique track ID.
- **Speed Estimation & Overspeed Alerts:** Estimates vehicle speed in km/h and marks vehicles above the speed limit (`20 km/h` by default) as overspeeding.
- **Live Video Stream:** Streams annotated camera video (bounding boxes, vehicle labels, and speeds) to the dashboard.
- **Interactive Web Dashboard:** Modern Next.js frontend with live stats cards, speed gauge, overspeed alerts panel, traffic and vehicle-type charts, and a detection log table.
- **Database Support:** Saves detection records to **PostgreSQL** and automatically falls back to **SQLite** if PostgreSQL is not running.
- **Excel Export:** Download recorded vehicle data as an `.xlsx` spreadsheet via `/export`.
- **Desktop App Mode:** Can also run inside a standalone desktop window using **PyWebView** (`desktop.py`).

---

## Tech Stack

- **Backend:** Python, FastAPI, Uvicorn, SQLAlchemy, OpenCV, Ultralytics YOLOv8, DeepSORT, OpenPyXL, PyWebView
- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS, Recharts, Framer Motion, Three.js
- **Database:** PostgreSQL (with automatic SQLite fallback)

---

## Project Structure

```text
AutoVision/
├── backend/
│   ├── app/
│   │   ├── models/          # SQLAlchemy Vehicle model
│   │   ├── routes/          # Vehicle & Excel export API routes
│   │   ├── utils/           # YOLOv8 detector, DeepSORT tracker, speed calculator
│   │   ├── templates/       # Built-in HTML dashboard template
│   │   ├── database.py      # PostgreSQL + SQLite fallback setup
│   │   └── main.py          # FastAPI app, stats, alerts, and MJPEG stream
│   ├── desktop.py           # Desktop window launcher (PyWebView)
│   ├── run.py               # Backend server launcher
│   ├── requirements.txt     # Python dependencies
│   └── .env.example         # Example environment variables
├── frontend/
│   ├── app/                 # Next.js App Router pages and layout
│   ├── components/          # Dashboard UI components (charts, gauge, live feed, table)
│   ├── lib/                 # API client helpers
│   └── package.json         # Frontend dependencies
└── README.md
```

---

## Getting Started

### 1. Backend Setup

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file inside `backend/` using `.env.example`:

```bash
copy .env.example .env
```

Run the backend server:

```bash
python run.py
```

The FastAPI server starts at `http://127.0.0.1:8000` (built-in HTML dashboard at `http://127.0.0.1:8000/dashboard`).

> **Optional Desktop Mode:** Run `python desktop.py` inside `backend/` to open the dashboard in a native desktop window.

---

### 2. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser to view the Next.js dashboard.

---

## Main API Endpoints

| Endpoint | Description |
| --- | --- |
| `GET /` | Health check (`AutoVision Running`) |
| `GET /stats` | Total vehicles, average speed, overspeed count, active tracks |
| `GET /dashboard-data` | Current vehicle speed, limit status, and recent overspeed alerts |
| `GET /detections` | Latest 20 vehicle detections with status |
| `GET /vehicles` | List all recorded vehicles |
| `GET /overspeed` | List overspeeding vehicles |
| `GET /video_feed` | Live MJPEG video stream with bounding boxes |
| `GET /export` | Export all recorded vehicles as `vehicles.xlsx` |
