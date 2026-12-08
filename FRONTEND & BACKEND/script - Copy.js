const $ = (id) => document.getElementById(id);

const STORAGE_KEY = "mindcare_demo_v1";

const defaultData = {
    gamesPlayed: 0,
    correctAnswers: 0,
    history: [],
    reminders: [],
    playedDates: [],
    settings: {
        matchLevel: 1,
        numberLevel: 1,
        recallLevel: 1
    }
};

function loadData() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (!saved || typeof saved !== "object") {
            return structuredClone(defaultData);
        }

        return {
            ...structuredClone(defaultData),
            ...saved,
            settings: {
                ...defaultData.settings,
                ...(saved.settings || {})
            },
            history: Array.isArray(saved.history) ? saved.history : [],
            reminders: Array.isArray(saved.reminders) ? saved.reminders : [],
            playedDates: Array.isArray(saved.playedDates)
                ? saved.playedDates
                : []
        };
    } catch {
        return structuredClone(defaultData);
    }
}

let data = loadData();
let language = "en";
let activeGame = null;
let gameToken = 0;

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
        alert("Unable to save data in this browser.");
    }
}

const translations = {
    en: {
        tagline: "Memory and Daily Assistance",
        welcomeLabel: "WELCOME TO MINDCARE",
        heroTitle: "Keep your mind active, every day.",
        heroText: "Enjoy simple memory games and manage your daily reminders with help from your family.",
        startBtn: "Start Playing →",
        gamesLabel: "COGNITIVE ACTIVITIES",
        gamesTitle: "Choose Your Activity",
        gamesCount: "3 activities",
        matchTitle: "Memory Match",
        matchDesc: "Find and match pairs of identical pictures.",
        numberTitle: "Number Memory",
        numberDesc: "Remember the numbers shown on the screen.",
        recallTitle: "Picture Recall",
        recallDesc: "Look at pictures and remember what you saw.",
        playBtn: "Play Game",
        progressLabel: "YOUR ACTIVITY",
        progressTitle: "Progress Dashboard",
        playedLabel: "Games Played",
        scoreLabel: "Correct Answers",
        streakLabel: "Active Days",
        reminderLabel: "DAILY ROUTINE",
        reminderTitle: "Daily Reminders",
        activityLabel: "Activity",
        timeLabel: "Time",
        reminderPlaceholder: "e.g. Take prescribed medicine",
        addReminderBtn: "+ Add Reminder",
        reminderNote: "Follow your healthcare professional's instructions for medicines.",
        caregiverLabel: "FAMILY SUPPORT",
        caregiverTitle: "Caregiver Dashboard",
        caregiverText: "Review recent activities and game performance together. Scores are not a medical diagnosis.",
        thGame: "Activity",
        thResult: "Result",
        thDate: "Date",
        exportBtn: "Export Activity Data",
        footerText: "MindCare AI — Supporting daily activities through accessible technology.",
        disclaimer: "This prototype does not diagnose, prevent, or treat dementia. Consult a qualified healthcare professional for medical advice.",
        noHistory: "No games played yet.",
        noReminders: "No reminders added yet.",
        remove: "Delete",
        added: "Reminder added.",
        deleted: "Reminder deleted.",
        gameComplete: "Game complete!",
        score: "Score",
        level: "Level",
        start: "Start",
        check: "Check Answer",
        next: "Next",
        close: "Close",
        tryAgain: "Play Again",
        correct: "Correct!",
        incorrect: "Not quite. Keep practising!",
        remember: "Remember the following items.",
        choose: "Select the items you remember seeing.",
        sequence: "Remember this number sequence.",
        enterSequence: "Enter the sequence in the same order.",
        matches: "Pairs matched",
        moves: "Moves",
        exportDone: "Activity data exported.",
        invalidTime: "Please enter an activity and time.",
        recallResult: "Items remembered",
        activityMatch: "Memory Match",
        activityNumber: "Number Memory",
        activityRecall: "Picture Recall",
        reminderDue: "Reminder due",
        matchInstructions: "Turn over two cards at a time and find identical pairs.",
        numberInstructions: "Memorise the sequence, then type it in the same order.",
        recallInstructions: "Look at the items, then select the ones you remember.",
        remindersPermission: "Browser notifications are optional. Keep this page open for in-page reminders.",
        reminderAlert: "MindCare reminder",
        dailyActivity: "Daily activity"
    },
    hi: {
    tagline: "याददाश्त और रोज़ाना सहायता",
    welcomeLabel: "माइंडकेयर में आपका स्वागत है",
    heroTitle: "हर दिन अपने दिमाग को सक्रिय रखें।",
    heroText: "आसान याददाश्त वाले खेल खेलें और अपने परिवार की मदद से रोज़ाना के कामों और याद दिलाने वाले संदेशों को व्यवस्थित करें।",
    startBtn: "खेलना शुरू करें →",

    gamesLabel: "मानसिक गतिविधियाँ",
    gamesTitle: "अपनी गतिविधि चुनें",
    gamesCount: "3 गतिविधियाँ",

    matchTitle: "याददाश्त मिलान",
    matchDesc: "एक जैसी तस्वीरों के जोड़े खोजें।",

    numberTitle: "संख्या याद रखें",
    numberDesc: "स्क्रीन पर दिखाई गई संख्याओं को याद रखें।",

    recallTitle: "तस्वीरें याद रखें",
    recallDesc: "तस्वीरों को ध्यान से देखें और उन्हें याद रखें।",

    playBtn: "खेल खेलें",

    progressLabel: "आपकी गतिविधि",
    progressTitle: "प्रगति डैशबोर्ड",
    playedLabel: "खेले गए खेल",
    scoreLabel: "सही उत्तर",
    streakLabel: "सक्रिय दिन",

    reminderLabel: "दैनिक दिनचर्या",
    reminderTitle: "दैनिक रिमाइंडर",
    activityLabel: "गतिविधि",
    timeLabel: "समय",
    reminderPlaceholder: "उदाहरण: डॉक्टर द्वारा बताई गई दवा लें",
    addReminderBtn: "+ रिमाइंडर जोड़ें",
    reminderNote: "दवा लेने के लिए अपने डॉक्टर या स्वास्थ्य विशेषज्ञ के निर्देशों का पालन करें।",

    caregiverLabel: "परिवार का सहयोग",
    caregiverTitle: "देखभालकर्ता डैशबोर्ड",
    caregiverText: "हाल की गतिविधियों और खेलों के परिणामों को परिवार के साथ देखें। खेलों के अंक किसी बीमारी का चिकित्सकीय निदान नहीं हैं।",

    thGame: "गतिविधि",
    thResult: "परिणाम",
    thDate: "तारीख",

    exportBtn: "गतिविधि का डेटा डाउनलोड करें",

    footerText: "माइंडकेयर एआई — उपयोगी तकनीक के माध्यम से रोज़मर्रा की गतिविधियों में सहायता।",

    disclaimer: "यह एक प्रारंभिक नमूना है। यह डिमेंशिया का निदान, रोकथाम या उपचार नहीं करता। चिकित्सकीय सलाह के लिए योग्य स्वास्थ्य विशेषज्ञ से संपर्क करें।",

    noHistory: "अभी तक कोई खेल नहीं खेला गया है।",
    noReminders: "अभी तक कोई रिमाइंडर नहीं जोड़ा गया है।",

    remove: "हटाएँ",
    added: "रिमाइंडर जोड़ दिया गया है।",
    deleted: "रिमाइंडर हटा दिया गया है।",

    gameComplete: "खेल पूरा हुआ!",
    score: "अंक",
    level: "स्तर",

    start: "शुरू करें",
    check: "उत्तर जाँचें",
    next: "अगला",
    close: "बंद करें",
    tryAgain: "दोबारा खेलें",

    correct: "सही उत्तर!",
    incorrect: "कोई बात नहीं। अभ्यास करते रहें!",

    remember: "इन चीज़ों को ध्यान से याद रखें।",
    choose: "जिन चीज़ों को आप याद रखते हैं, उन्हें चुनें।",

    sequence: "संख्याओं के इस क्रम को याद रखें।",
    enterSequence: "संख्याओं को उसी क्रम में लिखें।",

    matches: "मिलाए गए जोड़े",
    moves: "चालें",

    exportDone: "गतिविधि का डेटा डाउनलोड हो गया है।",
    invalidTime: "कृपया गतिविधि और समय दर्ज करें।",

    recallResult: "याद रखी गई चीज़ें",

    activityMatch: "याददाश्त मिलान",
    activityNumber: "संख्या याद रखें",
    activityRecall: "तस्वीरें याद रखें",

    reminderDue: "रिमाइंडर का समय हो गया है",

    matchInstructions: "एक बार में दो कार्ड खोलें और एक जैसी तस्वीरों के जोड़े मिलाएँ।",

    numberInstructions: "संख्याओं को ध्यान से याद करें और फिर उन्हें उसी क्रम में लिखें।",

    recallInstructions: "तस्वीरों को ध्यान से देखें। बाद में उन तस्वीरों को चुनें जिन्हें आप याद रख पाए।",

    remindersPermission: "ब्राउज़र की सूचनाएँ वैकल्पिक हैं। पेज खुला रखें ताकि वेबसाइट पर रिमाइंडर दिखाई दे सकें।",

    reminderAlert: "माइंडकेयर रिमाइंडर",

    dailyActivity: "दैनिक गतिविधि"
},
};

function t(key) {
    return translations[language][key] ?? translations.en[key] ?? key;
}

function applyLanguage() {
    const keys = [
        "tagline", "welcomeLabel", "heroTitle", "heroText",
        "startBtn", "gamesLabel", "gamesTitle", "gamesCount",
        "matchTitle", "matchDesc", "numberTitle", "numberDesc",
        "recallTitle", "recallDesc", "progressLabel", "progressTitle",
        "playedLabel", "scoreLabel", "streakLabel", "reminderLabel",
        "reminderTitle", "activityLabel", "timeLabel",
        "addReminderBtn", "reminderNote", "caregiverLabel",
        "caregiverTitle", "caregiverText", "thGame", "thResult",
        "thDate", "exportBtn", "footerText", "disclaimer"
    ];

    for (const key of keys) {
        const element = $(key);

        if (element) {
            element.textContent = t(key);
        }
    }

    $("reminderText").placeholder = t("reminderPlaceholder");

    document.documentElement.lang = language;

    renderDashboard();
}

$("languageSelect").addEventListener("change", (event) => {
    language = event.target.value;
    applyLanguage();
});

function scrollToGames() {
    $("games").scrollIntoView({ behavior: "smooth" });
}

function renderDashboard() {
    $("gamesPlayed").textContent = data.gamesPlayed;
    $("correctAnswers").textContent = data.correctAnswers;
    $("activeDays").textContent = data.playedDates.length;

    renderHistory();
    renderReminders();
}

function renderHistory() {
    const body = $("historyBody");
    body.replaceChildren();

    if (data.history.length === 0) {
        const row = body.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 3;
        cell.className = "empty-row";
        cell.textContent = t("noHistory");

        return;
    }

    data.history.slice(0, 20).forEach((item) => {
        const row = body.insertRow();

        row.insertCell().textContent = item.name;
        row.insertCell().textContent =
            `${item.score}/${item.total} (${item.percent}%)`;
        row.insertCell().textContent = item.date;
    });
}

function renderReminders() {
    const list = $("reminderList");
    list.replaceChildren();

    if (data.reminders.length === 0) {
        const message = document.createElement("p");
        message.className = "small-note";
        message.textContent = t("noReminders");
        list.appendChild(message);
        return;
    }

    data.reminders
        .slice()
        .sort((a, b) => a.time.localeCompare(b.time))
        .forEach((reminder) => {
            const row = document.createElement("div");
            row.className = "reminder-item";

            const details = document.createElement("div");

            const title = document.createElement("strong");
            title.textContent = reminder.text;

            const time = document.createElement("small");
            time.textContent = reminder.time;

            details.append(title, time);

            const remove = document.createElement("button");
            remove.className = "delete-btn";
            remove.textContent = t("remove");
            remove.setAttribute("aria-label", `${t("remove")}: ${reminder.text}`);

            remove.addEventListener("click", () => {
                data.reminders = data.reminders.filter(
                    (item) => item.id !== reminder.id
                );

                saveData();
                renderReminders();
            });

            row.append(details, remove);
            list.appendChild(row);
        });
}

$("reminderForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const text = $("reminderText").value.trim();
    const time = $("reminderTime").value;

    if (!text || !time) {
        alert(t("invalidTime"));
        return;
    }

    data.reminders.push({
        id: crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random()}`,
        text,
        time
    });

    saveData();
    renderReminders();

    $("reminderText").value = "";
    $("reminderTime").value = "";

    alert(t("added"));
});

function exportData() {
    const exportObject = {
        exportedAt: new Date().toISOString(),
        note: "Demo activity data. Not a medical record.",
        gamesPlayed: data.gamesPlayed,
        correctAnswers: data.correctAnswers,
        history: data.history,
        reminders: data.reminders
    };

    const blob = new Blob(
        [JSON.stringify(exportObject, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "mindcare-activity-data.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

function openGame(title, instructions) {
    gameToken++;

    activeGame = {
        token: gameToken,
        name: title,
        score: 0,
        total: 0,
        finished: false
    };

    $("modalTitle").textContent = title;
    $("gameInstructions").textContent = instructions;
    $("gameArea").replaceChildren();
    $("gameFeedback").textContent = "";

    $("gameModal").classList.add("open");
    $("gameModal").setAttribute("aria-hidden", "false");
}

function closeGame() {
    gameToken++;

    activeGame = null;

    $("gameModal").classList.remove("open");
    $("gameModal").setAttribute("aria-hidden", "true");
}

$("gameModal").addEventListener("click", (event) => {
    if (event.target === $("gameModal")) {
        closeGame();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("gameModal").classList.contains("open")) {
        closeGame();
    }
});

function makeButton(text, handler, className = "primary-btn game-action") {
    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.addEventListener("click", handler);

    return button;
}

function finishGame(score, total) {
    if (!activeGame || activeGame.finished) return;

    activeGame.finished = true;

    const token = activeGame.token;
    const name = activeGame.name;

    score = Math.max(0, Math.min(total, score));

    data.gamesPlayed++;
    data.correctAnswers += score;

    const today = new Date().toLocaleDateString();

    if (!data.playedDates.includes(today)) {
        data.playedDates.push(today);
    }

    const percent = total > 0 ? Math.round((score / total) * 100) : 0;

    data.history.unshift({
        name,
        score,
        total,
        percent,
        date: new Date().toLocaleString()
    });

    data.history = data.history.slice(0, 100);

    saveData();
    renderDashboard();

    $("gameArea").replaceChildren();

    const result = document.createElement("p");
    result.className = "number-display";
    result.textContent = `${score} / ${total}`;

    const description = document.createElement("p");
    description.textContent =
        `${t("gameComplete")} ${t("score")}: ${percent}%`;

    const again = makeButton(t("tryAgain"), () => {
        if (token !== gameToken) return;

        if (name === t("activityMatch")) startMatch();
        else if (name === t("activityNumber")) startNumber();
        else startRecall();
    });

    const close = makeButton(t("close"), closeGame, "secondary-btn game-action");

    $("gameArea").append(result, description, again, close);
    $("gameFeedback").textContent = "";
}

/* GAME 1: MEMORY MATCH */

function startMatch() {
    const level = Math.max(1, Math.min(3, data.settings.matchLevel));
    const pairCount = level === 1 ? 4 : level === 2 ? 6 : 8;

    openGame(t("activityMatch"), t("matchInstructions"));

    const emojis = ["🍎", "🐟", "🌻", "🚗", "🐱", "🍋", "🏠", "⭐"];
    const cards = emojis.slice(0, pairCount)
        .flatMap((emoji, index) => [
            { id: index * 2, emoji },
            { id: index * 2 + 1, emoji }
        ])
        .sort(() => Math.random() - 0.5);

    let first = null;
    let locked = false;
    let matched = new Set();
    let moves = 0;

    const grid = document.createElement("div");
    grid.className = "memory-grid";

    const moveLabel = document.createElement("p");
    moveLabel.textContent = `${t("moves")}: 0`;

    $("gameArea").append(moveLabel, grid);

    const buttons = [];

    cards.forEach((card, index) => {
        const button = makeButton("?", () => {
            if (
                locked ||
                matched.has(index) ||
                button.textContent !== "?"
            ) return;

            button.textContent = card.emoji;

            if (first === null) {
                first = index;
                return;
            }

            moves++;
            moveLabel.textContent = `${t("moves")}: ${moves}`;

            const firstIndex = first;
            first = null;

            if (cards[firstIndex].emoji === card.emoji) {
                matched.add(firstIndex);
                matched.add(index);

                buttons[firstIndex].disabled = true;
                button.disabled = true;

                buttons[firstIndex].textContent = card.emoji;
                button.textContent = card.emoji;

                if (matched.size === cards.length) {
                    if (moves <= pairCount + 2) {
                        data.settings.matchLevel = Math.min(3, level + 1);
                    } else if (moves > pairCount * 2) {
                        data.settings.matchLevel = Math.max(1, level - 1);
                    }

                    saveData();
                    finishGame(pairCount, pairCount);
                }
            } else {
                locked = true;

                const token = gameToken;

                setTimeout(() => {
                    if (token !== gameToken) return;

                    buttons[firstIndex].textContent = "?";
                    button.textContent = "?";
                    locked = false;
                }, 850);
            }
        }, "memory-card");

        buttons.push(button);
        grid.appendChild(button);
    });
}

/* GAME 2: NUMBER MEMORY */

function startNumber() {
    const level = Math.max(1, Math.min(5, data.settings.numberLevel));
    const length = level + 2;

    openGame(t("activityNumber"), t("numberInstructions"));

    const sequence = Array.from(
        { length },
        () => Math.floor(Math.random() * 10)
    ).join("");

    const display = document.createElement("div");
    display.className = "number-display";

    const message = document.createElement("p");
    message.textContent = t("sequence");

    const token = gameToken;

    $("gameArea").append(message, display);

    let position = 0;

    function showSequence() {
        if (token !== gameToken) return;

        if (position < sequence.length) {
            display.textContent = sequence[position];
            position++;

            setTimeout(() => {
                if (token !== gameToken) return;

                display.textContent = "●";
                setTimeout(showSequence, 400);
            }, 750);

            return;
        }

        display.textContent = "";

        const instruction = document.createElement("p");
        instruction.textContent = t("enterSequence");

        const input = document.createElement("input");
        input.className = "game-input";
        input.type = "text";
        input.inputMode = "numeric";
        input.maxLength = length;
        input.autocomplete = "off";
        input.setAttribute("aria-label", t("enterSequence"));

        const submit = makeButton(t("check"), () => {
            if (token !== gameToken || !activeGame || activeGame.finished) {
                return;
            }

            const answer = input.value.replace(/\D/g, "");
            const score = [...answer].filter(
                (digit, index) => digit === sequence[index]
            ).length;

            const exact = answer === sequence;

            if (exact) {
                data.settings.numberLevel = Math.min(5, level + 1);
            } else {
                data.settings.numberLevel = Math.max(1, level - 1);
            }

            saveData();

            finishGame(exact ? length : score, length);
        });

        $("gameArea").append(instruction, input, submit);
        input.focus();
    }

    showSequence();
}

/* GAME 3: PICTURE RECALL */

function startRecall() {
    const level = Math.max(1, Math.min(3, data.settings.recallLevel));

    const allItems = [
        { emoji: "🍎", name: "Apple" },
        { emoji: "🐱", name: "Cat" },
        { emoji: "🚗", name: "Car" },
        { emoji: "🌻", name: "Flower" },
        { emoji: "⭐", name: "Star" },
        { emoji: "🏠", name: "House" },
        { emoji: "🐟", name: "Fish" },
        { emoji: "🍋", name: "Lemon" },
        { emoji: "⚽", name: "Ball" }
    ];

    const count = level === 1 ? 3 : level === 2 ? 4 : 5;

    const shown = allItems
        .slice()
        .sort(() => Math.random() - 0.5)
        .slice(0, count);

    const distractors = allItems.filter(
        (item) => !shown.some((target) => target.name === item.name)
    ).slice(0, 3);

    const options = shown.concat(distractors)
        .sort(() => Math.random() - 0.5);

    openGame(t("activityRecall"), t("recallInstructions"));

    const grid = document.createElement("div");
    grid.className = "recall-grid";

    let position = 0;

    const token = gameToken;

    function showItems() {
        if (token !== gameToken) return;

        grid.replaceChildren();

        shown.forEach((item) => {
            const tile = document.createElement("div");
            tile.className = "recall-item";
            tile.style.textAlign = "center";
            tile.style.fontSize = "30px";
            tile.textContent = item.emoji;
            grid.appendChild(tile);
        });

        $("gameArea").appendChild(grid);

        if (position === 0) {
            const message = document.createElement("p");
            message.textContent = t("remember");
            $("gameArea").prepend(message);
        }

        if (position < 2) {
            position++;
            setTimeout(showItems, 1800);
        } else {
            showOptions();
        }
    }

    function showOptions() {
        if (token !== gameToken) return;

        $("gameArea").replaceChildren();

        const message = document.createElement("p");
        message.textContent = t("choose");

        grid.replaceChildren();

        const selected = new Set();

        options.forEach((item) => {
            const button = makeButton(
                `${item.emoji} ${item.name}`,
                () => {
                    if (selected.has(item.name)) {
                        selected.delete(item.name);
                        button.classList.remove("selected");
                    } else {
                        selected.add(item.name);
                        button.classList.add("selected");
                    }
                },
                "recall-item"
            );

            grid.appendChild(button);
        });

        const submit = makeButton(t("check"), () => {
            if (token !== gameToken || !activeGame || activeGame.finished) {
                return;
            }

            let correct = 0;

            shown.forEach((item) => {
                if (selected.has(item.name)) correct++;
            });

            const falseSelections = [...selected].filter(
                (name) => !shown.some((item) => item.name === name)
            ).length;

            const score = Math.max(0, correct - falseSelections);

            data.settings.recallLevel =
                correct === count && falseSelections === 0
                    ? Math.min(3, level + 1)
                    : Math.max(1, level - 1);

            saveData();

            finishGame(score, count);
        });

        $("gameArea").append(message, grid, submit);
    }

    showItems();
}

renderDashboard();
applyLanguage();
// Password show/hide
const togglePasswordButton = document.getElementById("togglePassword");

togglePasswordButton.addEventListener("click", () => {
    const passwordInput = document.getElementById("loginPassword");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePasswordButton.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        togglePasswordButton.textContent = "👁️";
    }
});

// Demo login form
document.getElementById("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    if (!email || !password) {
        message.textContent = "कृपया ईमेल और पासवर्ड दर्ज करें।";
        return;
    }

    message.textContent =
        "यह डेमो लॉगिन है। असली लॉगिन के लिए सुरक्षित सर्वर की आवश्यकता है।";
});

// Signup demo
document.getElementById("showSignup").addEventListener("click", () => {
    document.getElementById("loginHeading").textContent =
        "नया अकाउंट बनाएँ";

    document.querySelector(".login-description").textContent =
        "अपनी जानकारी दर्ज करके शुरुआत करें";

    document.querySelector(".login-button").textContent =
        "अकाउंट बनाएँ →";

    document.getElementById("loginMessage").textContent =
        "अकाउंट बनाने की सुविधा जोड़ने के लिए बैकएंड की आवश्यकता है।";
});
// MindCare AI - Login Language Selector

const loginPageTranslations = {
    hi: {
        tagline: "आपके अपनों की देखभाल, अब और आसान",
        welcome: "स्वागत है!",
        subtitle: "अपने अकाउंट में लॉगिन करें",
        emailLabel: "ईमेल पता",
        emailPlaceholder: "अपना ईमेल दर्ज करें",
        passwordLabel: "पासवर्ड",
        passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
        loginButton: "लॉगिन करें →",
        noAccount: "क्या आपका अकाउंट नहीं है?",
        signup: "नया अकाउंट बनाएँ",
        footer: "बुजुर्गों के लिए तकनीक और परिवार का साथ"
    },

    en: {
        tagline: "Care for your loved ones, made easier",
        welcome: "Welcome!",
        subtitle: "Log in to your account",
        emailLabel: "Email Address",
        emailPlaceholder: "Enter your email",
        passwordLabel: "Password",
        passwordPlaceholder: "Enter your password",
        loginButton: "Log In →",
        noAccount: "Don't have an account?",
        signup: "Create a new account",
        footer: "Technology and family support for seniors"
    }
};

function changeLoginLanguage(lang) {
    const text = loginPageTranslations[lang];
    if (!text) return;

    const setText = (selector, value) => {
        const element = document.querySelector(selector);
        if (element) element.textContent = value;
    };

    const setPlaceholder = (selector, value) => {
        const element = document.querySelector(selector);
        if (element) element.placeholder = value;
    };

    setText(".login-subtitle", text.tagline);
    setText("#loginHeading", text.welcome);
    setText(".login-description", text.subtitle);

    setText('label[for="loginEmail"]', text.emailLabel);
    setPlaceholder("#loginEmail", text.emailPlaceholder);

    setText('label[for="loginPassword"]', text.passwordLabel);
    setPlaceholder("#loginPassword", text.passwordPlaceholder);

    setText("#loginButton", text.loginButton);
    setText("#showSignup", text.signup);
    setText("#loginMessage", text.noAccount);
    setText(".login-footer", text.footer);

    document.documentElement.lang = lang;
}

const languageSelector = document.getElementById("loginLanguage");

if (languageSelector) {
    languageSelector.addEventListener("change", function () {
        changeLoginLanguage(this.value);
    });

    changeLoginLanguage(languageSelector.value);
}
// MindCare AI: Demo Login System

const DEMO_ADMIN_EMAIL = "admin@mindcare.com";
const DEMO_ADMIN_PASSWORD = "Admin@123";

const DEMO_USER_EMAIL = "user@mindcare.com";
const DEMO_USER_PASSWORD = "User@123";

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (
            email === DEMO_ADMIN_EMAIL &&
            password === DEMO_ADMIN_PASSWORD
        ) {
            alert("Admin login successful!");
            localStorage.setItem("mindcareRole", "admin");
            window.location.href = "admin.html";
        } else if (
            email === DEMO_USER_EMAIL &&
            password === DEMO_USER_PASSWORD
        ) {
            alert("User login successful!");
            localStorage.setItem("mindcareRole", "user");
            window.location.href = "user.html";
        } else {
            alert("Incorrect email or password!");
        }
    });
}
// Show or hide password
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("loginPassword");

if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", function () {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "🙈";
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "👁️";
        }
    });
}
document.addEventListener("DOMContentLoaded", function () {
    const eyeButton = document.getElementById("togglePassword");
    const passwordField = document.getElementById("loginPassword");

    if (!eyeButton || !passwordField) {
        console.error("Password field ya eye button nahi mila.");
        return;
    }

    eyeButton.addEventListener("click", function () {
        const isHidden = passwordField.type === "password";

        passwordField.type = isHidden ? "text" : "password";
        eyeButton.textContent = isHidden ? "🙈" : "👁️";
    });
});