import http.server
import socketserver
import webbrowser
import threading
import os
import time

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def start_server():
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"Serving Holi Project at http://localhost:{PORT}")
        httpd.serve_forever()

if __name__ == "__main__":
    # Start server in a separate thread
    server_thread = threading.Thread(target=start_server, daemon=True)
    server_thread.start()

    # Wait a moment for server to initialize
    time.sleep(1)

    # Try to open in Chrome, fallback to default browser
    chrome_paths = [
        'C:/Program Files/Google/Chrome/Application/chrome.exe %s',
        'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe %s',
        'google-chrome %s'
    ]
    
    launched = False
    for path in chrome_paths:
        try:
            webbrowser.get(path).open(f"http://localhost:{PORT}")
            launched = True
            break
        except Exception:
            continue
            
    if not launched:
        print("Chrome not found at specific path, using default browser...")
        webbrowser.open(f"http://localhost:{PORT}")

    print("Holi Project launched. Press Ctrl+C to stop.")
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nStopping server...")
