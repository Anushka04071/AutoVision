import os
import sys
import time
import cv2
from ultralytics import YOLO

from app.database import SessionLocal
from app.models.vehicle import Vehicle
from app.utils.tracker import track_objects
from app.utils.speed import calculate_speed
from app.utils.memory import can_save

output_frame = None


def get_resource_path(relative_path):
    if getattr(sys, 'frozen', False):
        base_path = sys._MEIPASS
    else:
        base_path = os.path.dirname(
            os.path.dirname(
                os.path.dirname(
                    os.path.abspath(__file__)
                )
            )
        )
    return os.path.join(base_path, relative_path)


print("Loading YOLO...")

model = YOLO(get_resource_path("yolov8n.pt"))

VEHICLE_CLASSES = [2, 3, 5, 7]

CLASS_NAMES = {
    2: "car",
    3: "motorcycle",
    5: "bus",
    7: "truck"
}


def save_vehicle(vehicle_type, speed):
    db = SessionLocal()

    try:
        vehicle = Vehicle(
            vehicle_type=vehicle_type,
            speed=int(speed)
        )

        db.add(vehicle)
        db.commit()

    except Exception as e:
        db.rollback()
        print(e)

    finally:
        db.close()


def detect_objects():
    global output_frame

    cap = cv2.VideoCapture(0)

    if not cap.isOpened():
        print("Camera not found")
        return

    print("Camera started")

    while True:

        success, frame = cap.read()

        if not success:
            continue

        results = model(frame, verbose=False)

        detections = []

        for r in results:

            for box in r.boxes:

                cls = int(box.cls[0])

                if cls not in VEHICLE_CLASSES:
                    continue

                x1, y1, x2, y2 = map(int, box.xyxy[0])

                conf = float(box.conf[0])

                w = x2 - x1
                h = y2 - y1

                detections.append(
                    ([x1, y1, w, h], conf, CLASS_NAMES[cls])
                )

        tracks = track_objects(detections, frame)

        for obj in tracks:

            track_id = obj["id"]
            bbox = obj["bbox"]
            vehicle_type = obj["class"]

            speed = calculate_speed(track_id, bbox)

            x1, y1, x2, y2 = map(int, bbox)

            color = (0, 255, 0)

            if speed > 20:
                color = (0, 0, 255)

            label = f"{vehicle_type} {speed} km/h"

            cv2.rectangle(
                frame,
                (x1, y1),
                (x2, y2),
                color,
                2
            )

            cv2.putText(
                frame,
                label,
                (x1, y1 - 10),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.7,
                color,
                2
            )

            if can_save(track_id):
                save_vehicle(vehicle_type, speed)

        output_frame = frame.copy()

        time.sleep(0.03)