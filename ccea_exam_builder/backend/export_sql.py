import sqlite3
import os
import json

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SQLITE_DB = os.path.join(BASE_DIR, "..", "quiz_app.db")
OUTPUT_FILE = os.path.join(BASE_DIR, "dump.sql")

def generate_dump():
    print(f"Reading SQLite: {SQLITE_DB}")
    if not os.path.exists(SQLITE_DB):
        print("Database not found!")
        return

    conn = sqlite3.connect(SQLITE_DB)
    conn.row_factory = sqlite3.Row
    c = conn.cursor()

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write("-- MySQL Dump generated from SQLite\n")
        f.write("-- Run this in your PythonAnywhere MySQL Console\n\n")

        # 1. Schema
        f.write("-- 1. Schema Setup\n")
        f.write("CREATE TABLE IF NOT EXISTS users (id VARCHAR(255) PRIMARY KEY, email VARCHAR(255), pin VARCHAR(10), created_at VARCHAR(100));\n")
        f.write("CREATE TABLE IF NOT EXISTS attempts (id VARCHAR(255) PRIMARY KEY, user_id VARCHAR(255), quiz_id VARCHAR(255), answers_json LONGTEXT, timestamp VARCHAR(100), FOREIGN KEY(user_id) REFERENCES users(id));\n")
        f.write("CREATE TABLE IF NOT EXISTS page_tags (page_id VARCHAR(255), topic VARCHAR(255), note TEXT, PRIMARY KEY (page_id, topic));\n")
        f.write("CREATE TABLE IF NOT EXISTS grades (attempt_id VARCHAR(255) PRIMARY KEY, score INTEGER, feedback TEXT, teacher_id VARCHAR(255), FOREIGN KEY(attempt_id) REFERENCES attempts(id));\n")
        
        # New table
        f.write("CREATE TABLE IF NOT EXISTS question_rubrics (page_id VARCHAR(255) PRIMARY KEY, quiz_id VARCHAR(255), question_identifiers TEXT, max_marks INTEGER, model_answers LONGTEXT, marking_guidance TEXT, created_at VARCHAR(100));\n")

        f.write("\n")

        # 2. Data
        f.write("-- 2. Data Migration\n")
        
        # Users
        print("Exporting Users...")
        c.execute("SELECT * FROM users")
        for row in c.fetchall():
            def esc(v): return "'" + str(v).replace("'", "''") + "'" if v is not None else "NULL"
            f.write(f"INSERT IGNORE INTO users (id, email, pin, created_at) VALUES ({esc(row['id'])}, {esc(row['email'])}, {esc(row['pin'])}, {esc(row['created_at'])});\n")

        # Attempts
        print("Exporting Attempts...")
        c.execute("SELECT * FROM attempts")
        for row in c.fetchall():
            def esc(v): return "'" + str(v).replace("'", "''") + "'" if v is not None else "NULL"
            f.write(f"INSERT IGNORE INTO attempts (id, user_id, quiz_id, answers_json, timestamp) VALUES ({esc(row['id'])}, {esc(row['user_id'])}, {esc(row['quiz_id'])}, {esc(row['answers_json'])}, {esc(row['timestamp'])});\n")

        # Page Tags
        print("Exporting Page Tags...")
        c.execute("SELECT * FROM page_tags")
        for row in c.fetchall():
            note = row['note'] if 'note' in row.keys() else ""
            def esc(v): return "'" + str(v).replace("'", "''") + "'" if v is not None else "NULL"
            f.write(f"INSERT IGNORE INTO page_tags (page_id, topic, note) VALUES ({esc(row['page_id'])}, {esc(row['topic'])}, {esc(note)});\n")

        # Grades
        print("Exporting Grades...")
        c.execute("SELECT * FROM grades")
        for row in c.fetchall():
            def esc(v): return "'" + str(v).replace("'", "''") + "'" if v is not None else "NULL"
            val_score = str(row['score']) if row['score'] is not None else "NULL"
            f.write(f"INSERT IGNORE INTO grades (attempt_id, score, feedback, teacher_id) VALUES ({esc(row['attempt_id'])}, {val_score}, {esc(row['feedback'])}, {esc(row['teacher_id'])});\n")
            
        # Rubrics (if any exist locally, though likely empty)
        # Check if table exists first
        c.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='question_rubrics'")
        if c.fetchone():
            print("Exporting Rubrics...")
            c.execute("SELECT * FROM question_rubrics")
            for row in c.fetchall():
                def esc(v): return "'" + str(v).replace("'", "''") + "'" if v is not None else "NULL"
                f.write(f"INSERT IGNORE INTO question_rubrics (page_id, quiz_id, question_identifiers, max_marks, model_answers, marking_guidance, created_at) VALUES ({esc(row['page_id'])}, {esc(row['quiz_id'])}, {esc(row['question_identifiers'])}, {esc(row['max_marks'])}, {esc(row['model_answers'])}, {esc(row['marking_guidance'])}, {esc(row['created_at'])});\n")

    conn.close()
    print(f"Dump saved to {OUTPUT_FILE}")

if __name__ == "__main__":
    generate_dump()
