import sqlite3
import os
import json

DB_PATH = 'database.db'

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # 1. Users Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            current_level TEXT DEFAULT 'A1'
        )
    ''')
    
    # 2. Lessons Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS lessons (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            level TEXT NOT NULL,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            grammar_content TEXT NOT NULL,
            order_index INTEGER NOT NULL
        )
    ''')
    
    # 3. Vocabulary Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS vocabulary (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            german TEXT NOT NULL,
            english TEXT NOT NULL,
            part_of_speech TEXT NOT NULL,
            example_german TEXT NOT NULL,
            example_english TEXT NOT NULL,
            level TEXT NOT NULL,
            lesson_id INTEGER,
            FOREIGN KEY (lesson_id) REFERENCES lessons (id) ON DELETE SET NULL
        )
    ''')
    
    # 4. Exercises Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS exercises (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            lesson_id INTEGER NOT NULL,
            type TEXT NOT NULL,
            question TEXT NOT NULL,
            options TEXT, -- JSON string array
            correct_answer TEXT NOT NULL,
            explanation TEXT NOT NULL,
            FOREIGN KEY (lesson_id) REFERENCES lessons (id) ON DELETE CASCADE
        )
    ''')
    
    # 5. User Progress Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS user_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            lesson_id INTEGER NOT NULL,
            completed INTEGER DEFAULT 0,
            score INTEGER DEFAULT 0,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            FOREIGN KEY (lesson_id) REFERENCES lessons (id) ON DELETE CASCADE,
            UNIQUE(user_id, lesson_id)
        )
    ''')
    
    # 6. Vocab Mastery Table (Spaced Repetition / Leitner System)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS vocab_mastery (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            vocab_id INTEGER NOT NULL,
            box INTEGER DEFAULT 1, -- Leitner system boxes 1-5
            next_review TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            status TEXT DEFAULT 'learning', -- 'learning' or 'mastered'
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            FOREIGN KEY (vocab_id) REFERENCES vocabulary (id) ON DELETE CASCADE,
            UNIQUE(user_id, vocab_id)
        )
    ''')
    
    # Migration safety check for existing database files
    try:
        cursor.execute("SELECT updated_at FROM vocab_mastery LIMIT 1")
    except sqlite3.OperationalError:
        print("Migrating database: adding updated_at column to vocab_mastery...")
        cursor.execute("ALTER TABLE vocab_mastery ADD COLUMN updated_at TIMESTAMP")
        cursor.execute("UPDATE vocab_mastery SET updated_at = CURRENT_TIMESTAMP")
        conn.commit()
        
    conn.close()
    
    # Import seed_data and populate if empty
    from seed_data import seed_all
    seed_all()

if __name__ == '__main__':
    print("Initializing Database...")
    init_db()
    print("Database Initialized Successfully!")
