from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from openpyxl import Workbook
from app.database import SessionLocal
from app.models.vehicle import Vehicle

router = APIRouter()


@router.get("/vehicles")
def get_vehicles():
    db = SessionLocal()
    try:
        data = db.query(Vehicle).all()
        return [
            {
                "id": item.id,
                "vehicle_type": item.vehicle_type,
                "speed": item.speed
            }
            for item in data
        ]
    finally:
        db.close()


@router.get("/latest")
def get_latest_vehicle():
    db = SessionLocal()
    try:
        data = db.query(Vehicle).order_by(Vehicle.id.desc()).first()
        if not data:
            raise HTTPException(status_code=404, detail="No vehicles found")
        return {
            "id": data.id,
            "vehicle_type": data.vehicle_type,
            "speed": data.speed
        }
    finally:
        db.close()


@router.get("/overspeed")
def get_overspeed():
    db = SessionLocal()
    try:
        data = db.query(Vehicle).filter(Vehicle.speed > 20).all()
        return [
            {
                "id": item.id,
                "vehicle_type": item.vehicle_type,
                "speed": item.speed,
                "status": "OVERSPEED"
            }
            for item in data
        ]
    finally:
        db.close()


@router.get("/export")
def export_excel():
    db = SessionLocal()
    try:
        vehicles = db.query(Vehicle).all()

        wb = Workbook()
        ws = wb.active
        ws.title = "Vehicles"

        # Header row
        ws.append(["ID", "Vehicle Type", "Speed"])

        # Data rows
        for v in vehicles:
            ws.append([v.id, v.vehicle_type, v.speed])

        file_name = "vehicles.xlsx"
        wb.save(file_name)

    finally:
        db.close()

    return FileResponse(
        file_name,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        filename=file_name
    )


@router.get("/vehicle/{vehicle_id}")
def get_vehicle(vehicle_id: int):
    db = SessionLocal()
    try:
        vehicle = db.query(Vehicle).filter(Vehicle.id == vehicle_id).first()
    finally:
        db.close()

    if vehicle is None:
        raise HTTPException(status_code=404, detail="Vehicle Not Found")

    return {
        "id": vehicle.id,
        "vehicle_type": vehicle.vehicle_type,
        "speed": vehicle.speed
    }


@router.get("/recent")
def get_recent(limit: int = 10):
    db = SessionLocal()
    try:
        vehicles = db.query(Vehicle).order_by(Vehicle.id.desc()).limit(limit).all()
        vehicles.reverse()
        return [
            {
                "id": item.id,
                "vehicle_type": item.vehicle_type,
                "speed": item.speed
            }
            for item in vehicles
        ]
    finally:
        db.close()

