import threading
import webbrowser
import uvicorn

def open_dashboard():
    webbrowser.open("http://127.0.0.1:8000/dashboard")

threading.Timer(2, open_dashboard).start()

uvicorn.run(
    "app.main:app",
    host="127.0.0.1",
    port=8000,
    reload=False
)