from flask import Flask, jsonify, request, session, send_from_directory
from database import get_db_connection, init_db
from datetime import datetime, timedelta
import hashlib
import os
import secrets

app = Flask(__name__, static_folder='static', static_url_path='/static')

# Use a random secret key for session signing, persisted for the server run length
app.secret_key = os.environ.get('FLASK_SECRET_KEY', secrets.token_hex(24))
# Configure session to expire in 7 days
app.permanent_session_lifetime = timedelta(days=7)

# Ensure database is initialized on import (critical for Gunicorn deployments)
init_db()

# --- PASSWORD HASHING HELPERS ---
def hash_password(password):
    salt = os.urandom(16)
    pw_hash = hashlib.pbkdf2_hmac('sha256', password.encode(), salt, 100000)
    return salt.hex() + '$' + pw_hash.hex()

def verify_password(stored_password_hash, password):
    try:
        salt_hex, hash_hex = stored_password_hash.split('$')
        salt = bytes.fromhex(salt_hex)
        pw_hash = hashlib.pbkdf2_hmac('sha256', password.encode(), salt, 100000)
        return pw_hash.hex() == hash_hex
    except Exception:
        return False

# --- AUTH DECORATOR ---
def login_required(f):
    from functools import wraps
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({'error': 'Unauthorized. Please login.'}), 401
        return f(*args, **kwargs)
    return decorated_function

# --- API ENDPOINTS ---

# 1. Registration
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    username = data.get('username', '').strip()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')
    
    if not username or not email or not password:
        return jsonify({'error': 'All fields are required.'}), 400
        
    if len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters long.'}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Check if username/email exists
    cursor.execute('SELECT id FROM users WHERE username = ? OR email = ?', (username, email))
    if cursor.fetchone():
        conn.close()
        return jsonify({'error': 'Username or email already registered.'}), 400
        
    password_hash = hash_password(password)
    
    try:
        cursor.execute(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
            (username, email, password_hash)
        )
        conn.commit()
        # Fetch newly created user ID
        cursor.execute('SELECT id, username, email, current_level FROM users WHERE email = ?', (email,))
        user = cursor.fetchone()
        
        # Log the user in directly
        session.permanent = True
        session['user_id'] = user['id']
        session['username'] = user['username']
        
        conn.close()
        return jsonify({
            'message': 'Registration successful',
            'user': {
                'id': user['id'],
                'username': user['username'],
                'email': user['email'],
                'current_level': user['current_level']
            }
        }), 201
    except Exception as e:
        conn.close()
        return jsonify({'error': 'Server error: ' + str(e)}), 500

# 2. Login
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')
    
    if not email or not password:
        return jsonify({'error': 'Email and password are required.'}), 400
        
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT id, username, email, password_hash, current_level FROM users WHERE email = ?', (email,))
    user = cursor.fetchone()
    conn.close()
    
    if not user or not verify_password(user['password_hash'], password):
        return jsonify({'error': 'Invalid email or password.'}), 401
        
    session.permanent = True
    session['user_id'] = user['id']
    session['username'] = user['username']
    
    return jsonify({
        'message': 'Login successful',
        'user': {
            'id': user['id'],
            'username': user['username'],
            'email': user['email'],
            'current_level': user['current_level']
        }
    })

# 3. Status Checking
@app.route('/api/auth/status', methods=['GET'])
def auth_status():
    if 'user_id' in session:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT id, username, email, current_level FROM users WHERE id = ?', (session['user_id'],))
        user = cursor.fetchone()
        conn.close()
        
        if user:
            return jsonify({
                'authenticated': True,
                'user': {
                    'id': user['id'],
                    'username': user['username'],
                    'email': user['email'],
                    'current_level': user['current_level'],
                    'is_guest': session.get('is_guest', False)
                }
            })
    return jsonify({'authenticated': False}), 200

# 4. Logout
@app.route('/api/auth/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'message': 'Logged out successfully'})

# 4b. Guest Login
@app.route('/api/auth/guest', methods=['POST'])
def guest_login():
    import uuid
    guest_uuid = uuid.uuid4().hex[:8]
    username = f"Guest_{guest_uuid}"
    email = f"guest_{guest_uuid}@lerndeutsch.local"
    
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
            (username, email, '')
        )
        conn.commit()
        
        cursor.execute('SELECT id, username, email, current_level FROM users WHERE email = ?', (email,))
        user = cursor.fetchone()
        
        session.permanent = True
        session['user_id'] = user['id']
        session['username'] = user['username']
        session['is_guest'] = True
        
        conn.close()
        return jsonify({
            'message': 'Guest session initiated',
            'user': {
                'id': user['id'],
                'username': user['username'],
                'email': user['email'],
                'current_level': user['current_level'],
                'is_guest': True
            }
        }), 201
    except Exception as e:
        conn.close()
        return jsonify({'error': 'Server error: ' + str(e)}), 500

# 4c. Upgrade Guest Account
@app.route('/api/auth/upgrade', methods=['POST'])
@login_required
def upgrade_guest():
    if not session.get('is_guest', False):
        return jsonify({'error': 'Only guest accounts can be upgraded.'}), 400
        
    data = request.get_json() or {}
    username = data.get('username', '').strip()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')
    
    if not username or not email or not password:
        return jsonify({'error': 'All fields are required.'}), 400
        
    if len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters long.'}), 400
        
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Check if username or email exists in other users
    cursor.execute('SELECT id FROM users WHERE (username = ? OR email = ?) AND id != ?', (username, email, session['user_id']))
    if cursor.fetchone():
        conn.close()
        return jsonify({'error': 'Username or email already registered.'}), 400
        
    password_hash = hash_password(password)
    
    try:
        cursor.execute(
            'UPDATE users SET username = ?, email = ?, password_hash = ? WHERE id = ?',
            (username, email, password_hash, session['user_id'])
        )
        conn.commit()
        
        # Update session
        session['username'] = username
        session['is_guest'] = False
        
        # Fetch updated user
        cursor.execute('SELECT id, username, email, current_level FROM users WHERE id = ?', (session['user_id'],))
        user = cursor.fetchone()
        
        conn.close()
        return jsonify({
            'message': 'Account upgraded successfully',
            'user': {
                'id': user['id'],
                'username': user['username'],
                'email': user['email'],
                'current_level': user['current_level'],
                'is_guest': False
            }
        })
    except Exception as e:
        conn.close()
        return jsonify({'error': 'Server error: ' + str(e)}), 500

# 5. Course Syllabus / Lessons List
@app.route('/api/lessons', methods=['GET'])
@login_required
def get_lessons():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Get all lessons
    cursor.execute('SELECT id, level, title, description, order_index FROM lessons ORDER BY level, order_index')
    lessons = [dict(row) for row in cursor.fetchall()]
    
    # Get user progress
    cursor.execute('SELECT lesson_id, completed, score FROM user_progress WHERE user_id = ?', (session['user_id'],))
    progress = {row['lesson_id']: {'completed': row['completed'], 'score': row['score']} for row in cursor.fetchall()}
    
    conn.close()
    
    # Combine progress with lessons
    for lesson in lessons:
        prog = progress.get(lesson['id'], {'completed': 0, 'score': 0})
        lesson['completed'] = bool(prog['completed'])
        lesson['score'] = prog['score']
        
    return jsonify(lessons)

# 6. Detailed Lesson (Grammar Content + Exercises)
@app.route('/api/lessons/<int:lesson_id>', methods=['GET'])
@login_required
def get_lesson(lesson_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Get lesson main details
    cursor.execute('SELECT * FROM lessons WHERE id = ?', (lesson_id,))
    lesson_row = cursor.fetchone()
    
    if not lesson_row:
        conn.close()
        return jsonify({'error': 'Lesson not found.'}), 404
        
    lesson = dict(lesson_row)
    # Parse the grammar_content JSON
    try:
        lesson['grammar_content'] = json.loads(lesson['grammar_content'])
    except Exception:
        pass # keep as string if parse fails
        
    # Get exercises for this lesson
    cursor.execute('SELECT id, type, question, options, explanation FROM exercises WHERE lesson_id = ?', (lesson_id,))
    exercises = []
    for row in cursor.fetchall():
        ex = dict(row)
        try:
            ex['options'] = json.loads(ex['options']) if ex['options'] else []
        except Exception:
            ex['options'] = []
        exercises.append(ex)
        
    lesson['exercises'] = exercises
    
    # Get user score if already completed
    cursor.execute('SELECT score, completed FROM user_progress WHERE user_id = ? AND lesson_id = ?', (session['user_id'], lesson_id))
    progress_row = cursor.fetchone()
    lesson['user_progress'] = dict(progress_row) if progress_row else {'score': 0, 'completed': False}
    
    conn.close()
    return jsonify(lesson)

# 7. Complete Lesson Quiz & Record Progress
@app.route('/api/lessons/<int:lesson_id>/complete', methods=['POST'])
@login_required
def complete_lesson(lesson_id):
    data = request.get_json() or {}
    score = data.get('score', 0)
    
    conn = get_db_connection()
    try:
        cursor = conn.cursor()
        
        # Ensure lesson exists
        cursor.execute('SELECT id, level FROM lessons WHERE id = ?', (lesson_id,))
        lesson = cursor.fetchone()
        if not lesson:
            return jsonify({'error': 'Lesson not found.'}), 404
            
        lesson_level = lesson['level']
        
        # Insert or update progress
        cursor.execute('''
            INSERT INTO user_progress (user_id, lesson_id, completed, score, updated_at)
            VALUES (?, ?, 1, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(user_id, lesson_id) DO UPDATE SET
                completed = 1,
                score = MAX(score, excluded.score),
                updated_at = CURRENT_TIMESTAMP
        ''', (session['user_id'], lesson_id, score))
        
        # We query the total lessons in the level and completed lessons in that level
        cursor.execute('SELECT COUNT(*) FROM lessons WHERE level = ?', (lesson_level,))
        total_in_level = cursor.fetchone()[0]
        
        cursor.execute('''
            SELECT COUNT(*) FROM user_progress up
            JOIN lessons l ON up.lesson_id = l.id
            WHERE up.user_id = ? AND l.level = ? AND up.completed = 1 AND up.score >= 70
        ''', (session['user_id'], lesson_level))
        completed_in_level = cursor.fetchone()[0]
        
        level_completed = (total_in_level > 0 and completed_in_level == total_in_level)
        level_upgraded = False
        new_level = lesson_level
        
        if level_completed:
            # Progress path: A1 -> A2 -> B1 -> B2 -> C1 -> C2
            levels_order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
            cursor.execute('SELECT current_level FROM users WHERE id = ?', (session['user_id'],))
            current_user_level = cursor.fetchone()[0]
            
            try:
                current_idx = levels_order.index(current_user_level)
                completed_idx = levels_order.index(lesson_level)
                
                # If they completed their current or a higher level, unlock the next one!
                if completed_idx >= current_idx and current_idx < len(levels_order) - 1:
                    new_level = levels_order[completed_idx + 1]
                    cursor.execute('UPDATE users SET current_level = ? WHERE id = ?', (new_level, session['user_id']))
                    level_upgraded = True
            except ValueError:
                pass

        conn.commit()
    finally:
        conn.close()
    
    return jsonify({
        'success': True,
        'score': score,
        'level_completed': level_completed,
        'level_upgraded': level_upgraded,
        'new_level': new_level
    })

# 8. Get Vocabulary List
@app.route('/api/vocabulary', methods=['GET'])
@login_required
def get_vocabulary():
    level_filter = request.args.get('level', '').strip().upper()
    lesson_id_filter = request.args.get('lesson_id', '').strip()
    mode = request.args.get('mode', 'all') # 'all' or 'spaced' (needs review)
    paginate = request.args.get('paginate', '').strip().lower() == 'true'
    page = int(request.args.get('page', 1))
    limit = int(request.args.get('limit', 50))
    search_query = request.args.get('search', '').strip().lower()
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    if mode == 'spaced':
        # Spaced repetition mode: return items due for review + new items
        # Select items in vocab_mastery due for review, or not yet in vocab_mastery (eligible for study)
        # To keep it simple: return words matching the user's level or lower that are due or not yet reviewed
        cursor.execute('SELECT current_level FROM users WHERE id = ?', (session['user_id'],))
        user_level = cursor.fetchone()[0]
        
        # Sort levels to know what is "user_level or lower"
        levels_order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
        try:
            max_idx = levels_order.index(user_level)
            allowed_levels = levels_order[:max_idx+1]
        except ValueError:
            allowed_levels = ['A1']
            
        placeholders = ','.join('?' for _ in allowed_levels)
        now_str = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        
        query = f'''
            SELECT v.*, IFNULL(vm.box, 0) as box, vm.next_review, IFNULL(vm.status, 'new') as mastery_status
            FROM vocabulary v
            LEFT JOIN vocab_mastery vm ON v.id = vm.vocab_id AND vm.user_id = ?
            WHERE v.level IN ({placeholders})
              AND (vm.next_review IS NULL OR vm.next_review <= ?)
            ORDER BY 
            CASE WHEN vm.next_review IS NULL THEN 1 ELSE 0 END, -- new items first
            vm.next_review ASC
            LIMIT 20
        '''
        cursor.execute(query, [session['user_id']] + allowed_levels + [now_str])
        vocab_items = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return jsonify(vocab_items)
        
    elif paginate:
        # 1. Get total count
        count_query = "SELECT COUNT(*) FROM vocabulary v"
        count_params = []
        
        where_clauses = []
        if lesson_id_filter:
            where_clauses.append("v.lesson_id = ?")
            count_params.append(lesson_id_filter)
        if level_filter:
            where_clauses.append("v.level = ?")
            count_params.append(level_filter)
        if search_query:
            where_clauses.append("(LOWER(v.german) LIKE ? OR LOWER(v.english) LIKE ?)")
            count_params.append(f"%{search_query}%")
            count_params.append(f"%{search_query}%")
            
        if where_clauses:
            count_query += " WHERE " + " AND ".join(where_clauses)
            
        cursor.execute(count_query, count_params)
        total_count = cursor.fetchone()[0]
        
        # 2. Get paginated results
        query = '''
            SELECT v.*, IFNULL(vm.box, 0) as box, IFNULL(vm.status, 'new') as mastery_status
            FROM vocabulary v
            LEFT JOIN vocab_mastery vm ON v.id = vm.vocab_id AND vm.user_id = ?
        '''
        params = [session['user_id']]
        
        where_clauses = []
        if lesson_id_filter:
            where_clauses.append("v.lesson_id = ?")
            params.append(lesson_id_filter)
        if level_filter:
            where_clauses.append("v.level = ?")
            params.append(level_filter)
        if search_query:
            where_clauses.append("(LOWER(v.german) LIKE ? OR LOWER(v.english) LIKE ?)")
            params.append(f"%{search_query}%")
            params.append(f"%{search_query}%")
            
        if where_clauses:
            query += " WHERE " + " AND ".join(where_clauses)
            
        query += " ORDER BY v.level, v.id LIMIT ? OFFSET ?"
        offset = (page - 1) * limit
        params.extend([limit, offset])
        
        cursor.execute(query, params)
        vocab_items = [dict(row) for row in cursor.fetchall()]
        conn.close()
        
        import math
        pages = math.ceil(total_count / limit) if limit > 0 else 0
        return jsonify({
            'words': vocab_items,
            'total': total_count,
            'page': page,
            'limit': limit,
            'pages': pages
        })
        
    else:
        # Standard filter by lesson_id or level (backward compatible flat list output)
        if lesson_id_filter:
            cursor.execute('''
                SELECT v.*, IFNULL(vm.box, 0) as box, IFNULL(vm.status, 'new') as mastery_status
                FROM vocabulary v
                LEFT JOIN vocab_mastery vm ON v.id = vm.vocab_id AND vm.user_id = ?
                WHERE v.lesson_id = ?
                ORDER BY v.id
            ''', (session['user_id'], lesson_id_filter))
        elif level_filter:
            cursor.execute('''
                SELECT v.*, IFNULL(vm.box, 0) as box, IFNULL(vm.status, 'new') as mastery_status
                FROM vocabulary v
                LEFT JOIN vocab_mastery vm ON v.id = vm.vocab_id AND vm.user_id = ?
                WHERE v.level = ?
                ORDER BY v.id
            ''', (session['user_id'], level_filter))
        else:
            cursor.execute('''
                SELECT v.*, IFNULL(vm.box, 0) as box, IFNULL(vm.status, 'new') as mastery_status
                FROM vocabulary v
                LEFT JOIN vocab_mastery vm ON v.id = vm.vocab_id AND vm.user_id = ?
                ORDER BY v.level, v.id
            ''', (session['user_id'],))
            
        vocab_items = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return jsonify(vocab_items)

# 9. Update Vocabulary Review (Leitner Spaced Repetition)
@app.route('/api/vocab/review', methods=['POST'])
@login_required
def review_vocab():
    data = request.get_json() or {}
    vocab_id = data.get('vocab_id')
    is_correct = data.get('is_correct')
    
    if vocab_id is None or is_correct is None:
        return jsonify({'error': 'vocab_id and is_correct are required.'}), 400
        
    conn = get_db_connection()
    try:
        cursor = conn.cursor()
        
        # Fetch current mastery box
        cursor.execute('SELECT box FROM vocab_mastery WHERE user_id = ? AND vocab_id = ?', (session['user_id'], vocab_id))
        row = cursor.fetchone()
        
        current_box = row[0] if row else 1
        
        if is_correct:
            # Move up a box (max 5)
            new_box = min(current_box + 1, 5)
        else:
            # Reset back to box 1
            new_box = 1
            
        # Spaced repetition intervals:
        # Box 1: review in 1 day
        # Box 2: review in 3 days
        # Box 3: review in 7 days
        # Box 4: review in 14 days
        # Box 5: review in 30 days
        intervals = {1: 1, 2: 3, 3: 7, 4: 14, 5: 30}
        days = intervals.get(new_box, 1)
        next_review_time = (datetime.now() + timedelta(days=days)).strftime('%Y-%m-%d %H:%M:%S')
        
        status = 'mastered' if new_box == 5 else 'learning'
        
        cursor.execute('''
            INSERT INTO vocab_mastery (user_id, vocab_id, box, next_review, status, updated_at)
            VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(user_id, vocab_id) DO UPDATE SET
                box = excluded.box,
                next_review = excluded.next_review,
                status = excluded.status,
                updated_at = CURRENT_TIMESTAMP
        ''', (session['user_id'], vocab_id, new_box, next_review_time, status))
        
        conn.commit()
    finally:
        conn.close()
    
    return jsonify({
        'success': True,
        'vocab_id': vocab_id,
        'new_box': new_box,
        'next_review': next_review_time,
        'status': status
    })

# 10. User Learning Progress Dashboard Stats
@app.route('/api/user/progress', methods=['GET'])
@login_required
def get_user_progress():
    conn = get_db_connection()
    cursor = conn.cursor()
    user_id = session['user_id']
    
    # 1. User basic info
    cursor.execute('SELECT username, email, current_level, created_at FROM users WHERE id = ?', (user_id,))
    user = dict(cursor.fetchone())
    
    # 2. Total completed lessons
    cursor.execute('SELECT COUNT(*) FROM user_progress WHERE user_id = ? AND completed = 1', (user_id,))
    completed_lessons = cursor.fetchone()[0]
    
    # 3. Total vocabulary words memorized (Box 5) or currently learning
    cursor.execute('SELECT COUNT(*) FROM vocab_mastery WHERE user_id = ? AND status = "mastered"', (user_id,))
    mastered_vocab = cursor.fetchone()[0]
    
    cursor.execute('SELECT COUNT(*) FROM vocab_mastery WHERE user_id = ?', (user_id,))
    total_vocab_studied = cursor.fetchone()[0]
    
    # 4. Level-wise lesson counts and completed counts
    cursor.execute('SELECT level, COUNT(*) FROM lessons GROUP BY level')
    total_lessons_by_level = {row[0]: row[1] for row in cursor.fetchall()}
    
    cursor.execute('''
        SELECT l.level, COUNT(*) FROM user_progress up
        JOIN lessons l ON up.lesson_id = l.id
        WHERE up.user_id = ? AND up.completed = 1
        GROUP BY l.level
    ''', (user_id,))
    completed_lessons_by_level = {row[0]: row[1] for row in cursor.fetchall()}
    
    # Calculate statistics for each CEFR level
    levels_order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
    level_stats = []
    for lvl in levels_order:
        total = total_lessons_by_level.get(lvl, 0)
        completed = completed_lessons_by_level.get(lvl, 0)
        level_stats.append({
            'level': lvl,
            'total_lessons': total,
            'completed_lessons': completed,
            'percentage': int((completed / total * 100)) if total > 0 else 0
        })
        
    # 5. Spaced repetition box distribution
    cursor.execute('SELECT box, COUNT(*) FROM vocab_mastery WHERE user_id = ? GROUP BY box', (user_id,))
    box_distribution = {row[0]: row[1] for row in cursor.fetchall()}
    box_stats = [box_distribution.get(i, 0) for i in range(1, 6)]
    
    # 6. Streak calculation (combining quiz completions and flashcard reviews)
    cursor.execute('SELECT updated_at FROM user_progress WHERE user_id = ?', (user_id,))
    up_dates = [row[0] for row in cursor.fetchall()]
    
    cursor.execute('SELECT updated_at FROM vocab_mastery WHERE user_id = ?', (user_id,))
    vm_dates = [row[0] for row in cursor.fetchall()]
    
    all_dates = up_dates + vm_dates
    dates = []
    for d_str in all_dates:
        try:
            date_part = d_str.split()[0]
            dates.append(datetime.strptime(date_part, '%Y-%m-%d'))
        except Exception:
            pass
            
    streak = 0
    if dates:
        today = datetime.now().date()
        yesterday = today - timedelta(days=1)
        
        # Strip time and sort unique dates descending
        unique_dates = sorted(list(set([d.date() for d in dates])), reverse=True)
        
        # Check if they active today or yesterday
        if unique_dates[0] in (today, yesterday):
            streak = 1
            for i in range(1, len(unique_dates)):
                if unique_dates[i-1] - unique_dates[i] == timedelta(days=1):
                    streak += 1
                else:
                    break
                    
    conn.close()
    
    return jsonify({
        'user': user,
        'streak': streak,
        'completed_lessons': completed_lessons,
        'mastered_vocab': mastered_vocab,
        'total_vocab_studied': total_vocab_studied,
        'level_stats': level_stats,
        'box_stats': box_stats
    })

# --- CLIENT ROUTING CATCH-ALL ---

# Serve files from static directory directly
@app.route('/<path:path>')
def serve_static(path):
    # If the path starts with static/, send it from the static folder
    if path.startswith('static/'):
        return send_from_directory('static', path[7:])
    
    # For any route that is not API and not static file, serve index.html (SPA routing)
    if not path.startswith('api/') and '.' not in path:
        return app.send_static_file('index.html')
        
    return "Not Found", 404

@app.route('/')
def index():
    return app.send_static_file('index.html')

if __name__ == '__main__':
    # Initialize the database file and schema before running
    init_db()
    
    # Run the server locally on port 8080
    app.run(host='0.0.0.0', port=8080, debug=True)
