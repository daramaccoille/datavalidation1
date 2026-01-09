
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import json
import os
import sqlite3
import uuid
from datetime import datetime
from typing import List, Dict, Any
from models import UserLogin, User, AttemptSubmission, Attempt, TOPICS, PageTag, Grade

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
    # Update page_tags to include note: simplified, just drop/recreate or alter if exists?
    # For MVP dev: just create if not exists, but we added a column. 
    # Let's try `ALTER TABLE` in a try block or just check columns.
    c.execute('''CREATE TABLE IF NOT EXISTS page_tags (
        page_id TEXT,
        topic TEXT,
        note TEXT,
        PRIMARY KEY (page_id, topic)
    )''')
    try:
        c.execute("ALTER TABLE page_tags ADD COLUMN note TEXT")
    except sqlite3.OperationalError:
        pass # Already exists
        
    c.execute('''CREATE TABLE IF NOT EXISTS grades (
        attempt_id TEXT PRIMARY KEY,
        score INTEGER,
        feedback TEXT,
        teacher_id TEXT,
        FOREIGN KEY(attempt_id) REFERENCES attempts(id)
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
        c.execute("SELECT page_id, note FROM page_tags WHERE topic = ?", (topic,))
        rows = c.fetchall()
        # Map page_id -> note
        tagged_map = {row['page_id']: row['note'] for row in rows}
        
        filtered_pages = []
        for page in quiz['pages']:
            p_id = f"{quiz_id}_page_{page['page_number']}"
            if p_id in tagged_map:
                # Add the note to the page object for frontend display
                p_copy = page.copy()
                p_copy['tag_note'] = tagged_map[p_id]
                filtered_pages.append(p_copy)
        
        if filtered_pages:
           return {**quiz, "pages": filtered_pages}
        else:
           return {**quiz, "pages": []}

    return quiz

@app.get("/topic_quiz/{topic_id}")
def get_topic_quiz(topic_id: str, lang: str = 'en'):
    """Aggregate all pages for a specific topic across all matching PDFs."""
    data = load_metadata()
    conn = get_db()
    c = conn.cursor()
    
    # 1. Get all pages tagged with this topic with notes
    c.execute("SELECT page_id, note FROM page_tags WHERE topic = ?", (topic_id,))
    rows = c.fetchall()
    
    # Map page_id -> note
    tagged_map = {row['page_id']: row['note'] for row in rows}
    
    # 2. Iterate metadata to find matching pages and collate
    collated_pages = []
    
    # Sort quizzes by year descending to order questions
    sorted_quizzes = sorted(
        data.items(), 
        key=lambda item: str(item[1]['info']['year']), 
        reverse=True
    )
    
    for quiz_id, content in sorted_quizzes:
        info = content["info"]
        
        # Filter by language
        if info.get('language') != lang:
            continue
            
        # Check pages in this quiz
        for page in content['pages']:
            p_id = f"{quiz_id}_page_{page['page_number']}"
            if p_id in tagged_map:
                # Create a page object with context info
                p_copy = page.copy()
                p_copy['tag_note'] = tagged_map[p_id]
                p_copy['context_label'] = f"{info['year']} {info['exam_board']}" # e.g. "2025 CCEA"
                p_copy['original_pdf_id'] = quiz_id # CRITICAL: For submission logic
                collated_pages.append(p_copy)
                
    if not collated_pages:
        raise HTTPException(status_code=404, detail="No questions found for this topic/language.")
        
    return {
        "id": f"collated_{topic_id}_{lang}",
        "info": {
            "id": f"collated_{topic_id}_{lang}",
            "year": "Collated",
            "exam_board": "Multiple",
            "language": lang,
            "topic": topic_id
        },
        "pages": collated_pages
    }

@app.get("/tags/{quiz_id}")
def get_quiz_tags(quiz_id: str):
    """Get all tags for a specific quiz."""
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT page_id, topic, note FROM page_tags WHERE page_id LIKE ?", (f"{quiz_id}%",))
    rows = c.fetchall()
    return [{"page_id": row['page_id'], "topic": row['topic'], "note": row['note']} for row in rows]

@app.post("/tags")
def add_tag(tag: PageTag):
    conn = get_db()
    c = conn.cursor()
    # Replace (Upsert) to handle note updates
    c.execute("INSERT OR REPLACE INTO page_tags (page_id, topic, note) VALUES (?, ?, ?)", (tag.page_id, tag.topic, tag.note))
    conn.commit()
    return {"status": "success", "page_id": tag.page_id, "topic": tag.topic, "note": tag.note}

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

# --- Grading ---

@app.post("/grade_attempt")
def grade_attempt(grade: Grade):
    conn = get_db()
    c = conn.cursor()
    c.execute("INSERT OR REPLACE INTO grades (attempt_id, score, feedback, teacher_id) VALUES (?, ?, ?, ?)",
              (grade.attempt_id, grade.score, grade.feedback, grade.teacher_id))
    conn.commit()
    return {"status": "graded"}

@app.get("/history/{user_id}")
def get_history(user_id: str):
    conn = get_db()
    c = conn.cursor()
    # Left join grades to see score
    c.execute("""
        SELECT a.*, g.score, g.feedback 
        FROM attempts a 
        LEFT JOIN grades g ON a.id = g.attempt_id
        WHERE a.user_id = ? 
        ORDER BY a.timestamp DESC
    """, (user_id,))
    rows = c.fetchall()
    
    history = []
    for row in rows:
        history.append({
            "id": row['id'],
            "quiz_id": row['quiz_id'],
            "timestamp": row['timestamp'],
            "answers_count": len(json.loads(row['answers_json'])),
            "score": row['score'],
            "feedback": row['feedback'],
            "answers": json.loads(row['answers_json']) # Return full answers for detailed view if needed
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
