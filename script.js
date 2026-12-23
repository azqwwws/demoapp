const settingsPanel = document.getElementById("settingsPanel");
const settingsOverlay = document.getElementById("settingsOverlay");

const openSettings = document.getElementById("openSettings");
const heroSettings = document.getElementById("heroSettings");
const closeSettings = document.getElementById("closeSettings");

function showSettings() {
    settingsPanel.classList.add("active");
    settingsOverlay.classList.add("active");
}

function hideSettings() {
    settingsPanel.classList.remove("active");
    settingsOverlay.classList.remove("active");
}

//обробники кнопок
openSettings.addEventListener("click", showSettings);
heroSettings.addEventListener("click", showSettings);

closeSettings.addEventListener("click", hideSettings);
settingsOverlay.addEventListener("click", hideSettings);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        hideSettings();
    }
});


//елементи налаштувань
const themeSelect = document.getElementById("themeSelect");
const fontSizeSelect = document.getElementById("fontSizeSelect");
const languageSelect = document.getElementById("languageSelect");

const notificationsToggle = document.getElementById("notificationsToggle");
const animationsToggle = document.getElementById("animationsToggle");

const resetSettings = document.getElementById("resetSettings");

//стандартні налаштування
const defaultSettings = {
    theme: "light",
    fontSize: "medium",
    language: "uk",
    notifications: true,
    animations: true
};

let settings = { ...defaultSettings };

//збереження налаштувань
function saveSettings() {
    localStorage.setItem("appSettings", JSON.stringify(settings));
}

//отримання налаштувань із LocalStorage
function loadSettings() {
    const savedSettings = localStorage.getItem("appSettings");

    if (savedSettings) {
        try {
            const parsedSettings = JSON.parse(savedSettings);

            settings = {
                ...defaultSettings,
                ...parsedSettings
            };
        } catch (error) {
            console.error("Помилка завантаження налаштувань:", error);
            settings = { ...defaultSettings };
        }
    }

    applySettings();
    updateControls();
}

//застосування значень до елементів керування
function updateControls() {
    themeSelect.value = settings.theme;
    fontSizeSelect.value = settings.fontSize;
    languageSelect.value = settings.language;

    notificationsToggle.checked = settings.notifications;
    animationsToggle.checked = settings.animations;
}

//обробка змін налаштувавнь
function updateSetting(key, value) {
    settings[key] = value;
    saveSettings();
    applySettings();

    showToast(translations[settings.language].toastSaved);
}
function resetAllSettings() {
    const confirmed = confirm(
    translations[settings.language].confirmReset
);

    if (!confirmed) return;

    settings = { ...defaultSettings };

    saveSettings();
    updateControls();
    applySettings();

    showToast(translations[settings.language].toastReset);
}

resetSettings.addEventListener("click", resetAllSettings);

//обробники змін
themeSelect.addEventListener("change", () => {
    updateSetting("theme", themeSelect.value);
});

fontSizeSelect.addEventListener("change", () => {
    updateSetting("fontSize", fontSizeSelect.value);
});

languageSelect.addEventListener("change", () => {
    updateSetting("language", languageSelect.value);
});

notificationsToggle.addEventListener("change", () => {
    updateSetting("notifications", notificationsToggle.checked);
});

animationsToggle.addEventListener("change", () => {
    updateSetting("animations", animationsToggle.checked);
});



function applySettings() {
    applyTheme();
    applyFontSize();
    applyAnimations();
    applyLanguage();
}



const translations = {
    uk: {
        pageTitle: "DemoApp",
        navigation: ["Пункт1", "Пункт2", "Пункт3"],
        heroLabel: "Демонстраційний застосунок",
        heroTitle: "Це DemoApp",
        heroDescription: "Це вебзастосунок де можна змінити налаштування зовнішнього вигляду.",
        settingsButton: "⚙ Налаштування",
        heroButton: "Налаштування",
        featuresTitle: "Можливості",
        featureTitles: [
            "Оформлення",
            "Мови",
            "Сповіщення"
        ],
        featureDescriptions: [
            "Тут можна змінити тему, розмір тексту та вимкнути анімації!!",
            "Не біда! Можна обрати англійську або українську мову.",
            "Можна вимкнути сповіщення."
        ],
        aboutTitle: "Про DemoApp",
        aboutDescription: "Усі зміни зберігаються і при наступному увімкненні будуть такими ж.",
        footer: "2026 DemoApp",
        settingsTitle: "Налаштування",
        groups: [
            "Зовнішній вигляд",
            "Мова",
            "Поведінка застосунку",
            "Додатково"
        ],
        settingNames: [
            "Тема оформлення",
            "Розмір тексту",
            "Мова інтерфейсу",
            "Сповіщення",
            "Анімації"
        ],
        settingDescriptions: [
            "Виберіть зручний режим інтерфейсу",
            "Налаштуйте розмір тексту",
            "Виберіть мову застосунку",
            "Показувати повідомлення про зміни",
            "Використовувати анімації інтерфейсу"
        ],
        themeOptions: ["Світла", "Темна", "Системна"],
        fontOptions: ["Малий", "Стандартний", "Великий"],
        languageOptions: ["Українська", "English"],
        resetButton: "Скинути налаштування",
        toastSaved: "Налаштування збережено",
        toastReset: "Налаштування скинуто",
        confirmReset: "Ви впевнені, що хочете скинути всі налаштування?"
    },

    en: {
        pageTitle: "DemoApp",
        navigation: ["Item1", "Item2", "Item3"],
        heroLabel: "Demonstration application",
        heroTitle: "This is DemoApp",
        heroDescription: "This is a web application where you can change the appearance settings.",
        settingsButton: "⚙ Settings",
        heroButton: "Settings",
        featuresTitle: "Features",
        featureTitles: [
            "Appearance",
            "Languages",
            "Notifications"
        ],
        featureDescriptions: [
            "Here you can change the theme, text size, and disable animations!!",
            "No problem! You can choose English or Ukrainian.",
            "You can disable notifications."
        ],
        aboutTitle: "About DemoApp",
        aboutDescription: "All changes are saved and will remain the same the next time you open the application.",
        footer: "2026 DemoApp",
        settingsTitle: "Settings",
        groups: [
            "Appearance",
            "Language",
            "Application behavior",
            "Additional options"
        ],
        settingNames: [
            "Appearance theme",
            "Text size",
            "Interface language",
            "Notifications",
            "Animations"
        ],
        settingDescriptions: [
            "Choose your preferred interface mode",
            "Adjust the text size",
            "Choose the application language",
            "Show notifications about changes",
            "Use interface animations"
        ],
        themeOptions: ["Light", "Dark", "System"],
        fontOptions: ["Small", "Standard", "Large"],
        languageOptions: ["Українська", "English"],
        resetButton: "Reset settings",
        toastSaved: "Settings saved",
        toastReset: "Settings reset",
        confirmReset: "Are you sure you want to reset all settings?"
    }
};



//включення іншої мови
function applyLanguage() {
    const lang = translations[settings.language] || translations.uk;

    document.documentElement.lang = settings.language;
    document.title = lang.pageTitle;

    document.querySelectorAll(".navigation a").forEach((element, index) => {
        element.textContent = lang.navigation[index];
    });

    document.querySelector(".hero .label").textContent = lang.heroLabel;
    document.querySelector(".hero h1").textContent = lang.heroTitle;
    document.querySelector(".hero p").textContent = lang.heroDescription;

    document.getElementById("openSettings").textContent = lang.settingsButton;
    document.getElementById("heroSettings").textContent = lang.heroButton;

    document.querySelector(".features h2").textContent = lang.featuresTitle;

    document.querySelectorAll(".feature-card h3").forEach((element, index) => {
        element.textContent = lang.featureTitles[index];
    });

    document.querySelectorAll(".feature-card p").forEach((element, index) => {
        element.textContent = lang.featureDescriptions[index];
    });

    document.querySelector(".about h2").textContent = lang.aboutTitle;
    document.querySelector(".about p").textContent = lang.aboutDescription;

    document.querySelector(".footer p").textContent = lang.footer;

    document.querySelector(".settings-header h2").textContent = lang.settingsTitle;

    document.querySelectorAll(".settings-group h3").forEach((element, index) => {
        element.textContent = lang.groups[index];
    });

    document.querySelectorAll(".setting-info strong").forEach((element, index) => {
        element.textContent = lang.settingNames[index];
    });

    document.querySelectorAll(".setting-info p").forEach((element, index) => {
        element.textContent = lang.settingDescriptions[index];
    });

    updateSelectOptions(themeSelect, lang.themeOptions);
    updateSelectOptions(fontSizeSelect, lang.fontOptions);
    updateSelectOptions(languageSelect, lang.languageOptions);

    resetSettings.textContent = lang.resetButton;
}

//оновлення тексту в списках вибору
function updateSelectOptions(select, labels) {
    Array.from(select.options).forEach((option, index) => {
        if (labels[index]) {
            option.textContent = labels[index];
        }
    });
}

//тема
function applyTheme() {
    let currentTheme = settings.theme;

    // Перевірка системної теми
    if (currentTheme === "system") {
        currentTheme = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches ? "dark" : "light";
    }

    document.documentElement.setAttribute(
        "data-theme",
        currentTheme
    );
}

//розмір тексту
function applyFontSize() {
    document.documentElement.setAttribute(
        "data-font-size",
        settings.fontSize
    );
}

//анімації
function applyAnimations() {
    document.documentElement.setAttribute(
        "data-animations",
        settings.animations ? "on" : "off"
    );
}

//системна тема
const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

systemTheme.addEventListener("change", () => {
    if (settings.theme === "system") {
        applyTheme();
    }
});
const toastContainer = document.getElementById("toastContainer");

function showToast(message, type = "success") {
    if (!settings.notifications) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("hide");

        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}


loadSettings();

