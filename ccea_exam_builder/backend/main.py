
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import json
import os
import sqlite3
import uuid
from datetime import datetime
from typing import List, Dict, Any
from models import UserLogin, User, AttemptSubmission, Attempt, TOPICS, PageTag

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
METADATA_FILE = os.path.join(ASSETS_DIR, "metadata.json")
DB_FILE = os.path.join(BASE_DIR, "quiz_app.db")

# Mount assets directory to serve images
app.mount("/assets", StaticFiles(directory=ASSETS_DIR), name="assets")

def get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT,
        pin TEXT,
        created_at TEXT
    )''')
    c.execute('''CREATE TABLE IF NOT EXISTS attempts (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        quiz_id TEXT,
        answers_json TEXT,
        timestamp TEXT,
        FOREIGN KEY(user_id) REFERENCES users(id)
    )''')
    c.execute('''CREATE TABLE IF NOT EXISTS page_tags (
        page_id TEXT,
        topic TEXT,
        PRIMARY KEY (page_id, topic)
    )''')
    conn.commit()
    conn.close()

init_db()

def load_metadata():
    if not os.path.exists(METADATA_FILE):
        return {}
    with open(METADATA_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

@app.get("/")
def read_root():
    return {"message": "GCSE Quiz API is running"}

@app.get("/topics")
def get_topics():
    return TOPICS

@app.get("/quizzes")
def get_quizzes(topic: str = None):
    """List all available quizzes."""
    data = load_metadata()
    quizzes = []
    
    # Pre-fetch tags if topic is specified
    tagged_pages = set()
    if topic:
        conn = get_db()
        c = conn.cursor()
        c.execute("SELECT page_id FROM page_tags WHERE topic = ?", (topic,))
        rows = c.fetchall()
        tagged_pages = {row['page_id'] for row in rows}

    for quiz_id, content in data.items():
        info = content["info"]
        
        # If filtering by topic, check if this quiz has any pages with that topic
        # OR if we are in "Tagging Mode" (topic=null), return everything.
        # But wait, identifying if a quiz has specific pages is tricky without filtering the pages themselves.
        # For now, if a topic is selected, we might want to return a "Filtered Quiz" object which only contains relevant pages?
        # That might break the frontend which expects full quizzes.
        # Let's keep returning full quizzes for now, but maybe add a flag "has_topic".
        # Better yet: The frontend asks for a quiz, and we filter pages THERE or here.
        # Let's leave quiz listing as is, but maybe prioritize? 
        
        # If tagged_pages exists, we could check if any page in this quiz is in tagged_pages.
        # `quiz_id` itself isn't the page_id prefix exactly in all cases?
        # In `process_pdfs.py`, `pdf_id` is the item_id. 
        # Page ID constructed in `convert_pdf_to_images` isn't explicitly saved in metadata distinct from file path?
        # Actually `convert_pdf_to_images` makes `metadata_entries`.
        # We need to ensure we can match `page_id` used in `page_tags` to pages in `metadata.json`.
        # In process_pdfs key `pdf_id` is used.
        # Let's assume page_id = "{pdf_id}_page_{page_number}".
        
        quizzes.append({
            "id": quiz_id,
            "info": info
        })
    return quizzes

@app.get("/quizzes/{quiz_id}")
def get_quiz_details(quiz_id: str, topic: str = None):
    """Get details for a specific quiz (pages), optionally filtering pages by topic."""
    data = load_metadata()
    if quiz_id not in data:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    quiz = data[quiz_id]
    
    if topic:
        conn = get_db()
        c = conn.cursor()
        # Get pages for this topic
        c.execute("SELECT page_id FROM page_tags WHERE topic = ?", (topic,))
        rows = c.fetchall()
        tagged_page_ids = {row['page_id'] for row in rows}
        
        # Filter pages
        # We need to construct the page_id for each page to check.
        # See process_pdfs.py: "pdf_id": item_id is in each page entry.
        # And we assume we'll use `{pdf_id}_page_{page_number}` as unique ID.
        
        filtered_pages = []
        for page in quiz['pages']:
            # Construct ID
            p_id = f"{quiz_id}_page_{page['page_number']}"
            if p_id in tagged_page_ids:
                filtered_pages.append(page)
        
        # If we have tagged pages, only return those.
        # If no pages are tagged for this topic in this quiz, maybe return None or empty?
        # Or if the quiz itself was returned in the list, it implies it might be relevant.
        # If strict filtering:
        if filtered_pages:
           return {**quiz, "pages": filtered_pages}
        else:
           # If no strict tags found, return all? Or empty?
           # Let's return empty pages to show "No questions for this topic in this paper"
           return {**quiz, "pages": []}

    return quiz

@app.get("/tags/{quiz_id}")
def get_quiz_tags(quiz_id: str):
    """Get all tags for a specific quiz."""
    conn = get_db()
    c = conn.cursor()
    # We want all tags where page_id starts with quiz_id
    # SQL LIKE
    c.execute("SELECT page_id, topic FROM page_tags WHERE page_id LIKE ?", (f"{quiz_id}%",))
    rows = c.fetchall()
    return [{"page_id": row['page_id'], "topic": row['topic']} for row in rows]

@app.post("/tags")
def add_tag(tag: PageTag):
    conn = get_db()
    c = conn.cursor()
    # UPSERT or INSERT IGNORE?
    # Using INSERT OR IGNORE
    c.execute("INSERT OR IGNORE INTO page_tags (page_id, topic) VALUES (?, ?)", (tag.page_id, tag.topic))
    conn.commit()
    return {"status": "success", "page_id": tag.page_id, "topic": tag.topic}

@app.delete("/tags")
def remove_tag(tag: PageTag):
     conn = get_db()
     c = conn.cursor()
     c.execute("DELETE FROM page_tags WHERE page_id = ? AND topic = ?", (tag.page_id, tag.topic))
     conn.commit()
     return {"status": "deleted"}

# --- Auth ---

@app.post("/login")
def login(user_data: UserLogin):
    conn = get_db()
    c = conn.cursor()
    
    # TEACHER AUTH BACKDOOR
    if user_data.email.lower().endswith("@teacher.com") or user_data.pin == "9999":
         # Return a special teacher user or just a flag?
         # For simplicity, let's create a user but maybe client checks logic?
         # Or we return role: 'teacher'
         pass

    c.execute("SELECT * FROM users WHERE email = ?", (user_data.email,))
    row = c.fetchone()
    
    is_teacher = (user_data.pin == "9999")
    
    if row:
        if row['pin'] == user_data.pin:
             return {
                 "id": row['id'], 
                 "email": row['email'], 
                 "pin": row['pin'], 
                 "created_at": row['created_at'],
                 "role": "teacher" if is_teacher else "student"
             }
        else:
            raise HTTPException(status_code=401, detail="Invalid PIN")
    else:
        # Create new user
        user_id = str(uuid.uuid4())
        created_at = datetime.now().isoformat()
        c.execute("INSERT INTO users (id, email, pin, created_at) VALUES (?, ?, ?, ?)",
                  (user_id, user_data.email, user_data.pin, created_at))
        conn.commit()
        return {
             "id": user_id, 
             "email": user_data.email, 
             "pin": user_data.pin, 
             "created_at": created_at,
             "role": "teacher" if is_teacher else "student"
        }

@app.post("/submit_attempt")
def submit_attempt(submission: AttemptSubmission):
    conn = get_db()
    c = conn.cursor()
    
    attempt_id = str(uuid.uuid4())
    timestamp = datetime.now().isoformat()
    answers_json = json.dumps([a.dict() for a in submission.answers])
    
    c.execute("INSERT INTO attempts (id, user_id, quiz_id, answers_json, timestamp) VALUES (?, ?, ?, ?, ?)",
              (attempt_id, submission.user_id, submission.quiz_id, answers_json, timestamp))
    conn.commit()
    
    return {"status": "success", "attempt_id": attempt_id}

@app.get("/history/{user_id}")
def get_history(user_id: str):
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT * FROM attempts WHERE user_id = ? ORDER BY timestamp DESC", (user_id,))
    rows = c.fetchall()
    
    history = []
    for row in rows:
        history.append({
            "id": row['id'],
            "quiz_id": row['quiz_id'],
            "timestamp": row['timestamp'],
            "answers_count": len(json.loads(row['answers_json']))
        })
    return history

# --- Teacher Endpoints ---

@app.get("/students")
def get_students():
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT id, email, created_at FROM users")
    rows = c.fetchall()
    return [{"id": r['id'], "email": r['email'], "created_at": r['created_at']} for r in rows]

# We can reuse get_history/{user_id} for teacher viewing student history

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
