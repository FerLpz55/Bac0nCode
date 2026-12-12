/* =========================================================
   LetraAmiga — Banco de datos: Mascotas (incluye Bacon SVG),
   Accesorios, 20 Retos (4 minijuegos) y Sesión Demo
   ========================================================= */

const BACON_HERO_IMG = "data:image/jpeg;base64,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";

const BACON_SVG = `
<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-label="Bacon">
  <!-- Contorno superior e izquierdo/derecho del cuerpo -->
  <rect x="9" y="2" width="12" height="1" fill="#181214"/>
  <rect x="8" y="3" width="1" height="10" fill="#181214"/>
  <rect x="9" y="13" width="1" height="9" fill="#181214"/>
  <rect x="21" y="3" width="1" height="5" fill="#181214"/>
  <rect x="20" y="8" width="1" height="14" fill="#181214"/>
  <rect x="10" y="22" width="10" height="1" fill="#181214"/>

  <!-- Cuerpo principal (franjas de tocino) -->
  <rect x="9" y="3" width="12" height="10" fill="#D96B43"/>
  <rect x="10" y="13" width="10" height="9" fill="#D96B43"/>
  <!-- Franja clara izquierda -->
  <rect x="10" y="4" width="2" height="17" fill="#F8B88B"/>
  <!-- Franja carne centro -->
  <rect x="12" y="3" width="3" height="19" fill="#D96B43"/>
  <!-- Franja clara derecha -->
  <rect x="15" y="3" width="2" height="19" fill="#F8B88B"/>
  <!-- Franja carne derecha y sombra -->
  <rect x="17" y="3" width="3" height="19" fill="#C95836"/>
  <rect x="19" y="3" width="1" height="19" fill="#A63F26"/>
  <!-- Sombra inferior del cuerpo -->
  <rect x="10" y="21" width="10" height="1" fill="#A63F26"/>

  <!-- Carita feliz -->
  <rect x="11" y="10" width="2" height="2" fill="#181214"/>
  <rect x="11" y="10" width="1" height="1" fill="#FFFFFF"/>
  <rect x="17" y="10" width="2" height="2" fill="#181214"/>
  <rect x="17" y="10" width="1" height="1" fill="#FFFFFF"/>
  <rect x="12" y="13" width="1" height="1" fill="#181214"/>
  <rect x="13" y="14" width="4" height="1" fill="#181214"/>
  <rect x="17" y="13" width="1" height="1" fill="#181214"/>

  <!-- Brazo izquierdo en la cadera -->
  <rect x="7" y="14" width="2" height="1" fill="#181214"/>
  <rect x="6" y="15" width="1" height="1" fill="#181214"/>
  <rect x="5" y="16" width="1" height="3" fill="#181214"/>
  <rect x="6" y="19" width="2" height="1" fill="#181214"/>
  <rect x="7" y="20" width="2" height="1" fill="#181214"/>
  <rect x="7" y="15" width="2" height="1" fill="#D96B43"/>
  <rect x="6" y="16" width="2" height="3" fill="#D96B43"/>
  <rect x="8" y="19" width="1" height="1" fill="#C95836"/>
  <rect x="8" y="17" width="1" height="2" fill="#181214"/>

  <!-- Brazo derecho con pulgar arriba -->
  <rect x="21" y="14" width="4" height="1" fill="#181214"/>
  <rect x="21" y="17" width="5" height="1" fill="#181214"/>
  <rect x="21" y="15" width="5" height="2" fill="#D96B43"/>
  <!-- Pulgar arriba -->
  <rect x="25" y="11" width="2" height="1" fill="#181214"/>
  <rect x="24" y="12" width="1" height="3" fill="#181214"/>
  <rect x="27" y="12" width="1" height="2" fill="#181214"/>
  <rect x="25" y="12" width="2" height="3" fill="#E37B52"/>
  <!-- Puño -->
  <rect x="26" y="14" width="3" height="1" fill="#181214"/>
  <rect x="28" y="15" width="1" height="3" fill="#181214"/>
  <rect x="25" y="18" width="3" height="1" fill="#181214"/>
  <rect x="26" y="15" width="2" height="3" fill="#D96B43"/>
  <rect x="27" y="16" width="1" height="1" fill="#A63F26"/>

  <!-- Pierna izquierda -->
  <rect x="11" y="23" width="1" height="4" fill="#181214"/>
  <rect x="14" y="23" width="1" height="5" fill="#181214"/>
  <rect x="12" y="23" width="2" height="5" fill="#C95836"/>
  <rect x="10" y="26" width="2" height="1" fill="#181214"/>
  <rect x="9" y="27" width="1" height="2" fill="#181214"/>
  <rect x="10" y="27" width="4" height="1" fill="#E37B52"/>
  <rect x="10" y="28" width="5" height="1" fill="#181214"/>

  <!-- Pierna derecha -->
  <rect x="16" y="23" width="1" height="5" fill="#181214"/>
  <rect x="19" y="23" width="1" height="4" fill="#181214"/>
  <rect x="17" y="23" width="2" height="5" fill="#C95836"/>
  <rect x="19" y="26" width="2" height="1" fill="#181214"/>
  <rect x="21" y="27" width="1" height="2" fill="#181214"/>
  <rect x="17" y="27" width="4" height="1" fill="#E37B52"/>
  <rect x="16" y="28" width="5" height="1" fill="#181214"/>
</svg>
`;

const PETS = [
  {
    id: "luna",
    name: "Luna",
    emoji: "🐱",
    tagline: "Tranquila y curiosa",
    cheer: "¡Miau! ¡Qué bien lo hiciste!",
    encourage: "¡Casi! Escuchemos otra vez con calma."
  },
  {
    id: "sol",
    name: "Sol",
    emoji: "🐶",
    tagline: "Alegre y leal",
    cheer: "¡Guau! ¡Eres increíble!",
    encourage: "¡Buen intento! Vamos a intentarlo de nuevo."
  },
  {
    id: "nube",
    name: "Nube",
    emoji: "🐰",
    tagline: "Suave y paciente",
    cheer: "¡Saltitos de alegría! ¡Lo lograste!",
    encourage: "Tómate tu tiempo, puedes escuchar despacito."
  },
  {
    id: "ambar",
    name: "Ámbar",
    emoji: "🦊",
    tagline: "Astuta y valiente",
    cheer: "¡Genial! ¡Tienes súper oído!",
    encourage: "¡Muy cerca! Usa la pista si quieres."
  },
  {
    id: "bacon",
    name: "Bacon",
    emoji: "🥓",
    svg: BACON_SVG,
    tagline: "Crujiente y buena onda",
    cheer: "¡Súper crujiente! ¡Lo hiciste genial!",
    encourage: "¡No pasa nada! Pulgar arriba y probemos otra vez."
  }
];

const ACCESSORIES = [
  { id: "none", name: "Sin accesorio", emoji: "✨", cost: 0 },
  { id: "hat", name: "Sombrero", emoji: "🎩", cost: 3 },
  { id: "glasses", name: "Lentes", emoji: "🕶️", cost: 5 },
  { id: "bow", name: "Moño", emoji: "🎀", cost: 7 },
  { id: "crown", name: "Corona", emoji: "👑", cost: 10 },
  { id: "scarf", name: "Bufanda", emoji: "🧣", cost: 12 }
];

const GAMES_META = [
  {
    id: "sonido_inicial",
    title: "Burbuja de Sonidos",
    emoji: "🫧",
    ageGroup: "pequenos",
    ageLabel: "Ideal 4–6 años",
    desc: "Escucha la palabra y elige con qué sonido empieza."
  },
  {
    id: "rima",
    title: "Juego de Rimas",
    emoji: "🎵",
    ageGroup: "pequenos",
    ageLabel: "Ideal 4–6 años",
    desc: "Descubre qué dibujo suena parecido al final."
  },
  {
    id: "letras_espejo",
    title: "Cazador de Letras Espejo",
    emoji: "🔎",
    ageGroup: "grandes",
    ageLabel: "Ideal 7–9 años",
    desc: "Atrapa la palabra bien escrita sin caer en b/d o p/q."
  },
  {
    id: "ordenar_silabas",
    title: "Tren de Sílabas",
    emoji: "🚂",
    ageGroup: "grandes",
    ageLabel: "Ideal 7–9 años",
    desc: "Ordena los vagones de sílabas para armar la palabra."
  }
];

const QUESTIONS = {
  sonido_inicial: [
    {
      id: "s1",
      emoji: "☀️",
      word: "SOL",
      instruction: "¿Con qué sonido empieza SOL?",
      audioNormal: "Escucha con atención: SOL. ¿Con qué sonido empieza?",
      audioSlow: "Sss... o... l. SOL.",
      options: ["SO", "MA", "PE"],
      correct: "SO",
      hint: "Escucha el inicio: Sss-ol.",
      tag: "sonido_s"
    },
    {
      id: "s2",
      emoji: "🐱",
      word: "GATO",
      instruction: "¿Con qué sonido empieza GATO?",
      audioNormal: "Escucha: GATO. ¿Con qué sonido empieza?",
      audioSlow: "GA... TO. GATO.",
      options: ["LU", "GA", "TI"],
      correct: "GA",
      hint: "Suena fuerte al inicio: GA-to.",
      tag: "sonido_g"
    },
    {
      id: "s3",
      emoji: "🍎",
      word: "MANZANA",
      instruction: "¿Con qué sonido empieza MANZANA?",
      audioNormal: "Escucha: MANZANA. ¿Con qué sonido empieza?",
      audioSlow: "MAN... ZA... NA. MANZANA.",
      options: ["PA", "DO", "MA"],
      correct: "MA",
      hint: "Junta los labios al empezar: Mmm-anzana.",
      tag: "sonido_m"
    },
    {
      id: "s4",
      emoji: "🐶",
      word: "PERRO",
      instruction: "¿Con qué sonido empieza PERRO?",
      audioNormal: "Escucha: PERRO. ¿Con qué sonido empieza?",
      audioSlow: "PE... RRO. PERRO.",
      options: ["PE", "CA", "BO"],
      correct: "PE",
      hint: "Empieza igual que pelota: PE-rro.",
      tag: "sonido_p"
    },
    {
      id: "s5",
      emoji: "🌙",
      word: "LUNA",
      instruction: "¿Con qué sonido empieza LUNA?",
      audioNormal: "Escucha: LUNA. ¿Con qué sonido empieza?",
      audioSlow: "LU... NA. LUNA.",
      options: ["SA", "LU", "ME"],
      correct: "LU",
      hint: "Sube la lengua al inicio: Lll-una.",
      tag: "sonido_l"
    }
  ],

  rima: [
    {
      id: "r1",
      emoji: "🐱",
      word: "GATO",
      instruction: "¿Qué palabra rima con GATO?",
      audioNormal: "¿Qué palabra suena parecido al final de GATO?",
      audioSlow: "GA... TO. Busca la que termina igual que GA... TO.",
      options: [
        { label: "Pato", emoji: "🦆" },
        { label: "Sol", emoji: "☀️" },
        { label: "Árbol", emoji: "🌳" }
      ],
      correct: "Pato",
      hint: "Gato termina en A-TO, igual que...",
      tag: "rima_ato"
    },
    {
      id: "r2",
      emoji: "🧀",
      word: "QUESO",
      instruction: "¿Qué palabra rima con QUESO?",
      audioNormal: "¿Qué palabra rima con QUESO?",
      audioSlow: "QUE... SO. Termina en E... SO.",
      options: [
        { label: "Hueso", emoji: "🦴" },
        { label: "Carro", emoji: "🚗" },
        { label: "Pez", emoji: "🐟" }
      ],
      correct: "Hueso",
      hint: "Queso y... ¡a los perritos les encanta!",
      tag: "rima_eso"
    },
    {
      id: "r3",
      emoji: "🐝",
      word: "ABEJA",
      instruction: "¿Qué palabra rima con ABEJA?",
      audioNormal: "¿Qué palabra rima con ABEJA?",
      audioSlow: "A... BE... JA. Termina en E... JA.",
      options: [
        { label: "Oveja", emoji: "🐑" },
        { label: "Casa", emoji: "🏠" },
        { label: "Tenis", emoji: "👟" }
      ],
      correct: "Oveja",
      hint: "Es un animalito con lana blanca.",
      tag: "rima_eja"
    },
    {
      id: "r4",
      emoji: "🚂",
      word: "TREN",
      instruction: "¿Qué palabra rima con TREN?",
      audioNormal: "¿Qué palabra rima con TREN?",
      audioSlow: "TREN. Termina en EN.",
      options: [
        { label: "Cien", emoji: "💯" },
        { label: "Rana", emoji: "🐸" },
        { label: "Plátano", emoji: "🍌" }
      ],
      correct: "Cien",
      hint: "Es un número grande que termina en EN.",
      tag: "rima_en"
    },
    {
      id: "r5",
      emoji: "⭐",
      word: "ESTRELLA",
      instruction: "¿Qué palabra rima con ESTRELLA?",
      audioNormal: "¿Qué palabra rima con ESTRELLA?",
      audioSlow: "ES... TRE... LLA. Termina en E... LLA.",
      options: [
        { label: "Botella", emoji: "🍼" },
        { label: "Libro", emoji: "📘" },
        { label: "Nube", emoji: "☁️" }
      ],
      correct: "Botella",
      hint: "Sirve para guardar agua o leche.",
      tag: "rima_ella"
    }
  ],

  letras_espejo: [
    {
      id: "e1",
      emoji: "🎲",
      word: "DADO",
      instruction: "Toca la palabra bien escrita: DADO",
      audioNormal: "Escucha: DADO. Toca la palabra que está bien escrita.",
      audioSlow: "DA... DO. DADO. Las dos empiezan con la letra D.",
      options: ["bado", "dado", "dabo"],
      correct: "dado",
      hint: "La letra 'd' mira hacia la izquierda.",
      tag: "b/d"
    },
    {
      id: "e2",
      emoji: "⛵",
      word: "BARCO",
      instruction: "Toca la palabra bien escrita: BARCO",
      audioNormal: "Escucha: BARCO. ¿Cuál está bien escrita?",
      audioSlow: "BAR... CO. BARCO. Empieza con B de barco.",
      options: ["darco", "parco", "barco"],
      correct: "barco",
      hint: "La letra 'b' tiene su pancita hacia la derecha.",
      tag: "b/d"
    },
    {
      id: "e3",
      emoji: "🦆",
      word: "PATO",
      instruction: "Toca la palabra bien escrita: PATO",
      audioNormal: "Escucha: PATO. ¿Cuál está bien escrita?",
      audioSlow: "PA... TO. PATO. Empieza con la letra P.",
      options: ["qato", "pato", "bato"],
      correct: "pato",
      hint: "La letra 'p' tiene su bolita arriba a la derecha.",
      tag: "p/q"
    },
    {
      id: "e4",
      emoji: "🧀",
      word: "QUESO",
      instruction: "Toca la palabra bien escrita: QUESO",
      audioNormal: "Escucha: QUESO. ¿Cuál está bien escrita?",
      audioSlow: "QUE... SO. QUESO. Empieza con la letra Q.",
      options: ["pueso", "queso", "dueso"],
      correct: "queso",
      hint: "La letra 'q' tiene su bolita arriba a la izquierda y siempre va con la 'u'.",
      tag: "p/q"
    },
    {
      id: "e5",
      emoji: "🎈",
      word: "GLOBO",
      instruction: "Toca la palabra bien escrita: GLOBO",
      audioNormal: "Escucha: GLOBO. ¿Cuál está bien escrita?",
      audioSlow: "GLO... BO. GLOBO.",
      options: ["glodo", "globo", "glopo"],
      correct: "globo",
      hint: "Termina con BO, con la 'b' mirando a la derecha.",
      tag: "b/d"
    }
  ],

  ordenar_silabas: [
    {
      id: "o1",
      emoji: "🐢",
      word: "TORTUGA",
      instruction: "Arma la palabra TORTUGA",
      audioNormal: "Arma la palabra TORTUGA tocando los vagones en orden.",
      audioSlow: "TOR... TU... GA. TORTUGA.",
      syllables: ["GA", "TOR", "TU"],
      answer: ["TOR", "TU", "GA"],
      hint: "Empieza con TOR y termina con GA.",
      tag: "3_silabas"
    },
    {
      id: "o2",
      emoji: "🦋",
      word: "MARIPOSA",
      instruction: "Arma la palabra MARIPOSA",
      audioNormal: "Arma la palabra MARIPOSA tocando los vagones en orden.",
      audioSlow: "MA... RI... PO... SA. MARIPOSA.",
      syllables: ["SA", "MA", "PO", "RI"],
      answer: ["MA", "RI", "PO", "SA"],
      hint: "Empieza con MA y luego sigue RI.",
      tag: "4_silabas"
    },
    {
      id: "o3",
      emoji: "🍌",
      word: "PLÁTANO",
      instruction: "Arma la palabra PLÁTANO",
      audioNormal: "Arma la palabra PLÁTANO tocando los vagones en orden.",
      audioSlow: "PLÁ... TA... NO. PLÁTANO.",
      syllables: ["NO", "PLÁ", "TA"],
      answer: ["PLÁ", "TA", "NO"],
      hint: "Empieza con PLÁ.",
      tag: "3_silabas"
    },
    {
      id: "o4",
      emoji: "👟",
      word: "ZAPATO",
      instruction: "Arma la palabra ZAPATO",
      audioNormal: "Arma la palabra ZAPATO tocando los vagones en orden.",
      audioSlow: "ZA... PA... TO. ZAPATO.",
      syllables: ["TO", "ZA", "PA"],
      answer: ["ZA", "PA", "TO"],
      hint: "Empieza con ZA y termina en TO.",
      tag: "3_silabas"
    },
    {
      id: "o5",
      emoji: "🦖",
      word: "DINOSAURIO",
      instruction: "Arma la palabra DINOSAURIO",
      audioNormal: "Arma la palabra DINOSAURIO tocando los vagones en orden.",
      audioSlow: "DI... NO... SAU... RIO. DINOSAURIO.",
      syllables: ["SAU", "DI", "RIO", "NO"],
      answer: ["DI", "NO", "SAU", "RIO"],
      hint: "Empieza con DI - NO.",
      tag: "4_silabas"
    }
  ]
};

const DEMO_TELEMETRY = {
  totalCompleted: 16,
  firstTryCorrect: 12,
  totalTimeSec: 214,
  normalAudioCount: 5,
  slowAudioCount: 8,
  hintsUsed: 3,
  skills: {
    sonido_inicial: { completed: 4, firstTry: 4, errors: [] },
    rima: { completed: 4, firstTry: 3, errors: ["rima_ella"] },
    letras_espejo: { completed: 4, firstTry: 2, errors: ["b/d", "b/d"] },
    ordenar_silabas: { completed: 4, firstTry: 3, errors: ["4_silabas"] }
  }
};
