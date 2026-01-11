-- MySQL Dump generated from SQLite
-- Run this in your PythonAnywhere MySQL Console
-- 1. Schema Setup
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(255) PRIMARY KEY,
    email VARCHAR(255),
    pin VARCHAR(10),
    created_at VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS attempts (
    id VARCHAR(255) PRIMARY KEY,
    user_id VARCHAR(255),
    quiz_id VARCHAR(255),
    answers_json LONGTEXT,
    timestamp VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS page_tags (
    page_id VARCHAR(255),
    topic VARCHAR(255),
    note TEXT,
    PRIMARY KEY (page_id, topic)
);

CREATE TABLE IF NOT EXISTS grades (
    attempt_id VARCHAR(255) PRIMARY KEY,
    score INTEGER,
    feedback TEXT,
    teacher_id VARCHAR(255),
    FOREIGN KEY (attempt_id) REFERENCES attempts (id)
);

CREATE TABLE IF NOT EXISTS question_rubrics (
    page_id VARCHAR(255) PRIMARY KEY,
    quiz_id VARCHAR(255),
    question_identifiers TEXT,
    max_marks INTEGER,
    model_answers LONGTEXT,
    marking_guidance TEXT,
    created_at VARCHAR(100)
);

-- 2. Data Migration
INSERT IGNORE INTO users (id, email, pin, created_at)
VALUES
    (
        '2f1dcd5c-7ec4-49ee-b9da-c8c5f2d92078',
        'student@school.co',
        '1234',
        '2026-01-07T22:27:24.325727'
    );

INSERT IGNORE INTO users (id, email, pin, created_at)
VALUES
    (
        'f67c20d3-98ea-4ba1-b6e5-01e5916097bd',
        'dmaccoille820@c2ken.net',
        '1234',
        '2026-01-07T22:28:35.382462'
    );

INSERT IGNORE INTO users (id, email, pin, created_at)
VALUES
    (
        '4e47a0d2-b5e8-4ae2-9091-662df7158d59',
        'student@school.com',
        '1234',
        '2026-01-07T22:36:30.234365'
    );

INSERT IGNORE INTO users (id, email, pin, created_at)
VALUES
    (
        'eaf2291c-1a88-45f4-888c-459086b8e1c2',
        'teacher@admin.com',
        '9999',
        '2026-01-07T22:37:58.559559'
    );

INSERT IGNORE INTO users (id, email, pin, created_at)
VALUES
    (
        '03730143-73af-4b03-ae3b-d69d64704963',
        'admin@school.com',
        '9999',
        '2026-01-09T19:04:49.083754'
    );

INSERT IGNORE INTO users (id, email, pin, created_at)
VALUES
    (
        'ee4253ff-7060-493b-8db8-5e2acb227aef',
        'admin@schoo.com',
        '9999',
        '2026-01-09T19:09:55.742649'
    );

INSERT IGNORE INTO users (id, email, pin, created_at)
VALUES
    (
        '82f7711f-b18b-44d0-967c-54c0a3e9d55f',
        'test@test.com',
        '1234',
        '2026-01-09T20:10:44.657816'
    );

INSERT IGNORE INTO attempts (id, user_id, quiz_id, answers_json, timestamp)
VALUES
    (
        'ebbfd8d7-6c94-406f-bcac-9f0c9969e71a',
        'f67c20d3-98ea-4ba1-b6e5-01e5916097bd',
        '2025_summer_unit1_en',
        '[{"question_id": "2025_summer_unit1_en_page_14", "answer_text": "Processes data. Program, tasks, sequence"}, {"question_id": "2025_summer_unit1_en_page_15", "answer_text": "C D E"}, {"question_id": "2025_summer_unit1_en_page_22", "answer_text": ""}, {"question_id": "2025_summer_unit1_en_page_22", "answer_text": "Cache, backbone etc"}]',
        '2026-01-09T19:47:54.370616'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    ('2025_summer_unit1_en_page_3', 'Software', NULL);

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_8',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_9',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_10',
        'Spreadsheets',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_11',
        'Spreadsheets',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_12',
        'Spreadsheets',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_14',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_15',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_16',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_17',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_18',
        'Ethics',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_19',
        'Health & Safety',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_20',
        'Cyberspace',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_21',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_22',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_22',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_22',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_24',
        'Ethics',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_24',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_1',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_1',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_2',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_2',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_3',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_4',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_4',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_4',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_5',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_6',
        'Images',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_6',
        'Sounds',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_6',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_6',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_7',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_7',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_7',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_7',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_8',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_8',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_9',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_9',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_10',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_10',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_11',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_11',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_12',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_12',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_14',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_14',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_14',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_14',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_15',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_15',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_16',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_16',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_17',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_17',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_18',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_18',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_18',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_18',
        'Ethics',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_18',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_19',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_19',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_20',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_20',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_21',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_22',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_22',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_22',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_ga_page_24',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_1',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_1',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_2',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_2',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_2',
        'Health & Safety',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_2',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_3',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_3',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_3',
        'Cloud',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_3',
        'Health & Safety',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_3',
        'Employment',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_3',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_4',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_5',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_6',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_7',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_7',
        'Health & Safety',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_7',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_8',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_9',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_10',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_10',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_11',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_11',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_12',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_12',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_14',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_14',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_14',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_14',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_15',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_15',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_15',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_16',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_16',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_16',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_17',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_17',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_18',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_18',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_19',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_19',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_20',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_20',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_21',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_21',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_21',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_22',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_22',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2024_summer_unit1_ga_page_24',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_1',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_1',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_2',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_2',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_3',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_3',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_4',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_4',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_5',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_5',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_6',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_6',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_7',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_7',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_7',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_8',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_8',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_8',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_9',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_9',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_10',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_10',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_10',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_12',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_12',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_13',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_14',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_14',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_14',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_16',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_16',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_16',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_18',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_18',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_18',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_19',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_20',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_20',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_21',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_21',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_21',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_22',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_22',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_23',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_23',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_ga_page_24',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_1',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_1',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_2',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_2',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_2',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_3',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_3',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_3',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_4',
        'Sounds',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_4',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_4',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_4',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_4',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_5',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_5',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_6',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_6',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_7',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_7',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_9',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_9',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_10',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_10',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_11',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_11',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_12',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_12',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_14',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_15',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_15',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_16',
        'Portability',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_16',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_16',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_17',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_17',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_18',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_18',
        'Health & Safety',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_18',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_19',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_19',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_19',
        'Ethics',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_19',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_20',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_20',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_20',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_21',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_21',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_22',
        'Images',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_23',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_23',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_23',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2022_summer_unit1_ga_page_24',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_1',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_2',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_2',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_2',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_2',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_3',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_3',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_3',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_3',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_3',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_4',
        'Images',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_4',
        'Spreadsheets',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_4',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_4',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_4',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_4',
        'Cloud',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_5',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_5',
        'Images',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_5',
        'Sounds',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_5',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_5',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_5',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_6',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_6',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_6',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_6',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_7',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_7',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_7',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_7',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_7',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_7',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_8',
        'Spreadsheets',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_9',
        'Spreadsheets',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_9',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_10',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_10',
        'Spreadsheets',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_11',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_12',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_12',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_12',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_12',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_12',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_13',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_13',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_14',
        'Portability',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_14',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_14',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_14',
        'Cyberspace',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_14',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_14',
        'Cloud',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_14',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_15',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_16',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_16',
        'Cyberspace',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_16',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_17',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_17',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_17',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_18',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_18',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_18',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_18',
        'Cyberspace',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_18',
        'Networks',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_18',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_19',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_20',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_20',
        'Cloud',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_21',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_21',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_21',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_21',
        'Ethics',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_22',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_22',
        'Employment',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_23',
        'Data',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_23',
        'Databases',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_23',
        'Software',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_23',
        'Hardware',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_23',
        'Cloud',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_24',
        'Ethics',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2023_summer_unit1_en_page_24',
        'Apps',
        'Auto-tagged via keywords'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_2',
        'Data',
        '1a & b amháin'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_2',
        'Cyberspace',
        '1c amháin'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_4',
        'Images',
        '2a & b amháin'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_4',
        'Sounds',
        '2c amháin'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    ('2025_summer_unit1_en_page_5', 'Images', '');

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    ('2025_summer_unit1_en_page_6', 'Portability', '');

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_7',
        'Software',
        '4a & 4b amháin'
    );

INSERT IGNORE INTO page_tags (page_id, topic, note)
VALUES
    (
        '2025_summer_unit1_en_page_7',
        'Data',
        '4c amháin'
    );

INSERT IGNORE INTO grades (attempt_id, score, feedback, teacher_id)
VALUES
    (
        'ebbfd8d7-6c94-406f-bcac-9f0c9969e71a',
        10,
        'Go maith',
        'ee4253ff-7060-493b-8db8-5e2acb227aef'
    );