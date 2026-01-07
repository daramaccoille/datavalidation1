
import subprocess
import time
import os
import sys
import webbrowser

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    backend_script = os.path.join(base_dir, "backend", "main.py")
    frontend_dir = os.path.join(base_dir, "frontend")

    print("[1/3] Starting Backend (FastAPI)...")
    # Using python to run the backend module directly if possible or uvicorn
    # process_pdfs.py used python, so backend should too.
    # main.py has `if __name__ == "__main__": uvicorn...` so we can run it as script
    backend_process = subprocess.Popen([sys.executable, backend_script], cwd=base_dir)

    print("[2/3] Starting Frontend (Vite)...")
    # npm run dev
    frontend_process = subprocess.Popen(["npm", "run", "dev"], cwd=frontend_dir, shell=True)

    print("[3/3] Waiting for services to start...")
    time.sleep(5)
    
    url = "http://localhost:5173"
    print(f"Opening {url} ...")
    webbrowser.open(url)

    print("\nPress Ctrl+C to stop both servers.")
    try:
        backend_process.wait()
        frontend_process.wait()
    except KeyboardInterrupt:
        print("\nStopping services...")
        backend_process.terminate()
        frontend_process.terminate()
        print("Done.")

if __name__ == "__main__":
    main()
