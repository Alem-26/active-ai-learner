(() => {
  "use strict";

  const STORAGE_KEY = "active_ai_learner_v2";
  const DATA = window.APP_DATA;
  if (!DATA) return;

  const tText = (obj, lang) => (obj && typeof obj === "object" ? (obj[lang] || obj.en || obj.ar || "") : String(obj || ""));

  const defaultState = (lang = "ar") => ({
    lang,
    track: "general",
    tab: "session",
    theme: "dark",
    phaseIndex: 0,
    remaining: DATA.phases[0].seconds,
    goal: DATA.tracks.general.goal[lang],
    tryAttempt: DATA.tracks.general.tryAttempt[lang],
    repairNote: DATA.tracks.general.repairNote[lang],
    habits: DATA.habits.map(() => false),
    verified: DATA.verifyPoints.map(() => false)
  });

  function sanitizeState(raw) {
    const lang = raw && raw.lang === "en" ? "en" : "ar";
    const base = defaultState(lang);
    if (!raw || typeof raw !== "object") return base;

    const track = Object.prototype.hasOwnProperty.call(DATA.tracks, raw.track) ? raw.track : "general";
    const validTabs = ["session", "prompts", "habits", "verify"];
    const tab = validTabs.includes(raw.tab) ? raw.tab : base.tab;
    const theme = raw.theme === "light" ? "light" : "dark";
    const phaseIndex = Number.isInteger(raw.phaseIndex) && raw.phaseIndex >= 0 && raw.phaseIndex < DATA.phases.length
      ? raw.phaseIndex
      : 0;
    const maxSec = DATA.phases[phaseIndex].seconds;
    const remaining = typeof raw.remaining === "number" && Number.isFinite(raw.remaining) && raw.remaining >= 0 && raw.remaining <= maxSec
      ? Math.floor(raw.remaining)
      : maxSec;

    const cleanText = (v, fallback) => (typeof v === "string" ? v.slice(0, 1200) : fallback);
    const cleanBools = (arr, len) => Array.from({ length: len }, (_, i) => Boolean(Array.isArray(arr) && arr[i]));

    return {
      lang,
      track,
      tab,
      theme,
      phaseIndex,
      remaining,
      goal: cleanText(raw.goal, DATA.tracks[track].goal[lang]),
      tryAttempt: cleanText(raw.tryAttempt, DATA.tracks[track].tryAttempt[lang]),
      repairNote: cleanText(raw.repairNote, DATA.tracks[track].repairNote[lang]),
      habits: cleanBools(raw.habits, DATA.habits.length),
      verified: cleanBools(raw.verified, DATA.verifyPoints.length)
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState("ar");
      return sanitizeState(JSON.parse(raw));
    } catch {
      return defaultState("ar");
    }
  }

  let state = loadState();
  let intervalId = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      setStatus(DATA.i18n[state.lang].saveFailed);
    }
  }

  function setStatus(msg) {
    const el = document.getElementById("status-msg");
    if (el) el.textContent = msg;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderTrackOptions() {
    const select = document.getElementById("track-select");
    select.replaceChildren();
    Object.entries(DATA.tracks).forEach(([key, item]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = tText(item.label, state.lang);
      select.appendChild(opt);
    });
    select.value = state.track;
  }

  function applyI18n() {
    const L = DATA.i18n[state.lang];
    const isAr = state.lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.title = L.pageTitle;

    document.body.classList.toggle("light", state.theme === "light");
    document.getElementById("app-subtitle").textContent = L.subtitle;
    document.getElementById("theme-toggle").textContent = L.themeToggle;

    document.querySelectorAll(".tab").forEach((btn) => {
      const key = btn.dataset.tab;
      const active = key === state.tab;
      btn.textContent = L.tabs[key];
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll(".panel").forEach((panel) => {
      const active = panel.id === `panel-${state.tab}`;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });

    document.getElementById("timer-heading").textContent = L.timerHeading;
    document.getElementById("timer-start").textContent = L.start;
    document.getElementById("timer-pause").textContent = L.pause;
    document.getElementById("timer-reset").textContent = L.reset;

    document.getElementById("example-heading").textContent = L.exampleHeading;
    document.getElementById("use-example-btn").textContent = L.useExample;
    document.getElementById("goal-label").textContent = L.goalLabel;
    document.getElementById("try-label").textContent = L.tryLabel;
    document.getElementById("repair-label").textContent = L.repairLabel;

    document.getElementById("prompts-heading").textContent = L.promptsHeading;
    document.getElementById("traps-heading").textContent = L.trapsHeading;
    document.getElementById("habits-heading").textContent = L.habitsHeading;
    document.getElementById("verify-heading").textContent = L.verifyHeading;
    document.getElementById("copy-disclosure").textContent = L.copyDisclosure;
    document.getElementById("export-md").textContent = L.exportMd;
    document.getElementById("clear-data").textContent = L.clearData;

    const art = DATA.article[state.lang];
    document.getElementById("article-heading").textContent = art.title;
    const bodyEl = document.getElementById("article-body");
    bodyEl.replaceChildren();
    art.paragraphs.forEach((pText) => {
      const p = document.createElement("p");
      p.className = "item-muted";
      p.textContent = pText;
      bodyEl.appendChild(p);
    });
    document.getElementById("disclosure-summary").textContent = art.disclosureDrawerTitle;

    renderTrackOptions();
  }

  function renderTimer() {
    const phase = DATA.phases[state.phaseIndex];
    document.getElementById("phase-label").textContent = tText(phase.label, state.lang);
    document.getElementById("timer-display").textContent = formatTime(state.remaining);

    const list = document.getElementById("phase-steps");
    list.replaceChildren();
    DATA.phases.forEach((p, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `phase-chip${idx === state.phaseIndex ? " active" : ""}`;
      chip.textContent = tText(p.label, state.lang);
      chip.addEventListener("click", () => {
        stopTimer();
        state.phaseIndex = idx;
        state.remaining = p.seconds;
        saveState();
        renderTimer();
      });
      list.appendChild(chip);
    });
  }

  function stopTimer() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function startTimer() {
    if (intervalId !== null) return;
    intervalId = setInterval(() => {
      if (state.remaining > 0) {
        state.remaining -= 1;
        saveState();
        renderTimer();
      } else {
        stopTimer();
        setStatus(DATA.i18n[state.lang].phaseDone);
      }
    }, 1000);
  }

  function renderSessionInputs() {
    document.getElementById("goal-input").value = state.goal;
    document.getElementById("try-input").value = state.tryAttempt;
    document.getElementById("repair-input").value = state.repairNote;
  }

  function renderPrompts() {
    const L = DATA.i18n[state.lang];
    const container = document.getElementById("prompts-list");
    container.replaceChildren();
    DATA.prompts.forEach((p) => {
      const box = document.createElement("div");
      box.className = "item-box";

      const title = document.createElement("div");
      title.className = "item-title";
      title.textContent = tText(p.title, state.lang);

      const promptText = tText(p.text, state.lang);
      const text = document.createElement("div");
      text.className = "item-muted";
      text.textContent = promptText;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-ghost";
      btn.textContent = L.copyPrompt;
      btn.addEventListener("click", () => copyText(promptText, L.copiedPrompt));

      box.append(title, text, btn);
      container.appendChild(box);
    });
  }

  function renderHabits() {
    const L = DATA.i18n[state.lang];
    const trapsEl = document.getElementById("traps-list");
    trapsEl.replaceChildren();
    DATA.traps.forEach((t) => {
      const box = document.createElement("div");
      box.className = "item-box";

      const title = document.createElement("div");
      title.className = "item-title";
      title.textContent = tText(t.name, state.lang);

      const bad = document.createElement("div");
      bad.className = "item-muted";
      bad.textContent = `${L.badLabel}: ${tText(t.bad, state.lang)}`;

      const good = document.createElement("div");
      good.textContent = `${L.goodLabel}: ${tText(t.good, state.lang)}`;

      box.append(title, bad, good);
      trapsEl.appendChild(box);
    });

    const checkEl = document.getElementById("checklist-container");
    checkEl.replaceChildren();
    let nextFocusIndex = -1;

    DATA.habits.forEach((item, idx) => {
      const labelText = tText(item, state.lang);
      const row = document.createElement("label");
      row.className = "item-box check-row";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = state.habits[idx];
      input.addEventListener("change", () => {
        state.habits[idx] = input.checked;
        saveState();
        renderHabits();
      });

      const span = document.createElement("span");
      span.textContent = labelText;

      row.append(input, span);
      checkEl.appendChild(row);

      if (!state.habits[idx] && nextFocusIndex === -1) {
        nextFocusIndex = idx;
      }
    });

    document.getElementById("habit-focus").textContent = nextFocusIndex === -1
      ? L.allHabitsChecked
      : `${L.nextFocusPrefix}: ${tText(DATA.habits[nextFocusIndex], state.lang)}`;
  }

  function renderVerify() {
    const container = document.getElementById("verify-list");
    container.replaceChildren();
    DATA.verifyPoints.forEach((point, idx) => {
      const row = document.createElement("label");
      row.className = "item-box check-row";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = state.verified[idx];
      input.addEventListener("change", () => {
        state.verified[idx] = input.checked;
        saveState();
        updateDisclosure();
      });

      const span = document.createElement("span");
      span.textContent = tText(point, state.lang);

      row.append(input, span);
      container.appendChild(row);
    });
    updateDisclosure();
  }

  function sanitizeMdCell(str) {
    return String(str || "").replace(/[`<>]/g, "").trim();
  }

  function updateDisclosure() {
    const L = DATA.i18n[state.lang];
    const checkedCount = state.verified.filter(Boolean).length;
    const trackLabel = tText(DATA.tracks[state.track].label, state.lang);
    document.getElementById("disclosure-output").value =
      L.disclosureTemplate(trackLabel, checkedCount, DATA.verifyPoints.length);
  }

  async function copyText(text, successMsg) {
    const L = DATA.i18n[state.lang];
    try {
      await navigator.clipboard.writeText(text);
      setStatus(successMsg);
    } catch {
      setStatus(L.copyFailed);
    }
  }

  function exportMarkdown() {
    const L = DATA.i18n[state.lang];
    const trackLabel = tText(DATA.tracks[state.track].label, state.lang);
    const dateIso = new Date().toISOString().slice(0, 10);
    const lines = [
      `# ${L.mdTitle} — ${trackLabel}`,
      `- ${L.mdDate}: ${dateIso}`,
      "",
      `## ${L.mdGoal}`,
      sanitizeMdCell(state.goal),
      "",
      `## ${L.mdTry}`,
      sanitizeMdCell(state.tryAttempt),
      "",
      `## ${L.mdRepair}`,
      sanitizeMdCell(state.repairNote),
      "",
      `## ${L.mdDisclosure}`,
      sanitizeMdCell(document.getElementById("disclosure-output").value)
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `active-ai-session-${dateIso}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus(L.exportedMd);
  }

  function renderAll() {
    applyI18n();
    renderTimer();
    renderSessionInputs();
    renderPrompts();
    renderHabits();
    renderVerify();
  }

  function bindEvents() {
    document.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.dataset.tab;
        saveState();
        applyI18n();
      });
    });

    document.getElementById("track-select").addEventListener("change", (e) => {
      const nextTrack = e.target.value;
      if (!Object.prototype.hasOwnProperty.call(DATA.tracks, nextTrack)) return;
      state.track = nextTrack;
      const sample = DATA.tracks[nextTrack];
      state.goal = sample.goal[state.lang];
      state.tryAttempt = sample.tryAttempt[state.lang];
      state.repairNote = sample.repairNote[state.lang];
      saveState();
      renderSessionInputs();
      updateDisclosure();
    });

    document.getElementById("use-example-btn").addEventListener("click", () => {
      const sample = DATA.tracks[state.track];
      state.goal = sample.goal[state.lang];
      state.tryAttempt = sample.tryAttempt[state.lang];
      state.repairNote = sample.repairNote[state.lang];
      saveState();
      renderSessionInputs();
      setStatus(DATA.i18n[state.lang].exampleRestored);
    });

    ["goal-input", "try-input", "repair-input"].forEach((id, idx) => {
      document.getElementById(id).addEventListener("input", (e) => {
        const val = e.target.value.slice(0, 1200);
        if (idx === 0) state.goal = val;
        if (idx === 1) state.tryAttempt = val;
        if (idx === 2) state.repairNote = val;
        saveState();
      });
    });

    document.getElementById("timer-start").addEventListener("click", startTimer);
    document.getElementById("timer-pause").addEventListener("click", () => {
      stopTimer();
      setStatus(DATA.i18n[state.lang].paused);
    });
    document.getElementById("timer-reset").addEventListener("click", () => {
      stopTimer();
      state.remaining = DATA.phases[state.phaseIndex].seconds;
      saveState();
      renderTimer();
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyI18n();
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      const prevLang = state.lang;
      const nextLang = prevLang === "ar" ? "en" : "ar";
      const sample = DATA.tracks[state.track];
      const matchesPrevExample =
        state.goal === sample.goal[prevLang] &&
        state.tryAttempt === sample.tryAttempt[prevLang] &&
        state.repairNote === sample.repairNote[prevLang];

      state.lang = nextLang;
      if (matchesPrevExample) {
        state.goal = sample.goal[nextLang];
        state.tryAttempt = sample.tryAttempt[nextLang];
        state.repairNote = sample.repairNote[nextLang];
      }
      saveState();
      renderAll();
    });

    document.getElementById("copy-disclosure").addEventListener("click", () => {
      copyText(document.getElementById("disclosure-output").value, DATA.i18n[state.lang].copiedDisclosure);
    });

    document.getElementById("export-md").addEventListener("click", exportMarkdown);

    document.getElementById("clear-data").addEventListener("click", () => {
      const currentLang = state.lang;
      stopTimer();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      state = defaultState(currentLang);
      saveState();
      renderAll();
      setStatus(DATA.i18n[currentLang].clearedData);
    });
  }

  renderAll();
  bindEvents();
})();
