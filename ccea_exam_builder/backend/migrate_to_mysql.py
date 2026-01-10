import sqlite3
import mysql.connector
import os
import json
from config import MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DB

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SQLITE_DB = os.path.join(BASE_DIR, "..", "quiz_app.db") # Assuming run from backend/ dir

def migrate():
    print("--- Starting Migration: SQLite -> MySQL ---")
    
    # 1. Connect to SQLite
    if not os.path.exists(SQLITE_DB):
        print(f"Error: SQLite database not found at {SQLITE_DB}")
        return

    print(f"Reading from SQLite: {SQLITE_DB}")
    sqlite_conn = sqlite3.connect(SQLITE_DB)
    sqlite_conn.row_factory = sqlite3.Row
    sqlite_cur = sqlite_conn.cursor()

    # 2. Connect to MySQL
    print(f"Connecting to MySQL: {MYSQL_HOST}...")
    try:
        mysql_conn = mysql.connector.connect(
            host=MYSQL_HOST,
            user=MYSQL_USER,
            password=MYSQL_PASSWORD,
            database=MYSQL_DB
        )
        mysql_cur = mysql_conn.cursor()
    except Exception as e:
        print(f"MySQL Connection Failed: {e}")
        return

    # 3. Create Tables in MySQL (Schema Migration)
    # Note: MySQL syntax differs slightly from SQLite (e.g. TEXT vs VARCHAR, AUTO_INCREMENT)
    print("Creating tables in MySQL...")
    
    # Users
    mysql_cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id VARCHAR(255) PRIMARY KEY,
            email VARCHAR(255),
            pin VARCHAR(10),
            created_at VARCHAR(100)
        )
    """)
    
    # Attempts
    mysql_cur.execute("""
        CREATE TABLE IF NOT EXISTS attempts (
            id VARCHAR(255) PRIMARY KEY,
            user_id VARCHAR(255),
            quiz_id VARCHAR(255),
            answers_json LONGTEXT,
            timestamp VARCHAR(100),
            FOREIGN KEY(user_id) REFERENCES users(id)
        )
    """)
    
    # Page Tags
    # SQLite: PRIMARY KEY (page_id, topic)
    mysql_cur.execute("""
        CREATE TABLE IF NOT EXISTS page_tags (
            page_id VARCHAR(255),
            topic VARCHAR(255),
            note TEXT,
            PRIMARY KEY (page_id, topic)
        )
    """)
    
    # Grades
    mysql_cur.execute("""
        CREATE TABLE IF NOT EXISTS grades (
            attempt_id VARCHAR(255) PRIMARY KEY,
            score INTEGER,
            feedback TEXT,
            teacher_id VARCHAR(255),
            FOREIGN KEY(attempt_id) REFERENCES attempts(id)
        )
    """)

    # 4. Data Transfer
    
    # Users
    print("Migrating Users...")
    sqlite_cur.execute("SELECT * FROM users")
    users = sqlite_cur.fetchall()
    for u in users:
        sql = "INSERT IGNORE INTO users (id, email, pin, created_at) VALUES (%s, %s, %s, %s)"
        mysql_cur.execute(sql, (u['id'], u['email'], u['pin'], u['created_at']))
        
    # Attempts
    print("Migrating Attempts...")
    sqlite_cur.execute("SELECT * FROM attempts")
    attempts = sqlite_cur.fetchall()
    for a in attempts:
        sql = "INSERT IGNORE INTO attempts (id, user_id, quiz_id, answers_json, timestamp) VALUES (%s, %s, %s, %s, %s)"
        mysql_cur.execute(sql, (a['id'], a['user_id'], a['quiz_id'], a['answers_json'], a['timestamp']))

    # Page Tags
    print("Migrating Page Tags...")
    sqlite_cur.execute("SELECT * FROM page_tags")
    tags = sqlite_cur.fetchall()
    for t in tags:
        # Check if note column exists in SQLite row (it was added later in schema)
        note = t['note'] if 'note' in t.keys() else ""
        sql = "INSERT IGNORE INTO page_tags (page_id, topic, note) VALUES (%s, %s, %s)"
        mysql_cur.execute(sql, (t['page_id'], t['topic'], note))

    # Grades
    print("Migrating Grades...")
    sqlite_cur.execute("SELECT * FROM grades")
    grades = sqlite_cur.fetchall()
    for g in grades:
        sql = "INSERT IGNORE INTO grades (attempt_id, score, feedback, teacher_id) VALUES (%s, %s, %s, %s)"
        mysql_cur.execute(sql, (g['attempt_id'], g['score'], g['feedback'], g['teacher_id']))

    # Commit
    mysql_conn.commit()
    print("--- Migration Complete! ---")
    
    sqlite_conn.close()
    mysql_conn.close()

if __name__ == "__main__":
    migrate()
