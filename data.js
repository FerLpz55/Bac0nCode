/* =========================================================
   LetraAmiga — Banco de datos: Mascotas (incluye Bacon SVG),
   Accesorios, 20 Retos (4 minijuegos) y Sesión Demo
   ========================================================= */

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
      audioSlow: "Sss... o... l. SOL. Empieza con el sonido: SO.",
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
      hint: "La letra 'q' siempre va acompañada de la 'u'.",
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
