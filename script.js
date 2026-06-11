// =========================================================================
// --- BASE DE DONNÉES DU STADE (140 Mots du Sport sur 7 Niveaux) ---
// =========================================================================
const sportsData = [
    // NIVEAU 1 : Les Sports Collectifs Populaires (20 mots)
    { en: "Soccer", fr: "Football", emoji: "⚽", level: 1 },
    { en: "Basketball", fr: "Basketball", emoji: "🏀", level: 1 },
    { en: "American football", fr: "Football américain", emoji: "🏈", level: 1 },
    { en: "Baseball", fr: "Baseball", emoji: "⚾", level: 1 },
    { en: "Volleyball", fr: "Volleyball", emoji: "🏐", level: 1 },
    { en: "Rugby", fr: "Rugby", emoji: "🏉", level: 1 },
    { en: "Hockey", fr: "Hockey", emoji: "🏒", level: 1 },
    { en: "Cricket", fr: "Cricket", emoji: "🏏", level: 1 },
    { en: "Handball", fr: "Handball", emoji: "🤾", level: 1 },
    { en: "Water polo", fr: "Water-polo", emoji: "🤽", level: 1 },
    { en: "Lacrosse", fr: "Crosse", emoji: "🥍", level: 1 },
    { en: "Ultimate frisbee", fr: "Ultimate frisbee", emoji: "🥏", level: 1 },
    { en: "Softball", fr: "Softball", emoji: "🥎", level: 1 },
    { en: "Polo", fr: "Polo", emoji: "🏇", level: 1 },
    { en: "Futsal", fr: "Futsal", emoji: "⚽", level: 1 },
    { en: "Dodgeball", fr: "Balle au prisonnier", emoji: "☄️", level: 1 },
    { en: "Ice hockey", fr: "Hockey sur glace", emoji: "🏒", level: 1 },
    { en: "Field hockey", fr: "Hockey sur gazon", emoji: "🏑", level: 1 },
    { en: "Beach volleyball", fr: "Beach-volley", emoji: "🏖️", level: 1 },
    { en: "Team", fr: "Équipe", emoji: "👥", level: 1 },

    // NIVEAU 2 : L'Équipement Athlétique Universel (20 mots)
    { en: "Ball", fr: "Ballon / Balle", emoji: "⚽", level: 2 },
    { en: "Racket", fr: "Raquette", emoji: "🎾", level: 2 },
    { en: "Bat", fr: "Batte", emoji: "🏏", level: 2 },
    { en: "Jersey", fr: "Maillot", emoji: "👕", level: 2 },
    { en: "Cleats", fr: "Crampons (Chaussures)", emoji: "👟", level: 2 },
    { en: "Helmet", fr: "Casque", emoji: "🪖", level: 2 },
    { en: "Gloves", fr: "Gants", emoji: "🧤", level: 2 },
    { en: "Net", fr: "Filet", emoji: "🕸️", level: 2 },
    { en: "Skates", fr: "Patins", emoji: "⛸️", level: 2 },
    { en: "Stick", fr: "Crosse / Bâton", emoji: "🏑", level: 2 },
    { en: "Shinguards", fr: "Protège-tibias", emoji: "🛡️", level: 2 },
    { en: "Goggles", fr: "Lunettes de protection", emoji: "🥽", level: 2 },
    { en: "Skateboard", fr: "Skateboard", emoji: "🛹", level: 2 },
    { en: "Bicycle", fr: "Vélo", emoji: "🚲", level: 2 },
    { en: "Shuttlecock", fr: "Volant de badminton", emoji: "🏸", level: 2 },
    { en: "Puck", fr: "Palet / Puck", emoji: "🥏", level: 2 },
    { en: "Hoop", fr: "Panier / Cerceau", emoji: "🏀", level: 2 },
    { en: "Pads", fr: "Protections / Genouillères", emoji: "🛡️", level: 2 },
    { en: "Surfboard", fr: "Planche de surf", emoji: "🏄", level: 2 },
    { en: "Dumbbell", fr: "Haltère", emoji: "🏋️", level: 2 },

    // NIVEAU 3 : Le Terrain, les Infrastructures & Lieux (20 mots)
    { en: "Stadium", fr: "Stade", emoji: "🏟️", level: 3 },
    { en: "Pitch", fr: "Terrain / Pelouse", emoji: "🌱", level: 3 },
    { en: "Court", fr: "Court / Terrain de salle", emoji: "🧱", level: 3 },
    { en: "Gym", fr: "Gymnase / Salle de sport", emoji: "🏋️", level: 3 },
    { en: "Track", fr: "Piste d'athlétisme", emoji: "🏃", level: 3 },
    { en: "Pool", fr: "Piscine", emoji: "🏊", level: 3 },
    { en: "Ring", fr: "Ring de boxe", emoji: "🟥", level: 3 },
    { en: "Rink", fr: "Patinoire", emoji: "❄️", level: 3 },
    { en: "Course", fr: "Parcours / Terrain de golf", emoji: "⛳", level: 3 },
    { en: "Bench", fr: "Banc de touche", emoji: "🪑", level: 3 },
    { en: "Locker room", fr: "Vestiaire", emoji: "🚪", level: 3 },
    { en: "Grandstand", fr: "Tribunes / Gradins", emoji: "👥", level: 3 },
    { en: "Slope", fr: "Piste de ski", emoji: "🎿", level: 3 },
    { en: "Skatepark", fr: "Skatepark", emoji: "🛹", level: 3 },
    { en: "Goal", fr: "But / Cages", emoji: "🥅", level: 3 },
    { en: "Baseline", fr: "Ligne de fond", emoji: "➖", level: 3 },
    { en: "Sideline", fr: "Ligne de touche", emoji: "➖", level: 3 },
    { en: "Diamond", fr: "Terrain de baseball", emoji: "💎", level: 3 },
    { en: "Halfway line", fr: "Ligne médiane", emoji: "➖", level: 3 },
    { en: "Arena", fr: "Arène / Salle omnisports", emoji: "🏟️", level: 3 },

    // NIVEAU 4 : Actions de Jeu, Mouvements & Verbes (20 mots)
    { en: "Run", fr: "Courir", emoji: "🏃", level: 4 },
    { en: "Jump", fr: "Sauter", emoji: "🦘", level: 4 },
    { en: "Kick", fr: "Tirer / Frapper du pied", emoji: "👟", level: 4 },
    { en: "Throw", fr: "Lancer", emoji: "☄️", level: 4 },
    { en: "Catch", fr: "Attraper", emoji: "🤲", level: 4 },
    { en: "Pass", fr: "Passer", emoji: "➡️", level: 4 },
    { en: "Score", fr: "Marquer (Un point/but)", emoji: "🎯", level: 4 },
    { en: "Hit", fr: "Frapper (Batte/Raquette)", emoji: "💥", level: 4 },
    { en: "Shoot", fr: "Tirer au but", emoji: "🚀", level: 4 },
    { en: "Dribble", fr: "Dribbler", emoji: "🔀", level: 4 },
    { en: "Tackle", fr: "Tacler / Intercepter", emoji: "🛑", level: 4 },
    { en: "Swim", fr: "Nager", emoji: "🏊", level: 4 },
    { en: "Dive", fr: "Plonger", emoji: "🤿", level: 4 },
    { en: "Skate", fr: "Patiner / Skater", emoji: "🛹", level: 4 },
    { en: "Serve", fr: "Servir / Faire un service", emoji: "🎾", level: 4 },
    { en: "Block", fr: "Bloquer / Contrer", emoji: "🛡️", level: 4 },
    { en: "Defend", fr: "Défendre", emoji: "🧱", level: 4 },
    { en: "Attack", fr: "Attaquer", emoji: "⚔️", level: 4 },
    { en: "Sprint", fr: "Sprinter", emoji: "⚡", level: 4 },
    { en: "Train", fr: "S'entraîner", emoji: "📋", level: 4 },

    // NIVEAU 5 : Sports Individuels, Combat & Aquatiques (20 mots)
    { en: "Tennis", fr: "Tennis", emoji: "🎾", level: 5 },
    { en: "Athletics", fr: "Athlétisme", emoji: "🏃", level: 5 },
    { en: "Swimming", fr: "Natation", emoji: "🏊", level: 5 },
    { en: "Boxing", fr: "Boxe", emoji: "🥊", level: 5 },
    { en: "Gymnastics", fr: "Gymnastique", emoji: "🤸", level: 5 },
    { en: "Golf", fr: "Golf", emoji: "⛳", level: 5 },
    { en: "Cycling", fr: "Cyclisme", emoji: "🚲", level: 5 },
    { en: "Martial arts", fr: "Arts martiaux", emoji: "🥋", level: 5 },
    { en: "Skiing", fr: "Ski", emoji: "🎿", level: 5 },
    { en: "Surfing", fr: "Surf", emoji: "🏄", level: 5 },
    { en: "Archery", fr: "Tir à l'arc", emoji: "🏹", level: 5 },
    { en: "Fencing", fr: "Escrime", emoji: "🤺", level: 5 },
    { en: "Rowing", fr: "Aviron", emoji: "🚣", level: 5 },
    { en: "Wrestling", fr: "Lutte", emoji: "🤼", level: 5 },
    { en: "Weightlifting", fr: "Haltérophilie", emoji: "🏋️", level: 5 },
    { en: "Badminton", fr: "Badminton", emoji: "🏸", level: 5 },
    { en: "Snowboarding", fr: "Snowboard", emoji: "🏂", level: 5 },
    { en: "Skateboarding", fr: "Skate", emoji: "🛹", level: 5 },
    { en: "Rock climbing", fr: "Escalade", emoji: "🧗", level: 5 },
    { en: "Diving", fr: "Plongeon", emoji: "🤿", level: 5 },

    // NIVEAU 6 : Le Staff, l'Arbitrage & les Règles (20 mots)
    { en: "Referee", fr: "Arbitre central", emoji: "🏁", level: 6 },
    { en: "Umpire", fr: "Arbitre (Chaise/Baseball)", emoji: "🧑‍⚖️", level: 6 },
    { en: "Linesman", fr: "Arbitre de touche", emoji: "🚩", level: 6 },
    { en: "Rule", fr: "Règle", emoji: "📜", level: 6 },
    { en: "Foul", fr: "Faute", emoji: "💥", level: 6 },
    { en: "Penalty", fr: "Penalty / Pénalité", emoji: "🎯", level: 6 },
    { en: "Yellow card", fr: "Carton jaune", emoji: "🟨", level: 6 },
    { en: "Red card", fr: "Carton rouge", emoji: "🟥", level: 6 },
    { en: "Whistle", fr: "Sifflet", emoji: "😗", level: 6 },
    { en: "Free kick", fr: "Coup franc", emoji: "🎯", level: 6 },
    { en: "Offside", fr: "Hors-jeu", emoji: "🚩", level: 6 },
    { en: "Time-out", fr: "Temps mort", emoji: "⏱️", level: 6 },
    { en: "Extra time", fr: "Prolongations", emoji: "⏳", level: 6 },
    { en: "Half-time", fr: "Mi-temps", emoji: "1️⃣", level: 6 },
    { en: "Out", fr: "Dehors / Hors-limites", emoji: "🚫", level: 6 },
    { en: "Warning", fr: "Avertissement", emoji: "⚠️", level: 6 },
    { en: "Suspension", fr: "Suspension de match", emoji: "🚫", level: 6 },
    { en: "Scoreboard", fr: "Tableau d'affichage", emoji: "📊", level: 6 },
    { en: "Stopwatch", fr: "Chronomètre", emoji: "⏱️", level: 6 },
    { en: "Fair play", fr: "Fair-play", emoji: "🤝", level: 6 },

    // NIVEAU 7 : Compétition, Performance & Célébration (20 mots)
    { en: "Match", fr: "Match / Partie", emoji: "🎮", level: 7 },
    { en: "Tournament", fr: "Tournoi", emoji: "🏆", level: 7 },
    { en: "Championship", fr: "Championnat", emoji: "👑", level: 7 },
    { en: "Trophy", fr: "Trophée / Coupe", emoji: "🏆", level: 7 },
    { en: "Medal", fr: "Médaille", emoji: "🥇", level: 7 },
    { en: "Winner", fr: "Vainqueur / Gagnant", emoji: "🎉", level: 7 },
    { en: "Loser", fr: "Perdant", emoji: "📉", level: 7 },
    { en: "Draw", fr: "Match nul", emoji: "🤝", level: 7 },
    { en: "Victory", fr: "Victoire", emoji: "✌️", level: 7 },
    { en: "Defeat", fr: "Défaite", emoji: "📉", level: 7 },
    { en: "Score", fr: "Score", emoji: "📊", level: 7 },
    { en: "Record", fr: "Record", emoji: "🏅", level: 7 },
    { en: "Athlete", fr: "Athlète", emoji: "🏃", level: 7 },
    { en: "Fan", fr: "Supporter / Fan", emoji: "🗣️", level: 7 },
    { en: "Captain", fr: "Capitaine", emoji: "👑", level: 7 },
    { en: "Medal ceremony", fr: "Remise des médailles", emoji: "🎖️", level: 7 },
    { en: "Coach", fr: "Entraîneur", emoji: "📋", level: 7 },
    { en: "Warm-up", fr: "Échauffement", emoji: "🏃‍♂️", level: 7 },
    { en: "Podium", fr: "Podium", emoji: "🪜", level: 7 },
    { en: "Cheerleader", fr: "Pom-pom girl", emoji: "📣" }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES ARENA ---
const badgesDatabase = [
    { id: "first_perfect", title: "Coup de Chapeau ! 🎯", desc: "Un perfect de 10/10 en Qualification. Zéro faille tactique.", icon: "⚽", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Athlète Invaincu ! 🔥", desc: "Série légendaire de 15 dribbles linguistiques d'affilée sans faute.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Sprinter Overclocké 🕒", desc: "20 buts marqués en mode Prolongations Chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,255,102,0.4)]" },
    { id: "polyglotte", title: "Légende Mondiale 🦾", desc: "Tu as ouvert l'accès aux divisions d'élite du niveau 7.", icon: "🏆", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = sportsData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_sports', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-dumbbell text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-dumbbell text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio breakdown:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF2A5F', '#00FF66', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES DETECTION DU JEU COMPTE RENDU ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_sports', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_sports', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTEME DE CARRIERE ET TITRES PRO ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Ramasseur de Balles ⚽";
    if (pLevel >= 3) title = "Espoir du Centre de Formation 🏃‍♂️";
    if (pLevel >= 6) title = "Titulaire Pro de l'Équipe 🌟";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Capitaine de la Sélection 👑";
    if (pLevel >= 12) title = "Champion du Monde Pro 🏆";
    if (pLevel >= 15) title = "Légende du Sport Mondial / G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la rupture de ton contrat d'atelier et le reset de tes points de palmarès ?")) {
        const keysToRemove = ['oe_total_points_sports', 'oe_high_quiz_sports', 'oe_high_speak_sports', 'oe_high_timeattack_sports', 'oe_max_streak_sports', 'oe_fav_sports', 'oe_error_history_sports', 'oe_unlocked_badges_sports'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Matrice vestimentaire vidée ! Prêt pour une nouvelle pré-saison !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_sports', totalPoints);
    localStorage.setItem('oe_high_quiz_sports', highScores.quiz);
    localStorage.setItem('oe_high_speak_sports', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_sports', highScores.timeattack);
    localStorage.setItem('oe_max_streak_sports', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_sports')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_sports')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_sports')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_sports')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_sports')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_sports')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_sports')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_sports')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}