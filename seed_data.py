import sqlite3
import json
import os

def seed_all():
    db_path = 'database.db'
    if not os.path.exists(db_path):
        return
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Check if we already have lessons
    cursor.execute('SELECT COUNT(*) FROM lessons')
    if cursor.fetchone()[0] > 0:
        print("Database already contains data. Skipping seeding.")
        conn.close()
        return
    
    print("Seeding database with German learning content...")
    
    # --- 1. SEED LESSONS ---
    lessons_data = [
        # A1 Lessons
        (
            1, 'A1', 'Begrüßungen & Vorstellung', 
            'Learn basic phrases to greet people, introduce yourself, and ask how others are doing. Master the verbs "sein" (to be) and "haben" (to have).',
            json.dumps({
                "intro": "Welcome to German A1! In this first lesson, you will learn how to greet people, introduce yourself, and master the two most important verbs in German: *sein* (to be) and *haben* (to have).",
                "vocabulary": [
                    {"german": "Hallo", "english": "Hello"},
                    {"german": "Guten Morgen", "english": "Good morning"},
                    {"german": "Wie geht es dir?", "english": "How are you? (informal)"},
                    {"german": "Ich heiße...", "english": "My name is..."},
                    {"german": "Auf Wiedersehen", "english": "Goodbye"}
                ],
                "grammar": {
                    "title": "Verbs: sein (to be) & haben (to have)",
                    "explanation": "German verbs conjugate based on the subject pronoun. Here is how *sein* and *haben* conjugate in the present tense:",
                    "tables": [
                        {
                            "verb": "sein (to be)",
                            "conjugations": [
                                {"pronoun": "ich (I)", "form": "bin"},
                                {"pronoun": "du (you, inf)", "form": "bist"},
                                {"pronoun": "er/sie/es (he/she/it)", "form": "ist"},
                                {"pronoun": "wir (we)", "form": "sind"},
                                {"pronoun": "ihr (you all)", "form": "seid"},
                                {"pronoun": "sie/Sie (they/you, formal)", "form": "sind"}
                            ]
                        },
                        {
                            "verb": "haben (to have)",
                            "conjugations": [
                                {"pronoun": "ich (I)", "form": "habe"},
                                {"pronoun": "du (you, inf)", "form": "hast"},
                                {"pronoun": "er/sie/es (he/she/it)", "form": "hat"},
                                {"pronoun": "wir (we)", "form": "haben"},
                                {"pronoun": "ihr (you all)", "form": "habt"},
                                {"pronoun": "sie/Sie (they/you, formal)", "form": "haben"}
                            ]
                        }
                    ]
                }
            }),
            1
        ),
        (
            2, 'A1', 'Im Restaurant', 
            'Learn how to order food and drinks, interact with waiters, and ask for the bill. Learn about the Accusative case.',
            json.dumps({
                "intro": "Dining out is a perfect opportunity to practice German! This lesson covers common restaurant phrases and introduces the concept of the Accusative Case (Direct Object).",
                "vocabulary": [
                    {"german": "Die Speisekarte", "english": "The menu"},
                    {"german": "Ich möchte...", "english": "I would like..."},
                    {"german": "Ein Bier, bitte", "english": "A beer, please"},
                    {"german": "Die Rechnung, bitte", "english": "The bill, please"},
                    {"german": "Guten Appetit!", "english": "Enjoy your meal!"}
                ],
                "grammar": {
                    "title": "The Accusative Case (Direct Object)",
                    "explanation": "In German, the direct object of a sentence changes to the Accusative case. Only masculine articles change: *der* becomes *den*, and *ein* becomes *einen*. Feminine (*die*/*eine*) and neuter (*das*/*ein*) remain the same.",
                    "examples": [
                        {"original": "Der Kaffee ist heiß. (Nominative)", "translation": "The coffee is hot."},
                        {"original": "Ich trinke den Kaffee. (Accusative)", "translation": "I am drinking the coffee."},
                        {"original": "Ich habe einen Apfel. (Accusative)", "translation": "I have an apple."}
                    ]
                }
            }),
            2
        ),
        
        # A2 Lessons
        (
            3, 'A2', 'Mein Tagesablauf', 
            'Describe your daily routine, from waking up to going to bed. Master separable verbs and modal verbs.',
            json.dumps({
                "intro": "In this lesson, you will learn to structure your day in German. You will master *separable verbs* (Trennbare Verben) and *modal verbs* like *müssen* (must) and *können* (can).",
                "vocabulary": [
                    {"german": "aufstehen", "english": "to get up"},
                    {"german": "frühstücken", "english": "to eat breakfast"},
                    {"german": "zur Arbeit gehen", "english": "to go to work"},
                    {"german": "fernsehen", "english": "to watch TV"},
                    {"german": "einschlafen", "english": "to fall asleep"}
                ],
                "grammar": {
                    "title": "Separable Verbs & Modal Verbs",
                    "explanation": "1. **Separable Verbs**: Verbs like *aufstehen* split. The prefix (*auf*) goes to the end of the clause. e.g., 'Ich *stehe* um 7 Uhr *auf*'.\n2. **Modal Verbs**: Verbs like *können* (can) and *müssen* (must) take the second position and kick the main verb to the end in its infinitive form. e.g., 'Ich *muss* heute *arbeiten*'.",
                    "examples": [
                        {"original": "Ich rufe meine Mutter an. (anrufen)", "translation": "I call my mother."},
                        {"original": "Wir können Deutsch sprechen. (können)", "translation": "We can speak German."}
                    ]
                }
            }),
            3
        ),
        (
            4, 'A2', 'Reisen & Wegbeschreibung', 
            'Talk about holidays, buying transport tickets, and asking for directions. Understand the Dative Case.',
            json.dumps({
                "intro": "Ready to travel? Learn how to navigate German cities, ask for directions, and use the Dative case, which represents indirect objects and follows certain prepositions.",
                "vocabulary": [
                    {"german": "Der Bahnhof", "english": "The train station"},
                    {"german": "Wo ist...?", "english": "Where is...?"},
                    {"german": "Geradeaus gehen", "english": "Go straight ahead"},
                    {"german": "Links / Rechts abbiegen", "english": "Turn left / right"},
                    {"german": "Die Fahrkarte", "english": "The ticket"}
                ],
                "grammar": {
                    "title": "The Dative Case & Prepositions",
                    "explanation": "The Dative case is used for indirect objects and after prepositions like *mit* (with), *nach* (to/after), and *zu* (to). Articles change as follows: Masculine/Neuter *der*/*das* -> *dem*, Feminine *die* -> *der*, Plural *die* -> *den + n*.",
                    "examples": [
                        {"original": "Ich fahre mit dem Zug. (der Zug -> dem Zug)", "translation": "I travel by train."},
                        {"original": "Ich helfe der Frau. (die Frau -> der Frau)", "translation": "I help the woman."}
                    ]
                }
            }),
            4
        ),
        
        # B1 Lessons
        (
            5, 'B1', 'Beruf & Bewerbung', 
            'Discuss career paths, write resumes, and prepare for job interviews. Master subordinate clauses with "weil" and "dass".',
            json.dumps({
                "intro": "Expand your vocabulary for the workplace. This B1 lesson focuses on professional vocabulary, CVs, and subordinate clauses.",
                "vocabulary": [
                    {"german": "Der Lebenslauf", "english": "The CV/Resume"},
                    {"german": "Das Vorstellungsgespräch", "english": "The job interview"},
                    {"german": "sich bewerben um", "english": "to apply for"},
                    {"german": "Die Erfahrung", "english": "The experience"},
                    {"german": "Der Kollege / Die Kollegin", "english": "The colleague"}
                ],
                "grammar": {
                    "title": "Subordinate Clauses (weil, dass, wenn)",
                    "explanation": "In German subordinate clauses, the conjugated verb moves to the very end of the sentence. Common subordinating conjunctions include *weil* (because), *dass* (that), and *wenn* (if/when).",
                    "examples": [
                        {"original": "Ich freue mich, dass du hier bist.", "translation": "I am happy that you are here."},
                        {"original": "Er lernt Deutsch, weil er in Berlin arbeiten will.", "translation": "He learns German because he wants to work in Berlin."}
                    ]
                }
            }),
            5
        ),
        (
            6, 'B1', 'Gesundheit & Fitness', 
            'Talk about physical health, symptoms, doctor visits, and healthy lifestyle choices. Master the Present Perfect (Perfekt) tense.',
            json.dumps({
                "intro": "In this lesson, you will learn how to describe health symptoms, interact with doctors, and talk about past events using the Present Perfect tense.",
                "vocabulary": [
                    {"german": "Die Erkältung", "english": "The cold (illness)"},
                    {"german": "Kopfschmerzen haben", "english": "To have a headache"},
                    {"german": "Der Arzt / Die Ärztin", "english": "The doctor"},
                    {"german": "Das Medikament", "english": "The medication"},
                    {"german": "Gute Besserung!", "english": "Get well soon!"}
                ],
                "grammar": {
                    "title": "The Present Perfect Tense (Perfekt)",
                    "explanation": "The Perfekt is the most common spoken past tense. It is formed using an auxiliary verb (*haben* or *sein*) in the present tense, plus the past participle (*Partizip II*) at the end of the sentence. Use *sein* for movement or state changes.",
                    "examples": [
                        {"original": "Ich habe ein Medikament gekauft.", "translation": "I bought a medication."},
                        {"original": "Wir sind zum Arzt gegangen.", "translation": "We went to the doctor."}
                    ]
                }
            }),
            6
        ),
        
        # B2 Lessons
        (
            7, 'B2', 'Umweltschutz & Nachhaltigkeit', 
            'Engage in complex debates on climate change, renewable energy, and recycling. Master the Passive Voice.',
            json.dumps({
                "intro": "Discussing environmental issues is a core part of B2 level communication. You will learn specific environmental vocabulary and master the passive voice (Vorgangspassiv).",
                "vocabulary": [
                    {"german": "Der Klimawandel", "english": "Climate change"},
                    {"german": "Die Erneuerbare Energien", "english": "Renewable energy"},
                    {"german": "Müll trennen / recyceln", "english": "To sort trash / recycle"},
                    {"german": "Der Umweltschutz", "english": "Environmental protection"},
                    {"german": "nachhaltig", "english": "sustainable"}
                ],
                "grammar": {
                    "title": "The Passive Voice (Vorgangspassiv)",
                    "explanation": "The passive voice shifts focus to the action rather than the actor. It is formed with *werden* (to become) + *past participle* at the end. In the past tense, *werden* becomes *wurden*.",
                    "examples": [
                        {"original": "Der Müll wird recycelt.", "translation": "The trash is being recycled."},
                        {"original": "Die Fabrik wurde geschlossen.", "translation": "The factory was closed."}
                    ]
                }
            }),
            7
        ),
        (
            8, 'B2', 'Technologie & Medien', 
            'Discuss the digital age, artificial intelligence, and social media. Master the Subjunctive II (Konjunktiv II).',
            json.dumps({
                "intro": "Technology shapes our world. This lesson covers tech terms and the Subjunctive II (Konjunktiv II), which is used for polite requests, wishes, and hypothetical scenarios.",
                "vocabulary": [
                    {"german": "Die Künstliche Intelligenz", "english": "Artificial intelligence"},
                    {"german": "Das soziale Netzwerk", "english": "Social network"},
                    {"german": "herunterladen / hochladen", "english": "to download / upload"},
                    {"german": "Die Datensicherheit", "english": "Data security"},
                    {"german": "nutzen / verwenden", "english": "to use"}
                ],
                "grammar": {
                    "title": "Subjunctive II (Konjunktiv II)",
                    "explanation": "Konjunktiv II is used for hypotheses and politeness. For most verbs, it is formed using the auxiliary *würde* + *infinitive* at the end. For verbs like *haben* and *sein*, we use their special forms: *hätte* (would have) and *wäre* (would be).",
                    "examples": [
                        {"original": "Ich würde gerne ein neues Handy kaufen.", "translation": "I would like to buy a new mobile phone."},
                        {"original": "Wenn ich reich wäre, würde ich reisen.", "translation": "If I were rich, I would travel."}
                    ]
                }
            }),
            8
        )
    ]
    
    cursor.executemany('''
        INSERT INTO lessons (id, level, title, description, grammar_content, order_index)
        VALUES (?, ?, ?, ?, ?, ?)
    ''', lessons_data)
    
    # --- 2. SEED VOCABULARY ---
    # We attempt to seed 2,000 words online. If offline, we fall back to the initial 24 words.
    try:
        from seed_vocabulary import download_datasets, build_vocabulary_list
        sm_words, hb_data = download_datasets()
        vocab_list = build_vocabulary_list(sm_words, hb_data)
        
        levels = {
            1: 'A1', 2: 'A1',
            3: 'A2', 4: 'A2',
            5: 'B1', 6: 'B1',
            7: 'B2', 8: 'B2'
        }
        
        vocabulary_data = []
        for i, item in enumerate(vocab_list):
            lesson_id = (i // 250) + 1
            if lesson_id > 8:
                lesson_id = 8
            level = levels[lesson_id]
            vocabulary_data.append((
                item['german'],
                item['english'],
                item['part_of_speech'],
                item['example_german'],
                item['example_english'],
                level,
                lesson_id
            ))
    except Exception as e:
        print(f"Failed to seed 2,000 words online ({e}). Falling back to local 24 words.")
        vocabulary_data = [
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
            ('schreiben', 'to write', 'verb', 'Ich schreibe einen Brief.', 'I am writing a letter.', 'A2', 3),
            ('hören', 'to hear', 'verb', 'Hörst du die Musik?', 'Do you hear the music?', 'A2', 4),
            ('verkaufen', 'to sell', 'verb', 'Er verkauft sein Fahrrad.', 'He sells his bicycle.', 'A2', 5),
            ('verstehen', 'to understand', 'verb', 'Ich verstehe dich nicht.', 'I don\'t understand you.', 'A2', 4),
            
            # B1 Vocab (1 word)
            ('werden', 'to become', 'verb', 'Das Wetter wird kalt.', 'The weather is becoming cold.', 'B1', 6)
        ]
    
    cursor.executemany('''
        INSERT INTO vocabulary (german, english, part_of_speech, example_german, example_english, level, lesson_id)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ''', vocabulary_data)
    
    # --- 3. SEED EXERCISES ---
    exercises_data = [
        # Lesson 1 (A1 Greeting & Introductions) Exercises
        (
            1, 'multiple_choice', 'What is the correct conjugation of "sein" for "ich"?',
            json.dumps(['bist', 'ist', 'bin', 'sind']), 'bin',
            'For the pronoun "ich", the conjugation of "sein" is always "bin" (Ich bin = I am).'
        ),
        (
            1, 'fill_blank', 'Guten ____! Wie geht es dir?',
            json.dumps([]), 'Morgen',
            '"Guten Morgen" is the standard German greeting for "Good Morning".'
        ),
        (
            1, 'translation', 'Translate: "Ich habe ein Buch."',
            json.dumps([]), 'I have a book',
            '"Ich habe" means "I have", "ein Buch" means "a book".'
        ),
        
        # Lesson 2 (A1 At the Restaurant) Exercises
        (
            2, 'multiple_choice', 'Which article replaces "der Kaffee" when it is the direct object (Accusative)?',
            json.dumps(['den Kaffee', 'dem Kaffee', 'das Kaffee', 'die Kaffee']), 'den Kaffee',
            'In the accusative case, masculine articles change from "der" to "den".'
        ),
        (
            2, 'fill_blank', 'Ich möchte die ____, bitte.',
            json.dumps([]), 'Rechnung',
            '"Rechnung" means bill. "Die Rechnung, bitte" is "The bill, please".'
        ),
        (
            2, 'translation', 'Translate: "Enjoy your meal!"',
            json.dumps([]), 'Guten Appetit',
            '"Guten Appetit" is the standard German phrase for "Enjoy your meal".'
        ),

        # Lesson 3 (A2 Mein Tagesablauf) Exercises
        (
            3, 'multiple_choice', 'What is the correct sentence for "I get up at 7 AM" using "aufstehen"?',
            json.dumps(['Ich aufstehe um 7 Uhr.', 'Ich stehe um 7 Uhr auf.', 'Ich stehe auf um 7 Uhr.', 'Ich habe aufgestanden um 7 Uhr.']), 'Ich stehe um 7 Uhr auf.',
            '"aufstehen" is a separable verb, meaning the prefix "auf" goes to the very end of the sentence.'
        ),
        (
            3, 'fill_blank', 'Wir ____ heute arbeiten. (must / plural)',
            json.dumps([]), 'müssen',
            'The correct conjugation of the modal verb "müssen" for "wir" is "müssen".'
        ),
        
        # Lesson 4 (A2 Reisen) Exercises
        (
            4, 'multiple_choice', 'Which preposition always triggers the Dative case?',
            json.dumps(['für', 'mit', 'durch', 'ohne']), 'mit',
            '"mit" is a dative preposition. "für", "durch", and "ohne" take the accusative case.'
        ),
        (
            4, 'fill_blank', 'Ich fahre mit ____ Zug. (der Zug -> Dative)',
            json.dumps([]), 'dem',
            'In the Dative case, the masculine article "der" becomes "dem".'
        ),

        # Lesson 5 (B1 Beruf & Bewerbung) Exercises
        (
            5, 'multiple_choice', 'Where does the conjugated verb go in a subordinate clause starting with "weil"?',
            json.dumps(['Second position', 'First position', 'Very end of the clause', 'Before the subject']), 'Very end of the clause',
            'Conjunctions like "weil", "dass", and "wenn" push the conjugated verb to the absolute end of the subordinate clause.'
        ),
        (
            5, 'fill_blank', 'Ich weiß, dass du Deutsch ____. (lernen - present tense conjugation for "du")',
            json.dumps([]), 'lernst',
            'The subordinate clause starting with "dass" places the conjugated verb "lernst" at the end.'
        ),

        # Lesson 6 (B1 Gesundheit) Exercises
        (
            6, 'multiple_choice', 'Which auxiliary verb does the verb "gehen" (to go) use in the Perfekt tense?',
            json.dumps(['haben', 'sein', 'werden', 'tun']), 'sein',
            '"gehen" is a verb of movement/change of location, so it uses "sein" as its auxiliary in the Perfekt tense.'
        ),
        (
            6, 'fill_blank', 'Er hat ein Medikament ____. (kaufen - past participle)',
            json.dumps([]), 'gekauft',
            'The past participle of the regular verb "kaufen" is "gekauft".'
        ),

        # Lesson 7 (B2 Umweltschutz) Exercises
        (
            7, 'multiple_choice', 'How is the passive voice sentence "The house is being built" written in German?',
            json.dumps(['Das Haus wird gebaut.', 'Das Haus ist gebaut.', 'Das Haus hat gebaut.', 'Das Haus wurde gebaut.']), 'Das Haus wird gebaut.',
            'The present passive voice uses "werden" + past participle: "wird gebaut". ("wurde gebaut" is past passive).'
        ),
        (
            7, 'fill_blank', 'Die Fabrik ____ gestern geschlossen. (was closed - past passive auxiliary)',
            json.dumps([]), 'wurde',
            'The past passive uses the simple past of werden, which is "wurde" for a singular noun.'
        ),

        # Lesson 8 (B2 Tech & Media) Exercises
        (
            8, 'multiple_choice', 'Which verb form is a subjunctive II (Konjunktiv II) representation of "haben"?',
            json.dumps(['wäre', 'hätte', 'würde', 'hatte']), 'hätte',
            '"hätte" is the Konjunktiv II form of "haben" (would have).'
        ),
        (
            8, 'fill_blank', 'Wenn ich Zeit hätte, ____ ich Deutsch lernen. (would)',
            json.dumps([]), 'würde',
            'The auxiliary "würde" is used to construct the Konjunktiv II for active verbs.'
        )
    ]
    
    cursor.executemany('''
        INSERT INTO exercises (lesson_id, type, question, options, correct_answer, explanation)
        VALUES (?, ?, ?, ?, ?, ?)
    ''', exercises_data)
    
    conn.commit()
    conn.close()
    print("Database seeding completed successfully!")

if __name__ == '__main__':
    seed_all()
