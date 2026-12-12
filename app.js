/* =========================================================
   LetraAmiga — Lógica de juego, voz, accesibilidad y reporte
   ========================================================= */

const STORAGE_KEY = "letra_amiga_state_v2";

const DEFAULT_STATE = {
  ageGroup: null,
  petId: "bacon",
  stars: 0,
  totalStarsEarned: 0,
  unlockedAccessories: ["none"],
  equippedAccessory: "none",
  settings: {
    dark: false,
    extraSpacing: false,
    mute: false,
    fontSize: "normal"
  },
  telemetry: {
    totalCompleted: 0,
    firstTryCorrect: 0,
    totalTimeSec: 0,
    normalAudioCount: 0,
    slowAudioCount: 0,
    hintsUsed: 0,
    skills: {
      sonido_inicial: { completed: 0, firstTry: 0, errors: [] },
      rima: { completed: 0, firstTry: 0, errors: [] },
      letras_espejo: { completed: 0, firstTry: 0, errors: [] },
      ordenar_silabas: { completed: 0, firstTry: 0, errors: [] }
    }
  }
};

let state = loadState();
let currentView = "welcome";
let activeGame = null;
let questionIndex = 0;
let hadErrorOnCurrent = false;
let questionSolved = false;
let questionStartMs = 0;
let roundStars = 0;
let selectedSyllables = [];
let petReturnView = "profile";
let profileReturnView = "welcome";

/* ---------- Utilidades ---------- */
function cloneData(value) {
  return typeof structuredClone === "function"
    ? structuredClone(value)
    : JSON.parse(JSON.stringify(value));
}

function normalizeAnswer(value) {
  return String(value ?? "").trim().normalize("NFC").toLowerCase();
}

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getSpentStars(unlockedIds) {
  if (!Array.isArray(unlockedIds)) return 0;
  return unlockedIds.reduce((sum, id) => {
    const acc = ACCESSORIES.find((a) => a.id === id);
    return sum + (acc ? acc.cost : 0);
  }, 0);
}

/* ---------- Persistencia ---------- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneData(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const base = cloneData(DEFAULT_STATE);
    const parsedSkills = (parsed.telemetry && parsed.telemetry.skills) || {};
    const skills = {};
    Object.keys(base.telemetry.skills).forEach((key) => {
      const s = parsedSkills[key] || {};
      const completed = Math.max(0, Number(s.completed) || 0);
      const firstTry = Math.min(completed, Math.max(0, Number(s.firstTry) || 0));
      skills[key] = {
        completed,
        firstTry,
        errors: Array.isArray(s.errors) ? [...s.errors] : []
      };
    });

    const unlockedAccessories = Array.isArray(parsed.unlockedAccessories)
      ? Array.from(new Set(["none", ...parsed.unlockedAccessories]))
      : ["none"];
    const stars = Math.max(0, Number(parsed.stars) || 0);
    const spentStars = getSpentStars(unlockedAccessories);
    const totalCompleted = Math.max(0, Number(parsed.telemetry && parsed.telemetry.totalCompleted) || 0);
    const firstTryCorrect = Math.min(
      totalCompleted,
      Math.max(0, Number(parsed.telemetry && parsed.telemetry.firstTryCorrect) || 0)
    );
    const totalStarsEarned = Math.max(
      Number(parsed.totalStarsEarned) || 0,
      stars + spentStars,
      totalCompleted
    );

    return {
      ...base,
      ...parsed,
      stars,
      totalStarsEarned,
      unlockedAccessories,
      equippedAccessory: unlockedAccessories.includes(parsed.equippedAccessory)
        ? parsed.equippedAccessory
        : "none",
      settings: { ...base.settings, ...(parsed.settings || {}) },
      telemetry: {
        ...base.telemetry,
        ...(parsed.telemetry || {}),
        totalCompleted,
        firstTryCorrect,
        totalTimeSec: Math.max(0, Number(parsed.telemetry && parsed.telemetry.totalTimeSec) || 0),
        normalAudioCount: Math.max(0, Number(parsed.telemetry && parsed.telemetry.normalAudioCount) || 0),
        slowAudioCount: Math.max(0, Number(parsed.telemetry && parsed.telemetry.slowAudioCount) || 0),
        hintsUsed: Math.max(0, Number(parsed.telemetry && parsed.telemetry.hintsUsed) || 0),
        skills
      }
    };
  } catch {
    return cloneData(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ---------- Voz (Web Speech API — reemplazable por Amazon Polly) ---------- */
function speak(text, slow = false) {
  if (state.settings.mute || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "es-MX";
  utter.rate = slow ? 0.68 : 0.92;
  utter.pitch = 1.05;
  window.speechSynthesis.speak(utter);
}

/* ---------- Helpers visuales ---------- */
function getPet() {
  return PETS.find((p) => p.id === state.petId) || PETS[0];
}

function getAccessory() {
  return ACCESSORIES.find((a) => a.id === state.equippedAccessory) || ACCESSORIES[0];
}

function renderPetHTML(size = "lg", petOverride = null) {
  const pet = petOverride || getPet();
  const acc = petOverride ? null : getAccessory();
  const visual = pet.svg ? pet.svg : `<span>${pet.emoji}</span>`;
  const accBadge = acc && acc.id !== "none" ? `<span class="pet-accessory-badge">${acc.emoji}</span>` : "";
  return `<div class="pet-avatar ${size}">${visual}${accBadge}</div>`;
}

function triggerConfetti() {
  const layer = document.getElementById("confetti-layer");
  const colors = ["#3B82F6", "#10B981", "#F59E0B", "#EC4899", "#8B5CF6"];
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = Math.random() * 0.25 + "s";
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 1700);
  }
}

/* ---------- Accesibilidad ---------- */
function applySettings() {
  document.body.classList.toggle("dark", state.settings.dark);
  document.body.classList.toggle("extra-spacing", state.settings.extraSpacing);
  document.body.classList.remove("size-large", "size-xlarge");
  if (state.settings.fontSize === "large") document.body.classList.add("size-large");
  if (state.settings.fontSize === "xlarge") document.body.classList.add("size-xlarge");

  document.getElementById("toggle-dark").checked = state.settings.dark;
  document.getElementById("toggle-spacing").checked = state.settings.extraSpacing;
  document.getElementById("toggle-mute").checked = state.settings.mute;
  document.querySelectorAll("#font-size-group .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === state.settings.fontSize);
  });
}

/* ---------- Navegación ---------- */
function showView(viewName) {
  currentView = viewName;
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");

  const showBack = !["welcome", "hub"].includes(viewName);
  document.getElementById("btn-back").classList.toggle("hidden", !showBack);

  const inApp = !["welcome", "profile", "pet"].includes(viewName);
  document.getElementById("star-pill").classList.toggle("hidden", !inApp);
  document.getElementById("btn-open-report").classList.toggle("hidden", !inApp);
  document.getElementById("star-count").textContent = state.stars;

  if (viewName === "pet") renderPetSelector();
  if (viewName === "hub") renderHub();
  if (viewName === "wardrobe") renderWardrobe();
  if (viewName === "report") renderReport();
}

/* ---------- Selector de Compañero ---------- */
function renderPetSelector() {
  const grid = document.getElementById("pet-grid");
  grid.innerHTML = "";
  PETS.forEach((pet) => {
    const btn = document.createElement("button");
    btn.className = "pet-card";
    btn.innerHTML = `
      ${renderPetHTML("lg", pet)}
      <strong>${pet.name}</strong>
      <span class="choice-desc">${pet.tagline}</span>
    `;
    btn.addEventListener("click", () => {
      state.petId = pet.id;
      saveState();
      speak(`¡Hola! Soy ${pet.name}. Vamos a jugar juntos.`);
      showView("hub");
    });
    grid.appendChild(btn);
  });
}

/* ---------- Hub Principal ---------- */
function renderHub() {
  const pet = getPet();
  document.getElementById("hub-pet-stage").innerHTML = renderPetHTML("lg");
  document.getElementById("hub-pet-message").textContent =
    `¡Hola! Soy ${pet.name}. Elige el juego que más te llame la atención.`;
  document.getElementById("age-badge").textContent =
    state.ageGroup === "grandes" ? "7 a 9 años" : "4 a 6 años";

  const grid = document.getElementById("games-grid");
  grid.innerHTML = "";

  // Ordenar recomendados primero según edad
  const sorted = [...GAMES_META].sort((a, b) => {
    const aRec = a.ageGroup === state.ageGroup ? 0 : 1;
    const bRec = b.ageGroup === state.ageGroup ? 0 : 1;
    return aRec - bRec;
  });

  sorted.forEach((g) => {
    const isRec = g.ageGroup === state.ageGroup;
    const tile = document.createElement("button");
    tile.className = `game-tile ${isRec ? "recommended" : ""}`;
    tile.innerHTML = `
      <span class="game-tile-emoji">${g.emoji}</span>
      <strong>${g.title}</strong>
      <span class="game-tile-meta">${isRec ? "⭐ Recomendado · " : ""}${g.ageLabel}</span>
      <span class="small-label">${g.desc}</span>
    `;
    tile.addEventListener("click", () => startGame(g.id));
    grid.appendChild(tile);
  });
}

/* ---------- Motor de Minijuegos ---------- */
function startGame(gameId) {
  activeGame = gameId;
  questionIndex = 0;
  roundStars = 0;
  showView("game");
  renderQuestion();
}

function renderQuestion() {
  const list = QUESTIONS[activeGame];
  const q = list[questionIndex];
  const meta = GAMES_META.find((g) => g.id === activeGame);
  const pet = getPet();

  hadErrorOnCurrent = false;
  questionSolved = false;
  selectedSyllables = [];
  questionStartMs = Date.now();

  document.getElementById("game-tag").textContent = `${meta.emoji} ${meta.title}`;
  document.getElementById("game-progress").textContent = `Reto ${questionIndex + 1} de ${list.length}`;
  document.getElementById("game-progress-fill").style.width = `${(questionIndex / list.length) * 100}%`;

  const petStage = document.getElementById("game-pet-stage");
  petStage.classList.remove("bounce");
  petStage.innerHTML = renderPetHTML("sm");
  document.getElementById("game-pet-bubble").textContent =
    `Escucha con calma, ${pet.name} está contigo.`;

  document.getElementById("game-emoji").textContent = q.emoji;
  document.getElementById("game-instruction").textContent = q.instruction;

  const hintEl = document.getElementById("game-hint");
  hintEl.textContent = `💡 ${q.hint}`;
  hintEl.classList.add("hidden");

  const feedback = document.getElementById("game-feedback");
  feedback.className = "feedback-banner hidden";
  document.getElementById("game-next-wrap").classList.add("hidden");
  document.getElementById("btn-next-question").textContent =
    questionIndex + 1 < list.length ? "Siguiente reto →" : "Ver resumen 🎉";

  const syllableWrap = document.getElementById("syllable-answer");
  const optionsEl = document.getElementById("game-options");
  optionsEl.innerHTML = "";

  if (activeGame === "ordenar_silabas") {
    syllableWrap.classList.remove("hidden");
    renderSyllableSlots();
    let scrambled = q.syllables;
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidate = shuffleArray(q.syllables);
      if (candidate.map(normalizeAnswer).join("-") !== q.answer.map(normalizeAnswer).join("-")) {
        scrambled = candidate;
        break;
      }
    }
    scrambled.forEach((syl, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = syl;
      btn.dataset.idx = idx;
      btn.addEventListener("click", () => handleSyllablePick(syl, btn, q));
      optionsEl.appendChild(btn);
    });
  } else {
    syllableWrap.classList.add("hidden");
    shuffleArray(q.options).forEach((opt) => {
      const isObj = typeof opt === "object";
      const label = isObj ? opt.label : opt;
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML = isObj
        ? `<span style="font-size:2rem">${opt.emoji}</span><span>${label}</span>`
        : `<span>${label}</span>`;
      btn.addEventListener("click", () => handleChoicePick(label, btn, q));
      optionsEl.appendChild(btn);
    });
  }

  speak(q.audioNormal, false);
}

function handleChoicePick(chosen, btn, q) {
  if (questionSolved || btn.disabled) return;
  const pet = getPet();
  if (normalizeAnswer(chosen) === normalizeAnswer(q.correct)) {
    btn.classList.add("correct");
    disableAllOptions();
    finishQuestionSuccess(q);
  } else {
    hadErrorOnCurrent = true;
    btn.disabled = true;
    btn.classList.add("try-again", "shake-gentle");
    btn.addEventListener("animationend", () => btn.classList.remove("shake-gentle"), { once: true });
    state.telemetry.skills[activeGame].errors.push(q.tag);
    saveState();
    showFeedback(pet.encourage, "gentle");
    speak(pet.encourage, false);
  }
}

function handleSyllablePick(syl, btn, q) {
  if (questionSolved || btn.disabled || selectedSyllables.length >= q.answer.length) return;
  btn.disabled = true;
  selectedSyllables.push({ syl, btn });
  renderSyllableSlots();

  if (selectedSyllables.length < q.answer.length) {
    document.getElementById("game-feedback").className = "feedback-banner hidden";
    return;
  }

  const attemptSeq = selectedSyllables.map((s) => normalizeAnswer(s.syl)).join("-");
  const expectedSeq = q.answer.map((s) => normalizeAnswer(s)).join("-");
  const attemptWord = selectedSyllables.map((s) => normalizeAnswer(s.syl)).join("");
  const expectedWord = normalizeAnswer(q.word);
  const pet = getPet();

  if (attemptSeq === expectedSeq || attemptWord === expectedWord) {
    disableAllOptions();
    finishQuestionSuccess(q);
  } else {
    hadErrorOnCurrent = true;
    state.telemetry.skills[activeGame].errors.push(q.tag);
    saveState();
    showFeedback("¡Casi! Toca las sílabas de arriba para cambiarlas o escucha despacito.", "gentle");
    speak(pet.encourage, false);
  }
}

function renderSyllableSlots() {
  const slots = document.getElementById("syllable-slots");
  slots.innerHTML = "";
  if (selectedSyllables.length === 0) {
    slots.innerHTML = `<span class="small-label">Toca los vagones de abajo en orden...</span>`;
    return;
  }
  selectedSyllables.forEach((item, index) => {
    const chip = document.createElement("button");
    chip.className = "syllable-chip";
    chip.textContent = item.syl;
    chip.disabled = questionSolved;
    chip.title = questionSolved ? "" : "Toca para quitar";
    if (!questionSolved) {
      chip.addEventListener("click", () => {
        if (questionSolved) return;
        item.btn.disabled = false;
        selectedSyllables.splice(index, 1);
        document.getElementById("game-feedback").className = "feedback-banner hidden";
        renderSyllableSlots();
      });
    }
    slots.appendChild(chip);
  });
}

function disableAllOptions() {
  document.querySelectorAll("#game-options .option-btn").forEach((b) => (b.disabled = true));
}

function showFeedback(text, type) {
  const el = document.getElementById("game-feedback");
  el.textContent = text;
  el.className = `feedback-banner ${type}`;
}

function finishQuestionSuccess(q) {
  if (questionSolved) return;
  questionSolved = true;

  const pet = getPet();
  const list = QUESTIONS[activeGame];
  const elapsedSec = Math.max(1, Math.round((Date.now() - questionStartMs) / 1000));

  state.stars += 1;
  state.totalStarsEarned += 1;
  roundStars += 1;
  state.telemetry.totalCompleted += 1;
  state.telemetry.totalTimeSec += elapsedSec;
  state.telemetry.skills[activeGame].completed += 1;

  if (!hadErrorOnCurrent) {
    state.telemetry.firstTryCorrect += 1;
    state.telemetry.skills[activeGame].firstTry += 1;
  }
  saveState();

  if (activeGame === "ordenar_silabas") {
    renderSyllableSlots();
  }

  document.getElementById("star-count").textContent = state.stars;
  document.getElementById("game-progress-fill").style.width = `${((questionIndex + 1) / list.length) * 100}%`;

  const petStage = document.getElementById("game-pet-stage");
  petStage.classList.remove("bounce");
  void petStage.offsetWidth;
  petStage.classList.add("bounce");

  document.getElementById("game-pet-bubble").textContent = pet.cheer;
  showFeedback(`⭐ ¡Muy bien! ${q.word} — ${pet.cheer}`, "success");
  document.getElementById("game-next-wrap").classList.remove("hidden");

  triggerConfetti();
  speak(`${q.word}. ${pet.cheer}`, false);
}

function nextQuestion() {
  if (!questionSolved) return;
  questionSolved = false;
  const list = QUESTIONS[activeGame];
  if (questionIndex + 1 < list.length) {
    questionIndex += 1;
    renderQuestion();
  } else {
    const starLabel = roundStars === 1 ? "1 estrella" : `${roundStars} estrellas`;
    document.getElementById("complete-pet-stage").innerHTML = renderPetHTML("lg");
    document.getElementById("complete-stars").textContent = `+${roundStars} ⭐`;
    document.getElementById("complete-message").textContent =
      `${getPet().name} está muy orgulloso de tu esfuerzo. ¡Ganaste ${starLabel}!`;
    showView("round-complete");
    triggerConfetti();
  }
}

/* ---------- Armario ---------- */
function renderWardrobe() {
  document.getElementById("wardrobe-stars").textContent = state.stars;
  document.getElementById("wardrobe-pet-stage").innerHTML = renderPetHTML("lg");

  const grid = document.getElementById("accessories-grid");
  grid.innerHTML = "";

  ACCESSORIES.forEach((acc) => {
    const unlocked = state.unlockedAccessories.includes(acc.id);
    const equipped = state.equippedAccessory === acc.id;
    const card = document.createElement("div");
    card.className = `acc-card ${equipped ? "equipped" : ""}`;

    let btnHTML = "";
    if (equipped) {
      btnHTML = `<button class="btn btn-secondary btn-sm" disabled>✓ Puesto</button>`;
    } else if (unlocked) {
      btnHTML = `<button class="btn btn-primary btn-sm">Usar</button>`;
    } else {
      const canBuy = state.stars >= acc.cost;
      btnHTML = `<button class="btn btn-soft btn-sm" ${canBuy ? "" : "disabled"}>Desbloquear (${acc.cost} ⭐)</button>`;
    }

    card.innerHTML = `
      <span class="acc-emoji">${acc.emoji}</span>
      <strong>${acc.name}</strong>
      ${btnHTML}
    `;

    const actionBtn = card.querySelector("button");
    actionBtn.addEventListener("click", () => {
      if (unlocked) {
        state.equippedAccessory = acc.id;
      } else if (state.stars >= acc.cost) {
        state.stars -= acc.cost;
        state.unlockedAccessories.push(acc.id);
        state.equippedAccessory = acc.id;
        triggerConfetti();
      }
      saveState();
      document.getElementById("star-count").textContent = state.stars;
      renderWardrobe();
    });

    grid.appendChild(card);
  });
}

/* ---------- Reporte para Papás y Maestros ---------- */
function renderReport() {
  const t = state.telemetry;
  const pet = getPet();
  const precision = t.totalCompleted > 0 ? Math.round((t.firstTryCorrect / t.totalCompleted) * 100) : 0;
  const avgSec = t.totalCompleted > 0 ? (t.totalTimeSec / t.totalCompleted).toFixed(1) : "0.0";

  document.getElementById("report-companion-strip").innerHTML = `
    ${renderPetHTML("sm")}
    <div>
      <strong>Perfil: ${state.ageGroup === "grandes" ? "Grandes (7 a 9 años)" : "Pequeños (4 a 6 años)"}</strong>
      <p class="small-label">Compañero activo: ${pet.name} · Estrellas ganadas: ${state.totalStarsEarned} ⭐ · Disponibles: ${state.stars} ⭐</p>
    </div>
  `;

  // KPIs
  document.getElementById("report-kpis").innerHTML = `
    <div class="kpi-card">
      <span class="kpi-label">Precisión al 1er intento</span>
      <span class="kpi-value">${precision}%</span>
      <span class="small-label">${t.firstTryCorrect} de ${t.totalCompleted} retos</span>
    </div>
    <div class="kpi-card">
      <span class="kpi-label">Ritmo promedio</span>
      <span class="kpi-value">${avgSec} s</span>
      <span class="small-label">Informativo (sin presión)</span>
    </div>
    <div class="kpi-card">
      <span class="kpi-label">Apoyo auditivo</span>
      <span class="kpi-value">${t.normalAudioCount} 🔊 / ${t.slowAudioCount} 🐢</span>
      <span class="small-label">Normal vs. Despacito</span>
    </div>
    <div class="kpi-card">
      <span class="kpi-label">Pistas utilizadas</span>
      <span class="kpi-value">${t.hintsUsed} 💡</span>
      <span class="small-label">Autonomía asistida</span>
    </div>
  `;

  // Barras por habilidad
  const barsEl = document.getElementById("report-bars");
  barsEl.innerHTML = "";
  GAMES_META.forEach((g) => {
    const s = t.skills[g.id] || { completed: 0, firstTry: 0, errors: [] };
    const pct = s.completed > 0 ? Math.min(100, Math.round((s.firstTry / s.completed) * 100)) : 0;
    const tone = pct >= 80 ? "high" : pct >= 55 ? "mid" : "";
    const row = document.createElement("div");
    row.innerHTML = `
      <div class="bar-row-top">
        <span>${g.emoji} ${g.title}</span>
        <span>${s.completed > 0 ? `${pct}% (${s.firstTry}/${s.completed})` : "Sin jugar aún"}</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill ${tone}" style="width:${pct}%"></div>
      </div>
    `;
    barsEl.appendChild(row);
  });

  // Análisis y recomendaciones
  const analysis = [];
  const recs = [];

  if (t.totalCompleted === 0) {
    analysis.push("Aún no hay retos registrados en esta sesión.");
    recs.push("Completa al menos un minijuego o presiona '⚡ Cargar sesión demo' para ver el análisis completo.");
  } else {
    if (precision >= 80) {
      analysis.push("Muestra excelente confianza y dominio general en los retos completados.");
    } else if (precision >= 60) {
      analysis.push("Avanza a buen ritmo; logra resolver los retos apoyándose en la escucha.");
    } else {
      analysis.push("Requiere acompañamiento pausado y repetición auditiva para afianzar los sonidos.");
    }

    if (t.skills.sonido_inicial.errors.length > 0) {
      analysis.push("Algunas dudas al identificar el sonido inicial de ciertas palabras.");
      recs.push("Jugar al 'Veo, veo' diciendo el sonido inicial alargado (por ejemplo: 'Sss-ol').");
    }
    if (t.skills.rima.errors.length > 0) {
      analysis.push("Las terminaciones de palabras en rimas aún requieren práctica auditiva.");
      recs.push("Cantar canciones o inventar parejas de palabras que terminen igual (gato/pato, queso/hueso).");
    }
    const mirrorErrors = t.skills.letras_espejo.errors;
    if (mirrorErrors.includes("b/d")) {
      analysis.push("Patrón detectado: confusión frecuente entre letras espejo 'b' y 'd'.");
      recs.push("En casa: practicar 'b' y 'd' formando una 'cama' con ambos pulgares arriba.");
    }
    if (mirrorErrors.includes("p/q")) {
      analysis.push("Patrón detectado: dudas puntuales entre 'p' y 'q'.");
      recs.push("Reforzar que la letra 'q' siempre camina de la mano de la 'u' (que, qui).");
    }
    if (t.skills.ordenar_silabas.errors.includes("4_silabas")) {
      analysis.push("Las palabras largas de 4 sílabas (como mariposa o dinosaurio) requieren mayor pausa.");
      recs.push("Jugar sin pantalla a separar palabras largas dando aplausos por cada sílaba.");
    } else if (t.skills.ordenar_silabas.errors.includes("3_silabas")) {
      analysis.push("Algunas pausas al ordenar palabras de 3 sílabas.");
      recs.push("Separar palabras cotidianas en voz alta marcando cada sílaba con palmadas.");
    }
    if (t.slowAudioCount >= t.normalAudioCount && t.slowAudioCount > 0) {
      analysis.push("Aprovecha muy bien el botón de escucha despacito (🐢) como estrategia de apoyo.");
      recs.push("Mantener sesiones cortas de 5 a 10 minutos diarios usando la lectura pausada.");
    }
    if (recs.length === 0) {
      recs.push("Continuar con sesiones breves de 5 minutos y probar el siguiente nivel de minijuegos.");
    }
  }

  document.getElementById("report-analysis").innerHTML = analysis.map((a) => `<li>${a}</li>`).join("");
  document.getElementById("report-recommendations").innerHTML = recs.map((r) => `<li>${r}</li>`).join("");

  // Payload JSON para AWS DynamoDB + Bedrock
  const awsPayload = {
    app: "LetraAmiga",
    fecha_iso: new Date().toISOString(),
    perfil_edad: state.ageGroup || "pequenos",
    companero: pet.name,
    resumen: {
      retos_completados: t.totalCompleted,
      aciertos_primer_intento: t.firstTryCorrect,
      precision_pct: precision,
      estrellas_ganadas: state.totalStarsEarned,
      estrellas_disponibles: state.stars,
      tiempo_promedio_seg: Number(avgSec),
      audios_normales: t.normalAudioCount,
      audios_despacito: t.slowAudioCount,
      pistas_usadas: t.hintsUsed
    },
    por_habilidad: t.skills,
    destino_aws: {
      tabla_dynamodb: "LetraAmigaSesiones",
      modelo_bedrock: "amazon.nova-lite-v1:0",
      voz_polly: "Mia (Neural es-MX)"
    }
  };

  document.getElementById("report-json").textContent = JSON.stringify(awsPayload, null, 2);
}

/* ---------- Eventos ---------- */
function bindEvents() {
  document.getElementById("btn-start").addEventListener("click", () => {
    profileReturnView = "welcome";
    showView("profile");
  });
  document.getElementById("btn-welcome-audio").addEventListener("click", () => {
    speak("Bienvenido a LetraAmiga. Un espacio seguro para jugar con sonidos y palabras a tu propio ritmo.");
  });

  document.querySelectorAll("[data-age]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ageGroup = btn.dataset.age;
      saveState();
      petReturnView = "profile";
      showView("pet");
    });
  });

  document.getElementById("btn-back").addEventListener("click", () => {
    window.speechSynthesis && window.speechSynthesis.cancel();
    if (["game", "wardrobe", "report", "round-complete"].includes(currentView)) {
      showView("hub");
    } else if (currentView === "pet") {
      showView(petReturnView);
    } else if (currentView === "profile") {
      showView(profileReturnView);
    }
  });

  document.getElementById("btn-hub-speak").addEventListener("click", () => {
    speak(document.getElementById("hub-pet-message").textContent);
  });
  document.getElementById("btn-open-wardrobe").addEventListener("click", () => showView("wardrobe"));
  document.getElementById("btn-hub-report").addEventListener("click", () => showView("report"));
  document.getElementById("btn-open-report").addEventListener("click", () => showView("report"));

  document.getElementById("btn-listen-normal").addEventListener("click", () => {
    const q = activeGame && QUESTIONS[activeGame] && QUESTIONS[activeGame][questionIndex];
    if (!q) return;
    if (!questionSolved) {
      state.telemetry.normalAudioCount += 1;
      saveState();
    }
    speak(q.audioNormal, false);
  });

  document.getElementById("btn-listen-slow").addEventListener("click", () => {
    const q = activeGame && QUESTIONS[activeGame] && QUESTIONS[activeGame][questionIndex];
    if (!q) return;
    if (!questionSolved) {
      state.telemetry.slowAudioCount += 1;
      saveState();
    }
    speak(q.audioSlow, true);
  });

  document.getElementById("btn-hint").addEventListener("click", () => {
    const q = activeGame && QUESTIONS[activeGame] && QUESTIONS[activeGame][questionIndex];
    if (!q) return;
    const hintEl = document.getElementById("game-hint");
    if (hintEl.classList.contains("hidden")) {
      if (!questionSolved) {
        state.telemetry.hintsUsed += 1;
        saveState();
      }
      hintEl.classList.remove("hidden");
    }
    speak(q.hint, true);
  });

  document.getElementById("btn-next-question").addEventListener("click", nextQuestion);
  document.getElementById("btn-complete-hub").addEventListener("click", () => showView("hub"));
  document.getElementById("btn-complete-wardrobe").addEventListener("click", () => showView("wardrobe"));
  document.getElementById("btn-complete-report").addEventListener("click", () => showView("report"));

  // Reporte
  document.getElementById("btn-load-demo").addEventListener("click", () => {
    state.telemetry = cloneData(DEMO_TELEMETRY);
    state.totalStarsEarned = DEMO_TELEMETRY.totalCompleted;
    const spent = getSpentStars(state.unlockedAccessories);
    if (spent <= state.totalStarsEarned) {
      state.stars = state.totalStarsEarned - spent;
    } else {
      state.unlockedAccessories = ["none"];
      state.equippedAccessory = "none";
      state.stars = state.totalStarsEarned;
    }
    saveState();
    document.getElementById("star-count").textContent = state.stars;
    renderReport();
  });

  document.getElementById("btn-print-report").addEventListener("click", () => window.print());

  document.getElementById("btn-copy-json").addEventListener("click", async () => {
    const text = document.getElementById("report-json").textContent;
    const btn = document.getElementById("btn-copy-json");
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      btn.textContent = "✓ Copiado";
    } catch {
      btn.textContent = "⚠️ No se pudo copiar";
    }
    setTimeout(() => (btn.textContent = "📋 Copiar JSON"), 1600);
  });

  // Modal de configuración
  const modal = document.getElementById("modal-settings");
  document.getElementById("btn-open-settings").addEventListener("click", () => modal.classList.remove("hidden"));
  document.getElementById("btn-close-settings").addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      modal.classList.add("hidden");
    }
  });

  document.getElementById("toggle-dark").addEventListener("change", (e) => {
    state.settings.dark = e.target.checked;
    saveState();
    applySettings();
  });

  document.getElementById("toggle-spacing").addEventListener("change", (e) => {
    state.settings.extraSpacing = e.target.checked;
    saveState();
    applySettings();
  });

  document.getElementById("toggle-mute").addEventListener("change", (e) => {
    state.settings.mute = e.target.checked;
    if (e.target.checked && "speechSynthesis" in window) window.speechSynthesis.cancel();
    saveState();
  });

  document.querySelectorAll("#font-size-group .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.settings.fontSize = btn.dataset.size;
      saveState();
      applySettings();
    });
  });

  document.getElementById("btn-change-pet").addEventListener("click", () => {
    modal.classList.add("hidden");
    petReturnView = state.ageGroup ? "hub" : "profile";
    showView("pet");
  });

  document.getElementById("btn-change-age").addEventListener("click", () => {
    modal.classList.add("hidden");
    profileReturnView = state.ageGroup ? "hub" : "welcome";
    showView("profile");
  });

  document.getElementById("btn-reset-all").addEventListener("click", () => {
    if (!window.confirm("¿Seguro que quieres reiniciar todo el progreso, estrellas y accesorios?")) return;
    state = cloneData(DEFAULT_STATE);
    saveState();
    applySettings();
    modal.classList.add("hidden");
    showView("welcome");
  });
}

/* ---------- Inicio ---------- */
const heroBaconImg = document.getElementById("hero-bacon-img");
if (heroBaconImg && typeof BACON_HERO_IMG !== "undefined") {
  heroBaconImg.src = BACON_HERO_IMG;
}
applySettings();
bindEvents();
showView(state.ageGroup ? "hub" : "welcome");
