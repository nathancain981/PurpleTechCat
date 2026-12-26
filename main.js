/* ==========================================
   PURPLETECHCAT WEBSITE JAVASCRIPT
   ========================================== */


/* ==========================================
   WEBSITE CONFIGURATION
   ========================================== */

// Set to false when PurpleTechCat reopens.
const SUPPORT_TEMPORARILY_CLOSED = true;

// All support hours follow UK local time.
// Monday:    8pm-10pm
// Tuesday:   8pm-10pm
// Wednesday: 8pm-10pm
// Thursday:  Closed
// Friday:    Closed
// Saturday:  8am-10am and 5pm-7pm
// Sunday:    Closed

const SUPPORT_SCHEDULE = {
  0: [],
  1: [[20, 22]],
  2: [[20, 22]],
  3: [[20, 22]],
  4: [],
  5: [],
  6: [[8, 10], [17, 19]]
};


/* ==========================================
   THEME TOGGLE
   ========================================== */

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

  const savedTheme = localStorage.getItem("theme");

  const isDark = savedTheme === "dark";

  document.body.classList.toggle("theme-dark", isDark);
  document.body.classList.toggle("theme-light", !isDark);

  themeToggle.textContent = isDark ? "🌙" : "☀️";

  themeToggle.addEventListener("click", () => {

    const darkMode =
      document.body.classList.toggle("theme-dark");

    document.body.classList.toggle(
      "theme-light",
      !darkMode
    );

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );

    themeToggle.textContent =
      darkMode ? "🌙" : "☀️";

  });

}


/* ==========================================
   ACCESSIBILITY PANEL
   ========================================== */

const a11yOpenBtn = document.getElementById("a11y-open");
const a11yPanel = document.getElementById("a11y-panel");
const a11yCloseBtn = document.getElementById("a11y-close");

if (a11yOpenBtn && a11yPanel && a11yCloseBtn) {

  a11yOpenBtn.addEventListener("click", () => {
    a11yPanel.style.display = "block";
  });

  a11yCloseBtn.addEventListener("click", () => {
    a11yPanel.style.display = "none";
  });

}


/* ==========================================
   ACCESSIBILITY FUNCTIONS
   ========================================== */

function toggleDyslexia() {
  document.body.classList.toggle("dyslexia-font");
  saveA11ySetting("dyslexia-font");
}

function toggleContrast() {
  document.body.classList.toggle("high-contrast");
  saveA11ySetting("high-contrast");
}

function toggleMotion() {
  document.body.classList.toggle("reduce-motion");
  saveA11ySetting("reduce-motion");
}

function increaseText() {

  let current =
    parseFloat(localStorage.getItem("text-size") || "1");

  current = Math.min(current + 0.1, 1.6);

  document.body.style.fontSize = current + "rem";

  localStorage.setItem("text-size", current);

}

function decreaseText() {

  let current =
    parseFloat(localStorage.getItem("text-size") || "1");

  current = Math.max(current - 0.1, 0.7);

  document.body.style.fontSize = current + "rem";

  localStorage.setItem("text-size", current);

}


/* ==========================================
   SAVE ACCESSIBILITY SETTINGS
   ========================================== */

function saveA11ySetting(setting) {

  const enabled =
    document.body.classList.contains(setting);

  localStorage.setItem(
    setting,
    enabled ? "on" : "off"
  );

}


/* ==========================================
   LOAD ACCESSIBILITY SETTINGS
   ========================================== */

function loadA11ySettings() {

  const settings = [
    "dyslexia-font",
    "high-contrast",
    "reduce-motion"
  ];

  settings.forEach(setting => {

    if (localStorage.getItem(setting) === "on") {
      document.body.classList.add(setting);
    }

  });

  const savedSize =
    localStorage.getItem("text-size");

  if (savedSize) {
    document.body.style.fontSize =
      savedSize + "rem";
  }

}

window.addEventListener(
  "load",
  loadA11ySettings
);


/* ==========================================
   UK TIME HELPER
   ========================================== */

function getUKTime() {

  const formatter = new Intl.DateTimeFormat(
    "en-GB",
    {
      timeZone: "Europe/London",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }
  );

  const parts = formatter.formatToParts(new Date());

  const values = {};

  parts.forEach(part => {
    values[part.type] = part.value;
  });

  const days = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6
  };

  return {
    day: days[values.weekday],
    time:
      Number(values.hour) +
      Number(values.minute) / 60
  };

}


/* ==========================================
   LIVE SUPPORT STATUS
   ========================================== */

function checkStatus() {

  const statusText =
    document.getElementById("statusText");

  const statusBox =
    document.getElementById("statusBox");

  if (!statusText || !statusBox) {
    return;
  }

  // Temporary closure takes priority.
  if (SUPPORT_TEMPORARILY_CLOSED) {

    statusText.textContent =
      "🟠 IT support temporarily unavailable";

    statusBox.classList.remove("online");
    statusBox.classList.add("offline");

    return;
  }

  const ukNow = getUKTime();

  const sessions =
    SUPPORT_SCHEDULE[ukNow.day] || [];

  const online = sessions.some(session => {

    const start = session[0];
    const end = session[1];

    return (
      ukNow.time >= start &&
      ukNow.time < end
    );

  });

  if (online) {

    statusText.textContent =
      "🟢 Nathan is available";

    statusBox.classList.add("online");
    statusBox.classList.remove("offline");

  } else {

    statusText.textContent =
      "🔴 Currently unavailable";

    statusBox.classList.add("offline");
    statusBox.classList.remove("online");

  }

}


/* ==========================================
   AUTOMATIC STATUS UPDATES
   ========================================== */

if (
  document.getElementById("statusText") &&
  document.getElementById("statusBox")
) {

  checkStatus();

  setInterval(checkStatus, 60000);

}


/* ==========================================
   MOBILE NAVIGATION
   ========================================== */

const menuToggle =
  document.getElementById("menu-toggle");

const siteNav =
  document.getElementById("nav");

if (menuToggle && siteNav) {

  menuToggle.addEventListener("click", () => {

    siteNav.classList.toggle("active");

    const isOpen =
      siteNav.classList.contains("active");

    menuToggle.textContent =
      isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close menu" : "Open menu"
    );

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

  siteNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      siteNav.classList.remove("active");

      menuToggle.textContent = "☰";

      menuToggle.setAttribute(
        "aria-label",
        "Open menu"
      );

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });

}
