/* ==========================================================================
   German Learning App - Client-Side SPA Core (Routing, API & Interactivity)
   ========================================================================== */

// --- GLOBAL APPLICATION STATE ---
const state = {
    user: null,
    lessons: [],
    vocabQueue: [],
    currentVocabIndex: 0,
    trainerMode: 'flashcards', // 'flashcards' | 'multiple_choice' | 'writing'
    activeLesson: null,
    activeQuiz: {
        questions: [],
        currentIndex: 0,
        score: 0,
        userAnswer: null,
        checked: false
    },
    vocabQuiz: {
        questions: [],
        currentIndex: 0,
        score: 0,
        userAnswer: null,
        checked: false
    },
    theme: localStorage.getItem('theme') || 'light',
    language: localStorage.getItem('language') || 'de',
    dictionary: {
        page: 1,
        limit: 50,
        search: '',
        level: '',
        lessonId: '',
        totalPages: 1
    }
};

const locales = {
    de: {
        nav_dashboard: "Dashboard",
        nav_lessons: "Lektionen",
        nav_vocab: "Vokabeln",
        nav_profile: "Profil & Erfolge",
        btn_logout: "Abmelden",
        welcome: "Willkommen",
        welcome_sub: "German Language Platform",
        streak_days: "Tage Streak",
        dashboard_hero_text: "Bereit für eine neue Lektion heute? Konsistenz ist der Schlüssel zum Erlernen einer neuen Sprache. Verbessere deine Sprachfähigkeiten jeden Tag!",
        learn_now: "Jetzt lernen",
        stat_lessons_completed: "Lektionen abgeschlossen",
        stat_vocab_mastered: "Vokabeln gemeistert",
        stat_current_level: "Aktuelles Level (GER)",
        cefr_progress: "Lernfortschritt nach Level",
        daily_vocab: "Täglicher Wortschatz",
        vocab_widget_desc: "Nutze unser Spaced Repetition System (Leitner), um Vokabeln dauerhaft in dein Langzeitgedächtnis zu übertragen.",
        train_vocab: "Vokabeln trainieren",
        level_a1: "A1 Anfänger",
        level_a2: "A2 Grundlegend",
        level_b1: "B1 Fortgeschritten",
        level_b2: "B2 Selbstständig",
        back_btn: "Zurück",
        tab_grammar: "Grammatik & Erklärung",
        tab_vocab: "Vokabeln der Lektion",
        tab_quiz: "Lektions-Test",
        tab_vocab_trainer: "Karteikarten Trainer",
        tab_vocab_dictionary: "Wörterbuch & Suche",
        tab_vocab_quiz: "Vokabel-Test",
        ready_for_vocab_quiz: "Bereit für den Vokabel-Test?",
        vocab_quiz_intro_desc: "Teste deine gelernten Wörter mit einem 10-Fragen Multiple-Choice Quiz.",
        start_vocab_quiz_btn: "Vokabel-Test starten",
        filter_all_levels: "Alle Levels",
        filter_all_lessons: "Alle Lektionen",
        lesson_1_opt: "Lektion 1 (A1)",
        lesson_2_opt: "Lektion 2 (A1)",
        lesson_3_opt: "Lektion 3 (A2)",
        lesson_4_opt: "Lektion 4 (A2)",
        lesson_5_opt: "Lektion 5 (B1)",
        lesson_6_opt: "Lektion 6 (B1)",
        lesson_7_opt: "Lektion 7 (B2)",
        lesson_8_opt: "Lektion 8 (B2)",
        th_level: "Level",
        pagination_total_label: "Gesamt:",
        pagination_words_label: "Wörter",
        lesson_vocab_title: "Lektion Vokabeln",
        th_german: "Deutsch",
        th_english: "Englisch",
        th_part_of_speech: "Wortart",
        ready_for_test: "Bereit für den Test?",
        quiz_intro_desc: "Teste dein Verständnis der Lektion durch diese Übung. Du musst mindestens 70% erreichen, um das nächste Level freizuschalten.",
        start_quiz_btn: "Quiz starten",
        vocab_trainer_title: "Karteikarten Trainer (Leitner System)",
        words_ready: "Wörter bereit",
        vocab_example_label: "Beispielsatz:",
        flip_hint: "Klicken zum Umdrehen",
        vocab_translation_label: "Übersetzung:",
        know_it_hint: "Wusstest du es? Wähle unten:",
        btn_incorrect: "Falsch / Noch mal",
        btn_correct: "Richtig gewusst!",
        profile_title: "Dein Benutzerprofil",
        profile_joined_label: "Konto erstellt am:",
        profile_achievements_title: "Errungenschaften & Badges",
        profile_badges_desc: "Schließe Lektionen und Vokabelübungen ab, um Badges freizuschalten.",
        badge_welcome: "Willkommen!",
        badge_streak: "3 Tage Streak",
        badge_lessons: "3 Lektionen",
        badge_vocab: "10 Vokabeln",
        badge_level_a2: "A2 Unlocked",
        badge_level_b1: "B1 Unlocked",
        landing_subtitle: "German language learning made simple, modern, and effective.",
        splash_login_btn: "Anmelden (Sign In)",
        splash_register_btn: "Registrieren (Sign Up)",
        auth_login_title: "Anmelden",
        auth_login_subtitle: "Login to track your progress",
        auth_username_label: "Nutzername (Username)",
        auth_username_placeholder: "Wähle einen Nutzernamen",
        auth_email_label: "E-Mail Adresse",
        auth_email_placeholder: "deine@email.com",
        auth_password_label: "Passwort",
        auth_password_placeholder: "Mindestens 6 Zeichen",
        auth_submit_login: "Einloggen",
        auth_switch_to_register_prompt: "Noch kein Konto?",
        auth_switch_to_register_link: "Jetzt registrieren",
        splash_guest_btn: "Als Gast fortfahren",
        auth_guest_btn: "Als Gast fortfahren",
        guest_mode_badge: "Gast-Modus",
        guest_banner_title: "Gast-Modus aktiv",
        guest_banner_text: "Dein Lernfortschritt ist nur temporär in dieser Browsersitzung gespeichert. Registriere dich, um deinen Fortschritt dauerhaft zu speichern!",
        register_now_btn: "Konto erstellen",
        dashboard_title: "Dashboard",
        dashboard_subtitle: "Übersicht deines Lernfortschritts",
        lessons_title: "Lektionen",
        lessons_subtitle: "Durchsuche Sprachkurse nach CEFR Niveau",
        vocab_trainer_subtitle: "Umgang mit Karteikarten im Leitner-Lernkartensystem",
        profile_page_title: "Mein Profil",
        profile_page_subtitle: "Verwalte dein Konto und betrachte Errungenschaften",
        dw_find_course: "Finde den passenden Deutschkurs für dich",
        level_a1_title: "Anfänger (Beginner)",
        level_a1_desc: "Lerne einfache Sätze zu verstehen und zu formulieren.",
        level_a2_title: "Grundlegende Kenntnisse (Elementary)",
        level_a2_desc: "Verständige dich in einfachen, alltäglichen Situationen.",
        level_b1_title: "Fortgeschrittene Sprachverwendung (Intermediate)",
        level_b1_desc: "Bewältige die meisten Situationen auf Reisen und im Alltag.",
        level_b2_title: "Selbstständige Sprachverwendung (Upper Intermediate)",
        level_b2_desc: "Verstehe komplexe Texte und spreche fließend mit Muttersprachlern."
    },
    en: {
        nav_dashboard: "Dashboard",
        nav_lessons: "Lessons",
        nav_vocab: "Vocabulary",
        nav_profile: "Profile & Badges",
        btn_logout: "Log Out",
        welcome: "Welcome",
        welcome_sub: "German Learning Platform",
        streak_days: "Days Streak",
        dashboard_hero_text: "Ready for a new lesson today? Consistency is the key to learning a new language. Improve your language skills every day!",
        learn_now: "Learn Now",
        stat_lessons_completed: "Lessons Completed",
        stat_vocab_mastered: "Vocabulary Mastered",
        stat_current_level: "Current Level (CEFR)",
        cefr_progress: "Learning Progress by Level",
        daily_vocab: "Daily Vocabulary",
        vocab_widget_desc: "Use our Spaced Repetition System (Leitner) to move vocabulary into your long-term memory.",
        train_vocab: "Train Vocabulary",
        level_a1: "A1 Beginner",
        level_a2: "A2 Elementary",
        level_b1: "B1 Intermediate",
        level_b2: "B2 Upper Intermediate",
        back_btn: "Back",
        tab_grammar: "Grammar & Explanation",
        tab_vocab: "Lesson Vocabulary",
        tab_quiz: "Lesson Test",
        tab_vocab_trainer: "Flashcard Trainer",
        tab_vocab_dictionary: "Dictionary & Search",
        tab_vocab_quiz: "Vocabulary Quiz",
        ready_for_vocab_quiz: "Ready for the Vocabulary Quiz?",
        vocab_quiz_intro_desc: "Test your learned words with a 10-question multiple-choice quiz.",
        start_vocab_quiz_btn: "Start Vocabulary Quiz",
        filter_all_levels: "All Levels",
        filter_all_lessons: "All Lessons",
        lesson_1_opt: "Lesson 1 (A1)",
        lesson_2_opt: "Lesson 2 (A1)",
        lesson_3_opt: "Lesson 3 (A2)",
        lesson_4_opt: "Lesson 4 (A2)",
        lesson_5_opt: "Lesson 5 (B1)",
        lesson_6_opt: "Lesson 6 (B1)",
        lesson_7_opt: "Lesson 7 (B2)",
        lesson_8_opt: "Lesson 8 (B2)",
        th_level: "Level",
        pagination_total_label: "Total:",
        pagination_words_label: "words",
        lesson_vocab_title: "Lesson Vocabulary",
        th_german: "German",
        th_english: "English",
        th_part_of_speech: "Part of Speech",
        ready_for_test: "Ready for the Test?",
        quiz_intro_desc: "Test your understanding of the lesson with this exercise. You must achieve at least 70% to unlock the next level.",
        start_quiz_btn: "Start Quiz",
        vocab_trainer_title: "Flashcard Trainer (Leitner System)",
        words_ready: "words ready",
        vocab_example_label: "Example Sentence:",
        flip_hint: "Click to flip",
        vocab_translation_label: "Translation:",
        know_it_hint: "Did you know it? Choose below:",
        btn_incorrect: "Incorrect / Retry",
        btn_correct: "Correct / I knew it!",
        profile_title: "Your User Profile",
        profile_joined_label: "Account created on:",
        profile_achievements_title: "Achievements & Badges",
        profile_badges_desc: "Complete lessons and vocabulary exercises to unlock badges.",
        badge_welcome: "Welcome!",
        badge_streak: "3-Day Streak",
        badge_lessons: "3 Lessons",
        badge_vocab: "10 Words",
        badge_level_a2: "A2 Unlocked",
        badge_level_b1: "B1 Unlocked",
        landing_subtitle: "German language learning made simple, modern, and effective.",
        splash_login_btn: "Sign In",
        splash_register_btn: "Sign Up",
        auth_login_title: "Sign In",
        auth_login_subtitle: "Login to track your progress",
        auth_username_label: "Username",
        auth_username_placeholder: "Choose a username",
        auth_email_label: "Email Address",
        auth_email_placeholder: "your@email.com",
        auth_password_label: "Password",
        auth_password_placeholder: "At least 6 characters",
        auth_submit_login: "Log In",
        auth_switch_to_register_prompt: "Don't have an account?",
        auth_switch_to_register_link: "Register now",
        splash_guest_btn: "Continue as Guest",
        auth_guest_btn: "Continue as Guest",
        guest_mode_badge: "Guest Mode",
        guest_banner_title: "Guest Mode Active",
        guest_banner_text: "Your learning progress is only saved temporarily in this browser session. Register to save your progress permanently!",
        register_now_btn: "Create Account",
        dashboard_title: "Dashboard",
        dashboard_subtitle: "Overview of your learning progress",
        lessons_title: "Lessons",
        lessons_subtitle: "Browse language courses by CEFR level",
        vocab_trainer_subtitle: "Practice with flashcards in the Leitner study system",
        profile_page_title: "My Profile",
        profile_page_subtitle: "Manage your account and view achievements",
        dw_find_course: "Find the right German course for you",
        level_a1_title: "Beginner (A1)",
        level_a1_desc: "Learn to understand and form simple sentences.",
        level_a2_title: "Elementary (A2)",
        level_a2_desc: "Communicate in simple, everyday situations.",
        level_b1_title: "Intermediate (B1)",
        level_b1_desc: "Handle most situations while traveling and in daily life.",
        level_b2_title: "Upper Intermediate (B2)",
        level_b2_desc: "Understand complex texts and speak fluently with native speakers."
    }
};

function translatePage() {
    const lang = state.language;
    
    // Translate text nodes using [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (locales[lang] && locales[lang][key]) {
            el.textContent = locales[lang][key];
        }
    });
    
    // Translate input placeholders using [data-i18n-placeholder]
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (locales[lang] && locales[lang][key]) {
            el.placeholder = locales[lang][key];
        }
    });
    
    // Translate lang switcher button flag and label
    const flagEl = document.getElementById('lang-toggle-flag');
    const textEl = document.getElementById('lang-toggle-text');
    if (flagEl && textEl) {
        if (lang === 'de') {
            flagEl.textContent = '🇩🇪';
            textEl.textContent = 'DE';
        } else {
            flagEl.textContent = '🇬🇧';
            textEl.textContent = 'EN';
        }
    }
}

// --- TOAST NOTIFICATIONS MANAGER ---
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = '<i class="fa-solid fa-info-circle"></i>';
    if (type === 'success') icon = '<i class="fa-solid fa-circle-check"></i>';
    if (type === 'error') icon = '<i class="fa-solid fa-circle-exclamation"></i>';
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);
    
    // Animate removal
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// --- SECURE API CALL WRAPPER ---
async function fetchAPI(url, options = {}) {
    // Inject JSON header if content is payload
    if (options.body && typeof options.body === 'object') {
        options.body = JSON.stringify(options.body);
        options.headers = {
            ...options.headers,
            'Content-Type': 'application/json'
        };
    }
    
    try {
        const response = await fetch(url, options);
        const data = await response.json();
        
        if (!response.ok) {
            // Unauthorised status triggers logout
            if (response.status === 401 && state.user) {
                state.user = null;
                updateAuthLayout();
                appRouter.navigate('/landing');
            }
            throw new Error(data.error || 'Something went wrong');
        }
        return data;
    } catch (err) {
        showToast(err.message, 'error');
        throw err;
    }
}

// --- CLIENT-SIDE ROUTER ---
class HashRouter {
    constructor() {
        this.routes = {};
        window.addEventListener('hashchange', () => this.handleRouting());
    }

    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    navigate(path) {
        window.location.hash = '#' + path;
    }

    handleRouting() {
        const hash = window.location.hash || '#/landing';
        const path = hash.substring(1) || '/landing';
        
        // Match dynamic routes like /lessons/:id
        let matchedHandler = null;
        let params = {};
        
        for (const route in this.routes) {
            const routeRegex = new RegExp('^' + route.replace(/:[^\s/]+/g, '([\\w-]+)') + '$');
            const match = path.match(routeRegex);
            if (match) {
                matchedHandler = this.routes[route];
                const keys = (route.match(/:[^\s/]+/g) || []).map(k => k.substring(1));
                keys.forEach((key, i) => {
                    params[key] = match[i + 1];
                });
                break;
            }
        }

        // Auth Gate: Redirect to landing if not logged in (unless navigating to landing/auth/register pages)
        if (!state.user && !path.startsWith('/landing') && !path.startsWith('/auth') && !path.startsWith('/register')) {
            this.navigate('/landing');
            return;
        }

        // If authenticated and going to landing page, redirect directly to dashboard
        // EXCEPT if they are a guest user who wants to sign up/register!
        if (state.user && (path.startsWith('/landing') || path.startsWith('/auth') || path.startsWith('/register'))) {
            if (!(state.user.is_guest && (path.startsWith('/auth') || path.startsWith('/register')))) {
                this.navigate('/dashboard');
                return;
            }
        }

        if (matchedHandler) {
            // Update active menu link state in sidebar
            document.querySelectorAll('.nav-item').forEach(el => {
                const itemPage = el.getAttribute('data-page');
                if (path.includes(itemPage)) {
                    el.classList.add('active');
                } else {
                    el.classList.remove('active');
                }
            });

            // Toggle view visibility
            document.querySelectorAll('.spa-page').forEach(page => page.style.display = 'none');
            
            // Execute view handler
            matchedHandler(params);
        } else {
            console.error('Route not found:', path);
            this.navigate('/dashboard');
        }
    }
}

const appRouter = new HashRouter();

// --- THEME STATE MANAGER ---
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const isDark = state.theme === 'dark';
    
    if (isDark) {
        document.body.classList.add('dark-theme');
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.body.classList.remove('dark-theme');
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
    
    themeBtn.onclick = () => {
        const currentlyDark = document.body.classList.contains('dark-theme');
        if (currentlyDark) {
            document.body.classList.remove('dark-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('theme', 'light');
            state.theme = 'light';
        } else {
            document.body.classList.add('dark-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
            state.theme = 'dark';
        }
    };
}

// --- USER AUTHENTICATION CONTROLLER ---
function updateAuthLayout() {
    const landingWrapper = document.getElementById('page-landing-wrapper');
    const appContainer = document.getElementById('app-container');
    const lang = state.language;
    
    if (state.user) {
        landingWrapper.style.display = 'none';
        appContainer.style.display = 'flex';
        
        // Populate profile details in sidebar
        document.getElementById('user-display-name').textContent = state.user.username;
        document.getElementById('user-display-level').textContent = `Level ${state.user.current_level}`;
        document.getElementById('user-avatar').textContent = state.user.username[0].toUpperCase();
        
        // Show/hide guest mode badge in header
        const guestBadge = document.getElementById('guest-badge');
        if (guestBadge) {
            guestBadge.style.display = state.user.is_guest ? 'flex' : 'none';
        }
    } else {
        landingWrapper.style.display = 'flex';
        appContainer.style.display = 'none';
    }
}

async function checkAuthStatus() {
    try {
        const data = await fetchAPI('/api/auth/status');
        if (data.authenticated) {
            state.user = data.user;
            updateAuthLayout();
        }
    } catch (err) {
        state.user = null;
    }
    
    // Apply translation to static tags initially
    translatePage();
    
    // Trigger initial page route load
    appRouter.handleRouting();
}

// Bind auth forms logic
function initAuthForms() {
    const form = document.getElementById('auth-form');
    const usernameGroup = document.getElementById('form-group-username');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');
    const btnSubmit = document.getElementById('btn-auth-submit');
    const switchLink = document.getElementById('auth-switch-link');
    const switchPrompt = document.getElementById('auth-switch-prompt');
    
    let isRegisterMode = false;
    
    const setMode = (register) => {
        isRegisterMode = register;
        const lang = state.language;
        if (isRegisterMode) {
            usernameGroup.style.display = 'flex';
            document.getElementById('auth-username').required = true;
            authTitle.textContent = locales[lang].auth_register_title || (lang === 'de' ? "Registrieren" : "Register");
            authSubtitle.textContent = locales[lang].auth_register_subtitle || (lang === 'de' ? "Erstelle ein Konto, um mit dem Lernen zu beginnen" : "Create an account to start learning");
            btnSubmit.textContent = locales[lang].auth_submit_register || (lang === 'de' ? "Konto erstellen" : "Create Account");
            switchPrompt.textContent = locales[lang].auth_switch_to_login_prompt || (lang === 'de' ? "Bereits registriert?" : "Already registered?");
            switchLink.textContent = locales[lang].auth_switch_to_login_link || (lang === 'de' ? "Jetzt einloggen" : "Log in now");
        } else {
            usernameGroup.style.display = 'none';
            document.getElementById('auth-username').required = false;
            authTitle.textContent = locales[lang].auth_login_title || (lang === 'de' ? "Anmelden" : "Sign In");
            authSubtitle.textContent = locales[lang].auth_login_subtitle || (lang === 'de' ? "Login to track your progress" : "Login to track your progress");
            btnSubmit.textContent = locales[lang].auth_submit_login || (lang === 'de' ? "Einloggen" : "Log In");
            switchPrompt.textContent = locales[lang].auth_switch_to_register_prompt || (lang === 'de' ? "Noch kein Konto?" : "Don't have an account?");
            switchLink.textContent = locales[lang].auth_switch_to_register_link || (lang === 'de' ? "Jetzt registrieren" : "Register now");
        }
    };
    
    window.setAuthFormMode = (register) => {
        setMode(register);
    };
    
    switchLink.onclick = (e) => {
        e.preventDefault();
        setMode(!isRegisterMode);
    };
    
    form.onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-email').value;
        const password = document.getElementById('auth-password').value;
        const lang = state.language;
        
        let url = '/api/auth/login';
        let payload = { email, password };
        
        if (isRegisterMode) {
            const username = document.getElementById('auth-username').value;
            url = (state.user && state.user.is_guest) ? '/api/auth/upgrade' : '/api/auth/register';
            payload = { username, email, password };
        }
        
        try {
            const data = await fetchAPI(url, {
                method: 'POST',
                body: payload
            });
            state.user = data.user;
            updateAuthLayout();
            showToast(data.message || (lang === 'de' ? 'Willkommen!' : 'Welcome!'), 'success');
            appRouter.navigate('/dashboard');
        } catch (err) {
            // Toast error handled in fetchAPI wrapper
        }
    };
    
    const triggerGuestLogin = async () => {
        const lang = state.language;
        try {
            const data = await fetchAPI('/api/auth/guest', { method: 'POST' });
            state.user = data.user;
            updateAuthLayout();
            showToast(lang === 'de' ? 'Willkommen als Gast!' : 'Welcome as guest!', 'success');
            appRouter.navigate('/dashboard');
        } catch (err) {}
    };
    
    // Splash screen click hooks
    document.getElementById('btn-splash-login').onclick = () => {
        appRouter.navigate('/auth');
        setMode(false);
    };
    
    document.getElementById('btn-splash-register').onclick = () => {
        appRouter.navigate('/auth');
        setMode(true);
    };
    
    document.getElementById('btn-splash-guest').onclick = triggerGuestLogin;
    document.getElementById('btn-auth-guest').onclick = triggerGuestLogin;
    
    document.getElementById('btn-auth-back').onclick = () => {
        appRouter.navigate('/landing');
    };
    
    document.getElementById('btn-logout').onclick = async () => {
        const lang = state.language;
        await fetchAPI('/api/auth/logout', { method: 'POST' });
        state.user = null;
        updateAuthLayout();
        showToast(lang === 'de' ? 'Erfolgreich abgemeldet.' : 'Successfully logged out.', 'success');
        appRouter.navigate('/landing');
    };
}

// --- DASHBOARD CONTROLLER ---
async function handleDashboardView() {
    const lang = state.language;
    document.getElementById('header-page-title').textContent = locales[lang].dashboard_title;
    document.getElementById('header-page-subtitle').textContent = locales[lang].dashboard_subtitle;
    
    document.getElementById('page-dashboard').style.display = 'block';
    
    // Show guest alert banner if in guest mode
    const guestBanner = document.getElementById('guest-alert-banner');
    if (guestBanner) {
        guestBanner.style.display = (state.user && state.user.is_guest) ? 'flex' : 'none';
        
        // Bind the register now button in the banner
        const registerBtn = document.getElementById('btn-guest-register-now');
        if (registerBtn) {
            registerBtn.onclick = () => {
                appRouter.navigate('/register');
            };
        }
    }
    
    try {
        const progress = await fetchAPI('/api/user/progress');
        
        // Set streak
        document.getElementById('header-streak-count').textContent = progress.streak;
        document.getElementById('dashboard-welcome-msg').textContent = (lang === 'de' ? `Hallo, ` : `Hello, `) + progress.user.username + '! 👋';
        
        // Set metrics
        document.getElementById('stat-completed-lessons').textContent = progress.completed_lessons;
        document.getElementById('stat-mastered-vocab').textContent = progress.mastered_vocab;
        document.getElementById('stat-current-level').textContent = progress.user.current_level;
        
        // Update user level text in sidebar just in case
        document.getElementById('user-display-level').textContent = `Level ${progress.user.current_level}`;
        
        // Render CEFR levels progress bars
        const cefrContainer = document.getElementById('cefr-progress-list');
        cefrContainer.innerHTML = '';
        
        const lessonsLabel = lang === 'de' ? 'Lektionen' : 'Lessons';
        progress.level_stats.forEach(lvl => {
            const bar = document.createElement('div');
            bar.innerHTML = `
                <div style="display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 6px; font-size: 0.9rem;">
                    <span>Level ${lvl.level}</span>
                    <span>${lvl.completed_lessons} / ${lvl.total_lessons} ${lessonsLabel} (${lvl.percentage}%)</span>
                </div>
                <div style="width: 100%; height: 8px; background-color: var(--border-color); border-radius: 4px; overflow: hidden;">
                    <div style="width: ${lvl.percentage}%; height: 100%; background: linear-gradient(to right, var(--primary), var(--secondary)); border-radius: 4px; transition: width 0.5s;"></div>
                </div>
            `;
            cefrContainer.appendChild(bar);
        });
        
        // Render Leitner statistics boxes
        const leitnerContainer = document.getElementById('leitner-stats');
        leitnerContainer.innerHTML = '';
        
        for (let i = 1; i <= 5; i++) {
            const count = progress.box_stats[i-1] || 0;
            const boxCol = document.createElement('div');
            boxCol.className = 'leitner-box-col';
            boxCol.innerHTML = `
                <div class="leitner-box-num">Box ${i}</div>
                <div class="leitner-box-count">${count}</div>
            `;
            leitnerContainer.appendChild(boxCol);
        }
        
    } catch (err) {
        // Errors handled in fetch wrapper
    }
}

// --- COURSES & LESSONS LIST VIEW ---
let activeLevelTab = 'A1';

async function handleCoursesView() {
    const lang = state.language;
    document.getElementById('header-page-title').textContent = locales[lang].lessons_title;
    document.getElementById('header-page-subtitle').textContent = locales[lang].lessons_subtitle;
    
    document.getElementById('page-courses').style.display = 'block';
    
    // Bind level selector tab clicks
    const tabs = document.querySelectorAll('.level-tab');
    tabs.forEach(tab => {
        tab.onclick = () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeLevelTab = tab.getAttribute('data-level');
            renderLessonsList();
        };
    });
    
    // Fetch and cache lessons
    try {
        state.lessons = await fetchAPI('/api/lessons');
        renderLessonsList();
    } catch (err) {}
}

function renderLessonsList() {
    const listContainer = document.getElementById('lessons-list');
    listContainer.innerHTML = '';
    
    const lang = state.language;
    const filtered = state.lessons.filter(l => l.level === activeLevelTab);
    
    if (filtered.length === 0) {
        const noLessonsMsg = lang === 'de' ? `Keine Lektionen für Level ${activeLevelTab} gefunden.` : `No lessons found for Level ${activeLevelTab}.`;
        listContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">${noLessonsMsg}</p>`;
        return;
    }
    
    filtered.forEach(lesson => {
        const card = document.createElement('div');
        card.className = 'card lesson-card';
        
        let statusText = lang === 'de' ? 'Bereit zum Starten' : 'Ready to Start';
        let statusClass = 'ready';
        let statusIcon = '<i class="fa-solid fa-circle-play"></i>';
        
        if (lesson.completed) {
            statusText = lang === 'de' ? `Erfolgreich (${lesson.score}%)` : `Passed (${lesson.score}%)`;
            statusClass = 'completed';
            statusIcon = '<i class="fa-solid fa-circle-check"></i>';
        }
        
        // Simple level-lock gate: Lock if user is not yet at that CEFR level
        const levelsOrder = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
        const userLevelIdx = levelsOrder.indexOf(state.user.current_level);
        const lessonLevelIdx = levelsOrder.indexOf(lesson.level);
        const isLocked = lessonLevelIdx > userLevelIdx;
        
        if (isLocked) {
            statusText = lang === 'de' ? 'Gesperrt (Vorherige Levels abschließen)' : 'Locked (Complete previous levels)';
            statusClass = 'locked';
            statusIcon = '<i class="fa-solid fa-lock"></i>';
        }
        
        const btnText = lesson.completed ? (lang === 'de' ? 'Ansehen' : 'View') : (lang === 'de' ? 'Starten' : 'Start');
        
        card.innerHTML = `
            <div>
                <div class="lesson-meta">
                    <span class="level-badge">${lesson.level}</span>
                    <span class="status-badge ${statusClass}">${statusIcon} ${statusText}</span>
                </div>
                <h3>${lesson.title}</h3>
                <p>${lesson.description}</p>
            </div>
            <button class="btn ${lesson.completed ? 'btn-outline' : 'btn-primary'} btn-sm" 
                    ${isLocked ? 'disabled' : ''} 
                    onclick="appRouter.navigate('/lessons/${lesson.id}')">
                ${btnText}
            </button>
        `;
        listContainer.appendChild(card);
    });
}

// --- INDIVIDUAL LESSON VIEW (Grammar, Vocabulary list and Quiz) ---
async function handleLessonDetailView(params) {
    const lessonId = params.id;
    const lang = state.language;
    
    document.getElementById('page-lesson-detail').style.display = 'block';
    
    try {
        const lesson = await fetchAPI(`/api/lessons/${lessonId}`);
        state.activeLesson = lesson;
        
        // Reset subtabs view
        document.querySelectorAll('.lesson-tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
        
        document.querySelector('.lesson-tab-btn[data-tab="grammar"]').classList.add('active');
        document.getElementById('lesson-tab-grammar').classList.add('active');
        
        // Update header details
        document.getElementById('header-page-title').textContent = lesson.title;
        const lessonOrderLabel = lang === 'de' ? `Lektion ${lesson.order_index} (${lesson.level})` : `Lesson ${lesson.order_index} (${lesson.level})`;
        document.getElementById('header-page-subtitle').textContent = lessonOrderLabel;
        
        document.getElementById('lesson-detail-title').textContent = lesson.title;
        document.getElementById('lesson-detail-desc').textContent = lesson.description;
        document.getElementById('lesson-detail-level').textContent = lesson.level;
        
        // 1. Populate Grammar
        const grammarView = document.getElementById('grammar-view');
        const grammar = lesson.grammar_content ? (lesson.grammar_content.grammar || lesson.grammar_content) : {};
        
        let grammarHTML = `
            <h3 style="margin-bottom: 1rem;">${grammar.title || (lang === 'de' ? 'Grammatikübersicht' : 'Grammar Overview')}</h3>
            <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.5rem;">${grammar.explanation || ''}</p>
        `;
        
        if (grammar.tables) {
            const pronounHeader = lang === 'de' ? 'Pronomen' : 'Pronoun';
            const conjugatedHeader = lang === 'de' ? 'Konjugierte Form' : 'Conjugated Form';
            grammar.tables.forEach(tbl => {
                grammarHTML += `<h4 style="margin: 1.5rem 0 0.5rem; color: var(--primary);">${tbl.verb}</h4>`;
                grammarHTML += `<table class="vocab-list-table" style="margin-bottom: 1.5rem;">
                    <thead><tr><th>${pronounHeader}</th><th>${conjugatedHeader}</th></tr></thead>
                    <tbody>`;
                tbl.conjugations.forEach(conj => {
                    grammarHTML += `<tr><td><strong>${conj.pronoun}</strong></td><td style="font-size:1.1rem; color:var(--secondary); font-weight:600;">${conj.form}</td></tr>`;
                });
                grammarHTML += `</tbody></table>`;
            });
        }
        
        if (grammar.examples) {
            const examplesLabel = lang === 'de' ? 'Anwendungsbeispiele:' : 'Application Examples:';
            grammarHTML += `
                <h4 style="margin: 1.5rem 0 0.8rem; color: var(--primary);">${examplesLabel}</h4>
                <div style="display:flex; flex-direction:column; gap:12px;">
            `;
            grammar.examples.forEach(ex => {
                grammarHTML += `
                    <div style="padding:12px 16px; background-color:var(--bg-app); border-radius:var(--radius-sm); border-left:4px solid var(--secondary);">
                        <p style="font-weight:700; font-size:1.05rem; color:var(--text-main);">${ex.original}</p>
                        <p style="color:var(--text-muted); font-size:0.95rem; margin-top:4px;">${ex.translation}</p>
                    </div>
                `;
            });
            grammarHTML += `</div>`;
        }
        
        const backText = lang === 'de' ? 'Zurück zu Lektionen' : 'Back to Lessons';
        const startQuizText = lang === 'de' ? 'Lektionstest starten' : 'Start Lesson Test';
        grammarHTML += `
            <div style="margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border-color); display: flex; justify-content: flex-end; gap: 12px;">
                <button class="btn btn-outline" onclick="appRouter.navigate('/courses')">
                    <i class="fa-solid fa-arrow-left"></i> ${backText}
                </button>
                <button class="btn btn-primary" id="btn-grammar-goto-quiz" style="padding: 12px 24px;">
                    <i class="fa-solid fa-circle-question"></i> ${startQuizText}
                </button>
            </div>
        `;
        
        grammarView.innerHTML = grammarHTML;
 
        const gotoQuizBtn = document.getElementById('btn-grammar-goto-quiz');
        if (gotoQuizBtn) {
            gotoQuizBtn.onclick = () => {
                const quizTabBtn = document.querySelector('.lesson-tab-btn[data-tab="quiz"]');
                if (quizTabBtn) {
                    quizTabBtn.click();
                    startLessonQuiz();
                }
            };
        }
        
        // 2. Fetch and render Vocabulary list for this lesson
        // Filter vocabulary to only show words associated with this specific lesson
        const vocabs = await fetchAPI(`/api/vocabulary?lesson_id=${lesson.id}`);
        const vocabBody = document.getElementById('lesson-vocab-table-body');
        vocabBody.innerHTML = '';
        
        vocabs.forEach(item => {
            const row = document.createElement('tr');
            const posTranslated = lang === 'de' ? (item.part_of_speech === 'verb' ? 'Verb' : item.part_of_speech === 'noun' ? 'Nomen' : item.part_of_speech) : item.part_of_speech;
            row.innerHTML = `
                <td>
                    <div class="vocab-item-german">${item.german}</div>
                    <div class="vocab-example">${item.example_german}</div>
                </td>
                <td>
                    <div style="font-weight: 500;">${item.english}</div>
                    <div class="vocab-example" style="font-style: normal; color: var(--text-muted);">${item.example_english}</div>
                </td>
                <td><span style="font-size:0.85rem; padding:4px 8px; background-color:var(--border-color); border-radius:4px; font-weight:600; text-transform:capitalize;">${posTranslated}</span></td>
            `;
            vocabBody.appendChild(row);
        });
        
        // 3. Reset Quiz View Tab
        document.getElementById('quiz-intro-section').style.display = 'block';
        document.getElementById('quiz-interface-section').style.display = 'none';
        document.getElementById('quiz-result-section').style.display = 'none';
        
    } catch (err) {}
}

// Bind sub-tabs navigation in lesson view
function initLessonTabs() {
    const tabBtns = document.querySelectorAll('.lesson-tab-btn');
    tabBtns.forEach(btn => {
        btn.onclick = () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const target = btn.getAttribute('data-tab');
            document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
            document.getElementById(`lesson-tab-${target}`).classList.add('active');
        };
    });
    
    // Quiz start trigger
    document.getElementById('btn-start-quiz').onclick = () => {
        startLessonQuiz();
    };
}

// --- QUIZ GAME ENGINE ---
async function startLessonQuiz() {
    if (!state.activeLesson || !state.activeLesson.exercises || state.activeLesson.exercises.length === 0) {
        showToast('Keine Übungen für diese Lektion gefunden.', 'error');
        return;
    }
    
    const lang = state.language;
    // Start with the seeded grammar exercises
    let allQuestions = [...state.activeLesson.exercises];
    
    // Dynamically generate 5 vocabulary multiple-choice questions from this lesson
    try {
        const lessonVocab = await fetchAPI(`/api/vocabulary?lesson_id=${state.activeLesson.id}`);
        if (lessonVocab && lessonVocab.length > 0) {
            // Shuffle and pick up to 5 words
            const shuffled = lessonVocab.sort(() => Math.random() - 0.5);
            const selectedWords = shuffled.slice(0, Math.min(5, shuffled.length));
            
            selectedWords.forEach(word => {
                // Generate 3 random decoy translations from the rest of the vocab pool
                const decoys = lessonVocab
                    .filter(w => w.id !== word.id)
                    .sort(() => Math.random() - 0.5)
                    .slice(0, 3)
                    .map(w => w.english);
                
                // If not enough decoys from lesson, pad with generic options
                while (decoys.length < 3) {
                    const fallbacks = ['der Tisch', 'schnell', 'gehen', 'das Haus', 'lernen', 'die Katze'];
                    const pick = fallbacks[Math.floor(Math.random() * fallbacks.length)];
                    if (!decoys.includes(pick) && pick !== word.english) decoys.push(pick);
                }
                
                const options = [word.english, ...decoys].sort(() => Math.random() - 0.5);
                
                const vocabQuestion = {
                    type: 'multiple_choice',
                    question: lang === 'de'
                        ? `Was bedeutet "${word.german}" auf Englisch?`
                        : `What does "${word.german}" mean in English?`,
                    options: options,
                    correct_answer: word.english,
                    explanation: lang === 'de'
                        ? `"${word.german}" bedeutet "${word.english}". Beispiel: ${word.example_german}`
                        : `"${word.german}" means "${word.english}". Example: ${word.example_german}`
                };
                allQuestions.push(vocabQuestion);
            });
        }
    } catch (err) {
        // If vocab fetch fails, just use grammar exercises
    }
    
    state.activeQuiz.questions = allQuestions;
    state.activeQuiz.currentIndex = 0;
    state.activeQuiz.score = 0;
    
    document.getElementById('quiz-intro-section').style.display = 'none';
    document.getElementById('quiz-interface-section').style.display = 'flex';
    document.getElementById('quiz-result-section').style.display = 'none';
    
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const quiz = state.activeQuiz;
    const currentQuestion = quiz.questions[quiz.currentIndex];
    const lang = state.language;
    
    // Reset status
    quiz.userAnswer = null;
    quiz.checked = false;
    
    // Update progress counters
    const currentQText = lang === 'de' ? `Frage ${quiz.currentIndex + 1} von ${quiz.questions.length}` : `Question ${quiz.currentIndex + 1} of ${quiz.questions.length}`;
    document.getElementById('quiz-question-number').textContent = currentQText;
    const percentage = (quiz.currentIndex / quiz.questions.length) * 100;
    document.getElementById('quiz-progress-fill').style.width = `${percentage}%`;
    
    // Setup check/next actions
    const checkBtn = document.getElementById('btn-quiz-check');
    const nextBtn = document.getElementById('btn-quiz-next');
    
    checkBtn.textContent = lang === 'de' ? 'Prüfen' : 'Check';
    nextBtn.textContent = lang === 'de' ? 'Nächste Frage' : 'Next Question';
    
    checkBtn.style.display = 'inline-flex';
    checkBtn.disabled = true; // disabled until answer is typed or selected
    nextBtn.style.display = 'none';
    
    const card = document.getElementById('quiz-question-card');
    card.innerHTML = '';
    
    // Render question prompt
    const prompt = document.createElement('h3');
    prompt.textContent = currentQuestion.question;
    card.appendChild(prompt);
    
    if (currentQuestion.type === 'multiple_choice') {
        const optionsWrapper = document.createElement('div');
        optionsWrapper.className = 'quiz-options';
        
        currentQuestion.options.forEach((opt, idx) => {
            const optDiv = document.createElement('div');
            optDiv.className = 'quiz-option';
            optDiv.textContent = opt;
            optDiv.onclick = () => {
                if (quiz.checked) return; // ignore click if already validated
                
                document.querySelectorAll('.quiz-option').forEach(el => el.classList.remove('selected'));
                optDiv.classList.add('selected');
                quiz.userAnswer = opt;
                checkBtn.disabled = false;
            };
            optionsWrapper.appendChild(optDiv);
        });
        card.appendChild(optionsWrapper);
    } else {
        // Text Input for Translation / Fill In The Blank
        const inputWrapper = document.createElement('div');
        inputWrapper.style.marginTop = '1rem';
        
        const textInput = document.createElement('input');
        textInput.type = 'text';
        textInput.className = 'text-input';
        textInput.placeholder = currentQuestion.type === 'fill_blank' 
            ? (lang === 'de' ? 'Fehlendes Wort eingeben...' : 'Enter missing word...') 
            : (lang === 'de' ? 'Englische Übersetzung eingeben...' : 'Enter English translation...');
        
        textInput.oninput = () => {
            quiz.userAnswer = textInput.value.trim();
            checkBtn.disabled = (quiz.userAnswer === '');
        };
        
        textInput.onkeydown = (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                if (!checkBtn.disabled && checkBtn.style.display !== 'none') {
                    checkBtn.click();
                } else if (nextBtn.style.display !== 'none') {
                    nextBtn.click();
                }
            }
        };
        
        const charContainer = document.createElement('div');
        charContainer.className = 'char-helper-buttons';
        charContainer.style.display = 'flex';
        charContainer.style.gap = '6px';
        charContainer.style.marginTop = '10px';
        charContainer.style.flexWrap = 'wrap';
        
        ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].forEach(char => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn btn-outline btn-sm';
            btn.style.padding = '4px 10px';
            btn.style.fontSize = '1.05rem';
            btn.style.fontWeight = 'bold';
            btn.style.width = 'auto';
            btn.style.minWidth = '36px';
            btn.style.height = '36px';
            btn.style.display = 'flex';
            btn.style.alignItems = 'center';
            btn.style.justifyContent = 'center';
            btn.style.borderRadius = 'var(--radius-sm)';
            btn.textContent = char;
            btn.onclick = (e) => {
                e.preventDefault();
                const start = textInput.selectionStart;
                const end = textInput.selectionEnd;
                const text = textInput.value;
                textInput.value = text.substring(0, start) + char + text.substring(end);
                textInput.focus();
                textInput.selectionStart = textInput.selectionEnd = start + 1;
                textInput.dispatchEvent(new Event('input'));
            };
            charContainer.appendChild(btn);
        });
        
        inputWrapper.appendChild(textInput);
        inputWrapper.appendChild(charContainer);
        card.appendChild(inputWrapper);
    }
}

function initQuizActions() {
    const checkBtn = document.getElementById('btn-quiz-check');
    const nextBtn = document.getElementById('btn-quiz-next');
    
    checkBtn.onclick = () => {
        const quiz = state.activeQuiz;
        const currentQuestion = quiz.questions[quiz.currentIndex];
        const lang = state.language;
        
        quiz.checked = true;
        checkBtn.style.display = 'none';
        nextBtn.style.display = 'inline-flex';
        
        let isCorrect = false;
        
        if (currentQuestion.type === 'multiple_choice') {
            const selectedOpt = document.querySelector('.quiz-option.selected');
            if (quiz.userAnswer === currentQuestion.correct_answer) {
                isCorrect = true;
                selectedOpt.classList.add('correct');
            } else {
                selectedOpt.classList.add('incorrect');
                // Highlight the correct one
                document.querySelectorAll('.quiz-option').forEach(el => {
                    if (el.textContent === currentQuestion.correct_answer) {
                        el.classList.add('correct');
                    }
                });
            }
        } else {
            // Text comparison case-insensitive & loose whitespace
            const userAnswerVal = quiz.userAnswer || "";
            const answerNormalized = userAnswerVal.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g,"").replace(/\s+/g," ");
            const correctNormalized = currentQuestion.correct_answer.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g,"").replace(/\s+/g," ");
            
            const inputField = document.querySelector('.quiz-question-card .text-input');
            if (answerNormalized === correctNormalized) {
                isCorrect = true;
                inputField.style.borderColor = 'var(--success)';
                inputField.style.backgroundColor = 'var(--success-bg)';
            } else {
                inputField.style.borderColor = 'var(--error)';
                inputField.style.backgroundColor = 'var(--error-bg)';
                
                // Show correct answer below
                const reveal = document.createElement('p');
                reveal.style.color = 'var(--error)';
                reveal.style.marginTop = '10px';
                reveal.style.fontWeight = '600';
                reveal.innerHTML = `${lang === 'de' ? 'Richtige Antwort:' : 'Correct Answer:'} <span style="text-decoration: underline; color: var(--success);">${currentQuestion.correct_answer}</span>`;
                inputField.parentNode.appendChild(reveal);
            }
        }
        
        if (isCorrect) {
            quiz.score++;
        }
        
        // Render detailed explanation block
        const explanation = document.createElement('div');
        explanation.className = 'quiz-explanation';
        const correctionFeedback = isCorrect ? (lang === 'de' ? 'Richtig!' : 'Correct!') : (lang === 'de' ? 'Leider falsch!' : 'Incorrect!');
        explanation.innerHTML = `
            <strong>${correctionFeedback}</strong><br>
            ${currentQuestion.explanation}
        `;
        document.getElementById('quiz-question-card').appendChild(explanation);
    };
    
    nextBtn.onclick = () => {
        const quiz = state.activeQuiz;
        quiz.currentIndex++;
        
        if (quiz.currentIndex < quiz.questions.length) {
            renderQuizQuestion();
        } else {
            showQuizResults();
        }
    };
}

async function showQuizResults() {
    const quiz = state.activeQuiz;
    const finalPercentage = Math.round((quiz.score / quiz.questions.length) * 100);
    const passed = finalPercentage >= 70;
    const lang = state.language;
    
    document.getElementById('quiz-interface-section').style.display = 'none';
    document.getElementById('quiz-result-section').style.display = 'block';
    
    const fill = document.getElementById('quiz-progress-fill');
    fill.style.width = '100%';
    
    const resultHeadline = document.getElementById('quiz-result-headline');
    const resultScore = document.getElementById('quiz-result-score');
    const resultMsg = document.getElementById('quiz-result-message');
    const resultIcon = document.getElementById('quiz-result-icon');
    const resultBtn = document.querySelector('#quiz-result-section button');
    
    resultScore.textContent = `${finalPercentage}% (${quiz.score}/${quiz.questions.length})`;
    if (resultBtn) {
        resultBtn.textContent = lang === 'de' ? 'Lektionen ansehen' : 'View Lessons';
    }
    
    if (passed) {
        resultHeadline.textContent = lang === 'de' ? "Glückwunsch! 🎉" : "Congratulations! 🎉";
        resultIcon.innerHTML = '<i class="fa-solid fa-trophy" style="font-size: 4rem; color: var(--warning); margin-bottom: 1rem;"></i>';
        resultMsg.textContent = lang === 'de' 
            ? "Du hast die Lektion erfolgreich abgeschlossen! Deine Punktzahl wurde aufgezeichnet und trägt dazu bei, dein nächstes CEFR-Niveau freizuschalten."
            : "You have successfully completed the lesson! Your score has been recorded and will help unlock your next CEFR level.";
    } else {
        resultHeadline.textContent = lang === 'de' ? "Nicht ganz geschafft! 😕" : "Not quite there! 😕";
        resultIcon.innerHTML = '<i class="fa-solid fa-rotate-left" style="font-size: 4rem; color: var(--secondary); margin-bottom: 1rem;"></i>';
        resultMsg.textContent = lang === 'de'
            ? "Du benötigst mindestens 70%, um die Lektion abzuschließen. Mach dir keine Sorgen, du kannst es jederzeit wiederholen!"
            : "You need at least 70% to complete the lesson. Don't worry, you can retry anytime!";
    }
    
    // Post scores progress update to backend
    try {
        const result = await fetchAPI(`/api/lessons/${state.activeLesson.id}/complete`, {
            method: 'POST',
            body: { score: finalPercentage }
        });
        
        if (result.level_upgraded) {
            const levelUpMsg = lang === 'de' ? `Upgrade! Dein neues GER-Level ist ${result.new_level}!` : `Upgrade! Your new CEFR level is ${result.new_level}!`;
            showToast(levelUpMsg, 'success');
        }
    } catch (err) {}
}

// --- VOCABULARY TAB AND VIEW CONTROLLERS ---
async function handleVocabularyView() {
    const lang = state.language;
    document.getElementById('header-page-title').textContent = lang === 'de' ? "Vokabeln Trainer" : "Vocabulary Trainer";
    document.getElementById('header-page-subtitle').textContent = lang === 'de' ? "Umgang mit Karteikarten im Leitner-Lernkartensystem" : "Practice with flashcards in the Leitner study system";
    
    document.getElementById('page-vocabulary').style.display = 'block';
    
    const trainerTabBtn = document.getElementById('tab-btn-vocab-trainer');
    const dictTabBtn = document.getElementById('tab-btn-vocab-dictionary');
    const quizTabBtn = document.getElementById('tab-btn-vocab-quiz');
    
    const tabTrainer = document.getElementById('vocab-tab-trainer');
    const tabDict = document.getElementById('vocab-tab-dictionary');
    const tabQuiz = document.getElementById('vocab-tab-quiz');
    
    // Hide all tabs and remove active classes first
    [tabTrainer, tabDict, tabQuiz].forEach(tab => {
        if (tab) {
            tab.style.display = 'none';
            tab.classList.remove('active');
        }
    });
    [trainerTabBtn, dictTabBtn, quizTabBtn].forEach(btn => btn && btn.classList.remove('active'));
    
    // Determine which tab should be active
    if (dictTabBtn && dictTabBtn.classList.contains('active')) {
        dictTabBtn.classList.add('active');
        if (tabDict) {
            tabDict.style.display = 'block';
            tabDict.classList.add('active');
        }
        fetchAndRenderDictionary();
    } else if (quizTabBtn && quizTabBtn.classList.contains('active')) {
        quizTabBtn.classList.add('active');
        if (tabQuiz) {
            tabQuiz.style.display = 'block';
            tabQuiz.classList.add('active');
        }
        initVocabQuiz();
    } else {
        if (trainerTabBtn) trainerTabBtn.classList.add('active');
        if (tabTrainer) {
            tabTrainer.style.display = 'block';
            tabTrainer.classList.add('active');
        }
        loadVocabularyTrainer();
    }
}

async function loadVocabularyTrainer() {
    const lang = state.language;
    const container = document.getElementById('vocab-trainer-container');
    if (!container) return;
    
    try {
        const queue = await fetchAPI('/api/vocabulary?mode=spaced');
        state.vocabQueue = queue;
        state.currentVocabIndex = 0;
        
        document.getElementById('vocab-due-count').textContent = queue.length;
        
        if (queue.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 3rem 1.5rem;">
                    <i class="fa-solid fa-mug-hot" style="font-size: 4rem; color: var(--primary); margin-bottom: 1rem;"></i>
                    <h3>${lang === 'de' ? 'Alles gelernt!' : 'All learned!'}</h3>
                    <p style="color: var(--text-muted); margin-top: 8px;">${lang === 'de' ? 'Du hast derzeit keine fälligen Vokabeln zur Wiederholung. Komm später wieder oder lies neue Lektionen!' : 'You currently have no vocabulary words due for review. Come back later or study new lessons!'}</p>
                </div>
            `;
            return;
        }
        
        renderTrainerForMode();
        
    } catch (err) {}
}

function initTrainerModeButtons() {
    const modeBtns = document.querySelectorAll('.trainer-mode-btn');
    const lang = state.language;
    modeBtns.forEach(btn => {
        btn.onclick = () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.trainerMode = btn.dataset.mode;
            
            // Update button labels based on language
            updateModeButtonLabels();
            
            if (state.vocabQueue.length > 0) {
                renderTrainerForMode();
            }
        };
    });
    updateModeButtonLabels();
}

function updateModeButtonLabels() {
    const lang = state.language;
    const labels = {
        flashcards: lang === 'de' ? 'Karteikarten' : 'Flashcards',
        multiple_choice: 'Multiple Choice',
        writing: lang === 'de' ? 'Schreiben' : 'Writing'
    };
    document.querySelectorAll('.trainer-mode-btn').forEach(btn => {
        const span = btn.querySelector('span');
        if (span && labels[btn.dataset.mode]) {
            span.textContent = labels[btn.dataset.mode];
        }
    });
}

function renderTrainerForMode() {
    const container = document.getElementById('vocab-trainer-container');
    if (!container) return;
    const mode = state.trainerMode;
    const isDe = state.language === 'de';
    const item = state.vocabQueue[state.currentVocabIndex];
    if (!item) return;
    
    if (mode === 'flashcards') {
        container.innerHTML = `
            <div class="flashcard-container" id="flashcard-container">
                <div class="flashcard" id="flashcard">
                    <div class="card-face card-front">
                        <div class="card-vocab-pos" id="card-front-pos">Part of speech</div>
                        <div class="card-vocab-word" id="card-front-german">German Word</div>
                        <div style="margin-top: 1.5rem; text-align: center;">
                            <p style="font-weight: 600; color: var(--text-muted);">${isDe ? 'Beispielsatz:' : 'Example Sentence:'}</p>
                            <p class="vocab-example" id="card-front-example">German sentence</p>
                        </div>
                        <div class="card-hint">${isDe ? 'Klicken zum Umdrehen' : 'Click to flip'}</div>
                    </div>
                    <div class="card-face card-back">
                        <div class="card-vocab-pos" id="card-back-pos">Part of speech</div>
                        <div class="card-vocab-translation" id="card-back-english">English Translation</div>
                        <div style="margin-top: 1.5rem; text-align: center;">
                            <p style="font-weight: 600; color: var(--text-muted);">${isDe ? 'Übersetzung:' : 'Translation:'}</p>
                            <p class="vocab-example" id="card-back-example-translation">English sentence</p>
                        </div>
                        <div class="card-hint">${isDe ? 'Wusstest du es? Wähle unten:' : 'Did you know it? Choose below:'}</div>
                    </div>
                </div>
            </div>
            <div class="flashcard-actions" id="flashcard-actions" style="visibility: visible;">
                <button class="btn btn-outline btn-flashcard" id="btn-flash-incorrect" style="border-color: var(--error); color: var(--error);">
                    <i class="fa-solid fa-xmark"></i> ${isDe ? 'Falsch / Noch mal' : 'Incorrect / Retry'}
                </button>
                <button class="btn btn-primary btn-flashcard" id="btn-flash-correct" style="background-color: var(--success); color: white;">
                    <i class="fa-solid fa-check"></i> ${isDe ? 'Richtig gewusst!' : 'Correct / I knew it!'}
                </button>
            </div>
        `;
        initFlashcardActions();
        renderActiveFlashcard();
        
    } else if (mode === 'multiple_choice') {
        renderMultipleChoiceCard();
        
    } else if (mode === 'writing') {
        renderWritingCard();
    }
}

function renderMultipleChoiceCard() {
    const container = document.getElementById('vocab-trainer-container');
    const lang = state.language;
    const isDe = lang === 'de';
    const item = state.vocabQueue[state.currentVocabIndex];
    if (!item || !container) return;
    
    const posTranslated = isDe ? (item.part_of_speech === 'verb' ? 'Verb' : item.part_of_speech === 'noun' ? 'Nomen' : item.part_of_speech) : item.part_of_speech;
    
    // Generate 3 decoy options from same level in the queue
    const decoys = state.vocabQueue
        .filter((w, i) => i !== state.currentVocabIndex)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(w => w.english);
    
    // Pad decoys if not enough
    const fallbacks = ['the table', 'fast', 'to go', 'the house', 'to learn', 'the cat', 'beautiful', 'always'];
    while (decoys.length < 3) {
        const pick = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        if (!decoys.includes(pick) && pick !== item.english) decoys.push(pick);
    }
    
    const options = [item.english, ...decoys].sort(() => Math.random() - 0.5);
    
    container.innerHTML = `
        <div style="text-align: center; padding: 2rem 1.5rem;">
            <div style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600; margin-bottom: 0.3rem;">${item.level} · ${posTranslated}</div>
            <div style="font-size: 1.8rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">${item.german}</div>
            <div style="font-size: 0.95rem; color: var(--text-muted); font-style: italic; margin-bottom: 1.5rem;">${item.example_german}</div>
            <p style="font-weight: 600; color: var(--text-muted); margin-bottom: 1rem;">${isDe ? 'Was ist die richtige Übersetzung?' : 'What is the correct translation?'}</p>
            <div class="vocab-mc-options" id="vocab-mc-options">
                ${options.map(opt => `<div class="vocab-mc-option" data-answer="${opt.replace(/"/g, '&quot;')}">${opt}</div>`).join('')}
            </div>
            <div id="vocab-mc-feedback" style="margin-top: 1rem;"></div>
            <div id="vocab-mc-next" style="margin-top: 1rem; display: none;">
                <button class="vocab-next-btn" id="btn-vocab-mc-next"><i class="fa-solid fa-arrow-right"></i> ${isDe ? 'Nächstes Wort' : 'Next Word'}</button>
            </div>
        </div>
    `;
    
    // Bind option clicks
    const optionEls = container.querySelectorAll('.vocab-mc-option');
    optionEls.forEach(el => {
        el.onclick = () => {
            if (el.classList.contains('correct') || el.classList.contains('incorrect')) return;
            
            const selectedAnswer = el.dataset.answer;
            const isCorrect = selectedAnswer === item.english;
            
            // Disable all options
            optionEls.forEach(opt => {
                opt.style.pointerEvents = 'none';
                if (opt.dataset.answer === item.english) {
                    opt.classList.add('correct');
                }
            });
            
            if (!isCorrect) {
                el.classList.add('incorrect');
            }
            
            // Show feedback
            const feedback = document.getElementById('vocab-mc-feedback');
            if (isCorrect) {
                feedback.innerHTML = `<span style="color: var(--success); font-weight: 700;"><i class="fa-solid fa-check-circle"></i> ${isDe ? 'Richtig!' : 'Correct!'}</span>`;
            } else {
                feedback.innerHTML = `<span style="color: var(--error); font-weight: 700;"><i class="fa-solid fa-times-circle"></i> ${isDe ? 'Falsch!' : 'Incorrect!'}</span> <span style="color: var(--text-muted);">${isDe ? 'Richtige Antwort:' : 'Correct answer:'} <strong>${item.english}</strong></span>`;
            }
            
            // Submit review to backend
            submitVocabReview(item.id, isCorrect);
            
            // Show next button
            document.getElementById('vocab-mc-next').style.display = 'block';
        };
    });
    
    // Bind next button
    document.getElementById('btn-vocab-mc-next').onclick = () => {
        state.currentVocabIndex++;
        document.getElementById('vocab-due-count').textContent = Math.max(0, state.vocabQueue.length - state.currentVocabIndex);
        if (state.currentVocabIndex < state.vocabQueue.length) {
            renderMultipleChoiceCard();
        } else {
            handleVocabularyView();
        }
    };
}

function renderWritingCard() {
    const container = document.getElementById('vocab-trainer-container');
    const lang = state.language;
    const isDe = lang === 'de';
    const item = state.vocabQueue[state.currentVocabIndex];
    if (!item || !container) return;
    
    const posTranslated = isDe ? (item.part_of_speech === 'verb' ? 'Verb' : item.part_of_speech === 'noun' ? 'Nomen' : item.part_of_speech) : item.part_of_speech;
    
    container.innerHTML = `
        <div style="text-align: center; padding: 2rem 1.5rem;">
            <div style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600; margin-bottom: 0.3rem;">${item.level} · ${posTranslated}</div>
            <div style="font-size: 1.8rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">${item.german}</div>
            <div style="font-size: 0.95rem; color: var(--text-muted); font-style: italic; margin-bottom: 1.5rem;">${item.example_german}</div>
            <p style="font-weight: 600; color: var(--text-muted); margin-bottom: 0.75rem;">${isDe ? 'Schreibe die englische Übersetzung:' : 'Type the English translation:'}</p>
            <div class="vocab-writing-form">
                <input type="text" class="vocab-writing-input" id="vocab-writing-input" placeholder="${isDe ? 'Übersetzung eingeben...' : 'Enter translation...'}" autocomplete="off">
                <div class="vocab-char-helpers" id="vocab-char-helpers">
                    ${['ä','ö','ü','ß','Ä','Ö','Ü'].map(c => `<button type="button" class="btn btn-outline btn-sm" style="padding:4px 10px;font-size:1.05rem;font-weight:bold;min-width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:var(--radius-sm);">${c}</button>`).join('')}
                </div>
                <button class="vocab-check-btn" id="btn-vocab-write-check" disabled>${isDe ? 'Prüfen' : 'Check'}</button>
            </div>
            <div id="vocab-write-feedback" style="margin-top: 1rem;"></div>
            <div id="vocab-write-next" style="margin-top: 1rem; display: none;">
                <button class="vocab-next-btn" id="btn-vocab-write-next"><i class="fa-solid fa-arrow-right"></i> ${isDe ? 'Nächstes Wort' : 'Next Word'}</button>
            </div>
        </div>
    `;
    
    const input = document.getElementById('vocab-writing-input');
    const checkBtn = document.getElementById('btn-vocab-write-check');
    
    // Bind special char buttons
    document.querySelectorAll('#vocab-char-helpers button').forEach(btn => {
        btn.onclick = (e) => {
            e.preventDefault();
            const char = btn.textContent;
            const start = input.selectionStart;
            const end = input.selectionEnd;
            const text = input.value;
            input.value = text.substring(0, start) + char + text.substring(end);
            input.focus();
            input.selectionStart = input.selectionEnd = start + 1;
            input.dispatchEvent(new Event('input'));
        };
    });
    
    input.oninput = () => {
        checkBtn.disabled = input.value.trim() === '';
    };
    
    input.onkeydown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (!checkBtn.disabled && checkBtn.style.display !== 'none') {
                checkBtn.click();
            } else {
                const nextBtn = document.getElementById('btn-vocab-write-next');
                if (nextBtn && nextBtn.offsetParent !== null) nextBtn.click();
            }
        }
    };
    
    checkBtn.onclick = () => {
        const userVal = input.value.trim();
        const userNorm = userVal.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, '').replace(/\s+/g, ' ').trim();
        const correctNorm = item.english.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, '').replace(/\s+/g, ' ').trim();
        
        const isCorrect = userNorm === correctNorm;
        
        input.disabled = true;
        input.classList.add(isCorrect ? 'correct' : 'incorrect');
        checkBtn.style.display = 'none';
        
        const feedback = document.getElementById('vocab-write-feedback');
        if (isCorrect) {
            feedback.innerHTML = `<span style="color: var(--success); font-weight: 700;"><i class="fa-solid fa-check-circle"></i> ${isDe ? 'Perfekt!' : 'Perfect!'}</span>`;
        } else {
            feedback.innerHTML = `<span style="color: var(--error); font-weight: 700;"><i class="fa-solid fa-times-circle"></i> ${isDe ? 'Leider falsch.' : 'Incorrect.'}</span> <span style="color: var(--text-muted);">${isDe ? 'Richtige Antwort:' : 'Correct answer:'} <strong style="color: var(--success); text-decoration: underline;">${item.english}</strong></span>`;
        }
        
        submitVocabReview(item.id, isCorrect);
        document.getElementById('vocab-write-next').style.display = 'block';
    };
    
    document.getElementById('btn-vocab-write-next').onclick = () => {
        state.currentVocabIndex++;
        document.getElementById('vocab-due-count').textContent = Math.max(0, state.vocabQueue.length - state.currentVocabIndex);
        if (state.currentVocabIndex < state.vocabQueue.length) {
            renderWritingCard();
        } else {
            handleVocabularyView();
        }
    };
    
    input.focus();
}

async function submitVocabReview(vocabId, isCorrect) {
    const lang = state.language;
    try {
        await fetchAPI('/api/vocab/review', {
            method: 'POST',
            body: { vocab_id: vocabId, is_correct: isCorrect }
        });
        const successMsg = lang === 'de' ? 'Karte wandert eine Box weiter.' : 'Card moves to the next box.';
        const failureMsg = lang === 'de' ? 'Zurück in Box 1.' : 'Back to Box 1.';
        showToast(isCorrect ? successMsg : failureMsg, isCorrect ? 'success' : 'info');
    } catch (err) {}
}

function initVocabularyTabs() {
    const btnTrainer = document.getElementById('tab-btn-vocab-trainer');
    const btnDict = document.getElementById('tab-btn-vocab-dictionary');
    const btnQuiz = document.getElementById('tab-btn-vocab-quiz');
    const tabTrainer = document.getElementById('vocab-tab-trainer');
    const tabDict = document.getElementById('vocab-tab-dictionary');
    const tabQuiz = document.getElementById('vocab-tab-quiz');
    
    const resetTabs = () => {
        [btnTrainer, btnDict, btnQuiz].forEach(btn => btn && btn.classList.remove('active'));
        [tabTrainer, tabDict, tabQuiz].forEach(tab => {
            if (tab) {
                tab.style.display = 'none';
                tab.classList.remove('active');
            }
        });
    };
    
    if (btnTrainer && tabTrainer) {
        btnTrainer.onclick = () => {
            resetTabs();
            btnTrainer.classList.add('active');
            tabTrainer.style.display = 'block';
            tabTrainer.classList.add('active');
            loadVocabularyTrainer();
        };
    }
    
    if (btnDict && tabDict) {
        btnDict.onclick = () => {
            resetTabs();
            btnDict.classList.add('active');
            tabDict.style.display = 'block';
            tabDict.classList.add('active');
            state.dictionary.page = 1;
            fetchAndRenderDictionary();
        };
    }
    
    if (btnQuiz && tabQuiz) {
        btnQuiz.onclick = () => {
            resetTabs();
            btnQuiz.classList.add('active');
            tabQuiz.style.display = 'block';
            tabQuiz.classList.add('active');
            initVocabQuiz();
        };
    }
    
    initTrainerModeButtons();
}

function initVocabQuiz() {
    document.getElementById('vocab-quiz-intro-section').style.display = 'block';
    document.getElementById('vocab-quiz-interface-section').style.display = 'none';
    document.getElementById('vocab-quiz-result-section').style.display = 'none';
    
    const startBtn = document.getElementById('btn-vocab-start-quiz');
    if (startBtn) {
        startBtn.onclick = () => startVocabQuiz();
    }
    
    const restartBtn = document.getElementById('btn-vocab-quiz-restart');
    if (restartBtn) {
        restartBtn.onclick = () => {
            initVocabQuiz();
        };
    }
}

async function startVocabQuiz() {
    const lang = state.language;
    const userLevel = (state.user && state.user.current_level) || 'A1';
    
    try {
        const words = await fetchAPI(`/api/vocabulary?level=${userLevel}`);
        if (!words || words.length < 5) {
            showToast(lang === 'de' ? 'Nicht genügend Wörter für ein Quiz.' : 'Not enough words to generate a quiz.', 'error');
            return;
        }
        
        const shuffled = words.sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, Math.min(10, shuffled.length));
        
        state.vocabQuiz.questions = selected.map(word => {
            const decoys = words
                .filter(w => w.id !== word.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 3)
                .map(w => w.english);
            
            while (decoys.length < 3) {
                const fallbacks = ['the window', 'to read', 'the child', 'heavy', 'new', 'old'];
                const pick = fallbacks[Math.floor(Math.random() * fallbacks.length)];
                if (!decoys.includes(pick) && pick !== word.english) decoys.push(pick);
            }
            
            const options = [word.english, ...decoys].sort(() => Math.random() - 0.5);
            
            return {
                german: word.german,
                english: word.english,
                options: options,
                example: word.example_german
            };
        });
        
        state.vocabQuiz.currentIndex = 0;
        state.vocabQuiz.score = 0;
        
        document.getElementById('vocab-quiz-intro-section').style.display = 'none';
        document.getElementById('vocab-quiz-interface-section').style.display = 'flex';
        document.getElementById('vocab-quiz-result-section').style.display = 'none';
        
        renderVocabQuizQuestion();
        
    } catch (err) {
        showToast('Error generating vocab quiz.', 'error');
    }
}

function renderVocabQuizQuestion() {
    const quiz = state.vocabQuiz;
    const current = quiz.questions[quiz.currentIndex];
    const lang = state.language;
    const isDe = lang === 'de';
    
    quiz.userAnswer = null;
    quiz.checked = false;
    
    const progressText = isDe 
        ? `Frage ${quiz.currentIndex + 1} von ${quiz.questions.length}` 
        : `Question ${quiz.currentIndex + 1} of ${quiz.questions.length}`;
    document.getElementById('vocab-quiz-question-number').textContent = progressText;
    
    const percentage = (quiz.currentIndex / quiz.questions.length) * 100;
    document.getElementById('vocab-quiz-progress-fill').style.width = `${percentage}%`;
    
    const checkBtn = document.getElementById('btn-vocab-quiz-check');
    const nextBtn = document.getElementById('btn-vocab-quiz-next');
    
    checkBtn.textContent = isDe ? 'Prüfen' : 'Check';
    checkBtn.style.display = 'block';
    checkBtn.disabled = true;
    
    nextBtn.style.display = 'none';
    
    const card = document.getElementById('vocab-quiz-question-card');
    card.innerHTML = `
        <div style="text-align: center; margin-bottom: 1.5rem;">
            <div style="font-size: 2.2rem; font-weight: 800; color: var(--primary); margin-bottom: 0.5rem;">${current.german}</div>
            <p style="font-style: italic; color: var(--text-muted); font-size: 1.05rem;">${current.example || ''}</p>
            <p style="font-weight: 600; margin-top: 1rem; color: var(--text-main);">
                ${isDe ? 'Was ist die richtige englische Übersetzung?' : 'What is the correct English translation?'}
            </p>
        </div>
        
        <div class="quiz-options">
            ${current.options.map(opt => `
                <div class="quiz-option" data-option="${opt.replace(/"/g, '&quot;')}">
                    ${opt}
                </div>
            `).join('')}
        </div>
        <div id="vocab-quiz-explanation-box" class="quiz-explanation" style="display: none; margin-top: 1.5rem;"></div>
    `;
    
    const optionEls = card.querySelectorAll('.quiz-option');
    optionEls.forEach(el => {
        el.onclick = () => {
            if (quiz.checked) return;
            
            optionEls.forEach(opt => opt.classList.remove('selected'));
            el.classList.add('selected');
            quiz.userAnswer = el.dataset.option;
            checkBtn.disabled = false;
        };
    });
    
    checkBtn.onclick = () => {
        if (quiz.checked) return;
        quiz.checked = true;
        
        const isCorrect = quiz.userAnswer === current.english;
        if (isCorrect) quiz.score++;
        
        optionEls.forEach(opt => {
            opt.style.pointerEvents = 'none';
            if (opt.dataset.option === current.english) {
                opt.classList.add('correct');
            } else if (opt.dataset.option === quiz.userAnswer) {
                opt.classList.add('incorrect');
            }
        });
        
        checkBtn.style.display = 'none';
        nextBtn.style.display = 'block';
        
        const expBox = document.getElementById('vocab-quiz-explanation-box');
        expBox.style.display = 'block';
        if (isCorrect) {
            expBox.innerHTML = `<span style="color: var(--success); font-weight:700;"><i class="fa-solid fa-circle-check"></i> ${isDe ? 'Richtig!' : 'Correct!'}</span>`;
        } else {
            expBox.innerHTML = `
                <span style="color: var(--error); font-weight:700;"><i class="fa-solid fa-circle-xmark"></i> ${isDe ? 'Falsch.' : 'Incorrect.'}</span>
                <div style="margin-top: 5px;">${isDe ? 'Richtige Antwort:' : 'Correct answer:'} <strong>${current.english}</strong></div>
            `;
        }
    };
    
    nextBtn.onclick = () => {
        quiz.currentIndex++;
        if (quiz.currentIndex < quiz.questions.length) {
            renderVocabQuizQuestion();
        } else {
            showVocabQuizResults();
        }
    };
}

function showVocabQuizResults() {
    const quiz = state.vocabQuiz;
    const lang = state.language;
    const isDe = lang === 'de';
    
    document.getElementById('vocab-quiz-interface-section').style.display = 'none';
    document.getElementById('vocab-quiz-result-section').style.display = 'block';
    
    const percentage = Math.round((quiz.score / quiz.questions.length) * 100);
    document.getElementById('vocab-quiz-result-score').textContent = `${percentage}% (${quiz.score}/${quiz.questions.length})`;
    
    const msgEl = document.getElementById('vocab-quiz-result-message');
    const headlineEl = document.getElementById('vocab-quiz-result-headline');
    
    if (percentage >= 70) {
        headlineEl.textContent = isDe ? 'Ausgezeichnet! 🏆' : 'Excellent! 🏆';
        msgEl.textContent = isDe 
            ? 'Du hast ein fantastisches Vokabelwissen bewiesen!' 
            : 'You have shown fantastic vocabulary knowledge!';
    } else {
        headlineEl.textContent = isDe ? 'Versuch es noch mal! 📚' : 'Keep practicing! 📚';
        msgEl.textContent = isDe 
            ? 'Übe weiter deine Vokabeln mit den Karteikarten und versuche es erneut.' 
            : 'Keep reviewing your vocabulary cards and try again.';
    }
}

async function fetchAndRenderDictionary() {
    const lang = state.language;
    const tbody = document.getElementById('dict-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 3rem;"><i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; color: var(--primary);"></i></td></tr>`;
    
    try {
        const url = `/api/vocabulary?paginate=true&page=${state.dictionary.page}&limit=${state.dictionary.limit}&search=${encodeURIComponent(state.dictionary.search)}&level=${state.dictionary.level}&lesson_id=${state.dictionary.lessonId}`;
        const data = await fetchAPI(url);
        
        tbody.innerHTML = '';
        
        if (!data.words || data.words.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 3rem; color: var(--text-muted); font-weight: 500;">${lang === 'de' ? 'Keine Wörter gefunden.' : 'No words found.'}</td></tr>`;
            document.getElementById('dict-total-count').textContent = '0';
            document.getElementById('dict-page-indicator').textContent = lang === 'de' ? 'Seite 1 von 1' : 'Page 1 of 1';
            document.getElementById('btn-dict-prev').disabled = true;
            document.getElementById('btn-dict-next').disabled = true;
            return;
        }
        
        state.dictionary.totalPages = data.pages;
        document.getElementById('dict-total-count').textContent = data.total;
        
        const pageIndicatorText = lang === 'de' ? `Seite ${data.page} von ${data.pages}` : `Page ${data.page} of ${data.pages}`;
        document.getElementById('dict-page-indicator').textContent = pageIndicatorText;
        
        document.getElementById('btn-dict-prev').disabled = data.page <= 1;
        document.getElementById('btn-dict-next').disabled = data.page >= data.pages;
        
        data.words.forEach(item => {
            const row = document.createElement('tr');
            const posTranslated = lang === 'de' ? (item.part_of_speech === 'verb' ? 'Verb' : item.part_of_speech === 'noun' ? 'Nomen' : item.part_of_speech) : item.part_of_speech;
            
            row.innerHTML = `
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button class="btn-speaker" title="Aussprache hören / Hear pronunciation" style="background: none; border: none; color: var(--secondary); cursor: pointer; padding: 4px; font-size: 1.1rem; display: flex; align-items: center; justify-content: center; transition: color 0.2s;">
                            <i class="fa-solid fa-volume-high"></i>
                        </button>
                        <div class="vocab-item-german" style="font-weight: 700; color: var(--primary); font-size: 1.1rem;">${item.german}</div>
                    </div>
                    <div class="vocab-example" style="margin-left: 28px; font-size: 0.95rem; margin-top: 4px; color: var(--text-main); font-style: italic;">${item.example_german}</div>
                </td>
                <td>
                    <div style="font-weight: 600; color: var(--text-main); font-size: 1.05rem;">${item.english}</div>
                    <div class="vocab-example" style="font-style: normal; color: var(--text-muted); font-size: 0.95rem; margin-top: 4px;">${item.example_english}</div>
                </td>
                <td>
                    <span style="font-size:0.8rem; padding:4px 8px; background-color:var(--border-color); border-radius:4px; font-weight:600; text-transform:capitalize; display: inline-block;">${posTranslated}</span>
                </td>
                <td>
                    <span class="level-badge" style="font-size:0.8rem; padding:2px 6px; font-weight: 700;">${item.level}</span>
                </td>
            `;
            
            const speakerBtn = row.querySelector('.btn-speaker');
            if (speakerBtn) {
                speakerBtn.onclick = (e) => {
                    e.stopPropagation();
                    speakGerman(item.german);
                };
            }
            
            tbody.appendChild(row);
        });
        
    } catch (err) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 3rem; color: var(--error);">${lang === 'de' ? 'Fehler beim Laden.' : 'Error loading vocabulary.'}</td></tr>`;
    }
}

function initDictionaryEvents() {
    const searchInput = document.getElementById('dict-search-input');
    const levelFilter = document.getElementById('dict-level-filter');
    const lessonFilter = document.getElementById('dict-lesson-filter');
    const prevBtn = document.getElementById('btn-dict-prev');
    const nextBtn = document.getElementById('btn-dict-next');
    const limitSelect = document.getElementById('dict-limit-select');
    
    let debounceTimer;
    if (searchInput) {
        searchInput.oninput = () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                state.dictionary.search = searchInput.value;
                state.dictionary.page = 1;
                fetchAndRenderDictionary();
            }, 300);
        };
    }
    
    if (levelFilter) {
        levelFilter.onchange = () => {
            state.dictionary.level = levelFilter.value;
            state.dictionary.page = 1;
            fetchAndRenderDictionary();
        };
    }
    
    if (lessonFilter) {
        lessonFilter.onchange = () => {
            state.dictionary.lessonId = lessonFilter.value;
            state.dictionary.page = 1;
            fetchAndRenderDictionary();
        };
    }
    
    if (prevBtn) {
        prevBtn.onclick = () => {
            if (state.dictionary.page > 1) {
                state.dictionary.page--;
                fetchAndRenderDictionary();
            }
        };
    }
    
    if (nextBtn) {
        nextBtn.onclick = () => {
            if (state.dictionary.page < state.dictionary.totalPages) {
                state.dictionary.page++;
                fetchAndRenderDictionary();
            }
        };
    }
    
    if (limitSelect) {
        limitSelect.onchange = () => {
            state.dictionary.limit = parseInt(limitSelect.value);
            state.dictionary.page = 1;
            fetchAndRenderDictionary();
        };
    }
}

function speakGerman(text) {
    if (!('speechSynthesis' in window)) {
        showToast('Text-to-speech not supported in this browser.', 'error');
        return;
    }
    
    window.speechSynthesis.cancel();
    
    // Clean text: if it has articles or commas, we clean it slightly or speak it.
    // e.g. "der Tisch" -> speak "der Tisch". That is correct.
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    
    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find(voice => voice.lang.startsWith('de'));
    if (deVoice) {
        utterance.voice = deVoice;
    }
    
    window.speechSynthesis.speak(utterance);
}

function renderActiveFlashcard() {
    const idx = state.currentVocabIndex;
    const item = state.vocabQueue[idx];
    const lang = state.language;
    if (!item) return;
    
    // Make sure card is not flipped and actions are hidden
    const card = document.getElementById('flashcard');
    if (card) card.classList.remove('flipped');
    
    const actions = document.getElementById('flashcard-actions');
    if (actions) actions.style.visibility = 'hidden';
    
    const posTranslated = lang === 'de' ? (item.part_of_speech === 'verb' ? 'Verb' : item.part_of_speech === 'noun' ? 'Nomen' : item.part_of_speech) : item.part_of_speech;
    
    // Front side
    const frontGerman = document.getElementById('card-front-german');
    const frontPos = document.getElementById('card-front-pos');
    const frontExample = document.getElementById('card-front-example');
    if (frontGerman) frontGerman.textContent = item.german;
    if (frontPos) frontPos.textContent = `${item.level} · ${posTranslated}`;
    if (frontExample) frontExample.textContent = item.example_german;
    
    // Back side
    const backEnglish = document.getElementById('card-back-english');
    const backPos = document.getElementById('card-back-pos');
    const backExTrans = document.getElementById('card-back-example-translation');
    if (backEnglish) backEnglish.textContent = item.english;
    if (backPos) backPos.textContent = `${item.level} · ${posTranslated}`;
    if (backExTrans) backExTrans.textContent = item.example_english;
}

function initFlashcardActions() {
    const card = document.getElementById('flashcard');
    const btnCorrect = document.getElementById('btn-flash-correct');
    const btnIncorrect = document.getElementById('btn-flash-incorrect');
    if (!card || !btnCorrect || !btnIncorrect) return;
    
    card.onclick = () => {
        card.classList.toggle('flipped');
        const isFlipped = card.classList.contains('flipped');
        const actions = document.getElementById('flashcard-actions');
        if (actions) {
            actions.style.visibility = isFlipped ? 'visible' : 'hidden';
        }
    };
    
    const submitReview = async (isCorrect) => {
        const item = state.vocabQueue[state.currentVocabIndex];
        if (!item) return;
        
        await submitVocabReview(item.id, isCorrect);
        
        // Advance index
        state.currentVocabIndex++;
        document.getElementById('vocab-due-count').textContent = Math.max(0, state.vocabQueue.length - state.currentVocabIndex);
        
        if (state.currentVocabIndex < state.vocabQueue.length) {
            renderActiveFlashcard();
        } else {
            handleVocabularyView(); // refresh, will show "All Learned" view
        }
    };
    
    btnCorrect.onclick = (e) => {
        e.stopPropagation();
        submitReview(true);
    };
    
    btnIncorrect.onclick = (e) => {
        e.stopPropagation();
        submitReview(false);
    };
}

// --- PROFILE & ACHIEVEMENTS VIEW ---
async function handleProfileView() {
    const lang = state.language;
    document.getElementById('header-page-title').textContent = locales[lang].profile_page_title;
    document.getElementById('header-page-subtitle').textContent = locales[lang].profile_page_subtitle;
    
    document.getElementById('page-profile').style.display = 'block';
    
    try {
        const data = await fetchAPI('/api/user/progress');
        
        document.getElementById('profile-username').textContent = data.user.username;
        document.getElementById('profile-email').textContent = data.user.email;
        document.getElementById('profile-avatar').textContent = data.user.username[0].toUpperCase();
        
        const levelLabel = lang === 'de' ? `Niveau ${data.user.current_level} (GER)` : `Level ${data.user.current_level} (CEFR)`;
        document.getElementById('profile-level').textContent = levelLabel;
        
        // Joined date format
        const joinedDate = new Date(data.user.created_at);
        document.getElementById('profile-joined').textContent = joinedDate.toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
        
        // Render guest upgrade CTA if guest
        const upgradeSection = document.getElementById('profile-guest-upgrade-section');
        if (upgradeSection) {
            if (state.user && state.user.is_guest) {
                upgradeSection.style.display = 'block';
                const warningText = lang === 'de' ? 'Gast-Modus aktiv (Fortschritt ist temporär)' : 'Guest mode active (progress is temporary)';
                const registerText = lang === 'de' ? 'Jetzt registrieren, um Fortschritt dauerhaft zu speichern' : 'Register now to save your progress permanently';
                upgradeSection.innerHTML = `
                    <div style="background: linear-gradient(135deg, rgba(214, 48, 49, 0.1), rgba(201, 154, 46, 0.05)); border: 1px solid var(--secondary); padding: 1.2rem; border-radius: var(--radius-md); text-align: center; margin-top: 1rem;">
                        <p style="color: var(--secondary); font-weight: 700; font-size: 0.95rem; margin-bottom: 10px;">${warningText}</p>
                        <button class="btn btn-secondary btn-sm" id="btn-profile-upgrade" style="width: 100%; font-weight: 700;">${registerText}</button>
                    </div>
                `;
                document.getElementById('btn-profile-upgrade').onclick = () => {
                    appRouter.navigate('/register');
                };
            } else {
                upgradeSection.style.display = 'none';
            }
        }
        
        // Badges calculation
        // Badge 1: Welcome (Always unlocked)
        document.getElementById('badge-welcome').classList.add('unlocked');
        
        // Badge 2: 3 days streak
        if (data.streak >= 3) {
            document.getElementById('badge-streak-3').classList.add('unlocked');
        } else {
            document.getElementById('badge-streak-3').classList.remove('unlocked');
        }
        
        // Badge 3: 3 lessons completed
        if (data.completed_lessons >= 3) {
            document.getElementById('badge-lessons-3').classList.add('unlocked');
        } else {
            document.getElementById('badge-lessons-3').classList.remove('unlocked');
        }
        
        // Badge 4: 10 vocabulary words studied
        if (data.total_vocab_studied >= 10) {
            document.getElementById('badge-vocab-10').classList.add('unlocked');
        } else {
            document.getElementById('badge-vocab-10').classList.remove('unlocked');
        }
        
        // Badge 5: A2 unlocked
        const levelsOrder = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
        const currentIdx = levelsOrder.indexOf(data.user.current_level);
        if (currentIdx >= 1) {
            document.getElementById('badge-level-a2').classList.add('unlocked');
        } else {
            document.getElementById('badge-level-a2').classList.remove('unlocked');
        }
        
        // Badge 6: B1 unlocked
        if (currentIdx >= 2) {
            document.getElementById('badge-level-b1').classList.add('unlocked');
        } else {
            document.getElementById('badge-level-b1').classList.remove('unlocked');
        }
        
    } catch (err) {}
}



// --- INITIALIZE SPA ROUTER ---
appRouter.addRoute('/landing', () => {
    document.getElementById('page-landing-wrapper').style.display = 'flex';
    document.getElementById('app-container').style.display = 'none';
    document.getElementById('page-landing').style.display = 'block';
    document.getElementById('page-auth').style.display = 'none';
});
appRouter.addRoute('/auth', () => {
    document.getElementById('page-landing-wrapper').style.display = 'flex';
    document.getElementById('app-container').style.display = 'none';
    document.getElementById('page-landing').style.display = 'none';
    document.getElementById('page-auth').style.display = 'block';
    if (window.setAuthFormMode) {
        window.setAuthFormMode(false);
    }
});
appRouter.addRoute('/register', () => {
    document.getElementById('page-landing-wrapper').style.display = 'flex';
    document.getElementById('app-container').style.display = 'none';
    document.getElementById('page-landing').style.display = 'none';
    document.getElementById('page-auth').style.display = 'block';
    if (window.setAuthFormMode) {
        window.setAuthFormMode(true);
    }
});
appRouter.addRoute('/dashboard', () => handleDashboardView());
appRouter.addRoute('/courses', () => handleCoursesView());
appRouter.addRoute('/lessons/:id', (params) => handleLessonDetailView(params));
appRouter.addRoute('/vocabulary', () => handleVocabularyView());
appRouter.addRoute('/profile', () => handleProfileView());

// Mobile nav menu toggler
function initMobileNav() {
    const toggle = document.getElementById('dw-mobile-toggle-btn');
    const menu = document.getElementById('dw-nav-menu');
    
    if (toggle && menu) {
        toggle.onclick = (e) => {
            e.stopPropagation();
            menu.classList.toggle('open');
        };
        
        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains('open')) {
                menu.classList.remove('open');
            }
        });

        // Close menu when clicking on a nav link
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
            });
        });
    }
}

function initLanguageToggle() {
    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
        toggleBtn.onclick = () => {
            state.language = state.language === 'de' ? 'en' : 'de';
            localStorage.setItem('language', state.language);
            translatePage();
            
            // Re-render current page context to update dynamic strings
            const hash = window.location.hash || '#/landing';
            const path = hash.substring(1) || '/landing';
            
            if (path === '/dashboard') {
                handleDashboardView();
            } else if (path === '/courses') {
                handleCoursesView();
            } else if (path.startsWith('/lessons/')) {
                const lessonId = path.split('/').pop();
                handleLessonDetailView({ id: lessonId });
            } else if (path === '/vocabulary') {
                handleVocabularyView();
            } else if (path === '/profile') {
                handleProfileView();
            }
        };
    }
}

// --- APP ENTRY POINT ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAuthForms();
    initLessonTabs();
    initVocabularyTabs();
    initQuizActions();
    initMobileNav();
    initLanguageToggle();
    initDictionaryEvents();
    
    // Check initial session authentication status
    checkAuthStatus();
});
