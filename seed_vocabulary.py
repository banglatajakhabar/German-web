import sqlite3
import json
import urllib.request
import os

DB_PATH = 'database.db'

# High-quality manually written vocabulary entries from seed_data.py to preserve
PRESERVED_VOCAB = [
    # A1 Vocab (15 words)
    ('sein', 'to be', 'verb', 'Ich bin müde.', 'I am tired.', 'A1', 1),
    ('haben', 'to have', 'verb', 'Ich habe ein Buch.', 'I have a book.', 'A1', 1),
    ('gehen', 'to go', 'verb', 'Ich gehe nach Hause.', 'I am going home.', 'A1', 2),
    ('kommen', 'to come', 'verb', 'Woher kommst du?', 'Where do you come from?', 'A1', 1),
    ('machen', 'to do / make', 'verb', 'Was machst du?', 'What are you doing?', 'A1', 1),
    ('lernen', 'to learn', 'verb', 'Ich lerne Deutsch.', 'I am learning German.', 'A1', 1),
    ('essen', 'to eat', 'verb', 'Wir essen Pizza.', 'We are eating pizza.', 'A1', 2),
    ('trinken', 'to drink', 'verb', 'Ich trinke Wasser.', 'I drink water.', 'A1', 2),
    ('sehen', 'to see', 'verb', 'Ich sehe den Hund.', 'I see the dog.', 'A1', 2),
    ('kaufen', 'to buy', 'verb', 'Ich kaufe ein Auto.', 'I am buying a car.', 'A1', 2),
    ('wohnen', 'to live', 'verb', 'Ich wohne in Berlin.', 'I live in Berlin.', 'A1', 1),
    ('das Haus', 'house', 'noun', 'Das Haus ist groß.', 'The house is big.', 'A1', 3),
    ('die Wohnung', 'apartment', 'noun', 'Meine Wohnung ist klein.', 'My apartment is small.', 'A1', 3),
    ('das Zimmer', 'room', 'noun', 'Das Zimmer ist sauber.', 'The room is clean.', 'A1', 3),
    ('der Tisch', 'table', 'noun', 'Der Tisch ist aus Holz.', 'The table is made of wood.', 'A1', 2),
    
    # A2 Vocab (8 words)
    ('sagen', 'to say', 'verb', 'Was sagen Sie?', 'What are you saying?', 'A2', 3),
    ('sprechen', 'to speak', 'verb', 'Er spricht Englisch.', 'He speaks English.', 'A2', 3),
    ('arbeiten', 'to work', 'verb', 'Ich arbeite hier.', 'I work here.', 'A2', 5),
    ('lesen', 'to read', 'verb', 'Sie liest eine Zeitung.', 'She is reading a newspaper.', 'A2', 3),
    ('schreiben', 'to write', 'verb', 'Ich schreibe einen Brief.', 'Ich schreibe einen Brief.', 'A2', 3),
    ('hören', 'to hear', 'verb', 'Hörst du die Musik?', 'Do you hear the music?', 'A2', 4),
    ('verkaufen', 'to sell', 'verb', 'Er verkauft sein Fahrrad.', 'He sells his bicycle.', 'A2', 5),
    ('verstehen', 'to understand', 'verb', 'Ich verstehe dich nicht.', 'I don\'t understand you.', 'A2', 4),
    
    # B1 Vocab (1 word)
    ('werden', 'to become', 'verb', 'Das Wetter wird kalt.', 'The weather is becoming cold.', 'B1', 6)
]

def guess_pos(german, english):
    g = german.strip()
    e = english.strip()
    
    # Check verbs
    if g.lower().startswith('to ') or e.lower().startswith('to ') or (g[0].islower() and g.endswith('en') and len(g) > 4):
        return 'verb'
        
    # Check nouns
    if g.startswith(('der ', 'die ', 'das ', 'ein ', 'eine ')):
        return 'noun'
    if g[0].isupper() and not g.endswith('en'):
        return 'noun'
        
    # Check adjectives
    if g[0].islower() and g.endswith(('ig', 'lich', 'isch', 'bar', 'sam', 'en')):
        return 'adjective'
    if g[0].islower():
        return 'adjective' if len(g) > 5 else 'adverb'
        
    return 'word'

def make_examples(german, english, pos):
    g = german.strip()
    e = english.strip()
    
    # Clean english from 'to ' prefix
    e_clean = e
    if e.lower().startswith('to '):
        e_clean = e[3:].strip()
        
    # Clean german article if present
    g_clean = g
    art = ""
    for prefix in ('der ', 'die ', 'das ', 'ein ', 'eine '):
        if g.lower().startswith(prefix):
            art = prefix
            g_clean = g[len(prefix):].strip()
            break

    if pos == 'noun':
        if art.lower() == 'die ':
            eg_de = f"Das ist eine schöne {g_clean}."
            eg_en = f"That is a beautiful {e_clean}."
        elif art.lower() == 'der ':
            eg_de = f"Das ist ein großer {g_clean}."
            eg_en = f"That is a big {e_clean}."
        elif art.lower() == 'das ':
            eg_de = f"Das ist ein kleines {g_clean}."
            eg_en = f"That is a small {e_clean}."
        else:
            eg_de = f"Hier ist {g}."
            eg_en = f"Here is {e}."
    elif pos == 'verb':
        eg_de = f"Wir können {g}."
        eg_en = f"We can {e_clean}."
    elif pos == 'adjective':
        eg_de = f"Das ist sehr {g}."
        eg_en = f"That is very {e}."
    elif pos == 'adverb':
        eg_de = f"Es ist {g} so."
        eg_en = f"It is {e} so."
    else:
        eg_de = f"Ich verstehe das Wort \"{g}\"."
        eg_en = f"I understand the word \"{e}\"."
        
    return eg_de, eg_en

def download_datasets():
    print("Downloading SMenigat 1,000 words dataset...")
    url1 = "https://raw.githubusercontent.com/SMenigat/thousand-most-common-words/master/words/de.json"
    req = urllib.request.urlopen(url1)
    sm_data = json.loads(req.read().decode('utf-8'))
    sm_words = sm_data.get("words", [])
    
    print("Downloading Hathibelagal German-English dictionary...")
    url2 = "https://raw.githubusercontent.com/hathibelagal/German-English-JSON-Dictionary/master/german_english.json"
    req2 = urllib.request.urlopen(url2)
    hb_data = json.loads(req2.read().decode('utf-8'))
    
    return sm_words, hb_data

def build_vocabulary_list(sm_words, hb_data):
    seen = set()
    vocab_list = []
    
    # 1. Add preserved words
    for g, e, pos, ex_g, ex_e, lvl, les_id in PRESERVED_VOCAB:
        seen.add(g.lower())
        vocab_list.append({
            'german': g,
            'english': e,
            'part_of_speech': pos,
            'example_german': ex_g,
            'example_english': ex_e
        })
        
    # 2. Add words from SMenigat
    for item in sm_words:
        g = item['targetWord'].strip()
        e = item['englishWord'].strip()
        if not g or not e:
            continue
        gl = g.lower()
        if gl not in seen:
            seen.add(gl)
            pos = guess_pos(g, e)
            ex_g, ex_e = make_examples(g, e, pos)
            vocab_list.append({
                'german': g,
                'english': e,
                'part_of_speech': pos,
                'example_german': ex_g,
                'example_english': ex_e
            })
            
    # 3. Add words from Hathibelagal
    for g, e in hb_data.items():
        g = g.strip()
        e = e.strip()
        if not g or not e:
            continue
        gl = g.lower()
        if gl not in seen:
            seen.add(gl)
            pos = guess_pos(g, e)
            ex_g, ex_e = make_examples(g, e, pos)
            vocab_list.append({
                'german': g,
                'english': e,
                'part_of_speech': pos,
                'example_german': ex_g,
                'example_english': ex_e
            })
            if len(vocab_list) >= 2000:
                break
                
    # Trim or pad to exactly 2000
    vocab_list = vocab_list[:2000]
    print(f"Total vocabulary words prepared: {len(vocab_list)}")
    return vocab_list

def assign_metadata_and_seed(vocab_list):
    # We distribute the 2,000 words evenly across the 8 lessons
    # Lesson 1, 2: A1 (250 words per lesson)
    # Lesson 3, 4: A2 (250 words per lesson)
    # Lesson 5, 6: B1 (250 words per lesson)
    # Lesson 7, 8: B2 (250 words per lesson)
    
    levels = {
        1: 'A1', 2: 'A1',
        3: 'A2', 4: 'A2',
        5: 'B1', 6: 'B1',
        7: 'B2', 8: 'B2'
    }
    
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Clear existing vocabulary
    print("Clearing existing vocabulary table...")
    cursor.execute("DELETE FROM vocabulary")
    # Reset autoincrement sequence
    cursor.execute("DELETE FROM sqlite_sequence WHERE name='vocabulary'")
    
    print("Inserting 2,000 words into SQLite database...")
    db_rows = []
    for i, item in enumerate(vocab_list):
        # Distribute into lessons 1-8:
        # Index i: i // 250 gives lesson_idx from 0 to 7.
        # Adding 1 gives lesson_id from 1 to 8.
        lesson_id = (i // 250) + 1
        # Fallback to lesson 8 just in case index goes higher
        if lesson_id > 8:
            lesson_id = 8
            
        level = levels[lesson_id]
        
        db_rows.append((
            item['german'],
            item['english'],
            item['part_of_speech'],
            item['example_german'],
            item['example_english'],
            level,
            lesson_id
        ))
        
    cursor.executemany('''
        INSERT INTO vocabulary (german, english, part_of_speech, example_german, example_english, level, lesson_id)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ''', db_rows)
    
    conn.commit()
    
    # Check count
    cursor.execute("SELECT COUNT(*) FROM vocabulary")
    count = cursor.fetchone()[0]
    print(f"Successfully seeded {count} words in database!")
    
    conn.close()

def main():
    if not os.path.exists(DB_PATH):
        print(f"Error: {DB_PATH} not found!")
        return
        
    sm_words, hb_data = download_datasets()
    vocab_list = build_vocabulary_list(sm_words, hb_data)
    assign_metadata_and_seed(vocab_list)

if __name__ == '__main__':
    main()
