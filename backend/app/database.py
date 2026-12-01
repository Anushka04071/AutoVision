import os
import sys
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv

# Ensure dotenv is loaded
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:root@localhost:5432/autovision")

try:
    if "postgresql" in DATABASE_URL:
        # Short timeout to detect connection issues quickly
        engine = create_engine(DATABASE_URL, connect_args={"connect_timeout": 2})
    else:
        engine = create_engine(DATABASE_URL)
    
    # Test connection
    with engine.connect() as conn:
        pass
    print("Database Connected (PostgreSQL)")
except Exception as e:
    print(f"PostgreSQL connection failed ({e}). Falling back to SQLite.")
    if getattr(sys, 'frozen', False):
        db_dir = os.path.dirname(sys.executable)
    else:
        db_dir = os.path.dirname(os.path.abspath(__file__))
    
    db_path = os.path.join(db_dir, "autovision.db")
    DATABASE_URL = f"sqlite:///{db_path}"
    # SQLite needs check_same_thread=False for uvicorn multithreading
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
    print(f"Database Connected (SQLite at {db_path})")

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()