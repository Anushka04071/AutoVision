import threading
import time
import webview
import uvicorn
import os
import sys

from app.database import engine, Base
from app.main import app


# create database tables
Base.metadata.create_all(bind=engine)


# start FastAPI server
def start_server():
    uvicorn.run(
        app,
        host="127.0.0.1",
        port=8000,
        log_level="warning"
    )


# start backend in background thread
server = threading.Thread(
    target=start_server,
    daemon=True
)
server.start()


# wait for server startup
time.sleep(3)


# open desktop app window
webview.create_window(
    title="AutoVision AI",
    url="http://127.0.0.1:8000/dashboard",
    width=1400,
    height=900,
    resizable=True
)


webview.start()