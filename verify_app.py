import unittest
import json
import os
import sqlite3
from app import app, hash_password, verify_password
from database import DB_PATH, init_db

class TestGermanLearningApp(unittest.TestCase):
    
    @classmethod
    def setUpClass(cls):
        # Configure app for testing
        app.config['TESTING'] = True
        app.config['DEBUG'] = False
        
        # Ensure we start with a clean test database
        if os.path.exists(DB_PATH):
            os.remove(DB_PATH)
            
        init_db()
        cls.client = app.test_client()
        
    def setUp(self):
        self.client = self.__class__.client
        
    def test_01_password_hashing(self):
        """Test PBKDF2 Password Hashing and Verification"""
        password = "secretpassword123"
        hashed = hash_password(password)
        
        self.assertTrue(hashed.count('$') == 1, "Hash format should contain salt and hash split by $")
        self.assertTrue(verify_password(hashed, password), "Should verify correct password")
        self.assertFalse(verify_password(hashed, "wrongpassword"), "Should reject incorrect password")
        
    def test_02_registration_success(self):
        """Test User Registration"""
        payload = {
            'username': 'german_learner',
            'email': 'learner@test.com',
            'password': 'learnerpassword'
        }
        response = self.client.post('/api/auth/register', 
                                   data=json.dumps(payload),
                                   content_type='application/json')
        
        self.assertEqual(response.status_code, 201)
        data = json.loads(response.data)
        self.assertIn('user', data)
        self.assertEqual(data['user']['username'], 'german_learner')
        self.assertEqual(data['user']['current_level'], 'A1')
        
    def test_03_registration_duplicate(self):
        """Test registration with existing username/email"""
        payload = {
            'username': 'german_learner',
            'email': 'learner@test.com',
            'password': 'learnerpassword'
        }
        response = self.client.post('/api/auth/register', 
                                   data=json.dumps(payload),
                                   content_type='application/json')
        self.assertEqual(response.status_code, 400)
        data = json.loads(response.data)
        self.assertIn('error', data)
        
    def test_04_login_success(self):
        """Test User Login"""
        payload = {
            'email': 'learner@test.com',
            'password': 'learnerpassword'
        }
        response = self.client.post('/api/auth/login',
                                   data=json.dumps(payload),
                                   content_type='application/json')
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertIn('user', data)
        self.assertEqual(data['user']['email'], 'learner@test.com')
        
    def test_05_auth_status(self):
        """Test Auth Status session checker"""
        # Session should persist from test_04 due to the test client cookie jar
        response = self.client.get('/api/auth/status')
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertTrue(data['authenticated'])
        self.assertEqual(data['user']['username'], 'german_learner')
        
    def test_06_get_lessons(self):
        """Test fetching syllabus list"""
        response = self.client.get('/api/lessons')
        self.assertEqual(response.status_code, 200)
        lessons = json.loads(response.data)
        self.assertTrue(len(lessons) > 0, "Lessons should be preloaded by seed_data")
        
        # Verify A1 is in list
        levels = [l['level'] for l in lessons]
        self.assertIn('A1', levels)
        
    def test_07_get_lesson_detail(self):
        """Test fetching detailed lesson and exercises"""
        response = self.client.get('/api/lessons/1')
        self.assertEqual(response.status_code, 200)
        lesson = json.loads(response.data)
        self.assertEqual(lesson['id'], 1)
        self.assertIn('exercises', lesson)
        self.assertTrue(len(lesson['exercises']) > 0, "Exercises should be seeded for lesson 1")
        
    def test_08_complete_lesson(self):
        """Test quiz score reporting and level bump evaluation"""
        payload = { 'score': 90 }
        response = self.client.post('/api/lessons/1/complete',
                                    data=json.dumps(payload),
                                    content_type='application/json')
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertTrue(data['success'])
        self.assertEqual(data['score'], 90)
        
    def test_09_spaced_repetition_review(self):
        """Test Leitner Leitner flashcard boxes system updates"""
        # 1. Fetch vocabulary list
        response = self.client.get('/api/vocabulary?level=A1')
        self.assertEqual(response.status_code, 200)
        vocabs = json.loads(response.data)
        self.assertTrue(len(vocabs) > 0)
        
        vocab_id = vocabs[0]['id']
        
        # 2. Mark card correct
        payload = { 'vocab_id': vocab_id, 'is_correct': True }
        response = self.client.post('/api/vocab/review',
                                    data=json.dumps(payload),
                                    content_type='application/json')
        self.assertEqual(response.status_code, 200)
        result = json.loads(response.data)
        self.assertEqual(result['new_box'], 2, "Box should advance from 1 to 2")
        
        # 3. Mark incorrect
        payload = { 'vocab_id': vocab_id, 'is_correct': False }
        response = self.client.post('/api/vocab/review',
                                    data=json.dumps(payload),
                                    content_type='application/json')
        self.assertEqual(response.status_code, 200)
        result = json.loads(response.data)
        self.assertEqual(result['new_box'], 1, "Box should drop back to 1 on failure")
        
    def test_10_user_progress_dashboard(self):
        """Test aggregate dashboard calculations"""
        response = self.client.get('/api/user/progress')
        self.assertEqual(response.status_code, 200)
        progress = json.loads(response.data)
        
        self.assertEqual(progress['completed_lessons'], 1, "Should count 1 completed lesson")
        self.assertEqual(progress['total_vocab_studied'], 1, "Should track 1 vocabulary card studied")
        self.assertEqual(progress['streak'], 1, "Streak should start at 1")
        
    def test_11_logout(self):
        """Test session clearance"""
        response = self.client.post('/api/auth/logout')
        self.assertEqual(response.status_code, 200)
        
        # Verify we are no longer authenticated
        status_res = self.client.get('/api/auth/status')
        data = json.loads(status_res.data)
        self.assertFalse(data['authenticated'])

    def test_12_spaced_repetition_due_filtering(self):
        """Test that spaced repetition mode filters out items not yet due"""
        # 1. Login
        payload = {
            'email': 'learner@test.com',
            'password': 'learnerpassword'
        }
        self.client.post('/api/auth/login',
                         data=json.dumps(payload),
                         content_type='application/json')
                         
        # 2. Get active vocab list (which fetches new words or due words)
        response = self.client.get('/api/vocabulary?mode=spaced')
        self.assertEqual(response.status_code, 200)
        vocabs = json.loads(response.data)
        self.assertTrue(len(vocabs) > 0)
        
        vocab_id = vocabs[0]['id']
        
        # 3. Mark correct (moves it to box 2, next review in 3 days)
        payload_review = { 'vocab_id': vocab_id, 'is_correct': True }
        self.client.post('/api/vocab/review',
                         data=json.dumps(payload_review),
                         content_type='application/json')
                         
        # 4. Check spaced repetition queue again. Since it is box 2, next review is 3 days from now.
        # It should NOT appear in the current queue anymore!
        response_after = self.client.get('/api/vocabulary?mode=spaced')
        vocabs_after = json.loads(response_after.data)
        
        vocab_ids_after = [v['id'] for v in vocabs_after]
        self.assertNotIn(vocab_id, vocab_ids_after, "Recently reviewed card should not be in the spaced repetition queue yet")

    def test_13_guest_account_upgrade(self):
        """Test guest login followed by progress generation and guest-to-permanent upgrade"""
        # 1. Start a guest session
        response = self.client.post('/api/auth/guest')
        self.assertEqual(response.status_code, 201)
        data = json.loads(response.data)
        self.assertTrue(data['user']['is_guest'])
        
        # 2. Complete a lesson as a guest to generate progress
        payload_comp = { 'score': 85 }
        self.client.post('/api/lessons/1/complete',
                         data=json.dumps(payload_comp),
                         content_type='application/json')
                         
        # 3. Upgrade guest account
        payload_upgrade = {
            'username': 'upgraded_learner',
            'email': 'upgraded@test.com',
            'password': 'newsecurepassword'
        }
        response_up = self.client.post('/api/auth/upgrade',
                                       data=json.dumps(payload_upgrade),
                                       content_type='application/json')
        self.assertEqual(response_up.status_code, 200)
        data_up = json.loads(response_up.data)
        self.assertEqual(data_up['user']['username'], 'upgraded_learner')
        self.assertEqual(data_up['user']['email'], 'upgraded@test.com')
        self.assertFalse(data_up['user']['is_guest'])
        
        # 4. Verify progress has been preserved under the same user ID
        response_progress = self.client.get('/api/user/progress')
        self.assertEqual(response_progress.status_code, 200)
        progress = json.loads(response_progress.data)
        self.assertEqual(progress['user']['username'], 'upgraded_learner')
        self.assertEqual(progress['completed_lessons'], 1, "Completed lesson progress must be preserved after upgrade")
        
        # 5. Log out
        self.client.post('/api/auth/logout')
        
        # 6. Log back in with new credentials to verify persistence
        payload_login = {
            'email': 'upgraded@test.com',
            'password': 'newsecurepassword'
        }
        response_login = self.client.post('/api/auth/login',
                                          data=json.dumps(payload_login),
                                          content_type='application/json')
        self.assertEqual(response_login.status_code, 200)
        data_login = json.loads(response_login.data)
        self.assertEqual(data_login['user']['username'], 'upgraded_learner')

if __name__ == '__main__':
    unittest.main()
