from flask import Flask, request, jsonify, send_from_directory, abort
from flask_cors import CORS
import json
import os
import sqlite3
import mysql.connector
import uuid
from datetime import datetime
from functools import wraps
from models import UserLogin, User, AttemptSubmission, Attempt, TOPICS, PageTag, Grade
from config import USE_MYSQL, MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DB

# Calculate absolute paths to avoid CWD issues on hosting platforms
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
METADATA_FILE = os.path.join(ASSETS_DIR, "metadata.json")
DB_FILE = os.path.join(BASE_DIR, "quiz_app.db")
DIST_DIR = os.path.join(BASE_DIR, "frontend", "dist")

# serve static folder from absolute path
app = Flask(__name__, static_folder=os.path.join(DIST_DIR, 'assets'), template_folder=DIST_DIR)

# Enable CORS
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

# Serve PDF/Image assets matching metadata.json paths (e.g. assets/images/...)
@app.route('/assets/images/<path:filename>')
def serve_images(filename):
    return send_from_directory(os.path.join(ASSETS_DIR, "images"), filename)

# Keep backend_assets for compatibility if needed, or other assets
@app.route('/backend_assets/<path:filename>')
def serve_backend_assets(filename):
    return send_from_directory(ASSETS_DIR, filename)

# Serve React App
@app.route("/")
def serve_react():
    return send_from_directory(app.template_folder, 'index.html')

# Catch-all for React Router
@app.route('/<path:path>')
def catch_all(path):
    if path.startswith('api') or path.startswith('backend_assets') or path.startswith('assets'):
        return abort(404)
    if os.path.exists(os.path.join(app.template_folder, path)):
        return send_from_directory(app.template_folder, path)
    return send_from_directory(app.template_folder, 'index.html')

def get_db():
    if USE_MYSQL:
        # Note: mysql-connector connection isn't a context manager for cursor like sqlite in older versions
        conn = mysql.connector.connect(
            host=MYSQL_HOST,
            user=MYSQL_USER,
            password=MYSQL_PASSWORD,
            database=MYSQL_DB
        )
        return conn
    else:
        conn = sqlite3.connect(DB_FILE)
        conn.row_factory = sqlite3.Row
        return conn

def execute_query(query, args=(), fetchone=False, fetchall=False, commit=False):
    conn = get_db()
    
    if USE_MYSQL:
        cursor = conn.cursor(dictionary=True)
        # Replace ? with %s for MySQL
        query = query.replace('?', '%s')
    else:
        cursor = conn.cursor()
    
    try:
        cursor.execute(query, args)
        
        if commit:
            conn.commit()
            
        if fetchone:
            return cursor.fetchone()
        if fetchall:
            return cursor.fetchall()
            
    finally:
        cursor.close()
        conn.close()
    return None

def init_db():
    # Only run init logic for SQLite usually, or if tables missing.
    # For MySQL, we expect migration script to run, but we can have IF NOT EXISTS here too.
    # Note: SQLite types (TEXT) vs MySQL (VARCHAR/TEXT). Using generic SQL where possible.
    
    queries = [
        '''CREATE TABLE IF NOT EXISTS users (
            id VARCHAR(255) PRIMARY KEY,
            email VARCHAR(255),
            pin VARCHAR(10),
            created_at VARCHAR(100)
        )''',
        '''CREATE TABLE IF NOT EXISTS attempts (
            id VARCHAR(255) PRIMARY KEY,
            user_id VARCHAR(255),
            quiz_id VARCHAR(255),
            answers_json LONGTEXT,
            timestamp VARCHAR(100),
            FOREIGN KEY(user_id) REFERENCES users(id)
        )''',
        '''CREATE TABLE IF NOT EXISTS page_tags (
            page_id VARCHAR(255),
            topic VARCHAR(255),
            note TEXT,
            PRIMARY KEY (page_id, topic)
        )''',
        '''CREATE TABLE IF NOT EXISTS grades (
            attempt_id VARCHAR(255) PRIMARY KEY,
            score INTEGER,
            feedback TEXT,
            teacher_id VARCHAR(255),
            FOREIGN KEY(attempt_id) REFERENCES attempts(id)
        )''',
        '''CREATE TABLE IF NOT EXISTS question_rubrics (
            page_id VARCHAR(255) PRIMARY KEY,
            quiz_id VARCHAR(255),
            question_identifiers TEXT, -- JSON list e.g. ["1a", "1b"]
            max_marks INTEGER,
            model_answers LONGTEXT, -- JSON structure with sub-question details
            marking_guidance TEXT,
            created_at VARCHAR(100)
        )'''
    ]

    conn = get_db()
    cursor = conn.cursor()
    
    for q in queries:
        try:
            cursor.execute(q)
        except Exception as e:
            # Table might exist or syntax diff
            pass
            
    if not USE_MYSQL:
        # SQLite specific migration hack from before
        try:
            cursor.execute("ALTER TABLE page_tags ADD COLUMN note TEXT")
        except:
            pass
    
    # Needs commit for tables to persist? MySQL auto-commits DDL usually but good practice
    conn.commit()
    conn.close()

# Initialize DB on import
init_db()

def load_metadata():
    if not os.path.exists(METADATA_FILE):
        return {}
    with open(METADATA_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)


@app.route("/topics")
def get_topics():
    return jsonify(TOPICS)

@app.route("/quizzes")
def get_quizzes():
    topic = request.args.get('topic')
    data = load_metadata()
    quizzes = []
    
    # Pre-fetch tags if topic is specified
    tagged_pages = set()
    if topic:
        rows = execute_query("SELECT page_id FROM page_tags WHERE topic = ?", (topic,), fetchall=True)
        tagged_pages = {row['page_id'] for row in rows} if rows else set()

    for quiz_id, content in data.items():
        info = content["info"]
        quizzes.append({
            "id": quiz_id,
            "info": info
        })
    return jsonify(quizzes)

@app.route("/quizzes/<quiz_id>")
def get_quiz_details(quiz_id):
    topic = request.args.get('topic')
    data = load_metadata()
    if quiz_id not in data:
        return jsonify({"detail": "Quiz not found"}), 404
    
    quiz = data[quiz_id]
    
    if topic:
        rows = execute_query("SELECT page_id, note FROM page_tags WHERE topic = ?", (topic,), fetchall=True)
        
        tagged_map = {row['page_id']: row['note'] for row in rows} if rows else {}
        
        filtered_pages = []
        for page in quiz['pages']:
            p_id = f"{quiz_id}_page_{page['page_number']}"
            if p_id in tagged_map:
                p_copy = page.copy()
                p_copy['tag_note'] = tagged_map[p_id]
                filtered_pages.append(p_copy)
        
        return jsonify({**quiz, "pages": filtered_pages})

    return jsonify(quiz)

@app.route("/topic_quiz/<topic_id>")
def get_topic_quiz(topic_id):
    lang = request.args.get('lang', 'en')
    
    rows = execute_query("SELECT page_id, note FROM page_tags WHERE topic = ?", (topic_id,), fetchall=True)
    
    tagged_map = {row['page_id']: row['note'] for row in rows} if rows else {}
    
    data = load_metadata()
    collated_pages = []
    
    sorted_quizzes = sorted(
        data.items(), 
        key=lambda item: str(item[1]['info']['year']), 
        reverse=True
    )
    
    for quiz_id, content in sorted_quizzes:
        info = content["info"]
        if info.get('language') != lang:
            continue
            
        for page in content['pages']:
            p_id = f"{quiz_id}_page_{page['page_number']}"
            if p_id in tagged_map:
                p_copy = page.copy()
                p_copy['tag_note'] = tagged_map[p_id]
                p_copy['context_label'] = f"{info['year']} {info['exam_board']}"
                p_copy['original_pdf_id'] = quiz_id
                collated_pages.append(p_copy)
                
    if not collated_pages:
        return jsonify({"detail": "No questions found for this topic/language."}), 404
        
    return jsonify({
        "id": f"collated_{topic_id}_{lang}",
        "info": {
            "id": f"collated_{topic_id}_{lang}",
            "year": "Collated",
            "exam_board": "Multiple",
            "language": lang,
            "topic": topic_id
        },
        "pages": collated_pages
    })

@app.route("/tags/<quiz_id>")
def get_quiz_tags(quiz_id):
    # LIKE syntax is standard
    rows = execute_query("SELECT page_id, topic, note FROM page_tags WHERE page_id LIKE ?", (f"{quiz_id}%",), fetchall=True)
    return jsonify([{"page_id": row['page_id'], "topic": row['topic'], "note": row['note']} for row in rows] if rows else [])

@app.route("/tags", methods=['POST'])
def add_tag():
    data = request.json
    try:
        tag = PageTag(**data)
    except Exception as e:
        return jsonify({"detail": str(e)}), 422

    # REPLACE INTO works directly in MySQL. In SQLite it's alias for INSERT OR REPLACE.
    # We rely on execute_query replacing ? with %s for MySQL
    execute_query("REPLACE INTO page_tags (page_id, topic, note) VALUES (?, ?, ?)", (tag.page_id, tag.topic, tag.note), commit=True)
    return jsonify({"status": "success", "page_id": tag.page_id, "topic": tag.topic, "note": tag.note})

@app.route("/tags", methods=['DELETE'])
def remove_tag():
    data = request.json
    execute_query("DELETE FROM page_tags WHERE page_id = ? AND topic = ?", (data.get('page_id'), data.get('topic')), commit=True)
    return jsonify({"status": "deleted"})

@app.route("/login", methods=['POST'])
def login():
    data = request.json
    print(f"DEBUG LOGIN: Received data: {data}")
    try:
        user_data = UserLogin(**data)
    except Exception as e:
        print(f"DEBUG LOGIN: Validation Error: {e}")
        return jsonify({"detail": str(e)}), 422
        
    if user_data.email.lower().endswith("@teacher.com") or user_data.pin == "9999":
         pass

    row = execute_query("SELECT * FROM users WHERE email = ?", (user_data.email,), fetchone=True)
    
    is_teacher = (user_data.pin == "9999")
    
    if row:
        if row['pin'] == user_data.pin:
             return jsonify({
                 "id": row['id'], 
                 "email": row['email'], 
                 "pin": row['pin'], 
                 "created_at": row['created_at'],
                 "role": "teacher" if is_teacher else "student"
             })
        else:
            return jsonify({"detail": "Invalid PIN"}), 401
    else:
        user_id = str(uuid.uuid4())
        created_at = datetime.now().isoformat()
        execute_query("INSERT INTO users (id, email, pin, created_at) VALUES (?, ?, ?, ?)",
                  (user_id, user_data.email, user_data.pin, created_at), commit=True)
        return jsonify({
             "id": user_id, 
             "email": user_data.email, 
             "pin": user_data.pin, 
             "created_at": created_at,
             "role": "teacher" if is_teacher else "student"
        })

@app.route("/submit_attempt", methods=['POST'])
def submit_attempt():
    data = request.json
    try:
        submission = AttemptSubmission(**data)
    except Exception as e:
        return jsonify({"detail": str(e)}), 422

    attempt_id = str(uuid.uuid4())
    timestamp = datetime.now().isoformat()
    answers_json = json.dumps([a.dict() for a in submission.answers])
    
    execute_query("INSERT INTO attempts (id, user_id, quiz_id, answers_json, timestamp) VALUES (?, ?, ?, ?, ?)",
              (attempt_id, submission.user_id, submission.quiz_id, answers_json, timestamp), commit=True)

    # --- AI GRADING & FEEDBACK START ---
    try:
        # 1. Get User Email
        user_row = execute_query("SELECT email FROM users WHERE id = ?", (submission.user_id,), fetchone=True)
        
        if user_row:
            user_email = user_row['email']
            
            # 2. Call AI Agent
            from grading_agent import agent_grade_attempt
            ai_result = agent_grade_attempt(answers_json, submission.quiz_id, ASSETS_DIR)
            
            # 3. Save Grade
            # Assume max score is 5 per question for now
            total_possible = len(submission.answers) * 5
            
            execute_query("REPLACE INTO grades (attempt_id, score, feedback, teacher_id) VALUES (?, ?, ?, ?)",
                      (attempt_id, ai_result['score'], ai_result['feedback'], "AI_AGENT"), commit=True)
            
            # 4. Send Email
            from email_service import send_feedback_email
            send_feedback_email(
                recipient_email=user_email,
                grade=ai_result['grade'],
                score=ai_result['score'],
                total_questions=len(submission.answers),
                feedback_summary=ai_result['feedback']
            )
            print(f"AI Grading Complete for {attempt_id}: {ai_result['grade']}")
            
    except Exception as e:
        print(f"AI Grading Failed: {e}")
        # Don't fail the submission if AI fails
        pass
    # --- AI GRADING & FEEDBACK END ---
    
    return jsonify({"status": "success", "attempt_id": attempt_id})

@app.route("/grade_attempt", methods=['POST'])
def grade_attempt():
    data = request.json
    try:
        grade = Grade(**data)
    except Exception as e:
        return jsonify({"detail": str(e)}), 422

    execute_query("REPLACE INTO grades (attempt_id, score, feedback, teacher_id) VALUES (?, ?, ?, ?)",
              (grade.attempt_id, grade.score, grade.feedback, grade.teacher_id), commit=True)
    return jsonify({"status": "graded"})

@app.route("/history/<user_id>")
def get_history(user_id):
    rows = execute_query("""
        SELECT a.*, g.score, g.feedback 
        FROM attempts a 
        LEFT JOIN grades g ON a.id = g.attempt_id
        WHERE a.user_id = ? 
        ORDER BY a.timestamp DESC
    """, (user_id,), fetchall=True)
    
    history = []
    if rows:
        for row in rows:
            history.append({
                "id": row['id'],
                "quiz_id": row['quiz_id'],
                "timestamp": row['timestamp'],
                "answers_count": len(json.loads(row['answers_json'])),
                "score": row['score'],
                "feedback": row['feedback'],
                "answers": json.loads(row['answers_json'])
            })
    return jsonify(history)

@app.route("/students")
def get_students():
    rows = execute_query("SELECT id, email, created_at FROM users", fetchall=True)
    return jsonify([{"id": r['id'], "email": r['email'], "created_at": r['created_at']} for r in rows] if rows else [])

if __name__ == "__main__":
    app.run(debug=True, port=8000)
