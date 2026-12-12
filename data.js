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

const ACCESSORIES = [
  { id: "none", name: "Al natural", cost: 0 },
  { id: "hat", name: "Sombrero", cost: 3 },
  { id: "glasses", name: "Gafas", cost: 5 },
  { id: "bow", name: "Moño", cost: 7 },
  { id: "crown", name: "Corona", cost: 10 },
  { id: "scarf", name: "Bufanda", cost: 12 }
];

const GAMES_META = [
  {
    id: "sonido_inicial",
    chapter: "Estación 01",
    title: "Burbuja de Sonidos",
    tone: "sage",
    ageGroup: "pequenos",
    ageLabel: "4 a 6 años",
    desc: "Escucha la palabra en voz alta y toca la ficha con su sonido inicial."
  },
  {
    id: "rima",
    chapter: "Estación 02",
    title: "Eco de Rimas",
    tone: "terracotta",
    ageGroup: "pequenos",
    ageLabel: "4 a 6 años",
    desc: "Encuentra la ilustración que termina con la misma melodía."
  },
  {
    id: "letras_espejo",
    chapter: "Estación 03",
    title: "Espejo de Letras",
    tone: "cobalt",
    ageGroup: "grandes",
    ageLabel: "7 a 9 años",
    desc: "Distingue con calma las letras gemelas b/d y p/q sin prisas."
  },
  {
    id: "ordenar_silabas",
    chapter: "Estación 04",
    title: "Tren de Sílabas",
    tone: "ochre",
    ageGroup: "grandes",
    ageLabel: "7 a 9 años",
    desc: "Engancha cada vagón en la vía para construir la palabra completa."
  }
];

const QUESTIONS = {
  sonido_inicial: [
    {
      id: "s1",
      pictogram: "sol",
      word: "SOL",
      instruction: "¿Con qué sonido empieza SOL?",
      audioNormal: "Escucha con atención: SOL. ¿Con qué sonido empieza?",
      audioSlow: "Sss... o... l. SOL.",
      options: ["SO", "MA", "PE"],
      correct: "SO",
      hint: "Escucha el inicio suave: Sss-ol.",
      tag: "sonido_s"
    },
    {
      id: "s2",
      pictogram: "gato",
      word: "GATO",
      instruction: "¿Con qué sonido empieza GATO?",
      audioNormal: "Escucha: GATO. ¿Con qué sonido empieza?",
      audioSlow: "GA... TO. GATO.",
      options: ["LU", "GA", "TI"],
      correct: "GA",
      hint: "Suena desde la garganta al empezar: GA-to.",
      tag: "sonido_g"
    },
    {
      id: "s3",
      pictogram: "manzana",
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
      pictogram: "perro",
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
      pictogram: "luna",
      word: "LUNA",
      instruction: "¿Con qué sonido empieza LUNA?",
      audioNormal: "Escucha: LUNA. ¿Con qué sonido empieza?",
      audioSlow: "LU... NA. LUNA.",
      options: ["SA", "LU", "ME"],
      correct: "LU",
      hint: "Apoya la lengua arriba al inicio: Lll-una.",
      tag: "sonido_l"
    }
  ],

  rima: [
    {
      id: "r1",
      pictogram: "gato",
      word: "GATO",
      instruction: "¿Qué dibujo rima con GATO?",
      audioNormal: "¿Qué palabra suena parecido al final de GATO?",
      audioSlow: "GA... TO. Busca la que termina igual que GA... TO.",
      options: [
        { label: "Pato", pictogram: "pato" },
        { label: "Sol", pictogram: "sol" },
        { label: "Árbol", pictogram: "arbol" }
      ],
      correct: "Pato",
      hint: "Gato termina en A-TO, igual que...",
      tag: "rima_ato"
    },
    {
      id: "r2",
      pictogram: "queso",
      word: "QUESO",
      instruction: "¿Qué dibujo rima con QUESO?",
      audioNormal: "¿Qué palabra rima con QUESO?",
      audioSlow: "QUE... SO. Termina en E... SO.",
      options: [
        { label: "Hueso", pictogram: "hueso" },
        { label: "Carro", pictogram: "carro" },
        { label: "Pez", pictogram: "pez" }
      ],
      correct: "Hueso",
      hint: "Queso termina en E-SO, ¡algo que le encanta a los perritos!",
      tag: "rima_eso"
    },
    {
      id: "r3",
      pictogram: "abeja",
      word: "ABEJA",
      instruction: "¿Qué dibujo rima con ABEJA?",
      audioNormal: "¿Qué palabra rima con ABEJA?",
      audioSlow: "A... BE... JA. Termina en E... JA.",
      options: [
        { label: "Oveja", pictogram: "oveja" },
        { label: "Casa", pictogram: "casa" },
        { label: "Tenis", pictogram: "tenis" }
      ],
      correct: "Oveja",
      hint: "Es un animalito esponjoso con lana blanca.",
      tag: "rima_eja"
    },
    {
      id: "r4",
      pictogram: "tren",
      word: "TREN",
      instruction: "¿Qué dibujo rima con TREN?",
      audioNormal: "¿Qué palabra rima con TREN?",
      audioSlow: "TREN. Termina en EN.",
      options: [
        { label: "Cien", pictogram: "cien" },
        { label: "Rana", pictogram: "rana" },
        { label: "Plátano", pictogram: "platano" }
      ],
      correct: "Cien",
      hint: "Es un número grande que termina en EN.",
      tag: "rima_en"
    },
    {
      id: "r5",
      pictogram: "estrella",
      word: "ESTRELLA",
      instruction: "¿Qué dibujo rima con ESTRELLA?",
      audioNormal: "¿Qué palabra rima con ESTRELLA?",
      audioSlow: "ES... TRE... LLA. Termina en E... LLA.",
      options: [
        { label: "Botella", pictogram: "botella" },
        { label: "Libro", pictogram: "libro" },
        { label: "Nube", pictogram: "nube" }
      ],
      correct: "Botella",
      hint: "Sirve para llevar agua fresca o leche.",
      tag: "rima_ella"
    }
  ],

  letras_espejo: [
    {
      id: "e1",
      pictogram: "dado",
      word: "DADO",
      instruction: "Elige la palabra bien escrita: DADO",
      audioNormal: "Escucha: DADO. Toca la palabra que está bien escrita.",
      audioSlow: "DA... DO. DADO. Las dos sílabas empiezan con la letra D.",
      options: ["bado", "dado", "dabo"],
      correct: "dado",
      hint: "La letra d tiene su pancita mirando hacia la izquierda.",
      tag: "b/d"
    },
    {
      id: "e2",
      pictogram: "barco",
      word: "BARCO",
      instruction: "Elige la palabra bien escrita: BARCO",
      audioNormal: "Escucha: BARCO. ¿Cuál está bien escrita?",
      audioSlow: "BAR... CO. BARCO. Empieza con B de barco.",
      options: ["darco", "parco", "barco"],
      correct: "barco",
      hint: "La letra b tiene su pancita mirando hacia la derecha.",
      tag: "b/d"
    },
    {
      id: "e3",
      pictogram: "pato",
      word: "PATO",
      instruction: "Elige la palabra bien escrita: PATO",
      audioNormal: "Escucha: PATO. ¿Cuál está bien escrita?",
      audioSlow: "PA... TO. PATO. Empieza con la letra P.",
      options: ["qato", "pato", "bato"],
      correct: "pato",
      hint: "La letra p lleva su círculo arriba a la derecha.",
      tag: "p/q"
    },
    {
      id: "e4",
      pictogram: "queso",
      word: "QUESO",
      instruction: "Elige la palabra bien escrita: QUESO",
      audioNormal: "Escucha: QUESO. ¿Cuál está bien escrita?",
      audioSlow: "QUE... SO. QUESO. Empieza con la letra Q.",
      options: ["pueso", "queso", "dueso"],
      correct: "queso",
      hint: "La letra q lleva su círculo arriba a la izquierda y siempre camina con la u.",
      tag: "p/q"
    },
    {
      id: "e5",
      pictogram: "globo",
      word: "GLOBO",
      instruction: "Elige la palabra bien escrita: GLOBO",
      audioNormal: "Escucha: GLOBO. ¿Cuál está bien escrita?",
      audioSlow: "GLO... BO. GLOBO.",
      options: ["glodo", "globo", "glopo"],
      correct: "globo",
      hint: "Termina con BO, con la b mirando a la derecha.",
      tag: "b/d"
    }
  ],

  ordenar_silabas: [
    {
      id: "o1",
      pictogram: "tortuga",
      word: "TORTUGA",
      instruction: "Engancha los vagones: TORTUGA",
      audioNormal: "Arma la palabra TORTUGA tocando los vagones en orden.",
      audioSlow: "TOR... TU... GA. TORTUGA.",
      syllables: ["GA", "TOR", "TU"],
      answer: ["TOR", "TU", "GA"],
      hint: "Empieza con TOR y termina con GA.",
      tag: "3_silabas"
    },
    {
      id: "o2",
      pictogram: "mariposa",
      word: "MARIPOSA",
      instruction: "Engancha los vagones: MARIPOSA",
      audioNormal: "Arma la palabra MARIPOSA tocando los vagones en orden.",
      audioSlow: "MA... RI... PO... SA. MARIPOSA.",
      syllables: ["SA", "MA", "PO", "RI"],
      answer: ["MA", "RI", "PO", "SA"],
      hint: "Empieza con MA y después sigue RI.",
      tag: "4_silabas"
    },
    {
      id: "o3",
      pictogram: "platano",
      word: "PLÁTANO",
      instruction: "Engancha los vagones: PLÁTANO",
      audioNormal: "Arma la palabra PLÁTANO tocando los vagones en orden.",
      audioSlow: "PLÁ... TA... NO. PLÁTANO.",
      syllables: ["NO", "PLÁ", "TA"],
      answer: ["PLÁ", "TA", "NO"],
      hint: "El primer vagón lleva acento: PLÁ.",
      tag: "3_silabas"
    },
    {
      id: "o4",
      pictogram: "zapato",
      word: "ZAPATO",
      instruction: "Engancha los vagones: ZAPATO",
      audioNormal: "Arma la palabra ZAPATO tocando los vagones en orden.",
      audioSlow: "ZA... PA... TO. ZAPATO.",
      syllables: ["TO", "ZA", "PA"],
      answer: ["ZA", "PA", "TO"],
      hint: "Empieza con ZA y termina en TO.",
      tag: "3_silabas"
    },
    {
      id: "o5",
      pictogram: "dinosaurio",
      word: "DINOSAURIO",
      instruction: "Engancha los vagones: DINOSAURIO",
      audioNormal: "Arma la palabra DINOSAURIO tocando los vagones en orden.",
      audioSlow: "DI... NO... SAU... RIO. DINOSAURIO.",
      syllables: ["SAU", "DI", "RIO", "NO"],
      answer: ["DI", "NO", "SAU", "RIO"],
      hint: "Los dos primeros vagones dicen DI - NO.",
      tag: "4_silabas"
    }
  ]
};

const DEMO_TELEMETRY = {
  totalCompleted: 16,
  firstTryCorrect: 13,
  totalTimeSec: 214,
  normalAudioCount: 5,
  slowAudioCount: 8,
  hintsUsed: 3,
  skills: {
    sonido_inicial: { completed: 4, firstTry: 4, errors: [] },
    rima: { completed: 4, firstTry: 3, errors: ["rima_ella"] },
    letras_espejo: { completed: 4, firstTry: 3, errors: ["b/d", "b/d"] },
    ordenar_silabas: { completed: 4, firstTry: 3, errors: ["4_silabas"] }
  }
};
