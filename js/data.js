export const HOURS_PER_SECOND = 24 / 120;

export const RESOURCES = [
  { id: 'comida', name: 'Comida', icon: '🍖' },
  { id: 'agua', name: 'Agua', icon: '💧' },
  { id: 'agua_sucia', name: 'Agua no potable', icon: '🫗' },
  { id: 'energia', name: 'Energía', icon: '⚡' },
  { id: 'combustible', name: 'Combustible', icon: '⛽' },
  { id: 'madera', name: 'Madera', icon: '🪵' },
  { id: 'chatarra', name: 'Chatarra', icon: '🔩' },
  { id: 'tela', name: 'Tela', icon: '🧵' },
  { id: 'calendula', name: 'Caléndula', icon: '🌼' },
  { id: 'sauco', name: 'Saúco', icon: '🫐' },
  { id: 'miel', name: 'Miel', icon: '🍯' },
  { id: 'semillas', name: 'Semillas', icon: '🌱' },
  { id: 'vendaje', name: 'Vendaje', icon: '🩹' },
  { id: 'jarabe', name: 'Jarabe', icon: '💊' },
  { id: 'jarabe_mejorado', name: 'Jarabe Mej.', icon: '🧪' },
  { id: 'huevos', name: 'Huevos', icon: '🥚' },
  { id: 'leche', name: 'Leche', icon: '🥛' },
  { id: 'carne', name: 'Carne', icon: '🥩' },
  { id: 'pescado', name: 'Pescado', icon: '🐟' },
  { id: 'pollos', name: 'Gallinas', icon: '🐔' },
  { id: 'vacas', name: 'Vacas', icon: '🐄' },
  { id: 'cerdos', name: 'Cerdos', icon: '🐖' },
  { id: 'sauce', name: 'Corteza de Sauce', icon: '🌳' },
  { id: 'llanten', name: 'Llantén', icon: '🌿' },
  { id: 'alcohol', name: 'Alcohol', icon: '🧴' },
  { id: 'propoleo', name: 'Propóleo', icon: '⚗️' },
  { id: 'carbon', name: 'Carbón Activado', icon: '⚫' },
  { id: 'infusion', name: 'Infusión de Sauce', icon: '🍵' },
  { id: 'extracto', name: 'Extracto de Llantén', icon: '🧫' },
  { id: 'tonico', name: 'Tónico de Propóleo', icon: '🥃' },
  { id: 'electronica', name: 'Electrónica', icon: '🔌' },
  { id: 'baterias', name: 'Baterías', icon: '🔋' },
];

export const SKILLS = {
  ingeniero: { name: 'Ingeniería', rooms: ['generador', 'potabilizadora'] },
  agricultor: { name: 'Agricultura', rooms: ['invernadero', 'colmenar', 'granja', 'piscifactoria'] },
  artesano: { name: 'Artesanía', rooms: ['taller'] },
  medico: { name: 'Medicina', rooms: ['viviendas'] },
  soldado: { name: 'Combate', rooms: ['puerta'] },
  maestro: { name: 'Enseñanza', rooms: ['universidad'] },
  explorador: { name: 'Exploración', rooms: [] },
};

export const BACKGROUNDS = [
  { title: 'Ingeniero eléctrico', skill: 'ingeniero' },
  { title: 'Agricultor', skill: 'agricultor' },
  { title: 'Médico', skill: 'medico' },
  { title: 'Explorador', skill: 'explorador' },
  { title: 'Soldado', skill: 'soldado' },
  { title: 'Maestro', skill: 'maestro' },
  { title: 'Mecánico', skill: 'artesano' },
];

export const NAMES = ['Marta', 'Andrés', 'Lucía', 'Elena', 'Tomás', 'Rosa', 'Iván', 'Carmen', 'Pablo', 'Nuria', 'Sergio', 'Aurora', 'Vega', 'Matías', 'Alba', 'Óscar', 'Inés', 'Bruno'];

export const COLORS = ['#e2725b', '#5b8def', '#58b368', '#c8a13e', '#9a6fb3', '#d4788f', '#4fb3a5', '#b3823f'];

export const ROOM_TYPES = [
  {
    id: 'puerta', name: 'Puerta', icon: '🚪', job: null, buildable: false,
    defense: [2, 5, 9],
    upgradeCost: [{ madera: 15, chatarra: 10 }, { madera: 25, chatarra: 25 }],
  },
  {
    id: 'generador', name: 'Generador', icon: '⚡', job: 'trabajar', buildable: false, powered: false, slots: [2, 3, 4],
    produces: { energia: [24, 42, 68] }, consumes: { combustible: [2, 4, 6] },
    upgradeCost: [{ madera: 12, chatarra: 12 }, { madera: 20, chatarra: 22 }],
  },
  {
    id: 'potabilizadora', name: 'Potabilizadora', icon: '💧', job: 'trabajar', buildable: false, powered: true, slots: [2, 3, 4],
    energiaUse: 10, produces: { agua: [9, 13, 19] }, consumes: { agua_sucia: [9, 13, 19] },
    upgradeCost: [{ madera: 10, chatarra: 12 }, { madera: 18, chatarra: 20 }],
  },
  {
    id: 'invernadero', name: 'Invernadero', icon: '🌿', job: 'trabajar', buildable: false, powered: true, slots: [2, 3, 4],
    energiaUse: 8, cropYield: [30, 45, 70], cropTime: 72,
    upgradeCost: [{ madera: 12, chatarra: 6 }, { madera: 20, chatarra: 10 }],
  },
  {
    id: 'viviendas', name: 'Viviendas', icon: '🛏️', job: 'descansar', buildable: true, powered: false,
    buildCost: { madera: 14, chatarra: 6 },
    capacity: [4, 8, 12], moralBonus: [0, 1, 2],
    upgradeCost: [{ madera: 10, chatarra: 4 }, { madera: 18, chatarra: 8 }],
  },
  {
    id: 'colmenar', name: 'Colmenar', icon: '🐝', job: 'trabajar', buildable: true, powered: false, slots: [1, 2, 3],
    buildCost: { madera: 14, chatarra: 4 },
    produces: { miel: [1, 2, 3], propoleo: [0, 1, 2] }, moralBonus: [0.5, 1, 1.5],
    upgradeCost: [{ madera: 12, chatarra: 6 }, { madera: 18, chatarra: 10 }],
  },
  {
    id: 'taller', name: 'Taller', icon: '🔨', job: 'trabajar', buildable: true, powered: false, slots: [1, 2, 3],
    buildCost: { madera: 10, chatarra: 8 },
    produces: { chatarra: [1, 2, 3] }, craft: true,
    upgradeCost: [{ madera: 10, chatarra: 8 }, { madera: 16, chatarra: 12 }],
  },
  {
    id: 'universidad', name: 'Universidad', icon: '🎓', job: 'estudiar', buildable: true, powered: true, slots: [2, 3, 4],
    buildCost: { madera: 18, chatarra: 12 }, energiaUse: 6,
    trainSpeed: [0.6, 1, 1.5],
    upgradeCost: [{ madera: 16, chatarra: 12, electronica: 1 }, { madera: 24, chatarra: 18, electronica: 2, baterias: 2 }],
  },
  {
    id: 'radio', name: 'Estación de Radio', icon: '📻', job: 'trabajar', buildable: true, powered: true, slots: [1, 2, 2],
    buildCost: { madera: 14, chatarra: 14 }, energiaUse: 6,
    newcomerChance: [0.12, 0.2, 0.3], raidChance: [0.1, 0.06, 0.03],
    upgradeCost: [{ madera: 12, chatarra: 14, electronica: 1 }, { madera: 18, chatarra: 20, electronica: 2, baterias: 2 }],
  },
  {
    id: 'recreacion', name: 'Recreación', icon: '🎲', job: 'trabajar', buildable: true, powered: false, slots: [2, 3, 4],
    buildCost: { madera: 12, chatarra: 4 },
    moralBonus: [1, 2, 3],
    upgradeCost: [{ madera: 10, chatarra: 4 }, { madera: 14, chatarra: 6 }],
  },
  {
    id: 'granja', name: 'Granja de Animales', icon: '🐄', job: 'trabajar', buildable: true, powered: false, slots: [2, 3, 4],
    buildCost: { madera: 16, chatarra: 6 },
    produces: { huevos: [2, 3, 5], comida: [2, 3, 5] }, stockRes: 'huevos',
    animals: true, animalNeeds: { huevos: 'pollos', comida: 'vacas' },
    upgradeCost: [{ madera: 14, chatarra: 6 }, { madera: 20, chatarra: 10 }],
  },
  {
    id: 'piscifactoria', name: 'Piscifactoría', icon: '🐟', job: 'trabajar', buildable: true, powered: true, slots: [1, 2, 3],
    buildCost: { madera: 14, chatarra: 10 }, energiaUse: 8,
    produces: { pescado: [3, 5, 8] }, stockRes: 'pescado',
    upgradeCost: [{ madera: 12, chatarra: 8, electronica: 1 }, { madera: 18, chatarra: 12, electronica: 2 }],
  },
  {
    id: 'establo', name: 'Establo', icon: '🐎', job: 'trabajar', buildable: true, powered: false, slots: [1, 1, 2],
    buildCost: { madera: 18, chatarra: 4 },
    horses: [1, 2, 4],
    upgradeCost: [{ madera: 14, chatarra: 6 }, { madera: 20, chatarra: 8 }],
  },
  {
    id: 'correccional', name: 'Correccional', icon: '⛓️', job: null, buildable: true, powered: false,
    buildCost: { madera: 10, chatarra: 12 },
    cells: [2, 4, 6],
    upgradeCost: [{ madera: 10, chatarra: 10 }, { madera: 14, chatarra: 16 }],
  },
  {
    id: 'armas', name: 'Sala de Armas y Armaduras', icon: '⚔️', job: 'trabajar', buildable: true, powered: false, slots: [1, 2, 3],
    buildCost: { madera: 12, chatarra: 10 },
    gearLevel: [1, 2, 3],
    upgradeCost: [{ madera: 10, chatarra: 10 }, { madera: 16, chatarra: 14 }],
  },
];

export const FACTIONS = [
  { id: 'supervivencialistas', name: 'Supervivencialistas', icon: '🪓', color: '#b3583f' },
  { id: 'renacentistas', name: 'Renacentistas', icon: '📚', color: '#5b8def' },
  { id: 'custodios', name: 'Custodios del Orden', icon: '🛡️', color: '#c8a13e' },
  { id: 'escépticos', name: 'Los del Silencio', icon: '🌫️', color: '#8d8371' },
  { id: 'devotos', name: 'Los Devotos', icon: '🕯️', color: '#d4788f' },
];

export const DECREES = [
  {
    id: 'raciones', name: 'Reducir raciones', icon: '🥖',
    desc: 'Menos comida por persona: ahorras víveres a costa de moral y salud.',
    moralDrain: 1.5, comidaMul: 0.7, healthDrain: 2,
    factions: { supervivencialistas: 1.5, renacentistas: -1, escépticos: -1, devotos: -0.5 },
  },
  {
    id: 'emergencia', name: 'Estado de emergencia', icon: '📢',
    desc: 'Disciplina militar: +producción, -moral. Los Custodios ganan poder.',
    moralDrain: 2, prodMul: 1.15,
    factions: { custodios: 2, escépticos: -2, renacentistas: -1.5, supervivencialistas: 1 },
  },
  {
    id: 'apagones', name: 'Apagones controlados', icon: '🌑',
    desc: 'Ahorra energía cortando el suministro: menos producción y ánimo.',
    moralDrain: 1, energiaMul: 0.6, prodMul: 0.85,
    factions: { renacentistas: -2, supervivencialistas: 1, escépticos: -0.5 },
  },
  {
    id: 'trabajo_forzado', name: 'Trabajo obligatorio', icon: '⛏️',
    desc: 'Turnos dobles: mucha más producción, mucho más resentimiento.',
    moralDrain: 2.5, prodMul: 1.25,
    factions: { custodios: 1.5, escépticos: -2.5, renacentistas: -1, supervivencialistas: 1 },
  },
];

export const CONDITIONS = {
  herida_leve: { name: 'Herida leve', icon: '🩹', eff: 0.75, drain: 1, worsenAfter: 48, worsensTo: 'infeccion', treat: 'vendaje' },
  herida_grave: { name: 'Herida grave', icon: '🩸', eff: 0.4, drain: 8, worsenAfter: 24, worsensTo: 'infeccion', treat: 'vendaje' },
  infeccion: { name: 'Infección', icon: '🦠', eff: 0.5, drain: 10, worsenAfter: 36, worsensTo: null, treat: 'extracto' },
  resfriado: { name: 'Resfriado', icon: '🤧', eff: 0.8, drain: 0, worsenAfter: 48, worsensTo: 'infeccion', treat: 'jarabe' },
  gripe: { name: 'Gripe', icon: '\ud83e\udd12', eff: 0.65, drain: 3, worsenAfter: 60, worsensTo: 'fiebre', treat: ['jarabe', 'tonico'] },
  fiebre: { name: 'Fiebre alta', icon: '\ud83d\ude37', eff: 0.35, drain: 7, worsenAfter: 48, worsensTo: 'infeccion', treat: ['jarabe', 'tonico'] },
  intoxicacion: { name: 'Intoxicación', icon: '🤢', eff: 0.6, drain: 6, worsenAfter: 24, worsensTo: 'infeccion', treat: 'infusion' },
  fractura: { name: 'Fractura', icon: '🦴', eff: 0, drain: 0, worsenAfter: 0, worsensTo: null, treat: 'vendaje', rest: true },
  agotamiento: { name: 'Agotamiento', icon: '😵', eff: 0.6, drain: 0, worsenAfter: 0, worsensTo: null, treat: null },
  quemadura: { name: 'Quemadura', icon: '🔥', eff: 0.5, drain: 4, worsenAfter: 36, worsensTo: 'infeccion', treat: 'vendaje' },
};

export const RECIPES = [
  { id: 'vendaje', name: 'Vendaje Medicinal', icon: '🩹', cost: { tela: 1, calendula: 1 } },
  { id: 'jarabe', name: 'Jarabe de Saúco', icon: '💊', cost: { agua: 1, sauco: 1 } },
  { id: 'jarabe_mejorado', name: 'Jarabe Mejorado', icon: '🧪', cost: { agua: 1, sauco: 1, miel: 1 } },
  { id: 'carbon', name: 'Carbón Activado', icon: '⚫', cost: { madera: 2 } },
  { id: 'infusion', name: 'Infusión de Sauce', icon: '🍵', cost: { sauce: 1, agua: 1, carbon: 1 } },
  { id: 'extracto', name: 'Extracto de Llantén', icon: '🧫', cost: { llanten: 1, alcohol: 1 } },
  { id: 'tonico', name: 'Tónico de Propóleo', icon: '🥃', cost: { propoleo: 1, miel: 1 } },
];

export const GEAR = [
  { id: 'garrote', kind: 'arma', tier: 1, name: 'Garrote reforzado', icon: '🏏', cost: { madera: 2, tela: 1 } },
  { id: 'machete', kind: 'arma', tier: 2, name: 'Machete', icon: '🗡️', cost: { chatarra: 2, madera: 1 } },
  { id: 'escopeta', kind: 'arma', tier: 3, name: 'Escopeta', icon: '🔫', cost: { chatarra: 4, combustible: 1 } },
  { id: 'acolchado', kind: 'armadura', tier: 1, name: 'Ropa acolchada', icon: '🧥', cost: { tela: 2 } },
  { id: 'chaleco', kind: 'armadura', tier: 2, name: 'Chaleco de chatarra', icon: '🦺', cost: { chatarra: 3, tela: 1 } },
  { id: 'placas', kind: 'armadura', tier: 3, name: 'Armadura de placas', icon: '🛡️', cost: { chatarra: 5, tela: 2 } },
];

export const ZONES = [
  {
    id: 'bosque', name: 'Bosque', icon: '🌲', dist: 6, danger: 0.3,
    desc: 'Madera, plantas medicinales y animales. Peligro moderado.',
    loot: { madera: [2, 5], calendula: [1, 3], sauco: [1, 2], semillas: [0, 2], miel: [0, 1], sauce: [0, 2], llanten: [0, 1], huevos: [0, 2] },
  },
  {
    id: 'lago', name: 'Lago', icon: '🏞️', dist: 8, danger: 0.35,
    desc: 'Agua y peces, pero con niebla y campamentos hostiles.',
    loot: { agua_sucia: [6, 12], semillas: [0, 1], tela: [0, 2], llanten: [0, 2], pescado: [0, 2] },
  },
  {
    id: 'ciudad', name: 'Ciudad Abandonada', icon: '🏚️', dist: 12, danger: 0.55,
    desc: 'Chatarra, combustible y medicinas viejas entre edificios inestables.',
    loot: { chatarra: [2, 5], combustible: [3, 6], tela: [1, 3], semillas: [0, 1], alcohol: [0, 2], electronica: [0, 1], baterias: [0, 2] },
  },
  {
    id: 'refugios', name: 'Otros Refugios', icon: '🚪', dist: 16, danger: 0.4,
    desc: 'Supervivientes organizados: se puede comerciar… o intentar otra cosa.',
    loot: { comida: [2, 4], agua: [2, 4], chatarra: [1, 3] },
  },
  {
    id: 'saqueadores', name: 'Campamento Saqueadores', icon: '🏴', dist: 14, danger: 0.75,
    desc: 'Botín alto, combates duros y emboscadas.',
    loot: { combustible: [2, 4], chatarra: [3, 6], tela: [2, 4], comida: [1, 3] },
  },
];

function rollOption(label, chance, success, failure) {
  return { label, kind: 'roll', chance, success, failure };
}
function sureOption(label, outcome) {
  return { label, kind: 'sure', outcome };
}

export const ENCOUNTERS = {
  bosque: [
    {
      title: 'Un oso entre los árboles',
      text: 'Un oso protege una zona con colmenas silvestres. Os ha visto.',
      options: [
        rollOption('Enfrentarse', 0.35, { loot: { miel: [2, 4], carne: [2, 3] }, text: 'Con esfuerzo abatís a la bestia. La carne y la miel son vuestras.' }, { injury: 'herida_grave', text: 'El oso os lanza contra un árbol. Sangráis mucho.' }),
        rollOption('Espantar con fuego', 0.6, { loot: { miel: [1, 3] }, text: 'El animal huye con el humo. Recogéis la miel.' }, { text: 'El fuego no lo asusta. Perdéis tiempo y algo de material.', lootLoss: { madera: 1 } }),
        sureOption('Retroceder', { text: 'No vale la pena arriesgar la piel por miel. Volvéis al camino.' }),
      ],
    },
    {
      title: 'Trampas de cazador',
      text: 'Casi pisáis una trampa de acero. Hay más alrededor y caza colgada.',
      options: [
        sureOption('Desactivarlas y quedárselas', { loot: { chatarra: [1, 2], carne: [1, 2] }, text: 'Manos firmes: recogéis las trampas y algo de carne seca.' }),
        rollOption('Buscar al cazador', 0.55, { loot: { comida: [2, 3] }, text: 'Un viejo cazador os observa desde su puesto. Comparte sal y consejos.' }, { injury: 'herida_leve', text: 'Eran trampas suyas y no le hacía gracia. Una pedrada en el brazo.' }),
        sureOption('Seguir de largo', { text: 'Dejáis el campamento tranquilo y avanzáis.' }),
      ],
    },
    {
      title: 'Ojos en la espesura',
      text: 'Una manada de lobos flacos os flanquea entre los árboles. Tienen más hambre que miedo.',
      options: [
        rollOption('Enfrentaros con fuego', 0.45, { loot: { carne: [2, 4] }, text: 'Un par de tiros y la manada se disuelve en el bosque. Uno queda para la olla.' }, { injury: 'herida_leve', text: 'Los lobos no retroceden. Escapáis a trompicones y alguien lleva la marca de unos dientes.' }),
        rollOption('Trepar a los árboles', 0.7, { text: 'Pasáis la noche incómodos en las ramas. Al alba los lobos ya se han ido.' }, { injury: 'herida_leve', text: 'La rama no aguanta. Caes mal, aunque los lobos deciden que no mereces el esfuerzo.' }),
        sureOption('Soltar comida y retroceder', { lootLoss: { comida: 1 }, text: 'Dejáis carne seca sobre la hojarasca. Los lobos comen y os dejan pasar. Todos ganan. Casi.' }),
      ],
    },
    {
      title: 'Una vaca sin dueño',
      text: 'Una vaca flaca pero viva pasta entre los árboles. La marca del hierro está herrumbrada: de otro refugio, quizá. O de nadie.',
      options: [
        rollOption('Acartarla', 0.7, { loot: { vacas: 1 }, text: 'La vaca camina el viaje entero atada a una mochila. Nadie pregunta cómo.' }, { injury: 'herida_leve', text: 'Una coz te cruza el pecho. La vaca se pierde entre los helechos con mucha dignidad.' }),
        sureOption('Sacrificarla aquí', { loot: { comida: [4, 6] }, text: 'Es triste y es cena. La carne salada aguanta más camino que un animal vivo.' }),
      ],
    },
    {
      title: 'Cerdos asilvestrados',
      text: 'Una camada de cerdos hozan entre las raíces. Ya casi no parecen de granja: parecen lo que el mundo les hizo ser.',
      options: [
        rollOption('Cazar uno', 0.55, { loot: { comida: [3, 5] }, text: 'Cena asegurada. El bosque se queda con el resto.' }, { injury: 'herida_leve', text: 'El colmillo roza tu pierna. El cerdo gana esta vez.' }),
        sureOption('Atrapar lechones vivos', { loot: { cerdos: [1, 2] }, text: 'Dos lechones chillan dentro de un saco todo el camino de vuelta.' }),
      ],
    },
    {
      title: 'Caballos salvajes',
      text: 'Tres caballos pastan en un claro. Se agitan al veros, pero no huyen del todo.',
      options: [
        rollOption('Aproximarse despacio', 0.4, { horse: true, text: 'El más viejo acepta tu mano. Si hay sitio en el Establo, os acompañará.' }, { text: 'Se dispersan al galope. Al menos ya sabéis dónde viven.' }),
        sureOption('Observar y marcar la zona', { text: 'Anotáis el claro en el mapa. Los caballos seguirán ahí. Probablemente.' }),
      ],
    },
    {
      title: 'El bosque de los hongos',
      text: 'Un claro entero cubierto de hongos amarillos. Algunos parecen comestibles. "Algunos" es la palabra clave.',
      options: [
        rollOption('Recolectar solo los conocidos', 0.75, { loot: { comida: [1, 3], sauco: [1, 2] }, text: 'Únicamente los que reconocéis. Prudente y provechoso.' }, { injury: 'intoxicacion', text: 'Uno era parecido. Solo parecido. Pasas la noche abrazado a un cubo.' }),
        rollOption('Probar una variedad nueva', 0.35, { loot: { comida: [3, 5] }, text: 'Carnoso, sabroso y, al parecer, no letal. Anotáis dónde crece.' }, { injury: 'intoxicacion', text: 'Error. Un error de color bonito y sabor todavía peor.' }),
        sureOption('No arriesgarse', { text: 'Los hongos os observan marcharos. Sin sentimientos. Probablemente.' }),
      ],
    },
    {
      title: 'Un pastor y sus cabras',
      text: 'Un hombre andrajoso vigila dos cabras flacas. Os mira con más curiosidad que miedo.',
      options: [
        sureOption('Comerciar', { lootLoss: { comida: 1 }, loot: { miel: [1, 2], tela: [1, 2] }, text: 'Cambia queso curado y lana por algo de vuestro viaje. Trato justo.' }),
        rollOption('Preguntar por la zona', 0.7, { text: 'Habla de un arroyo limpio al norte y de saqueadores al este. Buena conversación.' }, { text: 'Cree que sois saqueadores y desaparece con sus cabras. Adiós, información.' }),
      ],
    },
  ],
  lago: [
    {
      title: 'Niebla sobre el agua',
      text: 'La niebla cubre el lago. Se oye el chapoteo de algo grande cerca de la orilla.',
      options: [
        sureOption('Llenar toneles y marchar', { loot: { agua: [4, 8] }, text: 'Agua sin tratar, pero abundante. Habrá que potabilizarla bien.' }),
        rollOption('Pescar un rato', 0.6, { loot: { comida: [2, 4] }, text: 'Truchas para la cena y plantas acuáticas útiles.' }, { injury: 'resfriado', text: 'La humedad fría os cala hasta los huesos. Empiezas a toser.' }),
        rollOption('Investigar el chapoteo', 0.4, { loot: { tela: [1, 3], chatarra: [1, 2] }, text: 'Es un cadáver con una mochila intacta. Que descanse.' }, { injury: 'herida_leve', text: 'El "algo" te agarra la pierna entre el agua parda. Te sueltas a tirones.' }),
      ],
    },
    {
      title: 'Campamento en la orilla',
      text: 'Tres tiendas y una hoguera. No parece gente amistosa.',
      options: [
        rollOption('Negociar agua por noticias', 0.5, { loot: { agua: [2, 4] }, text: 'Cambian agua por sal y rumores. Mencionan una torre de radio al oeste.' }, { text: 'Os echan a pedradas. Mejor no insistir.' }),
        sureOption('Rodear el campamento', { text: 'Dais un rodeo largo pero seguro.' }),
      ],
    },
    {
      title: 'Bote semihundido',
      text: 'Un bote de remos yace medio lleno de agua, amarrado a un muelle podrido. Hay redes y cajas a bordo.',
      options: [
        rollOption('Achicar y registrar', 0.55, { loot: { comida: [2, 4], tela: [1, 2] }, text: 'Peces secos y una red en buen estado. El muelle aguanta, por poco.' }, { injury: 'herida_leve', text: 'El muelle cede bajo tu peso. El agua helada te roba el aliento y algo de piel.' }),
        sureOption('Tomar solo las redes', { loot: { tela: [1, 2] }, text: 'Rápido y sin baños. Las redes bastan por hoy.' }),
      ],
    },
    {
      title: 'Pescadores de caña',
      text: 'Dos figuras pescan en silencio. Llevan más pescado del que pueden comer.',
      options: [
        sureOption('Proponer un cambio', { lootLoss: { comida: 1 }, loot: { agua: [1, 3], pescado: [1, 3] }, text: 'Cambian agua y pescado por algo de lo vuestro. Hablan poco, pero son justos.' }),
        rollOption('Robar la pesca', 0.35, { loot: { comida: [3, 5] }, text: 'Los distraes con una piedra lanzada lejos y vaciáis sus cubos. Se lo merecen. Quizá.' }, { injury: 'herida_leve', text: 'Eran tres, no dos. Los remos hacen daño. Escapáis con las manos casi vacías.' }),
      ],
    },
    {
      title: 'Gallinas asilvestradas',
      text: 'Un corredero de gallinas escarbaba entre las ca\u00f1as de la orilla. Escarban bien, pero vuelan fatal.',
      options: [
        rollOption('Atraparlas con redes', 0.6, { loot: { pollos: [1, 2] }, text: 'Dos gallinas cacareando dentro de un saco. El viaje ser\u00e1 ruidoso.' }, { text: 'Un esc\u00e1ndalo de plumas y alaridos: al final se quedan con las redes y vosotros con el barro.' }),
        sureOption('Robar el nido', { loot: { huevos: [1, 3] }, text: 'Los huevos siguen tibios. La gallina te mira con un odio que respeto.' }),
      ],
    },
    {
      title: 'Tormenta de lodo',
      text: 'El cielo se parte en dos. Viento, lluvia negra y truenos que hacen temblar el agua.',
      options: [
        sureOption('Refugiarse y esperar', { text: 'Horas bajo un casco de avión oxidado. Llegáis empapados, pero enteros.' }),
        rollOption('Avanzar a ciegas', 0.5, { loot: { comida: [1, 3] }, text: 'La tormenta tapa vuestro ruido: sorprendéis aves anegadas. Mal tiempo, buen botín.' }, { injury: 'resfriado', text: 'El viento os escupe lodo y frío. Alguien tose antes de terminar el trayecto.' }),
      ],
    },
  ],
  ciudad: [
    {
      title: 'Sótano derrumbado',
      text: 'Un supermercado hundido. Se ven estanterías con cosas debajo de los escombros.',
      options: [
        rollOption('Excavar', 0.6, { loot: { comida: [1, 3], tela: [1, 3], semillas: [0, 2] }, text: 'Latas abolladas, tela y un paquete de semillas. Milagro.' }, { injury: 'fractura', text: 'La viga cede sobre tu pierna. Crujido horrible.' }),
        sureOption('Buscar otra entrada', { loot: { chatarra: [1, 2] }, text: 'Entráis por el muelle de carga y sacáis algo de metal.' }),
      ],
    },
    {
      title: 'Saqueadores organizados',
      text: 'Cuatro figuras con barras de hierro bloquean la calle. Quieren vuestra mochila.',
      options: [
        rollOption('Pelear', 0.4, { loot: { combustible: [1, 3], chatarra: [1, 3] }, text: 'El combate es sucio pero ganáis. Se retiran con la lección aprendida.' }, { injury: 'herida_grave', text: 'Os dan una paliza y se llevan parte del botín.' }),
        rollOption('Huir', 0.65, { text: 'Corréis entre coches oxidados y os pierden de vista.' }, { injury: 'herida_leve', text: 'Una barra os roza la cabeza mientras escapáis.' }),
        sureOption('Entregar parte del botín', { text: 'Dejáis la mitad encima de un coche y os dejan marchar.' }),
      ],
    },
    {
      title: 'Farmacia saqueada… casi',
      text: 'La reja está forzada pero dentro quedan estantes con material médico viejo.',
      options: [
        sureOption('Registrarla', { loot: { tela: [1, 2], calendula: [1, 2] }, text: 'Vendajes caducados (servibles) y extractos de caléndula.' }),
        rollOption('Buscar la bodega', 0.5, { loot: { jarabe: 1, miel: [1, 2] }, text: 'Un botiquín de emergencia intacto. Bien guardado.' }, { injury: 'intoxicacion', text: 'Un polvo irritante salta al mover la estantería. Notas un sabor amargo.' }),
      ],
    },
    {
      title: 'Bloque en llamas',
      text: 'Un edificio arde desde hace horas. En la planta baja se ven estanterías intactas. De momento.',
      options: [
        rollOption('Entrar deprisa', 0.4, { loot: { tela: [2, 4], chatarra: [1, 3] }, text: 'Dos viajes, tres minutos. El humo os persigue hasta la calle.' }, { injury: 'quemadura', text: 'Una viga encendida te cruza el brazo. El olor a carne quemada es tuyo.' }),
        sureOption('Esperar en las sombras', { text: 'El fuego hará el trabajo sucio. Mañana habrá ceniza y quizá algo intacto debajo.' }),
      ],
    },
    {
      title: 'Control militar abandonado',
      text: 'Barricadas de hormigón, sacos de arena podridos y un silencio que pesa. Hace décadas que aquí no defiende nada nadie.',
      options: [
        rollOption('Registrar los sacos', 0.55, { loot: { combustible: [1, 3], tela: [1, 2] }, text: 'Raciones endurecidas y bidones sellados. El ejército murió, pero su logística no se enteró.' }, { injury: 'fractura', text: 'Una mina vieja esperaba paciente bajo el saco. Ya no espera.' }),
        sureOption('Rodear la barricada', { text: 'Hay caminos que no valen la pena. Este es uno de ellos.' }),
      ],
    },
    {
      title: 'Voces tras un tabique',
      text: 'En un piso bajo, una familia esconde lo poco que tiene. Dos niños os miran por un agujero en la pared.',
      options: [
        sureOption('Compartir algo de comida', { lootLoss: { comida: 2 }, loot: { semillas: [1, 2] }, text: 'No es un banquete, pero llena bocas. La madre os dibuja un mapa del barrio en una servilleta: marca un almacén sin saquear.' }),
        sureOption('Pasar de largo', { text: 'Cada uno con sus problemas. El mundo está lleno de tabiques y de voces detrás.' }),
      ],
    },
  ],
  refugios: [
    {
      title: 'Vigía en la escotilla',
      text: 'Un refugio sellado os observa desde las rendijas. Una voz pregunta quiénes sois.',
      options: [
        sureOption('Proponer comercio', { loot: { comida: [1, 3], agua: [1, 3] }, text: 'Cambian filtros viejos por comida y agua. Intercambio justo.' }),
        rollOption('Pedir ayuda para el refugio', 0.45, { loot: { semillas: [1, 3] }, text: 'Os conmueven: os regalan semillas de su invernadero.' }, { text: 'Las rendijas se cierran. Quizá fue un error pedir tanto.' }),
        sureOption('Marchar sin revelar nada', { text: 'Información es poder. Seguís adelante.' }),
      ],
    },
    {
      title: 'Escotilla con cruces',
      text: 'Un refugio con la puerta soldada y cruces garabateadas al lado. Se oye algo dentro. O alguien.',
      options: [
        rollOption('Llamar con cuidado', 0.45, { loot: { agua: [2, 4], comida: [1, 2] }, text: 'Una voz ronca os pasa provisiones por una rendija a cambio de que os marchéis rápido. Trato hecho.' }, { injury: 'herida_leve', text: 'Un disparo sale por la rendija. Quien vive ahí no quiere vecinos.' }),
        sureOption('Dejarlo en paz', { text: 'Hay puertas que es mejor no tocar. Esta tiene toda la pinta.' }),
      ],
    },
    {
      title: 'Refugio abierto de par en par',
      text: 'La compuerta está forzada y abierta. Dentro, oscuridad y olor a moho. Y a otra cosa peor.',
      options: [
        rollOption('Descender', 0.6, { loot: { chatarra: [2, 4], tela: [1, 3] }, text: 'Sus dueños ya no necesitan camas, tuberías ni mantas. Vosotros sí.' }, { injury: 'herida_leve', text: 'El pasillo se derrumba a medias. Salís tosiendo polvo y prometiendo no volver.' }),
        sureOption('Sellar la entrada', { text: 'Tapáis la compuerta con chatarra. Lo que haya dentro, que se quede dentro.' }),
      ],
    },
  ],
  saqueadores: [
    {
      title: 'El campamento de los cuervos',
      text: 'Tiendas de campaña, cajas de suministros y ocho hombres armados junto al fuego.',
      options: [
        rollOption('Asaltar de noche', 0.3, { loot: { combustible: [2, 4], chatarra: [2, 5], comida: [2, 4] }, text: 'Golpe limpio en la madrugada. Cargáis hasta reventar y desaparecéis.' }, { injury: 'herida_grave', text: 'Os descubren. Apenas escapáis, y no sin marcas.' }),
        rollOption('Robar en las afueras', 0.55, { loot: { combustible: [1, 2], tela: [1, 3] }, text: 'Cajas externas mal vigiladas. Botín pequeño pero seguro.' }, { injury: 'herida_leve', text: 'Un centinela os sorprende. Corréis con un corte en el costado.' }),
        sureOption('Observar y marchar', { text: 'Contáis armas y salidas. Puede servir para otro día.' }),
      ],
    },
    {
      title: 'Un prisionero en el poste',
      text: 'Un hombre amarrado a un poste, con los labios agrietados de sed. El campamento saqueador está vacío. De momento.',
      options: [
        sureOption('Liberarlo', { moral: 5, loot: { combustible: [1, 3] }, text: 'Corta las cuerdas con vuestro cuchillo. Antes de huir, señala donde guardan el combustible. La decencia, a veces, paga.' }),
        sureOption('Seguir vuestro camino', { moral: -3, text: 'Sus ojos os siguen hasta el horizonte. La cena de esta noche sabe a ceniza.' }),
        rollOption('Entregarlo al jefe del campamento', 0.6, { loot: { comida: [2, 3] }, text: 'El jefe paga por devoluciones. No preguntáis qué le espera al hombre.' }, { moral: -6, injury: 'herida_leve', text: 'El jefe decide que sois cómplices del preso. Los palos salen gratis.' }),
      ],
    },
    {
      title: 'Caravana armada',
      text: 'Seis saqueadores trasladan cajas en carretas. Van cansados y hablan fuerte. No os han visto. Aún.',
      options: [
        rollOption('Tender una emboscada', 0.3, { loot: { combustible: [2, 4], comida: [1, 3] }, text: 'Un momento, un grito, y las carretas son vuestras. La sangre se lava con la lluvia.' }, { injury: 'herida_grave', text: 'Habían visto vuestras pisadas. La emboscada era para vosotros.' }),
        rollOption('Robar la retaguardia', 0.55, { loot: { tela: [1, 3], chatarra: [1, 2] }, text: 'La última carreta pierde un par de cajas. Lo notarán mañana. O no.' }, { text: 'Un centinela se gira justo a tiempo. Os fundís con la maleza, sin botín.' }),
        sureOption('Dejarlos pasar', { text: 'Seis contra uno son matemáticas. Las matemáticas siempre ganan.' }),
      ],
    },
  ],
};

export const INTERNAL_EVENTS = [
  {
    id: 'averia_potabilizadora', title: 'Avería en la Potabilizadora', icon: '💧',
    text: 'La planta de agua empieza a escupir agua turbia. Los filtros están fundidos.',
    condition: st => st.rooms.potabilizadora && !st.rooms.potabilizadora.broken,
    apply: st => { st.rooms.potabilizadora.broken = true; },
    options: [
      { label: 'Reparar ahora (🔩 4)', fx: st => { if (st.resources.chatarra >= 4) { st.resources.chatarra -= 4; st.rooms.potabilizadora.broken = false; return 'Tus mecánicos cambian los filtros. Agua limpia de nuevo.'; } return 'No tienes chatarra suficiente. La avería sigue ahí.'; } },
      { label: 'Racionar el agua', fx: st => { st.moralAll(-8); return 'Media ración para todos. Nadie lo celebra.'; } },
      { label: 'Ignorar', fx: st => { st.rooms.potabilizadora.dirty = true; return 'El agua seguirá saliendo turbia. Veremos qué pasa.'; } },
    ],
  },
  {
    id: 'incendio', title: '¡Incendio en el refugio!', icon: '🔥',
    text: 'Un cortocircuito prende el aislamiento de una sala. El humo se extiende.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Apagarlo con lo que haya', fx: st => { const s = st.randomHealthySurvivor(); if (s && Math.random() < 0.4) st.addCondition(s, 'quemadura'); st.resources.madera = Math.max(0, st.resources.madera - 2); return 'La cadena humana funciona. Quemaduras menores y una sala ahumada.'; } },
      { label: 'Cerrar compuertas y dejarlo arder', fx: st => { st.resources.madera = Math.max(0, st.resources.madera - 5); st.moralAll(-10); return 'El fuego consume material almacenado antes de asfixiarse. La gente murmura.'; } },
    ],
  },
  {
    id: 'brote', title: 'Brote de enfermedad', icon: '🤧',
    text: 'Varios moradores tosen por las noches. El aire del refugio no ayuda.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Aislar a los enfermos', fx: st => { st.moralAll(-5); const s = st.randomHealthySurvivor(); if (s) st.addCondition(s, 'resfriado'); return 'Dormitorio de aislamiento improvisado. Funciona, pero cunde el desánimo.'; } },
      { label: 'Distribuir jarabe (💊 2)', fx: st => { if (st.resources.jarabe >= 2) { st.resources.jarabe -= 2; return 'Las toses remiten. Buen uso de las reservas.'; } return 'No tienes jarabe suficiente.'; } },
      { label: 'Ignorar', fx: st => { const s = st.randomHealthySurvivor(); if (s) st.addCondition(s, 'resfriado'); const s2 = st.randomHealthySurvivor(); if (s2 && s2 !== s) st.addCondition(s2, 'resfriado'); return 'Una semana después, la mitad del refugio tose.'; } },
    ],
  },
  {
    id: 'conflicto_facciones', title: 'Tensión entre facciones', icon: '⚔️',
    text: 'Supervivencialistas y Renacentistas se encaran en el comedor. Hay empujones.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Mediar', fx: st => { st.factionShift('supervivencialistas', -3); st.factionShift('renacentistas', -3); st.moralAll(3); return 'Tu palabra calma los ánimos. Nadie queda contento, pero no hay sangre.'; } },
      { label: 'Apoyar a los Supervivencialistas', fx: st => { st.factionShift('supervivencialistas', 8); st.factionShift('renacentistas', -10); st.moralAll(-3); return 'Los prácticos sonríen. Los idealistas guardan rencor.'; } },
      { label: 'Apoyar a los Renacentistas', fx: st => { st.factionShift('renacentistas', 8); st.factionShift('supervivencialistas', -10); st.moralAll(-3); return 'Los soñadores celebran. Los duros afilan miradas.'; } },
      { label: 'Castigar a los dos cabecillas', fx: st => { st.factionShift('custodios', 5); st.moralAll(-6); return 'Aislamiento para ambos. El mensaje está claro.'; } },
    ],
  },
  {
    id: 'huelga', title: 'Huelga', icon: '✊',
    text: 'Una decena de moradores se sienta frente a la oficina y no se mueve.',
    condition: st => st.avgFaction() < 45 || st.avgMoral() < 40,
    apply: () => {},
    options: [
      { label: 'Negociar (🍖 4)', fx: st => { if (st.resources.comida >= 4) { st.resources.comida -= 4; st.moralAll(6); st.factionShift('escépticos', 6); return 'Comida extra y promesas. Vuelven al trabajo.'; } return 'No tienes con qué negociar.'; } },
      { label: 'Reprimir', fx: st => { st.factionShift('custodios', 6); st.moralAll(-8); st.prodPenaltyHours = 12; return 'Los custodios desalojan la sentada. La producción cae durante días.'; } },
      { label: 'Ceder a las demandas', fx: st => { st.factionShift('escépticos', 8); st.prodPenaltyHours = 6; st.moralAll(4); return 'Jornadas más cortas durante un tiempo. Paz a cambio de ritmo.'; } },
    ],
  },
  {
    id: 'llegada_radio', title: 'Llamada por la radio', icon: '📻',
    text: 'Una voz débil pide refugio por la frecuencia. Dice tener manos útiles.',
    condition: st => st.rooms.radio && !st.rooms.radio.broken,
    apply: () => {},
    options: [
      { label: 'Abrir la compuerta', fx: st => { st.addNewcomer(); st.resources.comida = Math.max(0, st.resources.comida - 2); return 'Entra una persona nueva al refugio. Hay una boca más que alimentar.'; } },
      { label: 'Rechazar', fx: st => { st.moralAll(-4); st.factionShift('renacentistas', -3); return 'La voz se apaga entre estática. Alguien rompe a llorar en el comedor.'; } },
    ],
  },
  {
    id: 'asalto_puerta', title: 'Golpean la puerta', icon: '🚪',
    text: 'Figuras armadas fuerzan la compuerta principal durante la noche.',
    condition: st => st.rooms.radio || st.day > 4,
    apply: () => {},
    options: [
      { label: 'Defender la puerta', fx: st => { const def = st.doorDefense(); if (def >= 4) { return 'La puerta aguanta y los defensores disuaden. Se retiran jurando venganza.'; } st.moralAll(-6); const s = st.randomHealthySurvivor(); if (s) st.addCondition(s, 'herida_leve'); st.resources.comida = Math.max(0, st.resources.comida - 3); return 'Los asaltantes entran un momento y saquean el almacén antes de huir.'; } },
      { label: 'Pagar tributo (🍖 5, 🔩 3)', fx: st => { st.resources.comida = Math.max(0, st.resources.comida - 5); st.resources.chatarra = Math.max(0, st.resources.chatarra - 3); return 'Dejas el botín en la escotilla. Se van sin entrar. Por ahora.'; } },
    ],
  },
  {
    id: 'plaga_cultivos', title: 'Plaga en el invernadero', icon: '🐛',
    text: 'Insectos devoran las hojas de los cultivos.',
    condition: st => st.rooms.invernadero && !st.rooms.invernadero.broken,
    apply: () => {},
    options: [
      { label: 'Tratarlas a mano', fx: st => { st.prodPenaltyHours = 4; return 'Días de limpieza hoja a hoja. La producción baja un tiempo pero se salva.'; } },
      { label: 'Quemar la zona afectada', fx: st => { st.resources.semillas = Math.max(0, st.resources.semillas - 1); st.resources.comida = Math.max(0, st.resources.comida - 2); return 'El fuego acaba con la plaga… y con buena parte del cultivo.'; } },
    ],
  },
  {
    id: 'denuncia_delito', title: 'Denuncia de delito', icon: '\u2696\ufe0f',
    text: 'Un morador fue sorprendido robando raciones y medicinas del almac\u00e9n. El refugio entero espera tu veredicto.',
    condition: st => st.survivors.some(s => !s.dead && !s.exp && !s.prisoner),
    apply: () => {},
    options: [
      { label: 'Encarcelarlo', fx: st => { const cand = st.survivors.find(s => !s.dead && !s.exp && !s.prisoner); if (!cand) return 'No hay nadie a quien juzgar.'; if (!st.imprison(cand)) return `${cand.name} queda bajo arresto domiciliario por falta de celdas. El refugio murmura.`; return `${cand.name} pasa sus primeras noches entre rejas. A algunos les parece justo; a otros, el comienzo de algo peor.`; } },
      { label: 'Castigo p\u00fablico', fx: st => { st.moralAll(-6); st.factionShift('custodios', 4); const s = st.randomHealthySurvivor(); if (s) s.moral = Math.max(0, s.moral - 15); return 'Raciones suspendidas y turnos extra. Justicia r\u00e1pida, resentimiento lento.'; } },
      { label: 'Perdonarlo con una advertencia', fx: st => { st.moralAll(3); st.factionShift('renacentistas', 4); st.factionShift('custodios', -5); return 'Perd\u00f3n y advertencia. Los duros fruncen el ce\u00f1o, pero el comedor respira m\u00e1s tranquilo.'; } },
    ],
  },

  {
    id: 'hambruna', title: 'Hambruna', icon: '\ud83c\udf62',
    text: 'Los est\u00f3magos rugen en el comedor y las despensas est\u00e1n a la vista: vac\u00edas. La gente te mira al pasar, y en la mirada hay una pregunta que ya no es discreta. Sin comida, el refugio empieza a comerse a s\u00ed mismo.',
    condition: st => st.resources.comida <= 0,
    apply: st => { st.moralAll(-1); },
    options: [
      { label: 'Activar raciones m\u00ednimas ya', fx: st => { st.decrees.raciones = true; st.moralAll(-3); st.tensionShift(2); return 'Raciones m\u00ednimas para todos, decretadas en voz alta para que nadie dude de qui\u00e9n decide qui\u00e9n come cu\u00e1nto. Funciona. Nadie lo agradece.'; } },
      { label: 'Moler las semillas del invernadero', fx: st => { if ((st.resources.semillas || 0) <= 0) return 'No queda ni una semilla que moler. La opci\u00f3n era buena; el calendario, no.'; const sem = st.resources.semillas; st.resources.comida += sem * 2; st.resources.semillas = 0; return `Muelen ${sem} semillas y hacen una harina que sabe a futuro hipotecado. Hoy hay sopa.`; } },
      { label: 'Aguantar: no hay nada que repartir', fx: st => { st.moralAll(-5); st.tensionShift(2); return 'La orden es aguantar. Alguien responde que el cuerpo no entiende de \u00f3rdenes, y por una vez, tiene raz\u00f3n.'; } },
    ],
  },
  {
    id: 'sed_extrema', title: 'Sed extrema', icon: '\ud83d\udca7',
    text: 'Los grifos llevan horas escupiendo aire. Los labios agrietados son el nuevo uniforme del refugio, y los ni\u00f1os preguntan por el agua con esa voz peque\u00f1a que a uno le parte por dentro. Sin agua, el problema no es de moral: es de d\u00edas.',
    condition: st => st.resources.agua <= 0,
    apply: st => { st.moralAll(-1); },
    options: [
      { label: 'Destilar con las reservas de combustible', fx: st => { if ((st.resources.combustible || 0) < 5) return 'No hay combustible para el alambique. La sed se queda sola con vosotros.'; st.resources.combustible -= 5; st.resources.agua += 15; return 'Montan un alambique de emergencia y queman combustible como si sobrara. Sale agua con sabor a a\u00f1os mejores. Sale agua.'; } },
      { label: 'Beber del dep\u00f3sito de lluvia sucio', fx: st => { st.resources.agua_sucia = (st.resources.agua_sucia || 0) + 12; st.moralAll(-2); return 'El dep\u00f3sito de lluvia da lo que puede: agua turbia, buena solo para la potabilizadora. Con un poco de suerte y de filtros, ser\u00e1 agua de verdad.'; } },
      { label: 'Aguantar la sed', fx: st => { st.moralAll(-5); st.tensionShift(2); return 'Aguantar. La palabra circula por los pasillos con un sordo rechinar de dientes.'; } },
    ],

  },
];

export const ARRIVAL_EVENTS = [
  {
    id: 'arr_solitario', title: 'Superviviente solitario', icon: '\ud83d\udeb6',
    text: 'Una persona agotada llega a la puerta pidiendo entrar. Parece inofensiva.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Aceptarla', fx: st => { const s = st.addNewcomer(); st.moralAll(2); if (Math.random() < 0.25) { st.resources.comida = Math.max(0, st.resources.comida - 3); return `${s.name} entra agradecida. Por la noche faltan raciones del almac\u00e9n. Quiz\u00e1 fue hambre. Quiz\u00e1 no.`; } return `${s.name} se pone a trabajar en cuanto le dan turno. Un par de manos m\u00e1s.`; } },
      { label: 'Interrogarla primero', fx: st => { st.factionShift('custodios', 3); st.moralAll(-2); if (Math.random() < 0.5) { st.factionShift('custodios', 3); return 'Cuenta una historia coherente. Los custodios aprueban tu precauci\u00f3n. La aceptas vigilada.'; } const s = st.addNewcomer(); return `${s.name} responde con la verdad: hambre y suerte. Entra al refugio.`; } },
      { label: 'Rechazarla', fx: st => { st.moralAll(-4); st.factionShift('esc\u00e9pticos', -3); return 'La puerta se cierra. Alguien la ve alejarse cojeando y no lo olvida f\u00e1cil.'; } },
    ],
  },
  {
    id: 'arr_refugiados', title: 'Grupo peque\u00f1o de refugiados', icon: '\ud83d\udeb9',
    text: 'Tres a cinco personas llegan juntas. Dicen que su refugio colaps\u00f3 o fue atacado.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Aceptar a todos', fx: st => { const n = 3 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) st.addNewcomer(); st.resources.comida = Math.max(0, st.resources.comida - 3); st.moralAll(4); if (Math.random() < 0.25) st.moralAll(-4); return `Entran ${n} bocas m\u00e1s. El comedor se llena de relatos de horror\u2026 y de silencios inc\u00f3modos entre viejos y nuevos.`; } },
      { label: 'Aceptar solo a algunos', fx: st => { for (let i = 0; i < 2; i++) st.addNewcomer(); st.moralAll(1); st.factionShift('esc\u00e9pticos', -3); return 'Eliges a los m\u00e1s fuertes y m\u00e1s sanos. Los dem\u00e1s siguen su camino. Nadie dice nada, pero todos lo vieron.'; } },
      { label: 'Rechazarlos', fx: st => { st.moralAll(-8); st.factionShift('esc\u00e9pticos', -4); return 'Cierras la puerta a una familia entera. Los ni\u00f1os lloraban. La moral del refugio lo nota.'; } },
    ],
  },
  {
    id: 'arr_especialista', title: 'Especialista en la puerta', icon: '\u2712\ufe0f',
    text: 'Llega alguien con habilidades valiosas: médico, ingeniero, agricultor o soldado. Sabe lo que vale y no lo regala.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Aceptarlo inmediatamente', fx: st => { const s = st.addNewcomer(); st.factionShift('renacentistas', 3); return `${s.name} (${s.role}) se une. Un profesional as\u00ed cambia las reglas del juego.`; } },
      { label: 'Pedirle algo a cambio', fx: st => { if (st.resources.comida >= 5) { st.resources.comida -= 5; const s = st.addNewcomer(); s.moral = 80; return `Pagas el peaje con comida. ${s.name} (${s.role}) acepta las condiciones con una sonrisa fr\u00eda pero leal.`; } return 'No tienes nada que ofrecer. El especialista encoge de hombros y se pierde en el yermo.'; } },
      { label: 'Rechazarlo', fx: st => { st.factionShift('renacentistas', -6); return 'Rechazas a un profesional formado. Los renacentistas no entienden c\u00f3mo pudiste.'; } },
    ],
  },
  {
    id: 'arr_familia', title: 'Familia con ni\u00f1os', icon: '\ud83d\udc6a',
    text: 'Llega una familia: dos adultos y ni\u00f1os. Los ni\u00f1os est\u00e1n asustados y no hablan.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Aceptarlos', fx: st => { st.addNewcomer(); st.addNewcomer(); st.addNewcomer({ title: 'Ni\u00f1o del refugio', skill: 'ninguno' }); st.resources.comida = Math.max(0, st.resources.comida - 2); st.moralAll(8); st.factionShift('renacentistas', 5); return 'La familia entra entre mantas. Esa noche, por primera vez en semanas, alguien r\u00ede en el comedor.'; } },
      { label: 'Aceptar solo a los adultos', fx: st => { st.addNewcomer(); st.addNewcomer(); st.moralAll(1); st.factionShift('esc\u00e9pticos', -6); return 'Separas a los ni\u00f1os de sus padres. Los adultos entren en silencio. Algunos te miran como a un monstruo.'; } },
      { label: 'Rechazarlos', fx: st => { st.moralAll(-12); st.factionShift('renacentistas', -5); return 'Una familia entera, de vuelta al yermo. El refugio entero carga con esa decisi\u00f3n.'; } },
    ],
  },
  {
    id: 'arr_herido', title: 'Persona herida o enferma', icon: '\ud83e\ude79',
    text: 'Alguien llega muy malherido. Se cae a unos metros de la compuerta.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Curarlo y aceptarlo', fx: st => { if (st.resources.vendaje >= 1) { st.resources.vendaje -= 1; const s = st.addNewcomer(); st.addCondition(s, 'herida_leve'); return `Gastas un vendaje en un desconocido. ${s.name} sobrevivir\u00e1, y eso se cuenta en todo el refugio.`; } return 'No tienes vendajes. Lo subes como puedes y rezas para que no se infecte.'; } },
      { label: 'Dejarlo fuera', fx: st => { st.moralAll(-6); st.factionShift('esc\u00e9pticos', -3); return 'Sangraba en la escotilla. La gente escuch\u00f3 sus golpes contra la puerta durante horas.'; } },
      { label: 'Aceptar sin curarlo', fx: st => { const s = st.addNewcomer(); st.addCondition(s, 'herida_leve'); if (Math.random() < 0.3) { const otro = st.randomHealthySurvivor(); if (otro && otro.id !== s.id) st.addCondition(otro, 'resfriado'); } return `${s.name} entra con la herida sucia. Si trae algo m\u00e1s que sangre, el dormitorio lo sabr\u00e1 pronto.`; } },
    ],
  },
  {
    id: 'arr_armado', title: 'Grupo armado \u00abamigable\u00bb', icon: '\ud83d\udd2b',
    text: 'Tres personas armadas dicen querer unirse. Sonr\u00eden demasiado f\u00e1cil.',
    condition: st => st.day >= 4,
    apply: () => {},
    options: [
      { label: 'Aceptarlos', fx: st => { st.addNewcomer({ title: 'Soldado', skill: 'soldado' }); st.addNewcomer({ title: 'Soldado', skill: 'soldado' }); if (Math.random() < 0.3) { st.resources.comida = Math.max(0, st.resources.comida - 6); const v = st.randomHealthySurvivor(); if (v) st.addCondition(v, 'herida_grave'); return 'Era un caballo de Troya. De noche robaron el almac\u00e9n y dejaron a alguien sangrando al irse.'; } st.moralAll(-2); return 'Se integran sin dramas. Tener soldados en la puerta da otra seguridad\u2026 y otra clase de miedo.'; } },
      { label: 'Desarmarlos primero', fx: st => { st.resources.chatarra += 3; st.addNewcomer({ title: 'Soldado', skill: 'soldado' }); st.factionShift('custodios', 4); return 'Entregan las armas a la entrada. Se quedan solo uno; los dem\u00e1s prefieren no quedarse sin hierro.'; } },
      { label: 'Rechazarlos', fx: st => { st.moralAll(-2); return 'Cerr\u00e1is la compuerta despacio, sin hacer movimientos bruscos. Se van riendo. Es peor que si gritaran.'; } },
      { label: 'Atacarlos', fx: st => { st.moralAll(-8); if (st.doorDefense() >= 4) { st.resources.chatarra += 4; st.resources.comida = Math.max(0, st.resources.comida + 3); st.factionShift('custodios', 5); return 'Ventaja abrumadora: caen antes de reaccionar. Recuperas sus armas y suministros. Nadie celebra.'; } const v = st.randomHealthySurvivor(); if (v) st.addCondition(v, 'herida_grave'); st.moralAll(-4); return 'Los armados eran mejores tiradores. Hay un herido grave y tres siluetas que se alejan jurando volver.'; } },
    ],
  },
  {
    id: 'arr_huidos', title: 'Huidos de otro refugio', icon: '\ud83c\udf19',
    text: 'Escaparon de otro refugio por la tiran\u00eda de su Administrador. Traen informaci\u00f3n fresca.',
    condition: st => st.day >= 6,
    apply: () => {},
    options: [
      { label: 'Aceptarlos y escucharlos', fx: st => { st.addNewcomer(); st.addNewcomer(); st.moralAll(2); st.nextEventIn = (st.nextEventIn || 0) + 24; return 'Su relato sobre el otro refugio te ense\u00f1a rutas, defensas y puntos d\u00e9biles. Informaci\u00f3n que vale por dos personas.'; } },
      { label: 'Usar la informaci\u00f3n y echarlos', fx: st => { st.factionShift('custodios', 4); st.moralAll(-3); st.nextEventIn = (st.nextEventIn || 0) + 24; return 'Te cuentan todo con la promesa de entrar. Luego abres la escotilla. Los custodios asienten; el resto mira hacia otro lado.'; } },
      { label: 'Entregarlos al otro refugio', fx: st => { st.factionShift('renacentistas', -8); st.factionShift('custodios', 6); st.moralAll(-6); return 'Los encadenas a la verja para que los recojan. El refugio entero entiende qu\u00e9 clase de Administrador eres.'; } },
    ],
  },
  {
    id: 'arr_sospechoso', title: 'Persona sospechosa', icon: '\ud83d\udc41\ufe0f',
    text: 'Llega solo. Sus respuestas son vagas, su comportamiento extra\u00f1o. No sabe decir de d\u00f3nde viene.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Aceptar con vigilancia', fx: st => { const s = st.addNewcomer(); if (Math.random() < 0.35) { st.resources.comida = Math.max(0, st.resources.comida - 4); st.resources.chatarra = Math.max(0, st.resources.chatarra - 2); return `Era un esp\u00eda. ${s.name} desapareci\u00f3 de madrugada con provisiones.`; } return `${s.name} resulta ser solo un traumatizado. Trabaja duro, habla poco.`; } },
      { label: 'Rechazarlo', fx: st => { st.moralAll(-2); return 'Lo mandas al yermo sin respuestas. Quiz\u00e1 era nadie. Quiz\u00e1 era alguien.'; } },
      { label: 'Encerrarlo para interrogarlo', fx: st => { if (st.prisonCapacity() > st.prisonerCount()) { const s = st.addNewcomer(); st.imprison(s); st.factionShift('custodios', 4); st.moralAll(-2); return `${s.name} despierta entre rejas. Confiesa en dos d\u00edas: era un explorador al servicio de otro refugio.`; } return 'No hay celdas libres. Lo interrogas a la luz de una l\u00e1mpara y lo sueltas con una advertencia.'; } },
    ],
  },
  {
    id: 'arr_emisario', title: 'Emisario de otro refugio', icon: '\ud83d\udcec',
    text: 'Un representante oficial de otro refugio llega a negociar: comercio, alianza\u2026 o advertencias.',
    condition: st => st.day >= 8,
    apply: () => {},
    options: [
      { label: 'Recibirlo', fx: st => { st.resources.semillas = (st.resources.semillas || 0) + 2; st.resources.comida += 2; st.factionShift('renacentistas', 3); return 'El trueque es justo: semillas y comida a cambio de buena palabra. Hay un refugio m\u00e1s al otro lado de la radio.'; } },
      { label: 'Ignorarlo', fx: st => { st.moralAll(-1); return 'Lo dejas plantado ante la compuerta cerrada. Su refugio no olvidar\u00e1 el gesto.'; } },
      { label: 'Matarlo', fx: st => { st.factionShift('renacentistas', -10); st.factionShift('custodios', 3); st.moralAll(-8); return 'El emisario cae a metros de la puerta, con el saludo a\u00fan en la boca. Los mensajeros dejan de venir.'; } },
      { label: 'Tomarlo como reh\u00e9n', fx: st => { st.factionShift('custodios', 5); st.moralAll(-5); return 'Lo encierran en el almac\u00e9n. Su refugio lo querr\u00e1 de vuelta\u2026 y pagar\u00e1 algo por \u00e9l.'; } },
    ],
  },
  {
    id: 'arr_fanatico', title: 'Superviviente fanático', icon: '\ud83d\ude4f',
    text: 'Predica que el Colapso fue un castigo divino y que \u00e9l tiene una misi\u00f3n. Habla con una calma inquietante.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Aceptarlo', fx: st => { st.addNewcomer({ title: 'Predicador', skill: 'maestro' }); st.factionShift('devotos', 10); st.factionShift('renacentistas', -5); return 'Los Devotos lo reciben como una se\u00f1al. Los renacentistas piden que no se le ocurra predicar en el comedor.'; } },
      { label: 'Rechazarlo', fx: st => { st.factionShift('devotos', -6); return 'Los Devotos ven el rechazo como una prueba m\u00e1s de tu ceguera.'; } },
      { label: 'Encerrarlo', fx: st => { if (st.prisonCapacity() > st.prisonerCount()) { const s = st.addNewcomer({ title: 'Predicador', skill: 'maestro' }); st.imprison(s); st.factionShift('devotos', -8); st.factionShift('custodios', 4); return `${s.name} predica desde la celda. Sus dichos suenan m\u00e1s fuertes entre rejas, no m\u00e1s d\u00e9biles.`; } return 'No hay celdas libres. Se marcha maldiciendo tu nombre para sus fieles.'; } },
    ],
  },
  {
    id: 'arr_nino', title: 'Ni\u00f1o solo', icon: '\ud83d\udc76',
    text: 'Un menor llega solo a la puerta. No sabe bien c\u00f3mo lleg\u00f3 hasta ah\u00ed.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Aceptarlo', fx: st => { st.addNewcomer({ title: 'Ni\u00f1o del refugio', skill: 'ninguno' }); st.moralAll(10); st.resources.comida = Math.max(0, st.resources.comida - 1); return 'Lo envuelven en mantas y le dan sopa. Esa noche duerme mejor que toda la gente adulta del refugio.'; } },
      { label: 'Buscar a su familia', fx: st => { st.resources.comida = Math.max(0, st.resources.comida - 2); st.moralAll(5); return 'Un par de exploradores lo siguen de vuelta. Encuentran las ruinas de una caravana y al ni\u00f1o de regreso en la puerta, ya con un nombre.'; } },
      { label: 'Rechazarlo', fx: st => { st.moralAll(-15); st.factionShift('renacentistas', -6); return 'Un ni\u00f1o, solo, de vuelta al yermo. Hay silencios que pesan m\u00e1s que los derrumbes.'; } },
    ],
  },
  {
    id: 'arr_agresivo', title: 'Grupo desesperado y agresivo', icon: '\u26a0\ufe0f',
    text: 'Llegan personas al l\u00edmite. Amenazan con atacar si no se les deja entrar.',
    condition: st => st.day >= 4,
    apply: () => {},
    options: [
      { label: 'Dejarlos entrar', fx: st => { st.resources.comida = Math.max(0, st.resources.comida - 6); st.moralAll(-4); for (let i = 0; i < 3; i++) st.addNewcomer(); return 'Entran como due\u00f1os, no como invitados. Boca llena, dientes afilados.'; } },
      { label: 'Negociar (comida 5)', fx: st => { if (st.resources.comida >= 5) { st.resources.comida -= 5; return 'Raciones para el camino y la puerta se cierra sin sangre. Ma\u00f1ana tendr\u00e1n hambre otra vez, pero hoy no es tu problema.'; } return 'No tienes con qu\u00e9 negociar. Se dan cuenta. La situaci\u00f3n empeora.'; } },
      { label: 'Disuadirlos por la fuerza', fx: st => { if (st.doorDefense() >= 3) { st.factionShift('custodios', 4); return 'Vuestras armas a la vista bastan. Retroceden maldiciendo, demasiado hambrientos para pelear.'; } const v = st.randomHealthySurvivor(); if (v) st.addCondition(v, 'herida_leve'); st.moralAll(-4); return 'Se atreven a más de lo esperado. Hay un herido leve y unos cuantos suministros menos.'; } },
      { label: 'Abrir fuego', fx: st => { st.moralAll(-8); st.factionShift('custodios', 5); st.factionShift('renacentistas', -6); return 'Disparan primero desde tu lado. Cuando el humo baja, la escotilla est\u00e1 salpicada. Nadie dice nada durante d\u00edas.'; } },
    ],
  },
  {
    id: 'arr_masiva', title: 'Llegada masiva', icon: '\ud83d\udce3',
    text: 'Una multitud enorme aparece frente al refugio. Diez personas, doce, m\u00e1s\u2026 todas pidiendo entrar a la vez.',
    condition: st => st.day >= 10,
    apply: () => {},
    options: [
      { label: 'Aceptar a todos', fx: st => { const n = 8 + Math.floor(Math.random() * 5); for (let i = 0; i < n; i++) st.addNewcomer(); st.resources.comida = Math.max(0, st.resources.comida - 8); st.moralAll(6); return `Entran ${n} personas. El refugio nunca ha estado tan vivo\u2026 ni tan cerca de quedarse sin nada.`; } },
      { label: 'Seleccionar a algunos', fx: st => { for (let i = 0; i < 4; i++) st.addNewcomer(); st.moralAll(-2); return 'Eliges manos fuertes y oficios \u00fatiles. El resto de la multitud grita tu nombre como un insulto mientras la compuerta baja.'; } },
      { label: 'Cerrar la puerta', fx: st => { st.moralAll(-14); st.factionShift('esc\u00e9pticos', -8); return 'La imagen de decenas de rostros contra la reja seguir\u00e1 en las pesadillas del refugio. Incluida la tuya.'; } },
    ],
  },
  {
    id: 'arr_noticias', title: 'El que trae malas noticias', icon: '\ud83d\udce8',
    text: 'Un viajero cuenta algo importante: habla de un peligro que se acerca, de un refugio destruido, de una zona nueva en el yermo.',
    condition: () => true,
    apply: () => {},
    options: [
      { label: 'Creerle', fx: st => { st.resources.comida = Math.max(0, st.resources.comida - 2); st.nextEventIn = (st.nextEventIn || 0) + 12; st.moralAll(-2); return 'Reforzas la puerta y haces reservas. Quiz\u00e1 gastaste comida en un cuento. Quiz\u00e1 acabas de comprarle unas semanas al refugio.'; } },
      { label: 'Desconfiar', fx: st => { st.factionShift('esc\u00e9pticos', 2); return 'Lo mandas a paseo. Esa misma noche el viento trae humo desde el este. O quiz\u00e1 era solo el viento.'; } },
      { label: 'Investigar', fx: st => { const libre = st.survivors.find(s => !s.dead && !s.exp && !s.prisoner && s.task.type !== 'trabajar'); if (!libre) return 'No tienes a nadie libre para verificarlo. La informaci\u00f3n se enfr\u00eda en tu escritorio.'; if (Math.random() < 0.6) { st.nextEventIn = (st.nextEventIn || 0) + 24; st.moralAll(2); return `${libre.name} confirma la historia: hay peligro real al este. La gente respira m\u00e1s tranquila sabiendo que el Administrador no duerme.`; } return `${libre.name} no encuentra nada de lo que contaba. Un cuentero m\u00e1s en el yermo.`; } },
    ],
  },
  {
    id: 'arr_desertor', title: 'Desertor de los saqueadores', icon: '\ud83e\udeb6\u200d\u2642\ufe0f',
    text: 'Un antiguo saqueador dice querer abandonar esa vida. Lleva cicatrices y sabe demasiado sobre los campamentos enemigos.',
    condition: st => st.day >= 6,
    apply: () => {},
    options: [
      { label: 'Aceptarlo', fx: st => { const s = st.addNewcomer({ title: 'Desertor', skill: 'soldado' }); st.resources.chatarra += 2; st.moralAll(-2); st.factionShift('custodios', -3); if (Math.random() < 0.3) { st.resources.comida = Math.max(0, st.resources.comida - 5); const v = st.randomHealthySurvivor(); if (v) st.addCondition(v, 'herida_leve'); return `${s.name} tra\u00eda un plan: sus antiguos compa\u00f1eros golpearon el almac\u00e9n siguiendo su mapa mental. La confianza sale cara.`; } return `${s.name} conoce cada campamento de la zona. Su conocimiento vale oro; su pasado, desconfianza.`; } },
      { label: 'Usar su informaci\u00f3n y echarlo', fx: st => { st.resources.chatarra += 3; st.moralAll(-3); return 'Cuenta todo a cambio de la promesa de entrar. La promesa caduca al cerrarse la compuerta.'; } },
      { label: 'Ejecutarlo', fx: st => { st.factionShift('custodios', 5); st.moralAll(-8); st.stats.survivorsLost += 1; return 'El desierto no perdona a los saqueadores, dices. El refugio duda de si esa justicia te corresponde a ti.'; } },
      { label: 'Encerrarlo', fx: st => { if (st.prisonCapacity() > st.prisonerCount()) { const s = st.addNewcomer({ title: 'Desertor', skill: 'soldado' }); st.imprison(s); st.factionShift('custodios', 3); return `${s.name} espera juicio en una celda. Su destino se decide cuando t\u00fa decidas.`; } return 'No hay celdas libres. Lo dejas marchar con una advertencia; sus sue\u00f1os de empezar de nuevo mueren en la verja.'; } },
    ],
  },
];

export const ARRIVAL_POOLS = {
  comun: ['arr_solitario', 'arr_refugiados', 'arr_especialista', 'arr_familia', 'arr_herido', 'arr_noticias'],
  medio: ['arr_nino', 'arr_fanatico', 'arr_huidos', 'arr_emisario', 'arr_desertor'],
  peligro: ['arr_armado', 'arr_sospechoso', 'arr_agresivo', 'arr_masiva'],
};


export const ARC_EVENTS = [
  {
    id: 'arc1_diario', title: 'El escritorio del anterior Administrador', icon: '\ud83d\udd0f', arc: true,
    text: 'Reordenando la oficina encuentras el diario personal del anterior Administrador, cerrado con un candado de lat\u00f3n. Nadie lo ha reclamado. Nadie preguntar\u00e1 por \u00e9l.',
    condition: st => st.arc && st.arc.step === 0 && st.day >= 3,
    apply: () => {},
    options: [
      { label: 'Forzar la cerradura', fx: st => { st.arc.flags.diario = 'forzado'; st.arc.step = 1; st.factionShift('renacentistas', 4); st.factionShift('custodios', -3); st.caminoShift('renacimiento', 2); return 'El candado cede al tercer golpe. Las primeras p\u00e1ginas son inventarios de raciones. Las \u00faltimas, algo muy distinto.'; } },
      { label: 'Guardarlo bajo llave', fx: st => { st.arc.flags.diario = 'guardado'; st.arc.step = 1; st.factionShift('esc\u00e9pticos', 2); st.caminoShift('autoridad', 1); return 'Lo guardas sin abrirlo. Hay memorias que no te pertenecen\u2026 aunque el candado sigue ah\u00ed, tentando.'; } },
      { label: 'Quemarlo', fx: st => { st.arc.flags.diario = 'quemado'; st.arc.step = 99; st.arc.flags.final = 'quemado'; st.factionShift('supervivencialistas', 5); st.caminoShift('autoridad', 2); st.moralAll(-2); return 'Las p\u00e1ginas arden r\u00e1pido. Lo que el anterior Administrador fue, o plane\u00f3 ser, muere en la ceniza. Algunos te miran con algo parecido al miedo.'; } },
    ],
  },
  {
    id: 'arc2_escondite', title: 'El panel falso del almac\u00e9n', icon: '\ud83d\udd10', arc: true,
    text: 'Las \u00faltimas anotaciones del diario hablan de un \u00abseguro\u00bb: un panel suelto en el fondo del almac\u00e9n, tras los sacos de arena. Est\u00e1 exactamente donde describe.',
    condition: st => st.arc && st.arc.step === 1 && st.arc.flags.diario !== 'quemado' && st.day >= 6,
    apply: () => {},
    options: [
      { label: 'Abrirlo en secreto', fx: st => { st.arc.flags.escondite = 'secreto'; st.arc.step = 2; st.resources.combustible += 6; st.resources.chatarra += 5; st.resources.miel += 3; st.caminoShift('autoridad', 1); return 'Dentro: latas de combustible, piezas aprovechables y miel sellada. Alguien se prepar\u00f3 para algo. T\u00fa decides no mencionarlo a nadie.'; } },
      { label: 'Compartirlo con el refugio', fx: st => { st.arc.flags.escondite = 'compartido'; st.arc.step = 2; st.resources.combustible += 3; st.resources.chatarra += 2; st.moralAll(4); st.caminoShift('renacimiento', 1); return 'Abres el panel delante de todos y repartes el contenido. La miel sube la moral; la pregunta de para qui\u00e9n era ese \u00abseguro\u00bb queda en el aire.'; } },
      { label: 'Dejarlo cerrado', fx: st => { st.arc.flags.escondite = 'cerrado'; st.arc.step = 2; st.caminoShift('supervivencia', 1); return 'Cierras el panel con el mismo polvo de antes. Lo que sea que guardaba, esperar\u00e1.'; } },
    ],
  },
  {
    id: 'arc3_frecuencia', title: 'La frecuencia cifrada', icon: '\ud83d\udcde', arc: true,
    text: 'El diario anota una frecuencia y una hora: la 03:00. Los equipos viejos la captan cada noche: tres pitidos largos, una pausa, tres pitidos cortos. Alguien sigue transmitiendo.',
    condition: st => st.arc && st.arc.step === 2 && st.arc.flags.escondite !== 'cerrado' && st.day >= 9,
    apply: () => {},
    options: [
      { label: 'Responder en la frecuencia', fx: st => { st.arc.flags.frecuencia = 'contacto'; st.arc.step = 3; if (st.rooms.radio && !st.rooms.radio.broken) st.factionShift('renacentistas', 3); st.caminoShift('renacimiento', 2); st.caminoShift('expansion', 1); return 'Tres pitidos largos, una pausa, tres cortos. A la tercera noche, la frecuencia contesta con algo nuevo: una palabra. Tu nombre.'; } },
      { label: 'Vigilar sin hablar', fx: st => { st.arc.flags.frecuencia = 'escucha'; st.arc.step = 3; st.factionShift('custodios', 2); st.caminoShift('autoridad', 1); return 'Cada noche anotas los patrones. Tres largos, tres cortos. Como una llamada que espera respuesta. O una cuenta atr\u00e1s.'; } },
      { label: 'Bloquearla para siempre', fx: st => { st.arc.flags.frecuencia = 'silencio'; st.arc.step = 4; st.factionShift('custodios', 5); st.moralAll(-3); st.caminoShift('aislamiento', 2); return 'Desmontas el rel\u00e9 que la capta. La noche vuelve a estar en silencio. Alguien pregunt\u00f3 qu\u00e9 se escuchaba, y no respondiste.'; } },
    ],
  },
  {
    id: 'arc4_mensajera', title: 'La que espera junto a la verja', icon: '\ud83d\udde1\ufe0f', arc: true,
    text: 'Amanece y hay una mujer junto a la verja exterior. No pide entrar. Conoce tu nombre, el cargo que heredaste y la frecuencia que ya nadie emite. Dice traer un encargo del anterior Administrador.',
    condition: st => st.arc && st.arc.step === 3 && (st.arc.flags.frecuencia === 'contacto' || st.arc.flags.frecuencia === 'escucha') && st.day >= 12,
    apply: () => {},
    options: [
      { label: 'Recibirla a solas', fx: st => { st.arc.flags.verdad = 'recibida'; st.arc.step = 4; st.addNewcomer({ title: 'Mensajera', skill: 'explorador' }); st.resources.jarabe_mejorado += 2; st.moralAll(2); st.caminoShift('renacimiento', 1); return 'Te entrega un sobre sellado y dos jarabes de su propio botiqu\u00edn. \u00abMe pag\u00f3 con esto para que sobreviviera a ustedes\u00bb, dice. Se queda, de momento.'; } },
      { label: 'Interrogarla delante de todos', fx: st => { st.arc.flags.verdad = 'interrogada'; st.arc.step = 4; st.addNewcomer({ title: 'Mensajera', skill: 'explorador' }); st.factionShift('custodios', 4); st.moralAll(-3); st.caminoShift('autoridad', 2); return 'Responde cada pregunta con una paciencia que incomoda. El refugio entero escucha que el anterior Administrador ten\u00eda planes que nadie conoc\u00eda.'; } },
      { label: 'Echarla y sellar la frecuencia', fx: st => { st.arc.flags.verdad = 'echada'; st.arc.step = 4; st.moralAll(-5); st.caminoShift('aislamiento', 2); return 'La mandas al yermo con el sobre sin abrir. Esa noche, la frecuencia emite por \u00faltima vez: tres pitidos largos, y silencio.'; } },
    ],
  },
  {
    id: 'arc5_verdad', title: 'La verdad sobre el anterior Administrador', icon: '\ud83d\udcdd', arc: true,
    text: 'El sobre contiene sus cartas: prepar\u00f3 el escondite y la frecuencia para una fuga planeada con la mensajera. La enfermedad se lo impidi\u00f3, y muri\u00f3 esperando una noche clara que nunca lleg\u00f3. Todo este tiempo, el refugio fue su seguro\u2026 y su tumba.',
    condition: st => st.arc && st.arc.step === 4 && ['recibida', 'interrogada'].includes(st.arc.flags.verdad) && st.day >= 15,
    apply: () => {},
    options: [
      { label: 'Revelar la verdad al refugio', fx: st => { st.arc.flags.final = 'revelada'; st.arc.step = 99; st.moralAll(6); st.factionShift('renacentistas', 5); st.factionShift('custodios', -4); st.factionShift('esc\u00e9pticos', 4); st.caminoShift('renacimiento', 3); return 'Lees sus cartas en voz alta en el comedor. Algunos lloran; otros entienden por fin las raciones justas, los turnos extra. El refugio sabe de d\u00f3nde viene, y eso le da peso.'; } },
      { label: 'Enterrar la verdad con \u00e9l', fx: st => { st.arc.flags.final = 'enterrada'; st.arc.step = 99; st.factionShift('custodios', 5); st.factionShift('esc\u00e9pticos', 3); st.caminoShift('autoridad', 2); return 'Quemas las cartas junto a su placa. El refugio seguir\u00e1 con su leyenda; t\u00fa con lo que sabes.'; } },
      { label: 'Convertirla en propaganda', fx: st => { st.arc.flags.final = 'propaganda'; st.arc.step = 99; st.factionShift('devotos', 6); st.moralAll(-3); st.caminoShift('autoridad', 2); return 'Reescribes sus \u00faltimas palabras como un testamento de sacrificio. Los Devotos lo elevan a m\u00e1rtir. La verdad, por debajo, sigue oliendo a ceniza.'; } },
    ],
  },
  {
    id: 'arc5_silencio', title: 'Lo que nunca supiste', icon: '\ud83d\udd17', arc: true,
    text: 'Meses despu\u00e9s revisas sus pertenencias: el diario (si lo guardaste), algunas herramientas marcadas con su iniciales, y una foto del refugio con muchas m\u00e1s caras de las que quedan. La historia que no investigaste se queda as\u00ed, a medias.',
    condition: st => st.arc && st.arc.step === 4 && !st.arc.flags.verdad && st.day >= 15,
    apply: () => {},
    options: [
      { label: 'Registrar sus pertenencias', fx: st => { st.arc.flags.final = 'registrada'; st.arc.step = 99; st.resources.chatarra += 2; st.resources.tela += 2; st.caminoShift('expansion', 1); return 'Entre sus cosas aparecen herramientas \u00fatiles y un mapa hecho a mano con zonas del yermo que nadie ha pisado en a\u00f1os.'; } },
      { label: 'Declararlo desaparecido', fx: st => { st.arc.flags.final = 'declarada'; st.arc.step = 99; st.factionShift('esc\u00e9pticos', 3); st.caminoShift('supervivencia', 1); return 'Firmas el acta con la fecha de hoy, que nadie sabe si es la correcta. El caso queda cerrado por falta de cuerpo.'; } },
      { label: 'Culpar a los saqueadores', fx: st => { st.arc.flags.final = 'culpada'; st.arc.step = 99; st.factionShift('custodios', 4); st.moralAll(-2); st.caminoShift('autoridad', 2); return 'Es f\u00e1cil: nadie pedir\u00e1 pruebas. El refugio tiene un enemigo al que temer, y t\u00fa una historia que contar.'; } },
    ],
  },
];

export const SUPERFICIE_EVENTS = [
  {
    id: 'sf1_archivos', title: 'Las mediciones que no cuadran', icon: '\ud83d\udd2d', arc: true, arcTitle: 'La Verdad de la Superficie',
    text: 'Un explorador vuelve con los contadores de radiaci\u00f3n calibrados dos veces. Sus cifras del yermo son entre tres y cinco veces menores que las de los archivos del refugio. O los aparatos viejos mienten\u2026 o lo hicieron los archivos.',
    condition: st => st.arc2 && st.arc2.step === 0 && st.day >= 20 && (st.stats.expeditionsDone || 0) >= 5,
    apply: () => {},
    options: [
      { label: 'Revisar los archivos originales', fx: st => { st.arc2.flags.archivos = 'revisados'; st.arc2.step = 1; st.factionShift('renacentistas', 3); st.caminoShift('renacimiento', 2); return 'En los m\u00e1rgenes de los registros hay otra letra: alguien ajust\u00f3 las cifras de radiaci\u00f3n hace d\u00e9cadas. Hacia arriba. La pregunta ya no es si el yermo es habitable, sino qui\u00e9n quiso que crey\u00e9ramos que no.'; } },
      { label: 'Tratarlo como un error de los aparatos', fx: st => { st.arc2.flags.archivos = 'intactos'; st.arc2.step = 1; st.factionShift('custodios', 2); st.factionShift('esc\u00e9pticos', 2); st.caminoShift('supervivencia', 1); return 'Los contadores viejos fallan. Siempre han fallado. El asunto muere en una nota al pie del Diario, aunque el explorador no vuelve a mirar el este igual.'; } },
      { label: 'Prohibir que se siga hablando de esto', fx: st => { st.arc2.flags.archivos = 'prohibido'; st.arc2.step = 1; st.factionShift('custodios', 3); st.moralAll(-2); st.caminoShift('autoridad', 2); return 'La orden se cumple. Pero en los turnos de noche, la gente mira al este por los periscopios, y las preguntas se vuelven subterr\u00e1neas.'; } },
    ],
  },
  {
    id: 'sf2_humos', title: 'Humo en el horizonte', icon: '\ud83c\udfed', arc: true, arcTitle: 'La Verdad de la Superficie',
    text: 'Los periscopios llevan una semana viendo columnas de humo al este. Suben al alba y al ocaso, con regularidad casi dom\u00e9stica. Alguien cocina all\u00ed arriba. Todos los d\u00edas. Desde hace tiempo.',
    condition: st => st.arc2 && st.arc2.step === 1 && st.day >= 25,
    apply: () => {},
    options: [
      { label: 'Montar una expedici\u00f3n de reconocimiento', fx: st => { st.arc2.flags.humos = 'reconocimiento'; st.arc2.step = 2; st.factionShift('renacentistas', 3); st.caminoShift('expansion', 2); return 'El observador vuelve al quinto d\u00eda con un dibujo: chimeneas rectas, huertos en hileras y un muro bajo. Campos. Nadie cultiva campos desde el Colapso.'; } },
      { label: 'Vigilar de lejos, sin acercarse', fx: st => { st.arc2.flags.humos = 'vigilado'; st.arc2.step = 2; st.factionShift('custodios', 2); st.caminoShift('aislamiento', 1); return 'Durante dos semanas anotan horarios y direcciones. El humo sube dos veces al d\u00eda, puntual. Quien vive all\u00e1 arriba tiene disciplina. Y eso, siempre, tambi\u00e9n es una amenaza.'; } },
      { label: 'Marcar la zona como prohibida', fx: st => { st.arc2.flags.humos = 'evitado'; st.arc2.step = 2; st.factionShift('supervivencialistas', 2); st.factionShift('esc\u00e9pticos', 1); st.caminoShift('aislamiento', 2); return 'El este queda fuera de los mapas de expedici\u00f3n. Lo que cocinan all\u00ed arriba, lo cocinar\u00e1n sin nosotros.'; } },
    ],
  },
  {
    id: 'sf3_voz', title: 'La otra voz', icon: '\ud83d\udcfb', arc: true, arcTitle: 'La Verdad de la Superficie',
    text: 'Los equipos captan una emisi\u00f3n que no es de saqueadores: una voz cansada leyendo listas. Nombres, existencias de agua, protocolos de cuarentena. No es un grupo que sobreviva. Es un refugio que funciona.',
    condition: st => st.arc2 && st.arc2.step === 2 && st.day >= 30 && (st.day >= 45 || (st.rooms.radio && !st.rooms.radio.broken)),
    apply: () => {},
    options: [
      { label: 'Responder con nuestra posici\u00f3n', fx: st => { st.arc2.flags.otro = 'contactado'; st.arc2.step = 3; st.factionShift('renacentistas', 4); st.factionShift('custodios', -3); st.caminoShift('renacimiento', 2); st.caminoShift('expansion', 1); st.diplo.conocido = true; st.diplo.relacion += 15; return 'Tres noches despu\u00e9s, la voz pronuncia el nombre de nuestro refugio. Ya sab\u00edan d\u00f3nde est\u00e1bamos. Y a\u00fan as\u00ed siguen hablando.'; } },
      { label: 'Triangular su posici\u00f3n sin contestar', fx: st => { st.arc2.flags.otro = 'triangulado'; st.arc2.step = 3; st.factionShift('custodios', 3); st.caminoShift('autoridad', 1); st.diplo.conocido = true; return 'Cruzando se\u00f1ales, lo sit\u00faan a dos d\u00edas de marcha al noreste. Un refugio con protocolos es un refugio con algo que defender. O con algo que esconder.'; } },
      { label: 'Ordenar silencio de radio permanente', fx: st => { st.arc2.flags.otro = 'silencio'; st.arc2.step = 3; st.factionShift('esc\u00e9pticos', 2); st.caminoShift('aislamiento', 3); return 'La emisora baja la voz a un susurro interno. Lo que no se escucha, no puede invitar a nadie. Aunque tampoco avisarte de que ya te encontraron.'; } },
    ],
  },
  {
    id: 'sf4_camino', title: 'El camino de la superficie', icon: '\ud83e\udded', arc: true, arcTitle: 'La Verdad de la Superficie',
    text: 'Los archivos revisados, el humo del este, la voz del noreste. La superficie dej\u00f3 de ser una condena para convertirse en una pregunta. El refugio entero espera tu respuesta, y todos saben que marcar\u00e1 d\u00e9cadas.',
    condition: st => st.arc2 && st.arc2.step === 3 && st.day >= 36,
    apply: () => {},
    options: [
      { label: 'Sellar la superficie para siempre', fx: st => { st.arc2.flags.final = 'sello'; st.arc2.step = 99; st.moralAll(-2); st.factionShift('custodios', 4); st.factionShift('esc\u00e9pticos', 3); st.caminoShift('aislamiento', 4); return 'Se desmontan las poleas de la compuerta exterior y se sellan los periscopios. Nadie volver\u00e1 a proponer subir. El refugio respira bajo tierra, y punto.'; } },
      { label: 'Preparar la expansi\u00f3n hacia el este', fx: st => { st.arc2.flags.final = 'expansion'; st.arc2.step = 4; st.factionShift('renacentistas', 5); st.caminoShift('expansion', 4); return 'Se dibuja la primera ruta: puntos de agua, edificios de observaci\u00f3n, tierras para cultivar a cielo abierto. La avanzada partir\u00e1 cuando estemos listos. La superficie, por fin, es un proyecto.'; } },
      { label: 'Montar una expedici\u00f3n armada al este', fx: st => { st.arc2.flags.final = 'dominacion'; st.arc2.step = 99; st.factionShift('supervivencialistas', 4); st.factionShift('custodios', 3); st.moralAll(-3); st.caminoShift('expansion', 2); st.caminoShift('autoridad', 3); return 'Se re\u00fanen armas, mapas y voluntarios que no preguntan mucho. Lo que crece all\u00e1 arriba, mejor que crezca asustado.'; } },
    ],
  },
  {
    id: 'sf5_campos', title: 'Lo que hay bajo los campos', icon: '\u2622', arc: true, arcTitle: 'La Verdad de la Superficie',
    text: 'La avanzada del este confirma lo bueno y encuentra lo dem\u00e1s: los campos se trabajan, s\u00ed, pero alrededor hay estructuras militares intactas y un cr\u00e1ter que no aparece en ning\u00fan mapa del Colapso. Algo pas\u00f3 aqu\u00ed. Y no fue una bomba cualquiera.',
    condition: st => st.arc2 && st.arc2.step === 4 && st.day >= 45,
    apply: () => {},
    options: [
      { label: 'Contarlo todo al refugio', fx: st => { st.arc2.flags.final2 = 'revelada'; st.arc2.step = 99; st.moralAll(-3); st.factionShift('renacentistas', 2); st.caminoShift('renacimiento', 1); return 'La asamblea escucha en silencio. Alguien llora; alguien m\u00e1s pide subir a verlo con sus propios ojos. El miedo, bien contado, abre m\u00e1s puertas de las que cierra.'; } },
      { label: 'Registrarlo y sellar el informe', fx: st => { st.arc2.flags.final2 = 'ocultada'; st.arc2.step = 99; st.factionShift('custodios', 4); st.caminoShift('autoridad', 2); return 'El informe entra en la caja fuerte junto al diario del anterior Administrador. El refugio cultiva hacia el este sin saber sobre qu\u00e9.'; } },
    ],
  },
];

export const LEGADO_EVENTS = [
  {
    id: 'lg1_ordenes', title: 'Las \u00f3rdenes borradas', icon: '\ud83d\uddc4', arc: true, arcTitle: 'El Legado del Anterior Administrador',
    text: 'Revisando el archivo de la oficina aparece un legajo con p\u00e1ginas raspadas a cuchillo. Debajo de la tinta borrada se leen \u00f3rdenes firmadas por \u00e9l: transferencias de moradores a \u00abel ala este\u00bb durante los a\u00f1os de hambre. Nadie recuerda a nadie trasladado al ala este. El ala este est\u00e1 sellada desde antes de que llegaras.',
    condition: st => st.legado && st.legado.step === 0 && st.arc && st.arc.step >= 99 && st.arc.flags.final && st.arc.flags.final !== 'quemado' && st.day >= 25,
    apply: () => {},
    options: [
      { label: 'Investigar el ala este', fx: st => { st.legado.flags.ordenes = 'investigando'; st.legado.step = 1; st.factionShift('renacentistas', 2); st.caminoShift('renacimiento', 2); return 'Consigues la llave del sellado sin levantar preguntas. Detr\u00e1s de la compuerta hay pasillo, oscuridad, y un olor que no es de abandono: es de encierro largo.'; } },
      { label: 'Archivarlo con la verdad ya conocida', fx: st => { st.legado.flags.ordenes = 'archivado'; st.legado.flags.final2 = 'archivada'; st.legado.step = 99; st.factionShift('esc\u00e9pticos', 2); st.caminoShift('autoridad', 1); return 'Ya sabes lo que importaba saber. El legajo entra en la caja fuerte con el resto. Hay tumbas que no hacen falta visitar dos veces.'; } },
      { label: 'Terminar de borrar las \u00f3rdenes', fx: st => { st.legado.flags.ordenes = 'borrado'; st.legado.flags.final2 = 'tapada'; st.legado.step = 99; st.factionShift('custodios', 2); st.caminoShift('autoridad', 2); return 'Raspas las p\u00e1ginas restantes con el mismo cuchillo. El archivo vuelve a decir lo que siempre dijo: nada. Pero t\u00fa sabes d\u00f3nde est\u00e1 el ala este.'; } },
    ],
  },
  {
    id: 'lg2_testigo', title: 'El testigo del ala este', icon: '\ud83d\udc41', arc: true, arcTitle: 'El Legado del Anterior Administrador',
    text: 'Una de las moradoras m\u00e1s viejas te espera al salir del sellado. Lo sabe. Estuvo all\u00ed la noche de las \u00abtransferencias\u00bb: gente elegida por listas, escoltada por la guardia de entonces, la misma que hoy respalda a los Custodios del Orden. Firm\u00f3 las entradas un hombre que a\u00fan vive en el refugio.',
    condition: st => st.legado && st.legado.step === 1 && st.day >= 30,
    apply: () => {},
    options: [
      { label: 'Interrogarla en privado', fx: st => { st.legado.flags.testigo = 'interrogada'; st.legado.step = 2; st.factionShift('custodios', -2); st.caminoShift('autoridad', 1); return 'Habla bajito, con nombres y fechas exactas. Pide una sola cosa a cambio: que nadie sepa que habl\u00f3. La guardia de entonces a\u00fan tiene amigos.'; } },
      { label: 'Convocarla ante el refugio', fx: st => { st.legado.flags.testigo = 'publica'; st.legado.step = 2; st.moralAll(2); st.factionShift('custodios', -3); st.factionShift('renacentistas', 2); st.caminoShift('renacimiento', 1); return 'Cuenta lo que vio ante el comedor lleno. Algunos lloran nombres que hab\u00edan dado por deserciones. Los Custodios llaman a la mujer mentirosa, y el refugio elige a qui\u00e9n creer.'; } },
      { label: 'Vigilarla sin acercarte', fx: st => { st.legado.flags.testigo = 'vigilada'; st.legado.step = 2; st.factionShift('custodios', 2); st.caminoShift('autoridad', 2); return 'La observas desde los turnos de noche. D\u00edas despu\u00e9s, alguien deja una nota doblada en tu puerta: \u00abEl que firm\u00f3 sabe que ella habl\u00f3\u00bb.'; } },
    ],
  },
  {
    id: 'lg3_celda', title: 'La celda del ala este', icon: '\ud83d\udeaa', arc: true, arcTitle: 'El Legado del Anterior Administrador',
    text: 'Al fondo del ala este hay una puerta con un cerrojo por fuera y, dentro, ara\u00f1azos largos en la pared, contando d\u00edas. Muchos d\u00edas. Tambi\u00e9n hay un cuaderno de racionamiento: durante el hambre grande, ciertas raciones \u00abse reasignaban\u00bb. La gente del ala este no fue trasladada. Fue dejada de contar.',
    condition: st => st.legado && st.legado.step === 2 && st.day >= 35,
    apply: () => {},
    options: [
      { label: 'Llevar el cuaderno al refugio', fx: st => { st.legado.flags.celda = 'abierta'; st.legado.step = 3; st.factionShift('esc\u00e9pticos', 3); st.factionShift('supervivencialistas', 2); st.caminoShift('renacimiento', 1); return 'Los n\u00fameros del cuaderno cuadran con los a\u00f1os que el refugio sobrevivi\u00f3 de m\u00e1s. Alguien decidi\u00f3 qui\u00e9nes comer\u00edan, y firm\u00f3. El silencio en el comedor dura tres d\u00edas.'; } },
      { label: 'Sellardarla otra vez y negar todo', fx: st => { st.legado.flags.celda = 'negada'; st.legado.step = 3; st.moralAll(-2); st.factionShift('custodios', 3); st.caminoShift('autoridad', 2); return 'El cerrojo vuelve a su sitio y la llave, al fondo del agua negra. Lo que ocurri\u00f3 all\u00ed dentro solo existe ya en dos memorias: la tuya y la de la vieja.'; } },
      { label: 'Documentarla con la vieja como testigo', fx: st => { st.legado.flags.celda = 'documentada'; st.legado.step = 3; st.factionShift('renacentistas', 2); st.caminoShift('renacimiento', 1); return 'Ella nombra a los que faltan, uno por uno, frente al ara\u00f1azo que corresponde. Se va a escribir una lista de nombres. Dice que los muertos sin nombre son los \u00fanicos que nunca descansan.'; } },
    ],
  },
  {
    id: 'lg4_firma', title: 'La segunda firma', icon: '\ud83d\udcdc', arc: true, arcTitle: 'El Legado del Anterior Administrador',
    text: 'Junto a la firma del anterior Administrador, en cada orden de \u00abreasignaci\u00f3n\u00bb, hay una segunda firma. Es la de un hombre que sigue viviendo en el refugio, respetado, con llaves propias. Si esto sale a la luz, lo pierde todo. Y lo sabe: te ha empezado a saludar con la cabeza gacha.',
    condition: st => st.legado && st.legado.step === 3 && st.day >= 40,
    apply: () => {},
    options: [
      { label: 'Chantajearlo', fx: st => { st.legado.flags.firma = 'chantajeada'; st.legado.step = 4; st.resources.comida += 8; st.resources.miel += 5; st.factionShift('custodios', -3); st.moralAll(-2); st.caminoShift('autoridad', 3); return 'Acepta con una dignidad que casi da pena: su despensa privada pasa a tus almacenes, sus llaves a tu cintur\u00f3n. Cada ma\u00f1ana te saluda primero. El miedo tambi\u00e9n es orden.'; } },
      { label: 'Acusarlo ante el refugio', fx: st => { st.legado.flags.firma = 'acusada'; st.legado.step = 4; st.moralAll(-4); st.factionShift('custodios', -5); st.factionShift('renacentistas', 3); st.caminoShift('renacimiento', 2); return 'El juicio es breve y la ca\u00edda, larga. Algunos lo escupen; otros esconden a sus hijos de \u00e9l, como si el viejo pecado fuese contagioso. El refugio aprende que nadie es intocable.'; } },
      { label: 'Guardar la firma como seguro', fx: st => { st.legado.flags.firma = 'seguro'; st.legado.step = 4; st.factionShift('custodios', 1); st.caminoShift('autoridad', 2); return 'No dice nada, pero a partir de ahora sus \u00faniculos desacuerdos contigo ocurren en voz muy baja. Un enemigo que debe lavarse es m\u00e1s \u00fatil que un muerto.'; } },
    ],
  },
  {
    id: 'lg5_nota', title: 'El que firm\u00f3 despu\u00e9s de morir', icon: '\ud83d\udd8b', arc: true, arcTitle: 'El Legado del Anterior Administrador',
    text: 'Inventariando la caja fuerte de la oficina aparece una nota doblada cuatro veces, con su letra y una fecha imposible: posterior a su muerte. Dice solo: \u00abSi lees esto, ya no estoy abajo. La frecuencia a\u00fan sabe d\u00f3nde.\u00bb',
    condition: st => st.legado && st.legado.step === 4 && st.day >= 46,
    apply: () => {},
    options: [
      { label: 'Responder en la frecuencia', fx: st => { st.legado.flags.vivo = 'buscado'; st.legado.step = 5; st.factionShift('renacentistas', 2); st.caminoShift('renacimiento', 1); return 'Tres pitidos largos, una pausa, tres cortos. A la segunda noche, la respuesta llega en morse lento, con una letra que no se usa hace a\u00f1os: \u00abNOBIS. VIVO. NO SOLO.\u00bb'; } },
      { label: 'Montar expedici\u00f3n al punto de la se\u00f1al', fx: st => { st.legado.flags.vivo = 'expedicion'; st.legado.step = 5; st.caminoShift('expansion', 1); return 'La triangulaci\u00f3n apunta a una boca de metro a tres horas del refugio. Se prepara equipo, agua y un sobre con el sello del Administrador. El refugio entero finge no mirar.'; } },
      { label: 'Los muertos est\u00e1n muertos', fx: st => { st.legado.flags.vivo = 'ignorado'; st.legado.flags.final3 = 'cerrado_sin_el'; st.legado.step = 99; st.factionShift('esc\u00e9pticos', 2); st.caminoShift('supervivencia', 1); return 'Quemas la nota en la misma llama que su placa conmemorativa. Si est\u00e1 vivo, que siga vivo lejos. El refugio ya tiene suficientes fantasmas dentro.'; } },
    ],
  },
  {
    id: 'lg6_encuentro', title: 'El anterior Administrador', icon: '\ud83d\udd6f', arc: true, arcTitle: 'El Legado del Anterior Administrador',
    text: 'Lo encuentran al alba junto a la verja, delgado como un cable, envuelto en una manta de la guardia vieja. Sobrevivi\u00f3 a la peste que \u00ablo mat\u00f3\u00bb, sali\u00f3 por su propia compuerta y llev\u00f3 a\u00f1os vigilando su obra desde fuera. Habla poco. Cuando lo hace, cita n\u00fameros de racionamiento de memoria. Todos esperan tu decisi\u00f3n.',
    condition: st => st.legado && st.legado.step === 5 && ['buscado', 'expedicion'].includes(st.legado.flags.vivo) && st.day >= 52,
    apply: () => {},
    options: [
      { label: 'Perdonarlo y dejarlo volver', fx: st => { st.legado.flags.final3 = 'perdonado'; st.legado.step = 99; st.moralAll(4); st.factionShift('renacentistas', 3); st.factionShift('esc\u00e9pticos', 2); st.caminoShift('renacimiento', 2); st.addNewcomer({ title: 'El Anterior', skill: 'ingeniero' }); return 'Cruza la puerta que \u00e9l mismo dise\u00f1\u00f3, ya sin cargo y sin nombre oficial. La primera noche solo come media raci\u00f3n, por costumbre. Alguien le acerca el resto sin decir nada.'; } },
      { label: 'Usarlo: conoce cada tuber\u00eda y cada deuda', fx: st => { st.legado.flags.final3 = 'usado'; st.legado.step = 99; st.resources.chatarra += 6; st.resources.combustible += 4; st.factionShift('custodios', 2); st.moralAll(-2); st.caminoShift('autoridad', 2); return 'Trabaja en un ala que no sale en los planos, respondiendo solo a ti. Entrega mapas, escondites y una lista de deudas que el refugio tiene pendientes desde hace d\u00e9cadas.'; } },
      { label: 'Juzgarlo ante el refugio', fx: st => { st.legado.flags.final3 = 'juzgado'; st.legado.step = 99; st.moralAll(2); st.factionShift('custodios', 2); st.factionShift('supervivencialistas', 2); st.caminoShift('autoridad', 1); return 'Se declara culpable de cada n\u00famero del cuaderno, sin defensa. La sentencia es el destierro: sale caminando hacia el este con una raci\u00f3n para tres d\u00edas. El refugio, por fin, cierra esa cuenta.'; } },
      { label: 'Eliminarlo en silencio', fx: st => { st.legado.flags.final3 = 'eliminado'; st.legado.step = 99; st.moralAll(-3); st.factionShift('supervivencialistas', 3); st.caminoShift('autoridad', 3); st.caminoShift('supervivencia', 1); return 'Entra al ala este de donde sali\u00f3 la \u00faltima \u00abtransferencia\u00bb, y la historia se repite exacta, solo que con otra firma. La vieja pregunta al d\u00eda siguiente qui\u00e9n apag\u00f3 la vela del comedor.'; } },
    ],
  },
];

export const CONFLICTO_EVENTS = [
  {
    id: 'cf1_rumores', title: 'Rumores en los comedores', icon: '\ud83d\udcac', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Corren murmuraciones en los turnos de noche: que las raciones no se reparten igual, que la guardia escucha de m\u00e1s, que el refugio va hacia un lado y la mitad de la gente hacia otro. En una pared alguien pint\u00f3 un s\u00edmbolo que no es el del refugio.',
    condition: st => st.conflicto && st.conflicto.step === 0 && st.day >= 12 && st.tension >= 30,
    apply: () => {},
    options: [
      { label: 'Hablar con la gente, turno por turno', fx: st => { st.conflicto.flags.rumores = 'dialogo'; st.conflicto.step = 1; st.tensionShift(-10); st.moralAll(2); return 'Escuchas m\u00e1s de lo que hablas. Algunas quejas son injustas; otras, dif\u00edciles de negar. El s\u00edmbolo de la pared desaparece solo, sin que nadie confiese haberlo borrado.'; } },
      { label: 'Ordenar vigilancia de los rumores', fx: st => { st.conflicto.flags.rumores = 'vigilancia'; st.conflicto.step = 1; st.tensionShift(-5); st.factionShift('custodios', 2); st.caminoShift('autoridad', 1); return 'Los murmullos bajan de volumen, no de intensidad. Ahora la gente elige d\u00f3nde habla con tanto cuidado como elige a qui\u00e9n.'; } },
      { label: 'Ignorarlo: son tonter\u00edas', fx: st => { st.conflicto.flags.rumores = 'ignorado'; st.conflicto.step = 1; st.tensionShift(5); st.factionShift('esc\u00e9pticos', 2); return 'El silencio oficial tambi\u00e9n es una respuesta. En el pr\u00f3ximo reparto de raciones, dos manos dejan caer los platos un poco m\u00e1s fuerte de lo necesario.'; } },
    ],
  },
  {
    id: 'cf2_huelga', title: 'La huelga', icon: '\u2696', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Al amanecer, un grupo de trabajadores no va a sus puestos. Se sientan frente al comedor con los brazos cruzados y una petici\u00f3n escrita a mano. La producci\u00f3n del refugio se detiene con ellos. Esperan respuesta.',
    condition: st => st.conflicto && st.conflicto.step === 1 && st.day >= 16 && st.tension >= 40,
    apply: () => {},
    options: [
      { label: 'Negociar con los huelguistas', fx: st => { st.conflicto.flags.huelga = 'negociada'; st.conflicto.step = 2; st.tensionShift(-10); st.prodPenaltyHours = Math.max(st.prodPenaltyHours || 0, 12); st.moralAll(2); return 'La negociaci\u00f3n dura un d\u00eda y media de producci\u00f3n perdida, pero vuelven a los puestos con un acuerdo escrito y firmado. Los acuerdos escritos valen m\u00e1s que las promesas.'; } },
      { label: 'Castigar el ejemplo', fx: st => { st.conflicto.flags.huelga = 'castigada'; st.conflicto.step = 2; st.tensionShift(-5); st.moralAll(-4); st.factionShift('custodios', 3); st.factionShift('supervivencialistas', 2); st.caminoShift('autoridad', 2); return 'Los cabecillas pierden raci\u00f3n caliente durante una semana. El trabajo se reanuda en silencio, con miradas largas y, desde ese d\u00eda, herramientas que se pierden con frecuencia.'; } },
      { label: 'Ceder a las peticiones', fx: st => { st.conflicto.flags.huelga = 'cedida'; st.conflicto.step = 2; st.tensionShift(-8); st.moralAll(3); st.factionShift('supervivencialistas', -2); st.factionShift('custodios', -2); return 'Las peticiones se cuelgan junto al reparto de raciones. La producci\u00f3n no para. Algunos Custodios murmuran que hoy ganaron ellos, y que ma\u00f1ana pedir\u00e1n m\u00e1s.'; } },
    ],
  },
  {
    id: 'cf3_sabotaje', title: 'El sabotaje', icon: '\ud83d\udd27', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Alguien ha estado dentro de una sala durante el cambio de turno, y lo que dej\u00f3 atr\u00e1s no fue desorden: fue intenci\u00f3n. Piezas aflojadas, un cable despu\u00e9s de rozar semanas, da\u00f1o paciente. El refugio entero sabe lo que es. Nadie ha visto nada.',
    condition: st => st.conflicto && st.conflicto.step === 2 && st.day >= 20 && st.tension >= 50,
    apply: () => {},
    options: [
      { label: 'Investigar hasta encontrar al responsable', fx: st => { st.conflicto.flags.sabotaje = 'investigado'; st.conflicto.step = 3; st.tensionShift(-8); st.moralAll(-3); st.factionShift('custodios', 3); st.caminoShift('autoridad', 2); return 'Aparece: demasiado pronto y con pocas pruebas. Lo encierras, y el refugio respira, pero medio grado m\u00e1s fr\u00edo. Nadie vuelve a dejar herramientas a la vista.'; } },
      { label: 'Redoblar la vigilancia sin b\u00fasquedas', fx: st => { st.conflicto.flags.sabotaje = 'vigilado'; st.conflicto.step = 3; st.tensionShift(-5); st.factionShift('custodios', 2); st.caminoShift('autoridad', 1); return 'Los turnos se duplican y los accesos se cierran. El sabotaje no se repite. Tampoco la confianza, pero eso no sale en los partes.'; } },
      { label: 'Ofrecer amnist\u00eda si se presenta', fx: st => { st.conflicto.flags.sabotaje = 'amnistia'; st.conflicto.step = 3; st.tensionShift(-10); st.moralAll(3); st.factionShift('renacentistas', 2); return 'Se presenta al tercer d\u00eda, temblando. Dice que lo hizo por alguien que ya no est\u00e1. Trabajar\u00e1 gratis un mes en la sala que da\u00f1\u00f3. Nadie vuelve a mencionarlo.'; } },
    ],
  },
  {
    id: 'cf4_lider', title: 'El que da la cara', icon: '\ud83e\uddd1', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Ya no hay murmullos: hay un nombre. Alguien del refugio ha empezado a hablar por todos los descontentos, con palabras justas y memoria exacta. Re\u00fane gente sin convocarla. Pide audiencia contigo, con la cortes\u00eda de quien sabe que el tiempo juega a su favor.',
    condition: st => st.conflicto && st.conflicto.step === 3 && st.day >= 25 && st.tension >= 60 && st.faccionDominante && st.faccionDominante(),
    apply: () => {},
    options: [
      { label: 'Reconocerlo como voz del grupo', fx: st => { st.conflicto.flags.lider = 'reconocido'; st.conflicto.step = 4; st.tensionShift(-8); const f = st.faccionDominante(); st.factionShift(f, 4); st.moralAll(2); return 'A partir de hoy, las quejas llegan por un solo canal, y eso al menos es negociable. Reconocer a un l\u00edder es darle forma al descontento: a veces es sabidur\u00eda; a veces, construir al rival que te derrocar\u00e1.'; } },
      { label: 'Encarcelarlo por agitador', fx: st => { st.conflicto.flags.lider = 'encarcelado'; st.conflicto.step = 4; st.tensionShift(-10); const f = st.faccionDominante(); st.factionShift(f, -8); st.moralAll(-3); st.caminoShift('autoridad', 2); st.imprison(st.survivors.find(s2 => !s2.dead && !s2.prisoner && !s2.exp)); return 'La celda lo saca de circulaci\u00f3n, pero su nombre crece dentro de ella. \u00abEl que est\u00e1 preso por hablar\u00bb ya es un cargo pol\u00edtico en este refugio.'; } },
      { label: 'Dialogar sin comprometerte a nada', fx: st => { st.conflicto.flags.lider = 'dialogo'; st.conflicto.step = 4; st.tensionShift(-6); const f = st.faccionDominante(); st.factionShift(f, 2); return 'Hablan dos horas. Sales con tres peticiones razonables y una que no lo es, y con la certeza de que te est\u00e1 midiendo. T\u00fa a \u00e9l tambi\u00e9n.'; } },
    ],
  },
  {
    id: 'cf5_custodios', title: 'El golpe de los Custodios', icon: '\ud83d\udd3a', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Amanece con la guardia en los pasillos y un manifiesto pegado en el comedor: los Custodios del Orden declaran que el refugio necesita una sola mano fuerte, la tuya, pero guiada por su consejo permanente. Con poder de veto. Con llaves nuevas en las puertas sensibles.',
    condition: st => st.conflicto && st.conflicto.step === 4 && st.day >= 30 && st.tension >= 65 && st.faccionDominante && st.faccionDominante() === 'custodios',
    apply: () => {},
    options: [
      { label: 'Ceder: aceptar su consejo permanente', fx: st => { st.conflicto.flags.golpe = 'cedido'; st.conflicto.step = 5; st.tensionShift(-5); st.factionShift('custodios', 10); st.factionShift('renacentistas', -6); st.moralAll(-5); st.caminoShift('autoridad', 5); return 'Gobernar\u00e1s, pero mirando de reojo una fila de sillas que no has convocado. Las decisiones siguen siendo tuyas; las opciones, cada vez menos.'; } },
      { label: 'Resistir con los leales', fx: st => { st.conflicto.flags.golpe = 'resistido'; st.conflicto.step = 5; st.tensionShift(-15); st.factionShift('custodios', -10); st.moralAll(-6); st.caminoShift('autoridad', 2); return 'Horas tensas, un pasillo cerrado, nadie muere por mil\u00edmetros. Los Custodios se retiran a sus cuarteles con el manifiesto arrancado a medias. Alguien tendr\u00e1 que pagar por esta noche, y ambos lo saben.'; } },
      { label: 'Negociar un consejo solo consultivo', fx: st => { st.conflicto.flags.golpe = 'negociado'; st.conflicto.step = 5; st.tensionShift(-10); st.factionShift('custodios', 3); st.moralAll(-1); return 'El consejo se re\u00fanir\u00e1, pero sin veto ni llaves. Los Custodios aceptan con la paciencia de quien piensa que el tiempo juega de su lado. Quiz\u00e1s acierten.'; } },
    ],
  },
  {
    id: 'cf5_superviv', title: 'El golpe de los Supervivencialistas', icon: '\ud83e\uddea', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Los Supervivencialistas toman el almac\u00e9n al amanecer, sin violencia in\u00fatil: cuentan cada lata en voz alta y anuncian su plan de racionamiento duro, con listas de \u00abconsumo necesario\u00bb. Dicen representar a todos los que trabajan y comen menos de lo que otros desperdician.',
    condition: st => st.conflicto && st.conflicto.step === 4 && st.day >= 30 && st.tension >= 65 && st.faccionDominante && st.faccionDominante() === 'supervivencialistas',
    apply: () => {},
    options: [
      { label: 'Ceder: imponer su racionamiento', fx: st => { st.conflicto.flags.golpe = 'cedido'; st.conflicto.step = 5; st.tensionShift(-5); st.factionShift('supervivencialistas', 8); st.moralAll(-5); st.factionShift('renacentistas', -3); st.caminoShift('supervivencia', 4); return 'Las listas entran en vigor al mediod\u00eda. Nadie muere de hambre ese mes; nadie se acuerda de un sabor bueno tampoco. El refugio gana d\u00edas de vida y pierde algo que no se contabiliza en latas.'; } },
      { label: 'Desalojar el almac\u00e9n', fx: st => { st.conflicto.flags.golpe = 'resistido'; st.conflicto.step = 5; st.tensionShift(-15); st.factionShift('supervivencialistas', -8); st.moralAll(-4); st.caminoShift('autoridad', 2); return 'Se desaloja sin heridos y con tres deserciones esa misma noche. El almac\u00e9n vuelve a ser tuyo, con un candado nuevo y una lista de nombres que ya no est\u00e1n.'; } },
      { label: 'Aceptar auditor\u00eda conjunta del almac\u00e9n', fx: st => { st.conflicto.flags.golpe = 'negociado'; st.conflicto.step = 5; st.tensionShift(-10); st.factionShift('supervivencialistas', 3); st.moralAll(1); return 'Un contador de cada bando firma las existencias cada semana. El sistema es lento y engorroso, y, contra todo pron\u00f3stico, funciona.'; } },
    ],
  },
  {
    id: 'cf5_renace', title: 'El golpe de los Renacentistas', icon: '\ud83d\udcda', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Los Renacentistas no toman pasillos: toman papeles. Presentan un plan completo de reapertura al exterior \u2014radio, expediciones, escuela\u2014 con firmas de la mitad del refugio y una fecha. No piden permiso. Anuncian que, si no se aprueba, lo har\u00e1n igualmente \u00abpor el bien de todos\u00bb.',
    condition: st => st.conflicto && st.conflicto.step === 4 && st.day >= 30 && st.tension >= 65 && st.faccionDominante && st.faccionDominante() === 'renacentistas',
    apply: () => {},
    options: [
      { label: 'Ceder: aprobar su plan completo', fx: st => { st.conflicto.flags.golpe = 'cedido'; st.conflicto.step = 5; st.tensionShift(-5); st.factionShift('renacentistas', 8); st.factionShift('custodios', -4); st.moralAll(2); st.caminoShift('renacimiento', 4); st.caminoShift('expansion', 2); return 'La fecha se cuelga en el comedor y el refugio entero empieza a hablar de superficie en futuro, no en pasado. La esperanza es cara: el plan compromete recursos que a\u00fan no existen.'; } },
      { label: 'Prohibirlo y confiscar el plan', fx: st => { st.conflicto.flags.golpe = 'resistido'; st.conflicto.step = 5; st.tensionShift(-15); st.factionShift('renacentistas', -8); st.moralAll(-4); st.caminoShift('aislamiento', 2); return 'El plan desaparece del comedor y reaparece, copiado a mano, en cuatro literas distintas. Los Renacentistas obedecen con la obediencia de los que ya han decidido no obedecer.'; } },
      { label: 'Aprobar una versi\u00f3n reducida y vigilada', fx: st => { st.conflicto.flags.golpe = 'negociado'; st.conflicto.step = 5; st.tensionShift(-10); st.factionShift('renacentistas', 3); st.factionShift('custodios', 1); st.caminoShift('renacimiento', 2); return 'Radio s\u00ed; expediciones largas, no. La escuela abre con un censor en la puerta que nadie menciona. Es menos de lo que ped\u00edan y m\u00e1s de lo que esperaban.'; } },
    ],
  },
  {
    id: 'cf5_esce', title: 'El golpe de los del Silencio', icon: '\ud83d\udc64', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Los Esc\u00e9pticos no gritan: preparan mochilas. Corre el plan de una deserci\u00f3n colectiva \u2014\u00abafuera no puede ser peor\u00bb\u2014 y en una noche podr\u00edas perder a la gente que ya no cree en nada. No piden poder ni raciones. Piden, con su partida, que el refugio deje de fingir.',
    condition: st => st.conflicto && st.conflicto.step === 4 && st.day >= 30 && st.tension >= 65 && st.faccionDominante && st.faccionDominante() === 'esc\u00e9pticos',
    apply: () => {},
    options: [
      { label: 'Dejarlos partir sin obst\u00e1culo', fx: st => { st.conflicto.flags.golpe = 'cedido'; st.conflicto.step = 5; st.tensionShift(-15); st.factionShift('esc\u00e9pticos', -5); st.caminoShift('aislamiento', 1); const idos = st.survivors.filter(s2 => !s2.dead && !s2.prisoner && !s2.exp).slice(0, 2); idos.forEach(s2 => { s2.dead = true; st.stats.survivorsLost += 1; }); return `Se van ${idos.length} antes del amanecer, sin violencia y sin despedidas largas. Los que quedan miran la puerta un rato. Nadie dice que hayan perdido: dicen que se han quedado solos.`; } },
      { label: 'Prometer cambios y quedarse con ellos', fx: st => { st.conflicto.flags.golpe = 'negociado'; st.conflicto.step = 5; st.tensionShift(-12); st.moralAll(2); st.factionShift('esc\u00e9pticos', 4); return 'Algunas mochilas se deshacen esa misma noche. Otras quedan hechas junto a las camas, por si acaso. Las promesas valen lo que tarden en cumplirse.'; } },
      { label: 'Retenerlos: nadie sale ahora', fx: st => { st.conflicto.flags.golpe = 'resistido'; st.conflicto.step = 5; st.tensionShift(-8); st.moralAll(-5); st.factionShift('esc\u00e9pticos', -5); st.caminoShift('autoridad', 2); return 'La puerta se cierra con llave y la noticia corre m\u00e1s que el rumor. Se quedan, porque no hay otra puerta. El refugio gana manos y pierde algo que no se puede ordenar volver.'; } },
    ],
  },
  {
    id: 'cf5_devotos', title: 'El cisma de los Devotos', icon: '\ud83d\udee0\ufe0f', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'Los Devotos han declarado que el Colapso fue una prueba y que el refugio est\u00e1 suspendiendo el examen. Piden un espacio de culto, bendici\u00f3n de las raciones y que sus ayunos se respeten en los turnos. Su fever crece con cada desastre que el refugio no puede explicar.',
    condition: st => st.conflicto && st.conflicto.step === 4 && st.day >= 30 && st.tension >= 65 && st.faccionDominante && st.faccionDominante() === 'devotos',
    apply: () => {},
    options: [
      { label: 'Ceder: autorizar el espacio de culto', fx: st => { st.conflicto.flags.golpe = 'cedido'; st.conflicto.step = 5; st.tensionShift(-5); st.factionShift('devotos', 8); st.moralAll(3); st.factionShift('renacentistas', -3); return 'La vieja sala de mapas huele ahora a cera improvisada. La moral sube entre los creyentes y baja, discretamente, entre los que temen lo siguiente que pidan.'; } },
      { label: 'Prohibir el culto organizado', fx: st => { st.conflicto.flags.golpe = 'resistido'; st.conflicto.step = 5; st.tensionShift(5); st.factionShift('devotos', -10); st.moralAll(-4); st.caminoShift('autoridad', 2); return 'La prohibici\u00f3n convierte rezos en contrabando. Ahora se re\u00fanen en c\u00edrculos cerrados, sin testigos, y los c\u00edrculos cerrados crecen.'; } },
      { label: 'Oficiar t\u00fa mismo una fiesta común', fx: st => { st.conflicto.flags.golpe = 'negociado'; st.conflicto.step = 5; st.tensionShift(-12); st.factionShift('devotos', 4); st.moralAll(2); return 'Una fiesta con raci\u00f3n doble y un discurso sobre los muertos que \u00abnos cuidan desde donde est\u00e1n\u00bb. Los Devotos se van contentos; los ateos, con dudas sobre ti.'; } },
    ],
  },
  {
    id: 'cf6_encrucijada', title: 'La encrucijada', icon: '\u2696', arc: true, arcTitle: 'El Conflicto Interno',
    text: 'El refugio ya no cabe en s\u00ed mismo: cada facci\u00f3n tiene su comedor informal, su versi\u00f3n de la historia, su lista de culpables. T\u00fa sigues siendo el Administrador, pero cada decisi\u00f3n que tomas ahora se lee en tres lenguajes distintos. Se acabaron los gestos peque\u00f1os. Toca elegir qu\u00e9 clase de refugio va a ser este.',
    condition: st => st.conflicto && st.conflicto.step === 5 && st.day >= 34 && st.tension >= 60,
    apply: () => {},
    options: [
      { label: 'Reprimir todo movimiento organizado', fx: st => { st.conflicto.flags.final = 'reprimido'; st.conflicto.step = 99; st.tensionShift(-25); Object.keys(st.factions).forEach(f => st.factionShift(f, -8)); st.moralAll(-6); st.caminoShift('autoridad', 5); return 'Reuniones prohibidas, listas de nombres, turnos de silencio. El refugio funciona como un mecanismo bien engranado y mal amortiguado. Nadie protesta. Nadie conversa tampoco.'; } },
      { label: 'Aliarte con el grupo dominante', fx: st => { st.conflicto.flags.final = 'aliado'; st.conflicto.step = 99; st.tensionShift(-20); const f = st.faccionDominante() || 'custodios'; st.factionShift(f, 10); Object.keys(st.factions).forEach(o => { if (o !== f) st.factionShift(o, -6); }); st.moralAll(-3); st.caminoShift('autoridad', 3); return 'Hay un bando ganador y una mesa donde ya no se sientan todos. Gobernar con aliados es gobernar r\u00e1pido; gobernar r\u00e1pido, a veces, es no ver lo que queda fuera de la l\u00e1mpara.'; } },
      { label: 'Sostener el equilibrio entre todos', fx: st => { st.conflicto.flags.final = 'equilibrio'; st.conflicto.step = 99; st.tensionShift(-15); Object.keys(st.factions).forEach(f => st.factionShift(f, 2)); st.moralAll(3); st.caminoShift('renacimiento', 1); return 'Ni vencedores ni vencidos: un consejo rotatorio, repartos auditados, quejas con formulario. Es agotador y lento, y cada semana alguien declara que se acab\u00f3 el mundo por demasiada democracia. Hasta ahora, se aguanta.'; } },
    ],
  },
];

export const DIPLO_EVENTS = [
  {
    id: 'diplo_contacto', title: 'Una voz contesta', icon: '\ud83d\udcfb', arc: true, arcTitle: 'Diplomacia por radio',
    text: 'Por primera vez desde que la radio emite, la est\u00e1tica se corta y una voz responde: se presentan como refugio organizado, preguntan qui\u00e9nes somos y qu\u00e9 queremos. Todo el turno de radio te mira. La primera palabra que digas los definir\u00e1 durante a\u00f1os.',
    condition: st => st.diplo && !st.diplo.conocido && st.diplo.step === 0 && st.rooms.radio && !st.rooms.radio.broken && st.day >= 10,
    apply: () => {},
    options: [
      { label: 'Presentarnos abiertamente', fx: st => { st.diplo.conocido = true; st.diplo.step = 1; st.diplo.relacion += 20; st.factionShift('renacentistas', 2); st.caminoShift('renacimiento', 1); return 'Comparten su posici\u00f3n sin rodeos y proponen mantener el canal abierto. No todo el mundo en el refugio cree que sea buena idea, pero por primera vez en a\u00f1os, el mundo tiene otra voz.'; } },
      { label: 'Escuchar sin dar datos', fx: st => { st.diplo.conocido = true; st.diplo.step = 1; st.diplo.relacion += 5; st.factionShift('custodios', 2); st.caminoShift('autoridad', 1); return 'Recogen todo lo que dices y no devuelven nada. Ellos tambi\u00e9n saben jugar a esto. El canal queda abierto, con desconfianza por ambos lados.'; } },
      { label: 'Amenazarlos para que se alejen', fx: st => { st.diplo.conocido = true; st.diplo.step = 1; st.diplo.relacion -= 25; st.factionShift('supervivencialistas', 2); st.caminoShift('autoridad', 1); return 'Silencio largo, y luego una sola frase: \u00abAnotado\u00bb. Cortan el contacto. Desde esa noche, la frecuencia emite ruido de fondo cada vez que nuestro turno empieza.'; } },
    ],
  },
  {
    id: 'diplo_caravana', title: 'La caravana comercial', icon: '\ud83d\ude9a', arc: true, arcTitle: 'Diplomacia por radio',
    text: 'Llega a la puerta una caravana del otro refugio: una carretilla reforzada, dos personas con brazaletes del mismo color y un cuaderno de trueques. Ofrecen comida y agua limpia a cambio de materiales. Esperan respuesta con la paciencia de quien tiene m\u00e1s clientes.',
    condition: st => st.diplo && st.diplo.conocido && st.diplo.relacion >= 15 && st.rooms.radio && !st.rooms.radio.broken,
    apply: () => {},
    options: [
      { label: 'Comerciar', fx: st => { if ((st.resources.tela || 0) < 2 || (st.resources.chatarra || 0) < 4) { st.diplo.relacion -= 5; return 'No tienes los materiales acordados. La caravana espera un rato y se marcha; en la radio, la pr\u00f3xima cita sale directamente a buz\u00f3n.'; } st.resources.tela -= 2; st.resources.chatarra -= 4; st.resources.comida += 8; st.resources.agua += 6; st.diplo.tratos += 1; st.diplo.relacion += 5; st.factionShift('renacentistas', 2); st.caminoShift('expansion', 1); if (st.diplo.alianza) { st.resources.miel += 2; return 'Trato cerrado, y como aliados añaden un tarro de miel de cortesía. Los trueques con amigos siempre llevan algún extra.'; } return 'Trato cerrado con apret\u00f3n de manos. La comida entra en el almacén antes de que la caravana desaparezca en la niebla.'; } },
      { label: 'Rechazar con educación', fx: st => { st.diplo.relacion -= 5; return 'Anotan el rechazo sin drama y siguen ruta. \u00abOtra vez será\u00bb, dicen. El comercio, como todo, se desgasta si nadie lo cuida.'; } },
      { label: 'Saquear la caravana', fx: st => { st.resources.comida += 12; st.resources.agua += 8; st.resources.tela += 2; st.diplo.relacion -= 60; st.diplo.traidor = true; st.moralAll(-3); st.factionShift('custodios', 2); st.caminoShift('autoridad', 1); return 'Al anochecer hay más en el almacén y dos personas menos en el yermo. La radio del otro refugio emite esa noche una sola frase, repetida cada hora: \u00abSabemos quiénes fueron\u00bb.'; } },
    ],
  },
  {
    id: 'diplo_ayuda', title: 'Piden ayuda', icon: '\ud83e\ude7a', arc: true, arcTitle: 'Diplomacia por radio',
    text: 'Por la radio llega una petición formal: un brote infecta su refugio y piden agua limpia y algún jarabe. Ofrecen gratitud, mejor relación y \u00abque no se olvide\u00bb. La medicina que salga por esa puerta no volverá, pero las historias viajan.',
    condition: st => st.diplo && st.diplo.conocido && st.diplo.relacion < 15 && st.rooms.radio && !st.rooms.radio.broken,
    apply: () => {},
    options: [
      { label: 'Ayudar sin condiciones', fx: st => { if ((st.resources.agua || 0) < 6) { st.diplo.relacion -= 5; return 'No tienes agua que sobrar. Comunica tus excusas por radio; agradecen la franqueza, pero la necesidad no entiende de ela.'; } st.resources.agua -= 6; if ((st.resources.jarabe || 0) >= 1) st.resources.jarabe -= 1; st.diplo.relacion += 18; st.moralAll(2); st.factionShift('renacentistas', 1); st.caminoShift('renacimiento', 1); return 'Un litro por aquí, un jarabe por allá. Días después, la radio anuncia por el canal común que este refugio supo responder. La gente duerme un poco mejor.'; } },
      { label: 'Negar la ayuda', fx: st => { st.diplo.relacion -= 8; st.factionShift('escépticos', 1); return 'La respuesta es breve y la escuchan varios refugios en el canal. Nadie dice nada. Todos apuntan.'; } },
      { label: 'Ayudar, pero cobrando', fx: st => { st.resources.chatarra += 5; st.resources.tela += 2; st.diplo.relacion -= 5; st.factionShift('supervivencialistas', 1); return 'Pagan sin discutir, en materiales y a tiempo. Todo queda registrado en su cuaderno de deudas, en la página donde van los favores vendidos.'; } },
    ],
  },
  {
    id: 'diplo_hostil', title: 'El emisario hostil', icon: '\u26a0', arc: true, arcTitle: 'Diplomacia por radio',
    text: 'Un emisario del otro refugio espera junto a la verja: no pide, exige. Dice que sus reservas son bajas y que \u00abcompartir\u00bb es más sensato que esperar consecuencias. Tiene el acento de quien ya ha usado esa frase antes con resultados.',
    condition: st => st.diplo && st.diplo.conocido && st.diplo.relacion <= -25 && st.rooms.radio && !st.rooms.radio.broken,
    apply: () => {},
    options: [
      { label: 'Pagar el tributo', fx: st => { st.resources.comida -= 10; st.resources.agua -= 8; st.diplo.relacion += 5; st.moralAll(-2); return 'Se van con las mochilas llenas y una promesa de que \u00abno hará falta repetir\u00bb, dicha de forma que promete justo lo contrario. El refugio paga y aprende el precio del miedo.'; } },
      { label: 'Negar y preparar la defensa', fx: st => { st.diplo.represalia_pendiente = true; st.diplo.relacion -= 5; st.moralAll(1); st.factionShift('custodios', 2); st.caminoShift('autoridad', 1); return 'El emisario asiente, casi satisfecho, y anota algo en su cuaderno antes de irse. Esa noche se duplican los turnos de guardia, porque todos saben lo que viene.'; } },
      { label: 'Amenazar de vuelta', fx: st => { st.diplo.represalia_pendiente = true; st.diplo.relacion -= 10; st.factionShift('supervivencialistas', 2); return 'Sales a la verja con lo que hace falta que vean. El emisario se encoge de hombros: \u00abLos dos perdemos entonces\u00bb. Quizás. Pero tú tendrás la primera palabra.'; } },
    ],
  },
  {
    id: 'diplo_represalia', title: 'La represalia', icon: '\ud83d\udd25', arc: true, arcTitle: 'Diplomacia por radio',
    text: 'De noche, la caravana armada del otro refugio golpea la compuerta: vienen por lo que consideran suyo, y un poco más. No traen cuaderno de trueques esta vez. Traen palancas.',
    condition: st => st.diplo && st.diplo.conocido && st.diplo.represalia_pendiente,
    apply: () => {},
    options: [
      { label: 'Resistir', fx: st => { st.diplo.represalia_pendiente = false; const puerta = (st.rooms.puerta && st.rooms.puerta.level) || 1; const armas = (st.armory.arma || []).reduce((a, b) => a + b, 0); if (puerta >= 2 || armas > 0) { st.resources.chatarra -= 2; st.moralAll(3); st.diplo.relacion -= 10; st.factionShift('custodios', 3); st.caminoShift('autoridad', 1); return 'La puerta aguantó y las armas hablaron primero. Se retiran con un herido y sin botín, pero el mensaje queda: este refugio no es una despensa. En el canal, esa noche, nadie emitió.'; } st.resources.comida -= 15; st.resources.agua -= 10; st.moralAll(-5); st.caminoShift('supervivencia', 1); return 'La puerta cede en la bisagra y saquean rápido, con práctica. Se van antes del alba. Lo único que dejaron fue una marca con su símbolo, para que se sepa quién pudo.'; } },
      { label: 'Pagar todo lo que piden', fx: st => { st.diplo.represalia_pendiente = false; st.resources.comida -= 18; st.resources.agua -= 12; st.resources.combustible -= 4; st.diplo.relacion += 10; st.moralAll(-3); return 'Entregan y se retiran. La relación mejora por la vía del terror bien administrado. El refugio come menos esta semana; el miedo, menos todavía.'; } },
      { label: 'Esconderse y dejar que saqueen', fx: st => { st.diplo.represalia_pendiente = false; st.resources.comida -= 10; st.resources.agua -= 6; st.moralAll(-4); st.factionShift('escépticos', 2); return 'Nadie abre la puerta interior. Fuera, las palancas hacen su trabajo con calma profesional. Cuando salen, se encuentra el cuaderno de trueques clavado en la verja, abierto por la página de nuestro nombre.'; } },
    ],
  },
  {
    id: 'diplo_alianza', title: 'Propuesta de alianza', icon: '\ud83e\udd1d', arc: true, arcTitle: 'Diplomacia por radio',
    text: 'Por la radio, con toda formalidad, proponen una alianza: intercambio preferente de recursos, aviso de peligros comunes y, si algún día uno cae, refugio para el otro. Lo firman con nombres y todo. Esperan respuesta para el próximo turno.',
    condition: st => st.diplo && st.diplo.conocido && !st.diplo.alianza && st.diplo.relacion >= 60 && st.rooms.radio && !st.rooms.radio.broken,
    apply: () => {},
    options: [
      { label: 'Aceptar la alianza', fx: st => { st.diplo.alianza = true; st.diplo.relacion += 15; st.moralAll(3); st.factionShift('renacentistas', 3); st.caminoShift('renacimiento', 2); return 'Dos refugios emiten ahora con el mismo sello de identificación. La gente apenas duerme esa noche, pero no de miedo: por primera vez en décadas, alguien está de nuestro lado.'; } },
      { label: 'Rechazar: cada refugio por su lado', fx: st => { st.diplo.relacion -= 10; st.factionShift('custodios', 2); st.caminoShift('aislamiento', 1); return 'Agradecen la franqueza y cierran el tema sin drama. El comercio seguirá, dicen, mientras convenga a ambos. En diplomacia, eso se llama frialdad; en el yermo, comunidad.'; } },
      { label: 'Exigir mejores condiciones', fx: st => { st.diplo.relacion -= 5; st.factionShift('supervivencialistas', 1); return 'Negocian duro y aceptan parte, pero la propuesta queda congelada hasta nueva señal. Oportunidades así no maduran: se marchitan.'; } },
    ],
  },
];

function aislarEnfermos(st) {
  const enfermos = st.survivors.filter(s2 => !s2.dead && !s2.exp && s2.conditions.length && !s2.cuarentena);
  enfermos.forEach(s2 => st.cuarentenar(s2));
  return enfermos.length;
}

function infectar(st, condId, max) {
  const sanos = st.survivors.filter(s2 => !s2.dead && !s2.exp && !s2.conditions.length);
  const elegidos = [];
  const n = Math.min(max, sanos.length);
  for (let i = 0; i < n; i++) {
    const s2 = sanos.splice(Math.floor(Math.random() * sanos.length), 1)[0];
    st.addCondition(s2, condId);
    elegidos.push(s2);
  }
  return elegidos;
}

export const PANDEMIC_EVENTS = [
  {
    id: 'brote_gripe', title: 'Brote en viviendas', icon: '\ud83e\udd27', arc: true, arcTitle: 'Sanidad del refugio',
    text: 'Toses secas que se arrastran por los pasillos desde hace dos d\u00edas. Ya son varios los que duermen mal y trabajan peor. En un refugio bajo tierra, el aire se comparte de m\u00e1s.',
    condition: st => st.day >= 8 && st.survivors.filter(s2 => !s2.dead).length >= 3,
    apply: st => { st.epidemiaCasos = infectar(st, 'resfriado', 2).length; },
    options: [
      { label: 'Aislar a los enfermos', fx: st => { const n = aislarEnfermos(st); st.tensionShift(2); st.moralAll(-1); return `${n || 'Los'} enfermos duermen a partir de ahora separados, con su vajilla marcada. Nadie protesta en voz alta, pero el refugio aprende qu\u00e9 es mirar a un compa\u00f1ero como a una amenaza.`; } },
      { label: 'Repartir jarabes', fx: st => { let curados = 0; for (const s2 of st.survivors) { if (s2.dead || !s2.conditions.length) continue; const c = s2.conditions.find(x => x.id === 'resfriado'); if (c && (st.resources.jarabe || 0) > 0) { st.resources.jarabe -= 1; s2.conditions = s2.conditions.filter(x => x !== c); curados += 1; } } st.factionShift('renacentistas', 1); return curados ? `${curados} catarros se cortan de ra\u00edz con el jarabe de sa\u00faco. La toser\u00eda de los pasillos baja un grado, y con ella, el miedo.` : 'El botiqu\u00edn no tiene jarabes. La orden queda apuntada en el Diario, por si el brote decide volver cuando s\u00ed haya.'; } },
      { label: 'No es m\u00e1s que un catarro', fx: st => { st.tensionShift(2); st.moralAll(-1); st.factionShift('esc\u00e9pticos', 1); return 'La vida sigue. Tambi\u00e9n la tos. En dos literas, alguien se tapa la boca con la manta y no dice lo que piensa: que el aire de este refugio no perdona.'; } },
    ],
  },
  {
    id: 'pandemia', title: 'Pandemia', icon: '\ud83e\ua7a8', arc: true, arcTitle: 'Sanidad del refugio',
    text: 'Lo que empez\u00f3 como toses ya tiene nombre. La fiebre corre de litera en litera, el comedor est\u00e1 a media plantilla y en el pasillo este ya no se oye otra cosa que respirar. El refugio entero sabe lo que viene si nadie lo para.',
    condition: st => st.day >= 15 && st.survivors.filter(s2 => !s2.dead && s2.conditions.length).length >= 3,
    apply: st => { infectar(st, 'fiebre', 2); st.moralAll(-2); },
    options: [
      { label: 'Cuarentena total del ala enferma', fx: st => { const n = aislarEnfermos(st); st.tensionShift(5); st.moralAll(-2); return `${n} personas quedan confinadas con turnos de entrega de agua en la puerta. La producci\u00f3n se resiente; el contagio, mucho m\u00e1s. Alguien escribe en una puerta: \u00abAqu\u00ed dentro tambi\u00e9n somos el refugio\u00bb.`; } },
      { label: 'Cura masiva con Jarabe Mejorado', fx: st => { let curados = 0; for (const s2 of st.survivors) { if (s2.dead || !s2.conditions.length) continue; const c = s2.conditions.find(x => CONDITIONS[x.id] && CONDITIONS[x.id].treat); if (c && (st.resources.jarabe_mejorado || 0) > 0) { st.resources.jarabe_mejorado -= 1; s2.conditions = s2.conditions.filter(x => x !== c); curados += 1; } } if (curados) { st.moralAll(3); st.factionShift('renacentistas', 2); return `${curados} enfermos vuelven a levantarse en dos d\u00edas. El Jarabe Mejorado pasa de receta a leyenda, y el Taller, de sala a fortaleza.`; } st.moralAll(-1); return 'No hay ni un frasco de Jarabe Mejorado en el almac\u00e9n. La decisi\u00f3n m\u00e1s sabia, hoy, no existe. Solo quedan las malas.'; } },
      { label: 'Dejar que siga su curso', fx: st => { st.tensionShift(3); st.moralAll(-3); st.factionShift('supervivencialistas', 1); return 'Sin cuarentena ni botiqu\u00edn, el refugio tira como puede. Los fuertes curan; los d\u00e9biles, ya se sabe. El n\u00famero de platos que se recogen cada noche empieza a no cuadrar.'; } },
    ],
  },
];

export const NEWCOMER_STORIES = ['Ha llegado sola desde la superficie', 'La radio la atrajo con las emisiones', 'La expulsaron de otro refugio', 'Caminó tres días por el yermo'];
