/**
 * Catálogo cerrado de frases permitidas de LetraAmiga para Amazon Polly.
 * Evita el uso de POST /api/speak como proxy arbitrario de síntesis de voz.
 */

const WELCOME_PHRASE =
  "Bienvenido a LetraAmiga. Un cuaderno tranquilo para explorar sonidos, sílabas y rimas a tu propio ritmo.";

const PETS = [
  {
    id: "bacon",
    name: "Bacon",
    tagline: "Crujiente, alegre y siempre con pulgar arriba",
    cheer: "¡Súper crujiente! ¡Lo hiciste genial!",
    encourage: "No pasa nada, pulgar arriba y probemos otra vez."
  },
  {
    id: "luna",
    name: "Luna",
    tagline: "Curiosa, serena y de oído muy fino",
    cheer: "¡Miau! ¡Qué bien escuchaste ese sonido!",
    encourage: "¡Casi! Escuchemos otra vez con calma."
  },
  {
    id: "sol",
    name: "Sol",
    tagline: "Leal, paciente y compañero de cada paso",
    cheer: "¡Guau! ¡Ese esfuerzo brilló muchísimo!",
    encourage: "¡Buen intento! Vamos a probar con tranquilidad."
  },
  {
    id: "nube",
    name: "Nube",
    tagline: "Suave, tranquila y amante de las rimas",
    cheer: "¡Saltitos de alegría! ¡Lo lograste!",
    encourage: "Tómate tu tiempo, puedes escuchar despacito."
  },
  {
    id: "ambar",
    name: "Ámbar",
    tagline: "Observadora, valiente y cazadora de letras",
    cheer: "¡Genial! ¡Tienes ojo y oído de explorador!",
    encourage: "¡Muy cerca! Puedes abrir la pista cuando quieras."
  }
];

const QUESTION_PHRASES = [
  {
    id: "s1",
    word: "SOL",
    audioNormal: "Escucha con atención: SOL. ¿Con qué sonido empieza?",
    audioSlow: "Sss... o... l. SOL.",
    hint: "Escucha el inicio suave: Sss-ol."
  },
  {
    id: "s2",
    word: "GATO",
    audioNormal: "Escucha: GATO. ¿Con qué sonido empieza?",
    audioSlow: "GA... TO. GATO.",
    hint: "Suena desde la garganta al empezar: GA-to."
  },
  {
    id: "s3",
    word: "MANZANA",
    audioNormal: "Escucha: MANZANA. ¿Con qué sonido empieza?",
    audioSlow: "MAN... ZA... NA. MANZANA.",
    hint: "Junta los labios al empezar: Mmm-anzana."
  },
  {
    id: "s4",
    word: "PERRO",
    audioNormal: "Escucha: PERRO. ¿Con qué sonido empieza?",
    audioSlow: "PE... RRO. PERRO.",
    hint: "Empieza igual que pelota: PE-rro."
  },
  {
    id: "s5",
    word: "LUNA",
    audioNormal: "Escucha: LUNA. ¿Con qué sonido empieza?",
    audioSlow: "LU... NA. LUNA.",
    hint: "Apoya la lengua arriba al inicio: Lll-una."
  },
  {
    id: "r1",
    word: "GATO",
    audioNormal: "¿Qué palabra suena parecido al final de GATO?",
    audioSlow: "GA... TO. Busca la que termina igual que GA... TO.",
    hint: "Gato termina en A-TO, igual que..."
  },
  {
    id: "r2",
    word: "QUESO",
    audioNormal: "¿Qué palabra rima con QUESO?",
    audioSlow: "QUE... SO. Termina en E... SO.",
    hint: "Queso termina en E-SO, ¡algo que le encanta a los perritos!"
  },
  {
    id: "r3",
    word: "ABEJA",
    audioNormal: "¿Qué palabra rima con ABEJA?",
    audioSlow: "A... BE... JA. Termina en E... JA.",
    hint: "Es un animalito esponjoso con lana blanca."
  },
  {
    id: "r4",
    word: "TREN",
    audioNormal: "¿Qué palabra rima con TREN?",
    audioSlow: "TREN. Termina en EN.",
    hint: "Es un número grande que termina en EN."
  },
  {
    id: "r5",
    word: "ESTRELLA",
    audioNormal: "¿Qué palabra rima con ESTRELLA?",
    audioSlow: "ES... TRE... LLA. Termina en E... LLA.",
    hint: "Sirve para llevar agua fresca o leche."
  },
  {
    id: "e1",
    word: "DADO",
    audioNormal: "Escucha: DADO. Toca la palabra que está bien escrita.",
    audioSlow: "DA... DO. DADO. Las dos sílabas empiezan con la letra D.",
    hint: "La letra d tiene su pancita mirando hacia la izquierda."
  },
  {
    id: "e2",
    word: "BARCO",
    audioNormal: "Escucha: BARCO. ¿Cuál está bien escrita?",
    audioSlow: "BAR... CO. BARCO. Empieza con B de barco.",
    hint: "La letra b tiene su pancita mirando hacia la derecha."
  },
  {
    id: "e3",
    word: "PATO",
    audioNormal: "Escucha: PATO. ¿Cuál está bien escrita?",
    audioSlow: "PA... TO. PATO. Empieza con la letra P.",
    hint: "La letra p lleva su círculo arriba a la derecha."
  },
  {
    id: "e4",
    word: "QUESO",
    audioNormal: "Escucha: QUESO. ¿Cuál está bien escrita?",
    audioSlow: "QUE... SO. QUESO. Empieza con la letra Q.",
    hint: "La letra q lleva su círculo arriba a la izquierda y siempre camina con la u."
  },
  {
    id: "e5",
    word: "GLOBO",
    audioNormal: "Escucha: GLOBO. ¿Cuál está bien escrita?",
    audioSlow: "GLO... BO. GLOBO.",
    hint: "Termina con BO, con la b mirando a la derecha."
  },
  {
    id: "o1",
    word: "TORTUGA",
    audioNormal: "Arma la palabra TORTUGA tocando los vagones en orden.",
    audioSlow: "TOR... TU... GA. TORTUGA.",
    hint: "Empieza con TOR y termina con GA."
  },
  {
    id: "o2",
    word: "MARIPOSA",
    audioNormal: "Arma la palabra MARIPOSA tocando los vagones en orden.",
    audioSlow: "MA... RI... PO... SA. MARIPOSA.",
    hint: "Empieza con MA y después sigue RI."
  },
  {
    id: "o3",
    word: "PLÁTANO",
    audioNormal: "Arma la palabra PLÁTANO tocando los vagones en orden.",
    audioSlow: "PLÁ... TA... NO. PLÁTANO.",
    hint: "El primer vagón lleva acento: PLÁ."
  },
  {
    id: "o4",
    word: "ZAPATO",
    audioNormal: "Arma la palabra ZAPATO tocando los vagones en orden.",
    audioSlow: "ZA... PA... TO. ZAPATO.",
    hint: "Empieza con ZA y termina en TO."
  },
  {
    id: "o5",
    word: "DINOSAURIO",
    audioNormal: "Arma la palabra DINOSAURIO tocando los vagones en orden.",
    audioSlow: "DI... NO... SAU... RIO. DINOSAURIO.",
    hint: "Los dos primeros vagones dicen DI - NO."
  }
];

function normalizePhrase(value) {
  return String(value || "").trim().normalize("NFC");
}

export const PHRASE_BY_ID = new Map();
export const ALLOWED_PHRASES = new Set();

function registerPhrase(id, text) {
  const canonical = normalizePhrase(text);
  PHRASE_BY_ID.set(id, canonical);
  ALLOWED_PHRASES.add(canonical);
}

registerPhrase("welcome", WELCOME_PHRASE);

const uniqueWords = Array.from(new Set(QUESTION_PHRASES.map((q) => q.word)));

for (const pet of PETS) {
  registerPhrase(`pet:${pet.id}:preview`, `Hola, soy ${pet.name}. ${pet.tagline}.`);
  registerPhrase(`pet:${pet.id}:confirm`, `¡Listo! Soy ${pet.name}, vamos al sendero.`);
  registerPhrase(
    `pet:${pet.id}:hub`,
    `Hola, soy ${pet.name}. Elige la estación del sendero que quieras explorar hoy.`
  );
  registerPhrase(`pet:${pet.id}:encourage`, pet.encourage);

  for (const word of uniqueWords) {
    registerPhrase(`pet:${pet.id}:cheer:${word.toLowerCase()}`, `${word}. ${pet.cheer}`);
  }
}

for (const q of QUESTION_PHRASES) {
  registerPhrase(`${q.id}:normal`, q.audioNormal);
  registerPhrase(`${q.id}:slow`, q.audioSlow);
  registerPhrase(`${q.id}:hint`, q.hint);
}

export function resolveAllowedPhrase({ phraseId, text } = {}) {
  if (typeof phraseId === "string" && phraseId.trim()) {
    const found = PHRASE_BY_ID.get(phraseId.trim());
    return found || null;
  }

  if (typeof text === "string" && text.trim()) {
    const normalized = normalizePhrase(text);
    return ALLOWED_PHRASES.has(normalized) ? normalized : null;
  }

  return null;
}
