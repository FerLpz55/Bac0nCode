/* =========================================================
   LetraAmiga — Lógica de juego, voz, accesibilidad y reporte
   ========================================================= */

const STORAGE_KEY = "letra_amiga_state_v2";

const DEFAULT_STATE = {
  ageGroup: null,
  petId: "bacon",
  stars: 0,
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
let questionStartMs = 0;
let roundStars = 0;
let selectedSyllables = [];

/* ---------- Persistencia ---------- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
      telemetry: {
        ...structuredClone(DEFAULT_STATE.telemetry),
        ...(parsed.telemetry || {}),
        skills: {
          ...structuredClone(DEFAULT_STATE.telemetry.skills),
          ...((parsed.telemetry && parsed.telemetry.skills) || {})
        }
      }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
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
  selectedSyllables = [];
  questionStartMs = Date.now();

  document.getElementById("game-tag").textContent = `${meta.emoji} ${meta.title}`;
  document.getElementById("game-progress").textContent = `Reto ${questionIndex + 1} de ${list.length}`;
  document.getElementById("game-progress-fill").style.width = `${(questionIndex / list.length) * 100}%`;

  document.getElementById("game-pet-stage").innerHTML = renderPetHTML("sm");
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

  const syllableWrap = document.getElementById("syllable-answer");
  const optionsEl = document.getElementById("game-options");
  optionsEl.innerHTML = "";

  if (activeGame === "ordenar_silabas") {
    syllableWrap.classList.remove("hidden");
    renderSyllableSlots();
    q.syllables.forEach((syl, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = syl;
      btn.dataset.idx = idx;
      btn.addEventListener("click", () => handleSyllablePick(syl, btn, q));
      optionsEl.appendChild(btn);
    });
  } else {
    syllableWrap.classList.add("hidden");
    q.options.forEach((opt) => {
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
  const pet = getPet();
  if (chosen === q.correct) {
    btn.classList.add("correct");
    disableAllOptions();
    finishQuestionSuccess(q);
  } else {
    hadErrorOnCurrent = true;
    btn.classList.add("try-again", "shake-gentle");
    state.telemetry.skills[activeGame].errors.push(q.tag);
    saveState();
    showFeedback(pet.encourage, "gentle");
    speak(pet.encourage, false);
  }
}

function handleSyllablePick(syl, btn, q) {
  btn.disabled = true;
  selectedSyllables.push({ syl, btn });
  renderSyllableSlots();

  if (selectedSyllables.length === q.answer.length) {
    const attempt = selectedSyllables.map((s) => s.syl).join("-");
    const expected = q.answer.join("-");
    const pet = getPet();
    if (attempt === expected) {
      finishQuestionSuccess(q);
    } else {
      hadErrorOnCurrent = true;
      state.telemetry.skills[activeGame].errors.push(q.tag);
      saveState();
      showFeedback("¡Casi! Toca las sílabas de arriba para cambiarlas o escucha despacito.", "gentle");
      speak(pet.encourage, false);
    }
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
    chip.title = "Toca para quitar";
    chip.addEventListener("click", () => {
      item.btn.disabled = false;
      selectedSyllables.splice(index, 1);
      renderSyllableSlots();
    });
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
  const pet = getPet();
  const elapsedSec = Math.max(1, Math.round((Date.now() - questionStartMs) / 1000));

  state.stars += 1;
  roundStars += 1;
  state.telemetry.totalCompleted += 1;
  state.telemetry.totalTimeSec += elapsedSec;
  state.telemetry.skills[activeGame].completed += 1;

  if (!hadErrorOnCurrent) {
    state.telemetry.firstTryCorrect += 1;
    state.telemetry.skills[activeGame].firstTry += 1;
  }
  saveState();

  document.getElementById("star-count").textContent = state.stars;
  document.getElementById("game-pet-stage").classList.add("bounce");
  document.getElementById("game-pet-bubble").textContent = pet.cheer;
  showFeedback(`⭐ ¡Muy bien! ${q.word} — ${pet.cheer}`, "success");
  document.getElementById("game-next-wrap").classList.remove("hidden");

  triggerConfetti();
  speak(`${q.word}. ${pet.cheer}`, false);
}

function nextQuestion() {
  const list = QUESTIONS[activeGame];
  if (questionIndex + 1 < list.length) {
    questionIndex += 1;
    renderQuestion();
  } else {
    document.getElementById("complete-pet-stage").innerHTML = renderPetHTML("lg");
    document.getElementById("complete-stars").textContent = `+${roundStars} ⭐`;
    document.getElementById("complete-message").textContent =
      `${getPet().name} está muy orgulloso de tu esfuerzo. ¡Ganaste ${roundStars} estrellas!`;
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
      <p class="small-label">Compañero activo: ${pet.name} · Estrellas acumuladas: ${state.stars} ⭐</p>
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
    const s = t.skills[g.id];
    const pct = s.completed > 0 ? Math.round((s.firstTry / s.completed) * 100) : 0;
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
  document.getElementById("btn-start").addEventListener("click", () => showView("profile"));
  document.getElementById("btn-welcome-audio").addEventListener("click", () => {
    speak("Bienvenido a LetraAmiga. Un espacio seguro para jugar con sonidos y palabras a tu propio ritmo.");
  });

  document.querySelectorAll("[data-age]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ageGroup = btn.dataset.age;
      saveState();
      showView("pet");
    });
  });

  document.getElementById("btn-back").addEventListener("click", () => {
    window.speechSynthesis && window.speechSynthesis.cancel();
    if (["game", "wardrobe", "report", "round-complete"].includes(currentView)) {
      showView("hub");
    } else if (currentView === "pet") {
      showView(state.ageGroup ? "hub" : "profile");
    } else if (currentView === "profile") {
      showView("welcome");
    }
  });

  document.getElementById("btn-hub-speak").addEventListener("click", () => {
    speak(document.getElementById("hub-pet-message").textContent);
  });
  document.getElementById("btn-open-wardrobe").addEventListener("click", () => showView("wardrobe"));
  document.getElementById("btn-hub-report").addEventListener("click", () => showView("report"));
  document.getElementById("btn-open-report").addEventListener("click", () => showView("report"));

  document.getElementById("btn-listen-normal").addEventListener("click", () => {
    const q = QUESTIONS[activeGame][questionIndex];
    state.telemetry.normalAudioCount += 1;
    saveState();
    speak(q.audioNormal, false);
  });

  document.getElementById("btn-listen-slow").addEventListener("click", () => {
    const q = QUESTIONS[activeGame][questionIndex];
    state.telemetry.slowAudioCount += 1;
    saveState();
    speak(q.audioSlow, true);
  });

  document.getElementById("btn-hint").addEventListener("click", () => {
    const q = QUESTIONS[activeGame][questionIndex];
    const hintEl = document.getElementById("game-hint");
    if (hintEl.classList.contains("hidden")) {
      state.telemetry.hintsUsed += 1;
      saveState();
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
    state.telemetry = structuredClone(DEMO_TELEMETRY);
    state.stars = Math.max(state.stars, 12);
    saveState();
    document.getElementById("star-count").textContent = state.stars;
    renderReport();
  });

  document.getElementById("btn-print-report").addEventListener("click", () => window.print());

  document.getElementById("btn-copy-json").addEventListener("click", async () => {
    const text = document.getElementById("report-json").textContent;
    await navigator.clipboard.writeText(text);
    const btn = document.getElementById("btn-copy-json");
    btn.textContent = "✓ Copiado";
    setTimeout(() => (btn.textContent = "📋 Copiar JSON"), 1600);
  });

  // Modal de configuración
  const modal = document.getElementById("modal-settings");
  document.getElementById("btn-open-settings").addEventListener("click", () => modal.classList.remove("hidden"));
  document.getElementById("btn-close-settings").addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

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
    showView("pet");
  });

  document.getElementById("btn-change-age").addEventListener("click", () => {
    modal.classList.add("hidden");
    showView("profile");
  });

  document.getElementById("btn-reset-all").addEventListener("click", () => {
    state = structuredClone(DEFAULT_STATE);
    saveState();
    applySettings();
    modal.classList.add("hidden");
    showView("welcome");
  });
}

/* ---------- Inicio ---------- */
applySettings();
bindEvents();
showView(state.ageGroup ? "hub" : "welcome");
