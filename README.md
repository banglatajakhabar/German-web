# LerneDeutsch - German Language Learning Web Application

LerneDeutsch is a fully functional, self-contained, and interactive web application designed to help users learn German. The platform structures course syllabi based on the **Common European Framework of Reference (CEFR)** levels from A1 to B2, incorporating interactive grammar explanations, vocabulary building through a **Leitner Spaced Repetition System**, interactive quizzes with immediate feedback, and real-time learning metrics/progress tracking.

---

## 🚀 Technology Stack & Architecture

* **Backend**: Python 3.9+ with **Flask** (modular routing, secure session cookie authentication, and database API handlers).
* **Database**: **SQLite3** (lightweight, self-contained, automatically seeded with lessons, vocab, and quizzes).
* **Frontend**: Responsive Single-Page Application (SPA) built with semantic **HTML5**, modern **Vanilla CSS3** (utilizing variables, CSS grids, flexbox, glassmorphism, and dark/light modes), and **Vanilla JS (ES6)** (hash-based router, flashcard flipper engine, and quiz runner).
* **Testing**: Automated end-to-end integration test runner (`verify_app.py`) using the Flask test client.

---

## 🛠️ Installation & Setup (Run Locally)

Since the project is built using Python's standard library and Flask, setting it up is quick and requires zero system database engine installations.

### 1. Clone or Navigate to the Directory
Ensure you are in the project folder:
```bash
cd "/Users/mdshimulmia/Desktop/German Web"
```

### 2. Install Flask
If not already installed, run:
```bash
pip3 install flask
```

### 3. Initialize & Start the Application
Run the main application entrypoint. This will automatically compile the SQLite schema, initialize the database file `database.db`, pre-populate it with high-quality seed content, and start the local server:
```bash
python3 app.py
```

### 4. Open in Browser
Once running, you can access the application immediately at:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 🧪 Running Automated Tests

To run the automated integration tests that verify password hashing, user registration, login status checkers, lessons fetching, Leitner box updates, and scoring, execute:
```bash
python3 verify_app.py
```
*Expected Output: `Ran 11 tests ... OK`*

---

## 🌟 Key Application Features

### 1. User Authentication & Progress Retention
* Secure registration and login using pbkdf2-sha256 cryptographically salted password hashes.
* Persistent user session tracking with Flask signed secure cookies.
* Streak counter to track consecutive days of learning activity.

### 2. CEFR Syllabus Organization (A1–B2)
* Course content organized by level:
  * **A1 (Anfänger)**: Greetings, personal introductions, ordering food, direct objects (Accusative case), and conjugating *sein* & *haben*.
  * **A2 (Grundlegend)**: Daily routine, separable/modal verbs, travel/directions, and indirect objects (Dative case).
  * **B1 (Fortgeschritten)**: Careers, job interviews, subordinate clauses (*weil*, *dass*), fitness, health, and Present Perfect tense (*Perfekt*).
  * **B2 (Selbstständig)**: Environment, recycling, Passive voice (*Vorgangspassiv*), technology, artificial intelligence, and Subjunctive II (*Konjunktiv II*).

### 3. Interactive Vocabulary Trainer (Leitner Flashcard System)
* Studied vocabulary is organized in Spaced Repetition boxes (1 to 5).
* Flashcard flip animation allows learning the German word, part of speech, and example sentence before checking the translation.
* Reviews correctly logged will advance cards to the next box (widening review intervals). Incorrect reviews drop cards back to Box 1 for immediate practice.

### 4. Interactive Quiz Engine
* Multiple-choice questions, fill-in-the-blank text inputs, and translation tasks.
* Real-time progress bar, instant grading feedback, and detailed grammar explanations.
* Score requirement (>= 70%) to mark a lesson completed and unlock subsequent CEFR levels.

---

## 📂 Project Structure

```
German Web/
│
├── app.py                 # Core Flask application, auth endpoints, learning APIs & SPA Router
├── database.py            # SQLite schema initialization, table structures & DB connection contexts
├── seed_data.py           # Preloaded German lessons, grammar modules, vocabs list & quiz questions
├── database.db            # Generated SQLite database file (created on first run)
├── verify_app.py          # Integration test suite validating auth flows, Leitner, and APIs
├── README.md              # Installation instructions and documentation
│
└── static/                # Single-Page Frontend assets folder
    ├── index.html         # Master SPA layout template, views containers, sidebars & navigation
    ├── css/
    │   └── styles.css     # Premium styling, animations, responsive grids, transitions & themes
    └── js/
        └── app.js         # Frontend SPA router, state manager, flashcard controller & quiz engine
```
