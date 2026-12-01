from contextlib import asynccontextmanager
from threading import Thread
import time

import cv2
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from app.database import SessionLocal
from app.models.vehicle import Vehicle
from app.routes.vehicle_routes import router
from app.utils.detector import detect_objects
import app.utils.detector as detector

MAX_SPEED = 20


# -----------------------------
# Start YOLO Detector
# -----------------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    Thread(
        target=detect_objects,
        daemon=True
    ).start()

    yield


app = FastAPI(lifespan=lifespan)


# -----------------------------
# CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://192.168.29.147:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# Static Files
# -----------------------------
app.mount(
    "/static",
    StaticFiles(directory="app/static"),
    name="static",
)

templates = Jinja2Templates(directory="app/templates")


# -----------------------------
# API Routes
# -----------------------------
app.include_router(router)


@app.get("/")
def home():
    return {"message": "AutoVision Running"}


# -----------------------------
# Dashboard Stats
# -----------------------------
@app.get("/stats")
def stats():
    db = SessionLocal()

    try:
        total = db.query(Vehicle).count()

        overspeed = (
            db.query(Vehicle)
            .filter(Vehicle.speed > MAX_SPEED)
            .count()
        )

        speeds = db.query(Vehicle.speed).all()

        average = (
            sum(speed[0] for speed in speeds) / len(speeds)
            if speeds else 0
        )

        active_tracks = 1 if total > 0 else 0

    finally:
        db.close()

    return {
        "total_vehicles": total,
        "avg_speed": round(average, 2),
        "overspeed_count": overspeed,
        "active_tracks": active_tracks,
    }


# -----------------------------
# HTML Dashboard
# -----------------------------
@app.get("/dashboard")
def dashboard(request: Request):
    db = SessionLocal()

    try:
        latest = (
            db.query(Vehicle)
            .order_by(Vehicle.id.desc())
            .first()
        )

        total = db.query(Vehicle).count()

        overspeed = (
            db.query(Vehicle)
            .filter(Vehicle.speed > MAX_SPEED)
            .count()
        )

        normal = total - overspeed

        recent = (
            db.query(Vehicle)
            .order_by(Vehicle.id.desc())
            .limit(10)
            .all()
        )

        recent.reverse()

        labels = [str(v.id) for v in recent]
        speeds = [v.speed for v in recent]

    finally:
        db.close()

    if latest is None:
        latest = Vehicle(
            vehicle_type="No Vehicle",
            speed=0,
        )

    return templates.TemplateResponse(
        "dashboard.html",
        {
            "request": request,
            "vehicle": latest.vehicle_type,
            "speed": latest.speed,
            "total": total,
            "overspeed": overspeed,
            "normal": normal,
            "labels": labels,
            "speeds": speeds,
            "limit": MAX_SPEED,
        },
    )


# -----------------------------
# Live Dashboard Data
# -----------------------------
@app.get("/dashboard-data")
def dashboard_data():
    db = SessionLocal()

    try:
        latest = (
            db.query(Vehicle)
            .order_by(Vehicle.id.desc())
            .first()
        )

        overspeed = (
            db.query(Vehicle)
            .filter(Vehicle.speed > MAX_SPEED)
            .count()
        )

        alerts = (
            db.query(Vehicle)
            .filter(Vehicle.speed > MAX_SPEED)
            .order_by(Vehicle.id.desc())
            .limit(5)
            .all()
        )

    finally:
        db.close()

    if latest:
        current_speed = latest.speed
        vehicle_type = latest.vehicle_type
    else:
        current_speed = 0
        vehicle_type = "None"

    return {
        "current_speed": current_speed,
        "speed_limit": MAX_SPEED,
        "status": (
            "OVER SPEED"
            if current_speed > MAX_SPEED
            else "WITHIN LIMIT"
        ),
        "vehicle": vehicle_type,
        "overspeed_count": overspeed,
        "recent_alerts": [
            {
                "id": vehicle.id,
                "vehicle": vehicle.vehicle_type,
                "speed": vehicle.speed,
            }
            for vehicle in alerts
        ],
    }


# -----------------------------
# Detection Log API
# -----------------------------
@app.get("/detections")
def detections():
    db = SessionLocal()

    try:
        rows = (
            db.query(Vehicle)
            .order_by(Vehicle.id.desc())
            .limit(20)
            .all()
        )

    finally:
        db.close()

    return [
        {
            "id": row.id,
            "track": row.id,
            "vehicle": row.vehicle_type,
            "speed": row.speed,
            "status": (
                "OVERSPEED"
                if row.speed > MAX_SPEED
                else "NORMAL"
            ),
        }
        for row in rows
    ]


# -----------------------------
# Live Video Stream
# -----------------------------
def generate():
    while True:

        if detector.output_frame is None:
            time.sleep(0.03)
            continue

        success, buffer = cv2.imencode(
            ".jpg",
            detector.output_frame,
        )

        if not success:
            continue

        frame = buffer.tobytes()

        yield (
            b"--frame\r\n"
            b"Content-Type: image/jpeg\r\n\r\n"
            + frame
            + b"\r\n"
        )

        time.sleep(0.03)


@app.get("/video_feed")
def video_feed():
    return StreamingResponse(
        generate(),
        media_type="multipart/x-mixed-replace; boundary=frame",
    )