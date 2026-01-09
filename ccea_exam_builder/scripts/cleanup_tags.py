import sqlite3
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_FILE = os.path.join(BASE_DIR, "quiz_app.db")

def cleanup_tags():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    
    print("Removing 'Network Security' tags...")
    c.execute("DELETE FROM page_tags WHERE topic = 'Network Security'")
    deleted = c.rowcount
    print(f"Deleted {deleted} tags.")
    
    conn.commit()
    conn.close()

if __name__ == "__main__":
    cleanup_tags()
