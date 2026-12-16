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
    energiaUse: 8, cropYield: [45, 65, 95], cropTime: 72,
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
    id: 'almacen', name: 'Almacén', icon: '📦', job: 'trabajar', buildable: true, powered: false, slots: [1, 2, 3],
    buildCost: { madera: 12, chatarra: 8 },
    storage: [100, 220, 400],
    upgradeCost: [{ madera: 14, chatarra: 10 }, { madera: 20, chatarra: 16 }],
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
{
      title: 'Colmena agresiva',
      text: 'Un tronco caído zumba entero. La colmena está activa y de muy mal humor.',
      options: [
        rollOption('Recolectar con cuidado', 0.7, { loot: { miel: [1, 2] }, text: 'Manos lentas, respiración contenida. Sales con un panal entero y solo tres picaduras.' }, { injury: 'herida_leve', text: 'Una guardiana te encuentra el punto débil del cuello. La colmena gana.' }),
        sureOption('Ahumarlas con brasas', { loot: { miel: [3, 4] }, moral: -1, text: 'Medio bosque entra en el humo y vosotros con la cosecha. Las abejas lo recordarán.' }),
        sureOption('Dejarla en paz', { text: 'Hay miel y hay deseos de vivir. Hoy eliges lo segundo.' }),
      ],
    },
    {
      title: 'Claro de caléndula y saúco',
      text: 'Un claro soleado repleto de flores medicinales. Un botiquín creciendo a pulso.',
      options: [
        sureOption('Recolectarlo todo', { loot: { calendula: [2, 3], sauco: [2, 3] }, text: 'Cargas hasta que la mochila cruje. El claro queda pelado, como afeitado.' }),
        sureOption('Recolectar y dejar la raíz', { loot: { calendula: [1, 2], sauco: [1, 2] }, moral: 2, text: 'Cortas solo las flores y dejas la raíz. Volverá a crecer. Alguien deberá venir.' }),
      ],
    },
    {
      title: 'Oso herido',
      text: 'Un oso viejo cojea entre los helechos. Una flecha rota le cuelga del costado. Está irritable y hambriento.',
      options: [
        rollOption('Atacarlo', 0.4, { loot: { carne: [3, 5] }, text: 'Acaba rápido y sin dolor. La montaña de carne es vuestra.' }, { injury: 'herida_grave', text: 'Un animal moribundo tiene nada que perder. Casi te lo demuestra.' }),
        sureOption('Dejar comida y rodear', { lootLoss: { comida: 1 }, text: 'Dejas un trozo de cecina y un buen rodeo. Cada uno con su hambre.' }),
        sureOption('Ahuyentarlo a gritos', { text: 'Hace ruido, hace (también) caca y se va cojeando. Nadie muere hoy por un oso.' }),
      ],
    },
    {
      title: 'Huellas de caballo frescas',
      text: 'Herraduras recientes en el barro. El animal pasó hace menos de un día, solo.',
      options: [
        rollOption('Seguir el rastro', 0.5, { horse: true, text: 'Al cabo de una hora lo encuentras atascado en un barranco, hambriento y casi domeñable. Un caballo más para el Establo.' }, { text: 'El rastro se pierde en una piedra de río. Alguien más llegó primero.' }),
        sureOption('Ignorarlas', { text: 'Un caballo es comida y trabajo. Hoy solo tienes hambre de volver.' }),
      ],
    },
    {
      title: 'Supervivientes hambrientos',
      text: 'Tres figuras demacradas os observan desde un matorral. No tienen armas. Ni fuerzas.',
      options: [
        sureOption('Dar comida y señalar la puerta', { lootLoss: { comida: 2 }, moral: 4, text: 'Comen de pie, sin creérselo. Les marcas el camino al refugio y rezas por que lleguen.' }),
        sureOption('Invitarlos al refugio', { lootLoss: { comida: 1 }, moral: 5, text: 'Marchan detrás de ti hasta la verja. Tendrán que ganarse su litera, pero llegarán vivos.' }),
        sureOption('Amenazarlos para que se alejen', { moral: -4, text: 'Alzan las manos y retroceden entre los árboles. Sus ojos se te quedan pegados toda la vuelta.' }),
      ],
    },
    {
      title: 'Campamento abandonado',
      text: 'Tiendas rotas, ceniza fría y cajas a medio abrir. Sus dueños se fueron con prisa o no se fueron.',
      options: [
        rollOption('Registrar todo', 0.8, { loot: { tela: [1, 2], vendaje: [0, 1] }, text: 'Mantas, un botiquín derramado y un diario que nadie querría leer.' }, { injury: 'herida_leve', text: 'Un cepo escondido bajo la lona muerde tu mano. El campamento cobra peaje.' }),
        sureOption('Dejarlo como está', { text: 'Demasiado tranquilo. Hay silencios que piden respeto.' }),
      ],
    },
    {
      title: 'Trampa oxidada',
      text: 'Un cepo enorme medio hundido en la hojarasca, con pelos y algo más en la mandíbula.',
      options: [
        rollOption('Desactivarla y llevarla', 0.7, { loot: { chatarra: [1, 2], carne: [0, 1] }, text: 'Resorte, placa y una presa que aún se sostiene. Buen día para el hierro.' }, { injury: 'herida_leve', text: 'El muelle cede antes que tus dedos. La trampa se lleva su parte.' }),
        sureOption('Rodearla', { text: 'Hay formas más fáciles de perder un pulgar.' }),
      ],
    },
    {
      title: 'Árbol hueco con provisiones',
      text: 'Un corte limpio en la corteza marca el agujero. Alguien escondió algo aquí dentro.',
      options: [
        rollOption('Meter la mano', 0.75, { loot: { comida: [1, 2], tela: [0, 1] }, text: 'Cecina envuelta en tela encerada. Escondite de cazador, herencia de cazador.' }, { text: 'Solo escarabajos y un nido de ratas. El árbol guardó mejor que su dueño.' }),
        sureOption('Dejarlo cerrado', { text: 'Podría ser un almacén de alguien vivo. Volver a vivir cuesta poco.' }),
      ],
    },
    {
      title: 'Cazador muerto',
      text: 'Un esqueleto con chaqueta de caza, sentado contra un pino. Su equipo sigue ahí. Él ya no lo necesita.',
      options: [
        sureOption('Registrar su equipo', { loot: { chatarra: [1, 2], carne: [1, 2] }, moral: -1, text: 'Cuchillo, lazos y carne seca. Le dejas las botas. No cabían de todos modos.' }),
        sureOption('Enterrarlo y quedarte un recuerdo', { loot: { chatarra: [0, 1] }, moral: 3, text: 'Cavas con el canto de la pala. Descansa en paz, compañero. El cuchillo te hará compañía.' }),
      ],
    },
    {
      title: 'Fuente de agua natural',
      text: 'Un manantial brota de la roca, claro y frío. El sonido lo delata desde lejos.',
      options: [
        sureOption('Llenar las cantimploras', { loot: { agua_sucia: [4, 8] }, text: 'Agua sin hervir, pero abundante. La Potabilizadora hará el resto.' }),
        rollOption('Buscar rastros alrededor', 0.5, { loot: { chatarra: [0, 1], comida: [0, 1] }, text: 'Los animales vienen aquí: encuentras una ballesta vieja y un frasco perdido.' }, { text: 'Solo huellas. Todos los caminos van a ninguna parte.' }),
      ],
    },
    {
      title: 'Niño perdido',
      text: 'Un niño sucio y mudo se agarra a la pierna de un árbol. Lleva días solo, a juzgar por el barro de sus rodillas.',
      options: [
        sureOption('Llevarlo al refugio', { lootLoss: { comida: 1 }, moral: 7, text: 'Come sin preguntar y se duerme a mitad de camino. En la puerta ya le han buscado sitio junto al fuego.' }),
        sureOption('Dejarle comida y marcar el camino', { lootLoss: { comida: 1 }, moral: 3, text: 'Le dejas cecina y rayas en la corteza hacia el este. Que los caminos le salgan mejores a él.' }),
        sureOption('Ignorarlo', { moral: -6, text: 'Marcháis sin mirar atrás. Nadie en el grupo dice nada. Todos piensan lo mismo.' }),
      ],
    },
    {
      title: 'Panal antiguo',
      text: 'Un panal vacío pero intacto cuelga de una raja baja. La miel cristalizada aguanta siglos.',
      options: [
        sureOption('Extraer la miel', { loot: { miel: [1, 2] }, text: 'La miel vieja sabe a almacén y a cera. Aún es miel. Nadie pregunta más.' }),
      ],
    },
    {
      title: 'Emboscada de saqueadores',
      text: 'Un silbido corta el aire. Figuras armadas cierran los dos lados del sendero.',
      options: [
        rollOption('Combatir', 0.35, { loot: { chatarra: [2, 4], combustible: [1, 2] }, text: 'Primero el grito, luego el canto del hierro. Los saqueadores aprenden que el bosque también muerde.' }, { injury: 'herida_grave', text: 'Eran cinco, no tres. Te vas con la ropa puesta y poco más.' }),
        rollOption('Negociar el peaje', 0.4, { lootLoss: { comida: 2 }, text: 'Sueltan el paso por comida. Los saqueadores también tienen gestión administrativa.' }, { injury: 'herida_leve', text: 'Negociar era tu plan. El suyo era robarte. Funcionó el suyo.' }),
        rollOption('Huir corriendo', 0.6, { text: 'Carreras entre helechos, maldecir en bajito. Llegas con el corazón en la boca y nada menos.' }, { injury: 'herida_leve', text: 'Una piedra te roza la cabeza al girar. El bosque aprieta.' }),
      ],
    },
    {
      title: 'Restos de un vehículo',
      text: 'Un turismo calcinado, comido por el óxido. Las puertas siguen colgando de un milagro mecánico.',
      options: [
        sureOption('Desmontar las chapas', { loot: { chatarra: [2, 4] }, text: 'Cincuenta años de óxido y aún hay metal bueno. La ciudad recicla a su manera.' }),
        rollOption('Registrar el interior', 0.5, { loot: { electronica: [0, 1], chatarra: [1, 2] }, text: 'Bajo el asiento: una radio de coche casi intacta. La electricidad de otros tiempos.' }, { injury: 'herida_leve', text: 'Un cristal templado se rompe como una trampa. La mano paga el peaje.' }),
      ],
    },
    {
      title: 'Fosa común',
      text: 'Montones de tierra en hilera, marcados con estacas. Cientos. Alguien tuvo aquí mucho trabajo.',
      options: [
        sureOption('Investigar las estacas', { moral: -5, text: 'Nombres, fechas, cifras. La plaga del año 91, dice alguien con letra temblorosa. La historia se entierra de pie.' }),
        sureOption('Respetar el lugar', { moral: 3, text: 'Quitáis la lluvia de las lápidas con la manga y seguís. No hay nada que robar aquí.' }),
      ],
    },
    {
      title: 'Cazador herido',
      text: 'Un cazador sangra contra un tronco, con la pierna abierta por una trampa. Te ha oído. Ya no puede huir.',
      options: [
        sureOption('Curarlo', { lootLoss: { vendaje: 1 }, moral: 5, text: 'Vendaje, agua y palabras. Antes de irse, te enseña en un mapa las trampas de tres valles.' }),
        sureOption('Robarle el equipo', { loot: { chatarra: [1, 2], comida: [1, 2] }, moral: -5, text: 'Rezas para que no te reconozca nadie. Él, por su parte, reza por otra cosa.' }),
        sureOption('Dejarlo a su suerte', { moral: -2, text: 'Los bosques están llenos de historias que terminan así. Hoy escribes una.' }),
      ],
    },
    {
      title: 'Tormenta repentina',
      text: 'El cielo se cierra en menos de un minuto. El viento tumba ramas como fósforos.',
      options: [
        sureOption('Buscar refugio y esperar', { text: 'Media hora metidos en un alcornoque hueco. La tormenta se aburre antes que vosotros.' }),
        rollOption('Seguir avanzando', 0.4, { loot: { madera: [2, 3] }, text: 'La tormenta derriba árboles delante de ti: madera fresca, sin esfuerzo. Toda nube trae esto también.' }, { injury: 'resfriado', text: 'Empapado hasta el alma. Esa noche toses como un perro viejo.' }),
      ],
    },
    {
      title: 'Señales de otro explorador',
      text: 'Marcas de cuchillo en la corteza, frescas: alguien quiere que alguien siga estas señas.',
      options: [
        rollOption('Seguir las marcas', 0.55, { loot: { chatarra: [0, 1], tela: [0, 1] }, text: 'Te llevan a un escondite con suministros y un reloj parado. El explorador no volvió por ellos.' }, { text: 'Las marcas se van adelgazando hasta nada. Alguien jugaba, o avisaba.' }),
        sureOption('Seguir tu camino', { text: 'Los mensajes de extraños han matado a gente más lista que tú.' }),
      ],
    },
    {
      title: 'Nido de aves agresivas',
      text: 'Un árbol nublado de aves negras. El nido está cargado de huevos y los pájaros lo saben.',
      options: [
        rollOption('Robar los huevos', 0.55, { loot: { huevos: [2, 3] }, text: 'Dos huevos y un par de picotazos. Balance razonable.' }, { injury: 'herida_leve', text: 'El nido se defiende con más valor que una guarnición. Retirada con honores y un ojo hinchado.' }),
        sureOption('Espantarlas con humo', { loot: { huevos: [1, 2] }, text: 'Humo verde, alboroto, huevos. Los pájaros lo achacarán al clima.' }),
        sureOption('Rodear el árbol', { text: 'Las aves gritan hasta que os perdéis de vista. Críticas gastronómicas, básicamente.' }),
      ],
    },
    {
      title: 'Árbol con marcas territoriales',
      text: 'Tres rayas rojas en la corteza, y más adelante, otras tres. Alguien delimita esto con ganas.',
      options: [
        sureOption('Leerlas con cuidado', { text: 'Rayas frescas, hacha de dos filos, un símbolo que no conoces. Un grupo organizado caza aquí. Buen saberlo, mal estarlo.' }),
        sureOption('Anotar y alejarse', { text: 'Anotas el símbolo en tu cuaderno. Mapas de lo que se mueve valen más que los de piedra.' }),
      ],
    },
    {
      title: 'Ciervo herido',
      text: 'Un ciervo con una flecha en el flaco respira de pie, sin huir. Ya no le quedan horas.',
      options: [
        sureOption('Acabarlo y quedarte la carne', { loot: { carne: [3, 5] }, text: 'Un movimiento limpio y se acabó el dolor. La carne es fresca y la muerte, digna. Casi.' }),
        sureOption('Dejarlo terminar solo', { moral: 1, text: 'Se acuesta entre los helechos y cierra los ojos. Tú te apartas en silencio.' }),
      ],
    },
    {
      title: 'Trampa de fosas',
      text: 'Una sombra rectangular entre la hojarasca. Ramas, hojas y dos metros de paciencia esperando piernas.',
      options: [
        rollOption('Forzar el paso por la orilla', 0.5, { loot: { chatarra: [0, 1] }, text: 'Bordes firmes, salto corto. En el fondo hay un esqueleto con botas. Las botas aún valen.' }, { injury: 'fractura', text: 'La hojarasca era cómplice: caes de cabeza. Alguien tendrá que ayudarte a caminar de vuelta.' }),
        sureOption('Rodear con cuidado', { text: 'Marcáis el borde con piedra para el que venga detrás. Hoy la prisa no manda.' }),
      ],
    },
    {
      title: 'Campamento de cazadores neutrales',
      text: 'Dos tiendas ordenadas y una olla humeando. Te ven antes de llegar, y no alzan armas.',
      options: [
        sureOption('Comerciar', { lootLoss: { comida: 1 }, loot: { calendula: [1, 2], sauco: [1, 2] }, text: 'Cambio justo: comida por medicina. Se despiden sin darte la espalda, que ya es confianza.' }),
        sureOption('Rodear el campamento', { text: 'Buenos modales, mala mañana. Cada uno a lo suyo.' }),
      ],
    },
    {
      title: 'Río pequeño con peces',
      text: 'Un río claro llena de sombras moviéndose contra la corriente. El agua canta demasiado para ser profunda.',
      options: [
        rollOption('Pescar con las manos', 0.65, { loot: { pescado: [2, 3] }, text: 'Cazas a la trucha a lo salvaje. Dos en el saco y el orgullo intacto.' }, { text: 'Las sombras se burlan de ti durante media hora. Los peces ganan hoy.' }),
        sureOption('Llenar toneles', { loot: { agua_sucia: [3, 6] }, text: 'Agua fría de río. La Potabilizadora dirá si era buena idea.' }),
      ],
    },
    {
      title: 'Cueva oculta',
      text: 'Detrás de un matorral, una boca negra respira aire frío. El suelo lleva pisadas viejas. Muy viejas.',
      options: [
        rollOption('Explorar con la linterna', 0.55, { loot: { chatarra: [2, 3], electronica: [0, 1] }, text: 'Refugio de saqueadores muertos: latas, cables y una radio de batería. La cueva entrega sin pelear.' }, { injury: 'herida_grave', text: 'El suelo se abre en un pozo ciego. Sales arrastrándote, con el brazo colgando de milagro.' }),
        sureOption('Marcarla y seguir', { text: 'Las cuevas no se mueven. Volverás mejor equipado, si el mundo te deja.' }),
      ],
    },
    {
      title: 'Cadáver colgado',
      text: 'Un cuerpo cuelga de un roble con un cartel al cuello: «ASÍ ACABAN LOS LADRONES». Lleva ahí semanas.',
      options: [
        sureOption('Cortarlo y registrar los bolsillos', { loot: { tela: [0, 1], chatarra: [0, 1] }, moral: -3, text: 'Bolsillos vacíos, casi. El cartel se queda colgando. El chasco, también.' }),
        sureOption('Tomar la advertencia y seguir', { text: 'Quien colgó esto quería que leyeras. Leído. Mensaje recibido.' }),
      ],
    },
    {
      title: 'Plantación silvestre antigua',
      text: 'Filas difíciles de notar entre la maleza: alguien cultivó aquí hace décadas y el bosque siguió el plan.',
      options: [
        sureOption('Recoger semillas', { loot: { semillas: [2, 4] }, text: 'Semillas duras como piedras y tan pacientes. En el Invernadero renacerán.' }),
        rollOption('Recolectar y cosechar', 0.6, { loot: { semillas: [1, 2], comida: [1, 2] }, text: 'Raíces comestibles y semillas para el futuro. La jardinería del apocalipsis.' }, { injury: 'intoxicacion', text: 'Una raíz que no era. La noche la pasas conociendo mejor tus rodillas.' }),
      ],
    },
    {
      title: 'Enjambre de insectos',
      text: 'Una nube de moscas negras avanza por el valle como una tormenta con alas. Va hacia ti.',
      options: [
        sureOption('Huir de la nube', { text: 'Media hora de sprint y autos. La nube sigue su negocio, tú el tuyo.' }),
        rollOption('Avanzar a través', 0.4, { loot: { miel: [0, 1] }, text: 'Muerde el polvo y sigue: al otro lado, un panal abandonado por la plaga.' }, { injury: 'herida_leve', text: 'Picaduras en todos los sitios donde hay piel. Y en alguno donde ya no había tanta.' }),
      ],
    },
    {
      title: 'Francotirador escondido',
      text: 'Un destello de cristal en la ladera. Alguien te ha estado mirando demasiado tiempo.',
      options: [
        rollOption('Detectarlo y rodearlo', 0.45, { loot: { chatarra: [1, 2], combustible: [0, 1] }, text: 'Encuentras el nido vacío: se fue, pero dejó el equipo pesado. Su pérdida, tu ventaja.' }, { injury: 'herida_grave', text: 'El disparo te alcanza antes que la idea de esconderte. Te arrastras fuera de su alcance.' }),
        sureOption('Retroceder en silencio', { text: 'Cuando el bosque te mira, hay que saber despedirse sin saludar.' }),
      ],
    },
    {
      title: 'Mochila colgada de un árbol',
      text: 'Una mochila balanceándose de una rama alta, fuera del alcance de cualquier animal con prisa.',
      options: [
        rollOption('Trepar a por ella', 0.7, { loot: { comida: [1, 2], tela: [0, 1] }, text: 'Cecina y una manta doblada. Alguien la escondió de los saqueadores; tú no cuentas.' }, { text: 'La rama cruje, la mochila se cae... a un zarzal imposible. La física tiene humor.' }),
        sureOption('Talar el árbol', { loot: { madera: [1, 2] }, moral: -1, text: 'Una hora de hacha y la mochila es tuya. El árbol no opinó. El bosque sí.' }),
      ],
    },
    {
      title: 'Zona de barro peligroso',
      text: 'Un barrizal entero entre tú y el camino. La corteza seca engaña: debajo, el barro come botas.',
      options: [
        sureOption('Rodear el barrizal', { text: 'Una hora de rodeo y unas botas enteras más. Comercio justo.' }),
        rollOption('Cruzar directo', 0.5, { loot: { pescado: [0, 1] }, text: 'Aguantas: en medio del barro, una trampa con peces olvidados. El barro cobra y paga.' }, { injury: 'herida_leve', text: 'Te hundes hasta la cintura. Sales como un cadáver removido y con el tobillo torcido.' }),
      ],
    },
    {
      title: 'Fuego lejano',
      text: 'Una columna de humo negro se alza al norte. Demasiado grande para una hoguera. Demasiado quieto para un incendio.',
      options: [
        rollOption('Investigar', 0.5, { loot: { chatarra: [1, 2], comida: [0, 1] }, text: 'Un puesto de vigilancia arde abandonado. Los saqueadores no comparten su basura con nadie.' }, { injury: 'herida_leve', text: 'No era abandonado. Una pedrada bien apuntada te alcanza al salir corriendo.' }),
        sureOption('Evitarlo', { text: 'Donde hay humo grande hay gente peor que el humo.' }),
      ],
    },
    {
      title: 'Animal raro',
      text: 'Un ciervo de dos cabezas bebe en el arroyo. Ambas cabezas parecen coordinadas, lo que es peor.',
      options: [
        sureOption('Observarlo en silencio', { text: 'Se va sin verte, elegante y imposible. El mundo todavía tiene ideas propias.' }),
        rollOption('Cazarlo', 0.5, { loot: { carne: [2, 4] }, text: 'La carne sabe rara, pero sabe. El hambre no es melindroso.' }, { injury: 'herida_leve', text: 'Dos cabezas, cuatro ojos, cero fallos. Te deja un moratón de recuerdo y se esfuma.' }),
      ],
    },
    {
      title: 'Refugio improvisado vacío',
      text: 'Un cobertizo de ramas y lona, bien hecho y bien abandonado. Todavía huele a gente.',
      options: [
        sureOption('Desmontarlo', { loot: { madera: [2, 4], tela: [0, 1] }, text: 'Buen trabajo de otro. Ahora es material. La materia no guarda rencores.' }),
        sureOption('Dejarlo para el próximo viajero', { moral: 2, text: 'Ajustas la lona para que tape mejor. Que sirva al que venga con más frío que tú.' }),
      ],
    },
    {
      title: 'Mensaje tallado en un árbol',
      text: 'Letras grandes en la corteza: «SIGUE EL AGUA. NO CONFÍES EN LAS TORRES». La firma es una estrella.',
      options: [
        sureOption('Leerlo con calma', { text: 'Alguien dejó su miedo escrito en corteza. Apuntas la estrella en tu cuaderno. Las advertencias valen por duplicado.' }),
        sureOption('Dejar tu propia señal', { moral: 1, text: 'Tallas una flecha junto al mensaje. Los muertos hablan; tú contestas por si acaso.' }),
      ],
    },
    {
      title: 'Lluvia de ceniza',
      text: 'Cae ceniza fina, gris, que quita el sonido al bosque. Algo arde lejos. Muy lejos. O no.',
      options: [
        sureOption('Buscar cobertura', { text: 'Horas bajo una lona esperando que el cielo termine de escupir. La ceniza lo cubre todo como una nieve sucia.' }),
        rollOption('Seguir avanzando', 0.55, { loot: { madera: [1, 2] }, text: 'Avanzas tapado: la tormenta de ceniza tapó el ruido de todo, incluido el tuyo.' }, { injury: 'resfriado', text: 'Respiras ceniza toda la tarde. Esa noche el pecho suena a papel mojado.' }),
      ],
    },
    {
      title: 'Grupo de niños salvajes',
      text: 'Cuatro pares de ojos te observan desde un castillo de ramas. Llevan palos afilados y muy poca ropa.',
      options: [
        rollOption('Intentar contactar', 0.5, { moral: 4, text: 'Con calma y algo de comida, bajan las lanzas. Viven en una cabaña con un adulto muy viejo. Historias para contar.' }, { text: 'Se desvanecen entre los árboles como humo. Los niños del bosque no negocian.' }),
        sureOption('Dejar comida a distancia', { lootLoss: { comida: 1 }, moral: 2, text: 'Dejas cecina en una piedra y te alejas. Un brazo sale de la maleza y la roba antes de que des diez pasos.' }),
        sureOption('Evitarlos', { text: 'Niños armados en manada: la peligrosidad no siempre tiene barba.' }),
      ],
    },
    {
      title: 'Trampa de lazo',
      text: 'Un chasquido, un tirón, y el suelo desaparece. Un lazo de acero te cuelga del tobillo, cabeza abajo.',
      options: [
        rollOption('Liberarte con el cuchillo', 0.75, { text: 'Corte, caída controlada, dignidad dañada pero intacta. Revisas el cielo por si alguien vio la escena.' }, { injury: 'herida_leve', text: 'El cuchillo resbala dos veces. Sales con la pierna sangrando y el orgullo por el suelo. Literalmente.' }),
      ],
    },
    {
      title: 'Colmena de avispas',
      text: 'Un nido de avispas del tamaño de un barril pende de un avellano. Las avispas vigilan con esa calma que da miedo.',
      options: [
        sureOption('Rodearlo sin hacer ruido', { text: 'Nadie muere. Las avispas ponen un asterisco en tu expediente.' }),
        rollOption('Saquear el nido', 0.3, { loot: { miel: [3, 4] }, text: 'Técnica del borracho: agarrar, correr, aguantar. El botín justifica el heroísmo.' }, { injury: 'herida_leve', text: 'Trescientas avispas y una opinión unánime sobre ti. Sales corriendo con el nido a medias y la cara irreconocible.' }),
      ],
    },
    {
      title: 'Restos de campamento militar',
      text: 'Tiendas de campaña podridas, cajas estampadas y un silencio con graduación. Aquí acampó un ejército que ya no existe.',
      options: [
        sureOption('Registrar las cajas', { loot: { chatarra: [1, 2], combustible: [1, 2], tela: [0, 1] }, text: 'Raciones gelatinosas, filtros y un bidón sellado. El ejército siempre viaja preparado. Para el pasado.' }),
        rollOption('Abrir el contenedor sellado', 0.55, { loot: { baterias: [0, 1], chatarra: [1, 2] }, text: 'Radios de campaña y baterías militares. Aún hay chispa en este cementerio.' }, { text: 'El contenedor está vacío, salvo por una carta que nadie reclamó. La lees. La guardas.' }),
      ],
    },
    {
      title: 'Persona atrapada bajo un árbol',
      text: 'Un anciano con la pierna sujeta bajo un tronco caído. Lleva horas gritando; ahora solo le quedan susurros.',
      options: [
        rollOption('Rescatarlo', 0.6, { moral: 6, text: 'Palanca, apalancamiento y dos nervios. El anciano llora de gratitud y te jura que hay un huerto abandonado al norte. Lo señala tan bien que apuntas.' }, { injury: 'herida_leve', text: 'El tronco cede de golpe y te aplasta el pie. Lo sacas, pero la gratitud no quita el dolor.' }),
        sureOption('Seguir tu camino', { moral: -5, text: 'Los gritos se convierten en silencio mientras te alejas. Ese silencio no lo quita nadie.' }),
      ],
    },
    {
      title: 'Zona de silencio total',
      text: 'No canta un pájaro. No zumba una mosca. El bosque entero aguanta la respiración contigo.',
      options: [
        rollOption('Avanzar en silencio', 0.5, { loot: { chatarra: [0, 1] }, text: 'Atraviesas el claro y encuentras un campamento saqueado y frío. El silencio era de duelo, no de emboscada.' }, { injury: 'herida_grave', text: 'No era duelo. Un cable trampa te cruza la pierna y algo enorme se mueve en la maleza. Corres la llamada a gritos.' }),
        sureOption('Rodear la zona', { text: 'Hay miedos baratos y miedos bien pagados. Este pagaría bien, pero hoy no.' }),
      ],
    },
    {
      title: 'Frutos silvestres',
      text: 'Arbustos cargados de bayas oscuras, brillantes, perfectas. Demasiado perfectas.',
      options: [
        rollOption('Comer algunos al momento', 0.6, { loot: { comida: [1, 2] }, text: 'Dulces, maduros, seguros. Comes hasta que te duele la panza y es un dolor bueno.' }, { injury: 'intoxicacion', text: 'La primera estaba buenísima. Las demás convirtieron el bosque en un carrusel.' }),
        sureOption('Recolectar para el refugio', { loot: { comida: [1, 2] }, text: 'Los frutos entran en el saco sin probarlos. En casa se decide quién tiene suerte.' }),
      ],
    },
    {
      title: 'Huellas enormes desconocidas',
      text: 'Huellas del tamaño de un escudo, hundidas en el barro fresco. Tres dedos. Sin saber de qué animal.',
      options: [
        rollOption('Seguirlas', 0.4, { loot: { carne: [1, 3] }, text: 'Al final del rastro, algo enorme y muerto: un jabalí de doscientos kilos con marcas de garras. Algo más grande comió primero. Tú comes después.' }, { injury: 'herida_leve', text: 'Un trueno entre los árboles te hace cambiar de opinión a mitad de rastro. Una rama te castiga por la prisa.' }),
        sureOption('Alejarse despacio', { text: 'Hay preguntas que la ciencia debería resolver con otros presentes.' }),
      ],
    },
    {
      title: 'Viejo escondite de armas',
      text: 'Una trampilla metálica bajo las raíces de un pino, marcada con un símbolo militar. El candado está oxícido.',
      options: [
        rollOption('Forzar el candado', 0.6, { loot: { chatarra: [2, 3], combustible: [0, 1] }, text: 'Dentro: piezas de arma despiezadas y un bidón de aceite. No hay escopeta, pero hay futuro taller.' }, { text: 'El candado cede... y la trampilla lo hace con él. Hueco vacío, salvo por un ratón indignado.' }),
        sureOption('Dejar el escondite', { text: 'Escondites viejos suelen tener dueños viejos. Y dueños con memoria.' }),
      ],
    },
    {
      title: 'Explorador rival',
      text: 'Otro explorador os observa desde la otra orilla del arroyo. Mochila cargada, cuchillo visible, calma profesional.',
      options: [
        sureOption('Negociar la zona', { lootLoss: { comida: 1 }, text: 'Intercambiáis información por cecina: él sabe del valle, tú de la carretera. Profesionales.' }),
        rollOption('Aliarse para el saqueo', 0.5, { loot: { chatarra: [1, 2], comida: [1, 2] }, text: 'Dos pares de ojos y un objetivo: un búnker olvidado. Reparto amistoso, casi.' }, { injury: 'herida_leve', text: 'A mitad del saqueo decide que el reparto justo es no repartir. Te vas con un corte y una lección.' }),
        rollOption('Combatir', 0.4, { loot: { chatarra: [2, 3] }, text: 'Tres intercambios y él queda en el barro. Recoges su mochila y su respeto.' }, { injury: 'herida_grave', text: 'Es rápido. Demasiado. Te dejas la mochila y algo de sangre en su orilla.' }),
      ],
    },
    {
      title: 'Árbol hueco con diario',
      text: 'Dentro del hueco, un cuaderno embreado. Decenas de páginas con letra apretada y dibujos del bosque.',
      options: [
        sureOption('Leerlo junto al fuego', { moral: 4, text: 'Una mujer documentó el bosque durante treinta años: plantas, peligros, rutas. La última página dice «me toca a mí descansar». Lo llevas contigo.' }),
        sureOption('Dejarlo donde está', { text: 'Los diarios son cartas a nadie. Que espere a su destinatario.' }),
      ],
    },
    {
      title: 'Claro con restos de ritual',
      text: 'Velas consumidas, círculos de piedras, huesos ordenados con demasiada intención. El aire aún huele a humo dulce.',
      options: [
        sureOption('Observar en silencio', { moral: -2, text: 'Anotas los símbolos. Alguien reza aquí a algo con nombres largos. Los Devotos sabrían decirte. O no.' }),
        sureOption('Revisar los restos', { loot: { chatarra: [0, 1], tela: [0, 1] }, moral: -3, text: 'Ceras, telas y una figura de madera que prefieres no mirar de frente. Te la llevas. No sabes por qué.' }),
      ],
    }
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
{
      title: 'Embarcadero podrido',
      text: 'Tablones blandos, pilares comidos y una barca volcada que aún respira astillas.',
      options: [
        sureOption('Recoger los tablones', { loot: { madera: [2, 4] }, text: 'Los que aún resisten la palma de la mano. El resto es historia del lago.' }),
        rollOption('Reparar la barca', 0.4, { loot: { madera: [1, 2], chatarra: [1, 2] }, text: 'Con cuerdas y paciencia, la barca vuelve a flotar... como tronco de despiece. Madera y metal para casa.' }, { text: 'La barca se deshace en tus manos como una galleta mojada. El lago se ríe burbujeando.' }),
      ],
    },
    {
      title: 'Cuerpo flotando',
      text: 'Un cadáver hinchado bota junto a los juncos, boca arriba, mirando el cielo que lo dejó caer.',
      options: [
        rollOption('Registrar el cuerpo', 0.7, { loot: { tela: [1, 2], comida: [0, 1] }, moral: -2, text: 'Manta encerada y una lata sin abrir. Su familia ya no viene a buscarlo.' }, { moral: -3, text: 'Solo agua dentro. Y recuerdos que preferirías no tener.' }),
        sureOption('Enterrarlo en la orilla', { moral: 4, text: 'Cavas hasta que los brazos arden. Nadie lo verá, pero tú sabrás dónde duerme.' }),
        sureOption('Seguir tu camino', { moral: -1, text: 'El lago tiene esa costumbre de devolver lo que se le confía. No es asunto tuyo. Todavía.' }),
      ],
    },
    {
      title: 'Red de pesca abandonada',
      text: 'Una red casi intacta, atascada en un poste. En los hilos, algo aún se mueve.',
      options: [
        sureOption('Recogerla con su pesca', { loot: { pescado: [1, 2], tela: [1, 2] }, text: 'Dos peces, mucha red y un cangrejo ofendido. Todo aprovechable menos el cangrejo, que negocia su libertad.' }),
        sureOption('Dejarla donde está', { text: 'Quizá su dueño vuelva. Quizá el lago la quiera para sí.' }),
      ],
    },
    {
      title: 'Pescadores hostiles',
      text: 'Tres hombres despiezan pescado junto a una hoguera. Os han visto y sus cuchillos lo saben.',
      options: [
        rollOption('Negociar paso y pesca', 0.5, { lootLoss: { comida: 1 }, loot: { pescado: [1, 2] }, text: 'Cambian parte de la pesca por comida y no preguntar nada. Los hombres de agua saben callar.' }, { injury: 'herida_leve', text: 'La negociación dura lo que tarda un remo en describir un arco. Retirada.' }),
        rollOption('Robarles la pesca', 0.35, { loot: { pescado: [2, 3] }, text: 'Sus cubos quedan más ligeros y vosotros más rápido. El pescado sabe a victoria.' }, { injury: 'herida_leve', text: 'Uno de esos cuchillos descama pescado desde hace veinte años. Ahora describe tu costado.' }),
        sureOption('Alejarse de la orilla', { text: 'Hay agua en otros sitios. Y menos cuchillos.' }),
      ],
    },
    {
      title: 'Agua más limpia',
      text: 'Esta ensenada brilla: el fondo se ve y el agua huele a nada. En el lago, eso es un milagro.',
      options: [
        sureOption('Llenar todos los toneles', { loot: { agua_sucia: [6, 10] }, text: 'Cargáis hasta rebosar. Menos filtrado, más agua. La Potabilizadora sonríe a su manera.' }),
      ],
    },
    {
      title: 'Restos de un barco',
      text: 'El casco oxidado de una barcaza asoma del agua como una ballena de hierro muerta.',
      options: [
        sureOption('Registrar la cubierta', { loot: { chatarra: [2, 3], comida: [0, 1] }, text: 'Latas, herramientas y una escotilla que se abre con piedad. Buen botín de agua salada.' }),
        rollOption('Bucear bajo la línea de flotación', 0.5, { loot: { chatarra: [2, 3], electronica: [0, 1] }, text: 'En la sala de máquinas, cables de cobre y una linterna de mano. El barco paga el peaje del tiempo.' }, { injury: 'resfriado', text: 'Sales tiritando con un tornillo de recuerdo. El frío del lago entra como un inquilino.' }),
      ],
    },
    {
      title: 'Animal acuático agresivo',
      text: 'Una ola con dientes cruza la ensenada hacia vosotros. No es un pez. Los peces no hacen eso.',
      options: [
        rollOption('Combatir con todo', 0.35, { loot: { carne: [2, 4] }, text: 'Arpón, grito y suerte: la bestia flota panza arriba. La carne dura días y las pesadillas, más.' }, { injury: 'herida_grave', text: 'Un mordisco te roba parte del hombro y casi la fe. Escapas sangrando por tres sitios.' }),
        rollOption('Huir a tierra', 0.7, { text: 'Corréis por el agua hasta la orilla. La bestia prefiere su elemento, como todos.' }, { injury: 'herida_leve', text: 'Un latigazo de cola te tumba en el fango. Sales con un costado morado.' }),
      ],
    },
    {
      title: 'Persona ahogándose',
      text: 'Un chapoteo desesperado a lo lejos: brazos que piden auxilio sin voz. La corriente lo arrastra hacia el centro.',
      options: [
        rollOption('Rescatarlo', 0.55, { moral: 7, text: 'Cuerda, nado y fe. El ahogado tose media ensenada y jura que hay un almacén al oeste. Habla sin parar. Vives.' }, { injury: 'herida_leve', text: 'Lo sacas, pero casi os ahogáis juntos. La gratitud empieza cuando uno deja de toser agua.' }),
        sureOption('No intervenir', { moral: -6, text: 'El lago se lo queda. Los gritos se apagan como una radio mal sintonizada. La vuelta es muy silenciosa.' }),
      ],
    },
    {
      title: 'Islote',
      text: 'Un islote gris espera a cien metros, con un árbol torcido y algo que brilla entre las piedras.',
      options: [
        rollOption('Nadar hasta él', 0.6, { loot: { comida: [1, 2], chatarra: [0, 1] }, text: 'Una caja de herramientas varada y un nido con huevos. El islote cobra en frío pero paga bien.' }, { injury: 'herida_leve', text: 'Una corriente secundaria te arrastra doscientos metros. Llegas a la orilla con menos dignidad que nadando.' }),
        sureOption('Dejarlo en el horizonte', { text: 'Cien metros de agua fría cuestan más de lo que brilla esa cosa.' }),
      ],
    },
    {
      title: 'Niebla extraña',
      text: 'La niebla llega de golpe, espesa y tibia, aunque el resto del lago esté helado. Huele a río abajo.',
      options: [
        rollOption('Investigar la neblina', 0.45, { loot: { pescado: [1, 2] }, text: 'Dentro de la niebla, peces desorientados se dejan coger a mano. El fenómeno regala la cena.' }, { injury: 'herida_leve', text: 'Chozas contra rocas, gritos contra silencio. Sales de la niebla con la frente abierta y menos brújula.' }),
        sureOption('Alejarse sin dudar', { text: 'Hay nieblas que son solo agua y hay nieblas que son otra cosa. Esta no huele a agua.' }),
      ],
    },
    {
      title: 'Equipo de pesca viejo',
      text: 'Cañas, carretes y un cepo de madera bajo un cobertizo derrumbado. Nadie ha pescado aquí en años.',
      options: [
        sureOption('Recoger lo útil', { loot: { pescado: [1, 2], chatarra: [0, 1] }, text: 'Una caña buena, anzuelos y un sedal que aún estira. La pesca del futuro, heredada.' }),
        sureOption('Dejarlo intacto', { text: 'El cobertizo se lo merece. Sus arañas también.' }),
      ],
    },
    {
      title: 'Fuego en la orilla contraria',
      text: 'Al otro lado del lago, una hoguera grande arde sin nadie a la vista. Nadie deja fuego solo.',
      options: [
        rollOption('Investigar rodeando la orilla', 0.5, { loot: { chatarra: [1, 2], comida: [0, 1] }, text: 'Un campamento que se marcha de prisa: cajas tibias y huellas hacia el norte. Su prisa, tu cena.' }, { text: 'Cuando llegas, solo quedan cenizas ordenadas. Alguien quema algo para que lo vean. Mensaje, no cena.' }),
        sureOption('Evitarlo por completo', { text: 'Los fuegos sin dueño son cartas que no quieres abrir.' }),
      ],
    },
    {
      title: 'Lluvia fuerte',
      text: 'El cielo se abre de golpe y el lago hierve de gotas. Agua gratuita cayendo del cielo, lo que casi es un chiste.',
      options: [
        sureOption('Llenar toneles con la lluvia', { loot: { agua_sucia: [5, 9] }, text: 'Todo boca arriba y manos ocupadas. La lluvia trabaja mientras vosotros la recogéis.' }),
        sureOption('Buscar refugio y esperar', { text: 'Media hora bajo un saliente de roca, viendo llover sobre el fin del mundo.' }),
      ],
    },
    {
      title: 'Trampa de pesca artesanal',
      text: 'Un nasa de mimbre sumergida, bien colocada y bien cebo. Su dueño tiene oficio.',
      options: [
        sureOption('Vaciarla', { loot: { pescado: [2, 3] }, moral: -1, text: 'Tres peces gordos. La NASA queda vacía y alguien, en algún sitio, maldecirá al lago esta noche.' }),
        sureOption('Reiniciarla y marcarla', { moral: 3, text: 'La cebo de nuevo y dejas una marca en un poste: pesca compartida. A veces el lago trata bien a los que lo tratan bien.' }),
      ],
    },
    {
      title: 'Cadáver enredado en la vegetación',
      text: 'Entre juncos, un cuerpo envuelto en raíces. El lago lo guardó fresco durante mucho tiempo.',
      options: [
        rollOption('Registrar el cuerpo', 0.7, { loot: { tela: [1, 2], chatarra: [0, 1] }, moral: -2, text: 'Una chaqueta impermeable y una navaja. El lago solo pide silencio a cambio.' }, { moral: -3, text: 'La ropa se deshace en tus manos. Del hombre, mejor no hablar.' }),
        sureOption('Cortar las raíces y enterrarlo', { moral: 4, text: 'Media hora de cuchillo y una tumba de prisa. El lago tendría que aprender de vosotros.' }),
      ],
    },
    {
      title: 'Zona de juncos densos',
      text: 'Una espesura de juncos de tres metros. Se oyen aves, algo grande y tu propio pulso.',
      options: [
        rollOption('Avanzar sigiloso', 0.5, { loot: { pescado: [1, 2], huevos: [0, 1] }, text: 'Nidos de aves acuáticas y peces atrapados en pozas. Los juncos son un mercado con poca luz.' }, { injury: 'herida_leve', text: 'Una nave enemiga alza el vuelo entre los juncos: alas, pico y mala leche. Saliste con un arañazo récord.' }),
        sureOption('Rodear los juncos', { text: 'Los juncos esconden tanto botín como sorpresas. Hoy ni una cosa ni la otra.' }),
      ],
    },
    {
      title: 'Restos de un avión en el agua',
      text: 'Un ala oxidada asoma del agua a lo lejos, con el número de vuelo todavía legible.',
      options: [
        sureOption('Registrar la orilla cercana', { loot: { chatarra: [1, 2] }, text: 'Maletas reventadas y un asiento que nadó hasta la orilla. El metal sigue siendo metal.' }),
        rollOption('Bucear hasta el fuselaje', 0.5, { loot: { electronica: [0, 1], chatarra: [2, 3] }, text: 'Cabina de mando a medio despiezar: radios y cables de cobre. Los muertos ya no viajan con nada.' }, { injury: 'resfriado', text: 'El agua fría del fondo te muerde los pulmones. Sales con un cable y tos que no soltarás pronto.' }),
      ],
    },
    {
      title: 'Grupo lavando ropa',
      text: 'Cuatro mujeres restregaban ropa en la orilla y ríen de algo. Se callan al veros. Todos os miráis.',
      options: [
        rollOption('Saludar de lejos', 0.6, { text: 'Uno de ellas te grita que los saqueadores patrullan el puente al atardecer. Información de primera calidad, sin coste.' }, { text: 'Recogen la ropa y desaparecen entre los juncos. El lago es de quien no pregunta.' }),
        sureOption('Seguir tu camino', { text: 'Cada uno con su colada. El lago es ancho y hay prisa.' }),
      ],
    },
    {
      title: 'Agua contaminada visible',
      text: 'Una mancha iridiscente cubre la ensenada. El agua tiene colores que el agua no debería tener.',
      options: [
        rollOption('Recogerla igualmente', 0.5, { loot: { agua_sucia: [4, 8] }, text: 'La Potabilizadora filtrará lo filtrable. A veces el veneno solo es agua con mal carácter.' }, { injury: 'intoxicacion', text: 'Una gota en la comisura de la boca bastó. La tarde se vuelve larga y el suelo, cercano.' }),
        sureOption('Dejarla donde está', { text: 'Esa agua pide que la dejes quieta. Pedidos así, se atienden.' }),
      ],
    },
    {
      title: 'Puente roto',
      text: 'El puente viejo caído a medias: una viga de acero une ambas orillas, sobre el agua marrón.',
      options: [
        rollOption('Cruzar por la viga', 0.6, { text: 'Brazos de equilibrista, pasos cortos, palabras que no se repiten. Al otro lado, la ruta está libre.' }, { injury: 'herida_grave', text: 'La viga cruje a mitad del paso. Cajas al agua; te salváis de milagro y con el brazo mal puesto.' }),
        sureOption('Buscar un vado', { text: 'Dos horas de rodeo por aguas poco profundas. Aburrido, húmedo, sano.' }),
      ],
    },
    {
      title: 'Pescador solitario',
      text: 'Un hombre mayor lanza su caña desde una roca. Lleva ahí horas y apenas mira el agua.',
      options: [
        sureOption('Comerciar por su pesca', { lootLoss: { comida: 1 }, loot: { pescado: [2, 3] }, text: 'Cambia truchas por cecina y una charla que valía más. Los solitarios cobran en conversación.' }),
        rollOption('Preguntar por la zona', 0.6, { text: 'Habla de un depósito militar hundido y de un campamento saqueador al este. Apuntas con atención.' }, { text: 'No contesta. Su caña no tiene anzuelo: solo quería estar solo. Entendido.' }),
      ],
    },
    {
      title: 'Nido de aves acuáticas',
      text: 'Un nido enorme de juncos flota entre los carrizos, cargado de huevos grandes y azulados.',
      options: [
        sureOption('Robar los huevos', { loot: { huevos: [2, 3] }, moral: -1, text: 'Los huevos caben en las manos como promesas. La madre ave grita algo que suena muy humano.' }),
        sureOption('Dejar el nido tranquilo', { text: 'El lago tiene suficientes huérfanos. Estos quedan con madre.' }),
      ],
    },
    {
      title: 'Corriente fuerte',
      text: 'El desagüe del lago traga agua con furia entre las rocas. El ruido no invita a baños.',
      options: [
        rollOption('Cruzar con cuerda', 0.6, { text: 'Cuerda atada a un pino, nudo probado, paso a paso. Al otro lado, te permites respirar con teatralidad.' }, { injury: 'herida_leve', text: 'La corriente te roza la piedra y te deja un costado morado. La cuerda aguanta; tú, a medias.' }),
        sureOption('Dar la vuelta', { text: 'Un río no es un enemigo: es un aviso.' }),
      ],
    },
    {
      title: 'Caja flotante',
      text: 'Una caja metálica botando junto a los carrizos, cerrada con un candado que la rueda no ha podido matar.',
      options: [
        rollOption('Engancharla con la caña', 0.65, { loot: { comida: [1, 2], chatarra: [1, 2], baterias: [0, 1] }, text: 'Dentro: latas, herramientas y dos baterías aún cargadas. El lago manda paquetes, casi nunca a quien espera.' }, { text: 'La caja se hunde al tocarla, escupiendo burbujas de adiós. Alguien la quiso mucho. Y no supo esconderla.' }),
        sureOption('Dejarla botar', { text: 'Los regalos del lago cobran intereses. Hoy no pagas ninguno.' }),
      ],
    },
    {
      title: 'Huellas de un grupo grande',
      text: 'Una pista de barro pisoteado: al menos veinte personas, con carros, hacia el oeste.',
      options: [
        rollOption('Seguirlas a distancia', 0.4, { loot: { chatarra: [1, 2], comida: [0, 1] }, text: 'Un carro perdido en el fango, con cajas a medio vaciar. El grupo no volvió por él. O sí. Y eso es peor.' }, { injury: 'herida_leve', text: 'Una retaguardia de dos hombres te descubre y te cobra el peaje a golpes. Que quede claro: veinte personas son muchas.' }),
        sureOption('Evitar la pista', { text: 'Veinte personas con carros no están de picnic. Tú tampoco.' }),
      ],
    },
    {
      title: 'Vieja estación de bombeo',
      text: 'Un edificio de ladrillo con tuberías gordas y un cartel oxidado: «DEPÓSITO MUNICIPAL 7».',
      options: [
        rollOption('Registrar el interior', 0.6, { loot: { chatarra: [2, 3], electronica: [0, 1] }, text: 'Bombas despiezadas, cobre por todas partes y un cuadro eléctrico con sorpresas. La ciudad regala su despiece.' }, { text: 'Vacío, salvo por tuberías y ratas gordas. El cobre se fue hace años. Las ratas no.' }),
        sureOption('Chalear solo las tuberías', { loot: { chatarra: [1, 2] }, text: 'Tramos de tubería de cobre que pesan oro. El edificio tiene techo para llorar.' }),
      ],
    },
    {
      title: 'Persona pescando con un arma a mano',
      text: 'Un hombre pesca con la caña en una mano y una escopeta en la otra. No te ve. Aún.',
      options: [
        rollOption('Saludar con las manos arriba', 0.55, { loot: { pescado: [1, 2] }, text: 'Baja el arma a medias y comparte truchas por no cruzar palabras. Desconfianza mutua, cena compartida.' }, { injury: 'herida_leve', text: 'Se sobresalta, dispara al aire (por suerte) y desaparece. Tu brazo recoge la metralla que sobró.' }),
        sureOption('Rodear la orilla', { text: 'Un hombre con dos armas y cero conversación es una orilla que pide rodeo.' }),
      ],
    },
    {
      title: 'Barro y juncos',
      text: 'Una laguna somera de fango: el fondo está lleno de vida y la superficie, de silencio.',
      options: [
        rollOption('Registrar el fango', 0.55, { loot: { pescado: [1, 2], huevos: [1, 2] }, text: 'Peces atascados en pozas y nidos abandonados. El barro es un almacén con mal olor.' }, { text: 'Media hora chapoteando para pescar dos renacuajos ofendidos. Hoy el barro gana.' }),
        sureOption('Usarlo solo como escondite', { text: 'Te embadurras hasta pasar por tronco. Nadie te busca. Nadie te encuentra. Técnica probada.' }),
      ],
    },
    {
      title: 'Reflejo extraño bajo el agua',
      text: 'A tus pies, algo metálico brilla a tres metros de profundidad, demasiado perfecto para ser un naufragio.',
      options: [
        rollOption('Bucear hasta el reflejo', 0.4, { loot: { chatarra: [2, 3], electronica: [0, 1] }, text: 'Un cofre de herramientas atado a un poste. Alguien lo hundió a propósito. Los secretos pesan más que el agua.' }, { injury: 'resfriado', text: 'Tres inmersiones y nada, salvo un frío que se instala en el pecho para quedarse.' }),
        sureOption('Ignorar el reflejo', { text: 'El lago enseña lo que quiere. Lo demás lo enseña el fondo.' }),
      ],
    },
    {
      title: 'Campamento abandonado reciente',
      text: 'Brasas tibias, mantas a medio doblar y un botiquín abierto. Se fueron hace menos de un día. Con prisa o sin ella.',
      options: [
        sureOption('Registrar todo', { loot: { comida: [1, 2], tela: [1, 2], vendaje: [0, 1] }, text: 'Comida, telas y un vendaje sin abrir. El botiquín abierto dice que alguien lo necesitó más que tú. No suficiente.' }),
        sureOption('Dejarlo intacto', { text: 'Demasiado reciente. Quien vuelve siempre deja vigilancia.' }),
      ],
    },
    {
      title: 'Tormenta eléctrica',
      text: 'Un relámpago parte el cielo sobre el lago. El trueno llega justo cuando el agua se pone blanca.',
      options: [
        sureOption('Alejarse del agua', { text: 'Cien metros tierra adentro, a lo agachado. El lago se dedica a ser un pararrayos muy grande.' }),
        rollOption('Correr hacia el refugio de rocas', 0.6, { text: 'Llegáis empapados a una cueva poco profunda. El espectáculo eléctrico vale la tos posterior.' }, { injury: 'herida_leve', text: 'Un relámpago cercano te tumba con el zumbido en los oídos. La vida sigue, pero pitará un tiempo.' }),
      ],
    },
    {
      title: 'Niño jugando junto al agua',
      text: 'Un niño construye torres de piedras en la orilla, solo, a kilómetros de cualquier sitio. No te oye llegar.',
      options: [
        sureOption('Llevarlo al refugio', { lootLoss: { comida: 1 }, moral: 7, text: 'Se agarra a tu mochila y no suelta hasta la verja. En el comedor ya le han servido un plato. Dos veces.' }),
        sureOption('Buscar a sus padres por la zona', { lootLoss: { comida: 1 }, moral: 3, text: 'A doscientos metros, un campamento de familias los recibe con lágrimas y desconfianza a partes iguales.' }),
        sureOption('Alejarse sin ser visto', { moral: -5, text: 'Se queda jugando en la orilla del fin del mundo. Torres de piedras. No miras atrás. Mientes al decirlo.' }),
      ],
    },
    {
      title: 'Señal de «agua potable» falsa',
      text: 'Un cartel pintado a mano: «AGUA POTABLE, 200 M». Debajo, alguien ha raspado otra palabra que ya no se lee.',
      options: [
        sureOption('Examinar el cartel con cuidado', { text: 'Raspias la pintura: decía «MENTIRA». Alguien quiso avisar a los siguientes. El depósito cercano rebosa de un agua oscura y segura.' }),
        rollOption('Beber del depósito', 0.3, { loot: { agua_sucia: [3, 6] }, text: 'El agua huele mal pero tú hueles peor. Cargas y corras.' }, { injury: 'intoxicacion', text: 'El primer sorbo decide tu tarde: el suelo y tú empiezáis una relación cercana.' }),
      ],
    },
    {
      title: 'Restos de un muelle militar',
      text: 'Un muelle de hormigón con barracones hundidos y cajas estampadas medio sumergidas.',
      options: [
        sureOption('Registrar las cajas', { loot: { chatarra: [2, 3], combustible: [0, 1] }, text: 'Bidones sellados y herraduras de nevera militar. El ejército no acabó aquí; solo se fue tarde.' }),
        rollOption('Buscar el almacén hundido', 0.45, { loot: { chatarra: [2, 3], baterias: [0, 1] }, text: 'Bajo el agua, un aljibe con baterías militares y piezas de radio. El fondo del lago guarda la logística de otros.' }, { injury: 'herida_leve', text: 'Una viga sumergida te abre la ceja. Sales con sangre en el agua y nada en las manos.' }),
      ],
    },
    {
      title: 'Animales bebiendo',
      text: 'Una familia de jabalíes bebe en la orilla, distraída. El viento sopla a tu favor.',
      options: [
        rollOption('Cazar al descuido', 0.55, { loot: { carne: [2, 4] }, text: 'Uno menos en la manada, días de carne en el saco. Los demás huyen enseñando los colmillos.' }, { text: 'La manada se dispersa antes de que apuntes. El viento cambió de bando.' }),
        sureOption('Observar y anotar', { text: 'Beben tranquilas: aquí hay agua y hay paz. Un buen sitio para volver cuando el refugio tenga hambre.' }),
      ],
    },
    {
      title: 'Eco de gritos lejanos',
      text: 'Gritos que vienen de la otra orilla: voces humanas, tono de pelea. El eco los trae limpios y sin detalles.',
      options: [
        rollOption('Investigar rodeando la orilla', 0.4, { loot: { chatarra: [0, 1], comida: [0, 1] }, text: 'Llegas tarde: un campamento revuelto y una caja olvidada. Los gritos ya no suenan. Ni volverán.' }, { text: 'Rodeas media hora para llegar a nadie. Los gritos se apagaron antes que tus pasos. El lago no cuenta el final.' }),
        sureOption('Alejarte del ruido', { text: 'Los gritos de otros no son tus problemas. Hasta que lo son. Hoy no.' }),
      ],
    },
    {
      title: 'Canoa escondida',
      text: 'Bajo una lona impermeable, una canoa en buen estado. Alguien la guardó aquí con cuidado y con intención.',
      options: [
        sureOption('Despedazarla para leña', { loot: { madera: [2, 4] }, moral: -1, text: 'Buen trabajo de otro. Ahora es material. La materia no guarda rencores.' }),
        sureOption('Dejarla como está', { moral: 2, text: 'Recolocas la lona con más cuidado del que tenías. Que flote cuando su dueño vuelva. O cuando tú lo necesites.' }),
      ],
    },
    {
      title: 'Aguas termales improvisadas',
      text: 'Un manantial caliente burbujea entre piedras, formando una poza de vapor. Un spa del apocalipsis.',
      options: [
        sureOption('Bañarse un rato', { moral: 5, text: 'Veinte minutos de agua caliente y huesos que recuerdan otra vida. Sales nuevo, casi humano, totalmente tibio.' }),
        rollOption('Beber del manantial', 0.4, { loot: { agua_sucia: [3, 6] }, text: 'Minerales y calor: el agua rara pero abundante. La Potabilizadora dará fe de ello.' }, { injury: 'intoxicacion', text: 'Demasiados minerales para un solo cuerpo. La poza te despide con un calambre memorable.' }),
      ],
    }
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
{
      title: 'Supermercado con saqueadores',
      text: 'Un súper intacto por fuera, bullicioso por dentro: una banda carga carros entre estanterías en pie.',
      options: [
        rollOption('Observar desde una azotea', 0.6, { text: 'Anotas turnos, salidas y la ubicación del almacén trasero. Los saqueadores tienen horarios. Todo el mundo los tiene.' }, { text: 'Un vidrio refleja tu cara. Te fundes con la azotea antes de que signifique algo.' }),
        rollOption('Asaltar el almacén trasero', 0.3, { loot: { comida: [3, 5], combustible: [1, 2] }, text: 'Golpe en la puerta de carga, dos minutos de violencia y una fuga con carros. La logística del caos.' }, { injury: 'herida_grave', text: 'La banda responde coordinada y con ganas. Sales por el desagüe con la camisa hecha jirones.' }),
        rollOption('Robar carros exteriores', 0.55, { loot: { comida: [1, 2] }, text: 'Dos carros olvidados junto al aparcamiento. Los saqueadores también despistan.' }, { injury: 'herida_leve', text: 'Un centinela aburrido hace bien su trabajo por primera vez. Escapas con un pelotazo en la espalda.' }),
      ],
    },
    {
      title: 'Generador en un sótano',
      text: 'Bajo el edificio, un generador industrial duerme bajo una lona. El depósito aún suena a líquido.',
      options: [
        sureOption('Drenar el combustible', { loot: { combustible: [2, 4] }, text: 'Manguera, gravedad y paciencia. El generador se queda seco; tú, contento.' }),
        sureOption('Despiezarlo', { loot: { chatarra: [2, 3], electronica: [0, 1] }, text: 'Cobre, alternador y un arrancador que pesa como un niño. Metal de calidad para el Taller.' }),
      ],
    },
    {
      title: 'Tienda de ropa',
      text: 'Maniquíes despeinados miran un comercio donde el tiempo detuvo las rebajas. Las telas aguantan mejor que la gente.',
      options: [
        sureOption('Cargar telas', { loot: { tela: [3, 5] }, text: 'Bolt tras bolt. Vendajes, ropa, mantas: la tienda entera es un botiquín disfrazado.' }),
        sureOption('Buscar en la trastienda', { loot: { tela: [1, 2], comida: [0, 1] }, text: 'El encargado dormía (durmió) en la trastienda. Deja una manta, una lata y poco más.' }),
      ],
    },
    {
      title: 'Maniquí con mochila',
      text: 'Un maniquí de escaparate lleva una mochila real bien puesta. Alguien tiene un humor muy particular.',
      options: [
        rollOption('Quitarle la mochila', 0.75, { loot: { comida: [1, 2], vendaje: [0, 1] }, text: 'Comida y un vendaje. El maniquí te sigue mirando con esa alegría de plástico. Un buen señor.' }, { text: 'La mochila está pegada, atada y cosida al maniquí. Alguien quiso que durara. Respetas la instalación.' }),
      ],
    },
    {
      title: 'Escuela abandonada',
      text: 'Pupitres en fila, pizarra con una lección a medio borrar y papeles de deberes que nunca se corrigieron.',
      options: [
        sureOption('Registrar las aulas', { loot: { madera: [1, 2], chatarra: [1, 2] }, text: 'Sillas, estanterías y un retroproyector. La educación se despieza bien.' }),
        rollOption('Buscar en la biblioteca', 0.55, { moral: 4, text: 'Encuentras libros de oficios, un atlas y un cuento infantil con dedicatoria. Los llevas todos. Sobre todo el último.' }, { text: 'La biblioteca ardió hace años. Solo quedan lomos chamuscados y una palabra quemada en la mesa: «recuerda».' }),
      ],
    },
    {
      title: 'Taller mecánico',
      text: 'Herramientas colgadas de su sitio, como si el mecánico saliera un momento. Hace treinta años.',
      options: [
        sureOption('Registrar las herramientas', { loot: { chatarra: [3, 5], combustible: [0, 1] }, text: 'Llaves, gatos hidráulicos y un bidón de dos tiempos. El Taller de casa dará gracias.' }),
        sureOption('Revisar el foso de reparación', { loot: { chatarra: [1, 2], electronica: [0, 1] }, text: 'Bajo un coche sin ruedas, un cuadro eléctrico y un radioviejo. Los talleres nunca están vacíos del todo.' }),
      ],
    },
    {
      title: 'Apartamento cerrado',
      text: 'Puerta blindada, cerradura blindada, silencio no blindado. Algo hay detrás, o alguien lo hubo.',
      options: [
        rollOption('Forzar la puerta', 0.6, { loot: { comida: [1, 2], tela: [1, 2], chatarra: [0, 1] }, text: 'Alimentos envasados, ropa de invierno y fotos de una vida que terminó con la puerta cerrada.' }, { injury: 'herida_leve', text: 'El pisapapeles casero (un ladrillo sobre la puerta) funciona. Tu pie lo confirma.' }),
        sureOption('Llamar antes de forzar', { text: 'Llamas tres veces. En la tercera, algo se mueve dentro y decide no responder. Respeto mutuo.' }),
      ],
    },
    {
      title: 'Señal de radio débil',
      text: 'Tu radio capta un patrón regular bajo la estática. No es música. Es un ritmo, repetido.',
      options: [
        rollOption('Triangular la fuente', 0.5, { loot: { electronica: [0, 1], baterias: [0, 1] }, text: 'Un repetidor casero sobre un edificio, alimentado por paneles robados. Alguien retransmite para alguien. Coges componentes de repuesto.' }, { text: 'La señal muere al atardecer, como cada día. Apuntas la dirección. Los misterios también se guardan.' }),
        sureOption('Anotar la frecuencia', { text: 'La frecuencia queda anotada. En casa, con la Radio a tope, se decidirá qué hay detrás.' }),
      ],
    },
    {
      title: 'Perro asilvestrado',
      text: 'Un perro de talla seria te vigila desde una esquina. Costillas visibles, dientes también.',
      options: [
        rollOption('Ofrecerle comida', 0.35, { moral: 5, text: 'Come de tu mano al cuarto intento y decide seguirte hasta la puerta del refugio. La ciudad da ganado, de vez en cuando.' }, { injury: 'herida_leve', text: 'Confía, se acerca, y en el último momento cambia de idea con los dientes por delante. Comprensible.' }),
        sureOption('Espantarlo', { text: 'Un grito y una piedra: el perro entiende la gramática urbana y desaparece.' }),
        rollOption('Matarlo para la olla', 0.6, { loot: { carne: [1, 2] }, moral: -3, text: 'Rápido y sin ceremonias. La carne es carne. La mirada, esa te la llevas puesta.' }, { injury: 'herida_leve', text: 'El perro lleva años ganándose la vida en esta ciudad. No piensa perderla contigo. Te deja una mordida de recuerdo.' }),
      ],
    },
    {
      title: 'Cadáver reciente',
      text: 'Un cuerpo aún tibio en medio de la acera. Le quitaron las botas; el resto llegó antes que los cuervos.',
      options: [
        sureOption('Registrar los bolsillos', { loot: { chatarra: [1, 2], comida: [0, 1] }, moral: -1, text: 'Una lata, un mechero y un billete de metro. El metro no funciona. La lata sí.' }),
        sureOption('Cubrirlo con un cartón', { moral: 2, text: 'Alguien debería hacer algo. Hoy ese alguien eres tú, con un cartón y dos minutos.' }),
      ],
    },
    {
      title: 'Civiles armados',
      text: 'Una familia desalojada de la gramática del mundo: padre con escopeta de cañones cruzados, hijos detrás. Piden solo paso.',
      options: [
        sureOption('Dejar pasar y saludar de lejos', { text: 'Intercambiáis el asentimiento internacional de los que ya no confían. Todos siguen su ruta.' }),
        sureOption('Compartir agua y noticias', { lootLoss: { agua: 1 }, moral: 3, text: 'Beben con desconfianza y se van con información: un desvío seguro y un pozo envenenado. Buen cambio.' }),
        sureOption('Rodear la manzana', { text: 'La prudencia urbana: nunca cruces la línea de fuego de un padre con hijos.' }),
      ],
    },
    {
      title: 'Biblioteca en ruinas',
      text: 'Estanterías torcidas bajo un techo agujereado. Los libros resisten mejor que la mayoría de los lectores.',
      options: [
        sureOption('Buscar libros útiles', { loot: { madera: [1, 2] }, moral: 4, text: 'Manuales de fontanería, un tratado de apicultura y tres novelas. La Universidad dirá gracias.' }),
        sureOption('Recoger estanterías', { loot: { madera: [2, 3] }, text: 'Madera seca, buena y ya tallada. La cultura se convierte en combustible, como siempre.' }),
      ],
    },
    {
      title: 'Gasolinera',
      text: 'Surtidores muertos, un cartel con precio histórico y un olor a gasolina que aún se aferra al asfalto.',
      options: [
        rollOption('Bombear el depósito residual', 0.6, { loot: { combustible: [3, 6] }, text: 'El tanque subterráneo conserva un fondo bueno. Manivela, manguera, futuro.' }, { text: 'El tanque está seco o perforado. Solo restos de lodo y una moneda antigua en el foso.' }),
        sureOption('Registrar la tienda', { loot: { comida: [0, 1], chatarra: [0, 1] }, text: 'Un escaparate de chucherías petrificadas y un destornillador. El comercio de barrio se despide.' }),
      ],
    },
    {
      title: 'Hospital derrumbado',
      text: 'Media fachada caída dentro de sí misma. Los pasillos respiran polvo y penicilina vieja.',
      options: [
        rollOption('Registrar la farmacia central', 0.45, { loot: { vendaje: [1, 2], jarabe: [0, 1] }, text: 'Vendajes estériles, sueros y un frasco de jarabe que aún está cerrado. El botín de la civilización.' }, { injury: 'herida_grave', text: 'El techo de la farmacia cede a mitad del saqueo. Sales con el hombro mal y las manos llenas. Casi justo.' }),
        sureOption('Solo el botiquín de recepción', { loot: { vendaje: [0, 1] }, text: 'Primeros auxilios para primeros pasos. No te fías de ese techo, y el techo te lo agradece.' }),
      ],
    },
    {
      title: 'Azotea con nido de francotirador',
      text: 'Sacos de arena, restos de comida y un fusil apoyado en el pretil. Su dueño baja a veces. Hoy no.',
      options: [
        rollOption('Subir cuando la luz ayuda', 0.5, { loot: { chatarra: [1, 2], combustible: [1, 2] }, text: 'El nido está vacío: municiones, un visor roto y notas de tiro con nombres tachados. Su dueño tendrá opinión.' }, { injury: 'herida_grave', text: 'El dueño estaba en el descansillo, fumando. La conversación es corta y tu regreso, cuesta abajo y sangrando.' }),
        sureOption('Olvidar esa azotea', { text: 'Hay alturas que solo valen para caerse mejor.' }),
      ],
    },
    {
      title: 'Sótano inundado',
      text: 'Escaleras que acaban en agua oscura, quieta y quieta de sospechosa. En el fondo, brillos.',
      options: [
        rollOption('Entrar hasta las cajas', 0.55, { loot: { chatarra: [2, 3], electronica: [0, 1] }, text: 'Cajas selladas por el agua: componentes y herramientas. El agua preserva mejor que los museos.' }, { injury: 'resfriado', text: 'El agua entra por el cuello de la bota y se instala. La tos llega puntual, como los intereses.' }),
        sureOption('Pescar cajas desde el borde', { loot: { chatarra: [1, 2] }, text: 'Con un gancho y una cuerda, dos cajas de la orilla. El centro del sótano puede esperar.' }),
      ],
    },
    {
      title: 'Pintadas de facción',
      text: 'Toda la fachada es un manifiesto: símbolos, promesas y un recuento de muertos por manos propias. Alguien lleva la cuenta.',
      options: [
        sureOption('Leer el manifiesto entero', { text: 'Un grupo organizado reclama la ciudad este y amenaza a los «del subsuelo». Apuntas el símbolo: vale por un mapa de enemigos.' }),
        sureOption('Borrar la cuenta de muertos', { moral: -1, text: 'Borras las cifras con la manga. No cambia nada, pero la pared queda menos orgullosa.' }),
      ],
    },
    {
      title: 'Niño escondido',
      text: 'Tras un mostrador volcado, un niño te mira con una lata de judías abrazada como si fuera un peluche.',
      options: [
        sureOption('Llevarlo al refugio', { lootLoss: { comida: 1 }, moral: 7, text: 'La lata la come en el camino, fría, sin dejar un grano. En la puerta ya le han traído una manta. Y sonrisas, las que se puede.' }),
        sureOption('Dejarle comida e irte', { lootLoss: { comida: 1 }, moral: 2, text: 'Dejas tu ración junto a la suya. Te mira hasta el final de la calle. Los finales de calle duran mucho.' }),
        sureOption('Buscar a sus mayores', { lootLoss: { comida: 1 }, moral: 4, text: 'Dos manzanas más allá, un abuelo con muleta llora de alivio. Te da un mapa dibujado a mano de la ciudad. Vale más que la comida.' }),
      ],
    },
    {
      title: 'Trampa explosiva',
      text: 'Un cartucho suelto, un hilo de nylon y una puerta que pide ser abierta. La decoración habla por sí sola.',
      options: [
        rollOption('Desactivarla', 0.55, { loot: { chatarra: [2, 3], combustible: [0, 1] }, text: 'Hilo cortado, cartucho desmontado, pólvora embolsada. Tus manos tiemblan después, pero tiemblan ricas.' }, { injury: 'herida_grave', text: 'Un medio segundo de desacuerdo con el mecanismo. La explosión te deja sordo y con la pierna mal.' }),
        sureOption('Rodear la puerta', { text: 'Las puertas con hilo de nylon son sugerencias. Las tomas como órdenes.' }),
      ],
    },
    {
      title: 'Cine abandonado',
      text: 'La marquesina aún anuncia una película que nunca se estrenó. Dentro, un palco de butacas roídas espera público.',
      options: [
        sureOption('Registrar butacas y cabina', { loot: { tela: [1, 2], chatarra: [1, 2] }, text: 'Terciopelo de butaca, cables y un extintor con presión. El espectáculo sigue en forma de materia prima.' }),
        rollOption('Buscar en la cabina de proyección', 0.5, { loot: { electronica: [0, 1], baterias: [0, 1] }, text: 'El proyector, despiezable; su lámpara, aún valiosa. La última película fue el apagón.' }, { text: 'La cabina está vacía, salvo por un carrete sin etiqueta. Lo abres: película en blanco. Alguien pagó por nada. Como todos.' }),
      ],
    },
    {
      title: 'Comisaría',
      text: 'El atrio huele a papel mojado y a orden pública difunta. Un escaparate exhibe premios al mejor funcionario.',
      options: [
        rollOption('Registrar el armero', 0.45, { loot: { chatarra: [3, 4], combustible: [0, 1] }, text: 'Cerrojos forzados, fundas vacías y un martillo de demolición. El orden y el desorden pesan igual.' }, { injury: 'herida_leve', text: 'El armero estaba trampado: un disparo de bengala te sandía el antebrazo. La ley ya no protege, pero estorba.' }),
        sureOption('Revisar las celdas', { moral: -2, text: 'En una celda, huesos con uniforme. Nadie le leyó sus derechos al hambre. Te marchas más rápido de lo que entraste.' }),
      ],
    },
    {
      title: 'Banco',
      text: 'La gran caja fuerte del vestíbulo, con su puerta de acero y su sonrisa de bóveda. Los billetes ya no valen; la caja, sí.',
      options: [
        rollOption('Forzar la caja fuerte', 0.3, { loot: { chatarra: [3, 4], electronica: [1, 1] }, text: 'Mecha, palanca y tres días de trabajo ajenos: el mecanismo cede. Dentro, herramientas de precisión y oro inútil. Coges lo primero.' }, { text: 'El mecanismo no cede. Tu paciencia sí. La caja se queda con su secreto y tú con tu canto roto.' }),
        sureOption('Rodear la reja del mostrador', { loot: { chatarra: [1, 2] }, text: 'Rejas de latón y una grapadora de lujo. El dinero se despieza igual que todo.' }),
      ],
    },
    {
      title: 'Restaurante',
      text: 'Mantelería para una cena que nunca llegó. La cocina huele a grasa antigua y a promesa incumplida.',
      options: [
        rollOption('Revisar la despensa', 0.5, { loot: { comida: [2, 3] }, text: 'Latas, conservas de lujo y un jamón que la cera salvó del tiempo. Menú del día: supervivencia.' }, { injury: 'intoxicacion', text: 'Un pescado en escabeche decidió no estar en escabeche. Tu estómago presenta quejas formales.' }),
        sureOption('Recoger utensilios', { loot: { chatarra: [1, 2] }, text: 'Cuchillos de cocina, ollas de acero: el instrumental de alimentar gente, que es lo que importa.' }),
      ],
    },
    {
      title: 'Azotea con huerto muerto',
      text: 'Maceteros en fila, tierra seca y un sistema de riego casero. Alguien cultivó aquí encima del mundo.',
      options: [
        sureOption('Rescatar las semillas', { loot: { semillas: [1, 3] }, text: 'Sobres guardados en un cajón estanco: tomate, calabaza, acelga. El huerto muere; sus hijos no.' }),
        sureOption('Recoger la tierra y las herramientas', { loot: { madera: [1, 2], chatarra: [0, 1] }, text: 'Rastrillos, tierra buena y una regadera. El próximo huerto empezará más rápido.' }),
      ],
    },
    {
      title: 'Escaleras bloqueadas',
      text: 'Un derrumbe tapa la escalera principal. Por la grieta, se ve luz y lo que parece una tienda de campaña.',
      options: [
        rollOption('Forzar los escombros', 0.6, { loot: { chatarra: [1, 2] }, text: 'Moviendo piedra a piedra, abres un paso y un hueco lleno de cable de cobre. El derrumbe era un escondite.' }, { injury: 'herida_leve', text: 'Una losa elige ese momento para terminar de caer. Sales arrastrándote con el brazo magullado.' }),
        sureOption('Buscar la escalera de servicio', { text: 'Las cocinas esconden escaleras fea y honestas. Llegas a la misma planta sin filosofar con gravedad.' }),
      ],
    },
    {
      title: 'Carroñeros neutrales',
      text: 'Tres figuras con carretillas revisan un contenedor con método de siglos. Te ven y siguen trabajando.',
      options: [
        sureOption('Comerciar', { lootLoss: { comida: 1 }, loot: { chatarra: [2, 3] }, text: 'Cambian metal por comida con tarifa de mercado negra. Profesionales del reciclaje extremo.' }),
        sureOption('Evitarlos', { text: 'Los carroñeros no molestan a nadie. Esa es exactamente su ventaja.' }),
      ],
    },
    {
      title: 'Edificio inestable',
      text: 'El bloque se apoya en la calle de al lado como un borracho en un hombro. El suelo crujiente estrena grietas nuevas.',
      options: [
        sureOption('Registrar solo la planta baja', { loot: { chatarra: [2, 3] }, text: 'Un bar de barrio despiezado: barras, taburetes y una máquina de música. Rápido y con las piernas en el suelo.' }),
        rollOption('Subir a los pisos', 0.4, { loot: { chatarra: [3, 5], electronica: [0, 1] }, text: 'Apartamentos intactos: neveras, televisores, cobre. El edificio cruje pero aguanta tu saqueo.' }, { injury: 'herida_grave', text: 'El forjado cede bajo tu peso. Cajas a través de dos plantas, al fondo de la escalera. Tu espalda pagará el peaje.' }),
      ],
    },
    {
      title: 'Antena de radio casera',
      text: 'Sobre el tejado, una antena hecha con perchas y alambre, bien orientada. Alguien transmite desde aquí. O transmitía.',
      options: [
        sureOption('Desmontarla', { loot: { electronica: [0, 1], chatarra: [1, 2] }, text: 'Cobre, balun casero y abrazaderas. La Radio de casa le sacará partido. Lo siento por las perchas.' }),
        sureOption('Dejarla en pie', { moral: 1, text: 'La antena sigue apuntando al horizonte. Que alguien, en algún sitio, siga hablando con el cielo.' }),
      ],
    },
    {
      title: 'Cadáver de soldado',
      text: 'Un uniforme con galones devuelve la mirada vacía desde una zanja. El equipo sigue pegado al cuerpo.',
      options: [
        sureOption('Registrar el equipo', { loot: { chatarra: [1, 2], combustible: [0, 1], vendaje: [0, 1] }, moral: -1, text: 'Botas, brújula y un botiquín de campaña. Los soldados viajan preparados; llegan igual. A veces.' }),
        sureOption('Enterrarlo con su uniforme', { moral: 4, text: 'Cavas hondo para que los perros no lo desentierren. El galón se queda con él. Cumplió su último turno.' }),
      ],
    },
    {
      title: 'Tienda de mascotas',
      text: 'Jaulas vacías, sacos de pienso hinchados y un cartel con «ADOPTA» que ya nadie lee con esa intención.',
      options: [
        sureOption('Registrar el almacén', { loot: { comida: [1, 2], tela: [0, 1] }, text: 'Pienso comestible (dicen los hambrientos) y mantas de cama. El hambre reescribe los catálogos.' }),
        rollOption('Revisar el acuario', 0.5, { loot: { pescado: [1, 2] }, text: 'Dos peces dorados sobrevivieron a la edad de oro del aparato. Ahora son cena. La historia no es justa.' }, { text: 'El acuario se seco hace años. Solo quedan esqueletos de colores. Los colores se van primero.' }),
      ],
    },
    {
      title: 'Parking subterráneo',
      text: 'Tres plantas de coches dormidos en su propia sombra. Los ecos de tus pasos no saben dónde volver.',
      options: [
        sureOption('Registrar los coches', { loot: { chatarra: [3, 5], combustible: [0, 1] }, text: 'Baterías, ruedas, catalizadores. El aparcamiento se convierte en almacén pieza a pieza.' }),
        rollOption('Drenar el depósito de un camión', 0.55, { loot: { combustible: [2, 4] }, text: 'Un camión de reparto con el depósito medio lleno. Sifón, cubos, ganas. Combustible para semanas.' }, { injury: 'herida_leve', text: 'El camión está en pendiente y cede unos centímetros al moverlo. Tu mano paga la física.' }),
      ],
    },
    {
      title: 'Graffiti que menciona tu refugio',
      text: 'Sobre un muro ciego, letras grandes: «EL ÚLTIMO REFUGIO CAERÁ». Está fresco. La pintura aún corre.',
      options: [
        sureOption('Buscar al autor por la zona', { text: 'Cabras, huellas, silencio. Quien pinta esto sabe desvanecerse. Apuntas el estilo: volverá a aparecer.' }),
        sureOption('Anotarlo y seguir', { text: 'La advertencia entra en tu cuaderno junto a las demás. En casa habrá tiempo de preocuparse. O de reír.' }),
      ],
    },
    {
      title: 'Almacén de electrónica',
      text: 'Estanterías volcadas, cajas pisoteadas y, entre el caos, placas y baterías intactas como perlas.',
      options: [
        sureOption('Registrar con calma', { loot: { electronica: [0, 1], baterias: [1, 2], chatarra: [0, 1] }, text: 'Selección de cirujano: lo que vale, no lo que brilla. La Radio y la Universidad dirán gracias.' }),
        rollOption('Cargar con todo lo que pesa', 0.5, { loot: { electronica: [1, 1], baterias: [1, 2] }, text: 'Cargas hasta que la mochila parece un carro. La codicia pesa, pero paga.' }, { injury: 'herida_leve', text: 'Una estantería decide irse al suelo contigo debajo. Sales pisando componentes y quejándote en dos idiomas.' }),
      ],
    },
    {
      title: 'Iglesia saqueada',
      text: 'Vitrales rotos, bancos apilados y un altar vacío que ya no espera a nadie en particular.',
      options: [
        sureOption('Revisar entre los restos', { loot: { tela: [1, 2], carbon: [0, 1] }, text: 'Cirios sin quemar, telas de altar y carbón de incensario. Lo sagrado también se despieza.' }),
        sureOption('Respetar el silencio', { moral: 3, text: 'Te descubres la cabeza un momento y sigues. Algunas cosas no se saquean. Todavía. Todavía no.' }),
      ],
    },
    {
      title: 'Helipuerto con restos',
      text: 'Un helicóptero militar tumbado de costado, con el rotor doblado como una margarita pisada.',
      options: [
        sureOption('Despiezar el aparato', { loot: { chatarra: [3, 4], electronica: [0, 1], combustible: [0, 1] }, text: 'Aleación de aviónica, cables de mando y restos de queroseno. El pájaro de hierro da su último servicio.' }),
        sureOption('Solo la cabina', { loot: { electronica: [0, 1] }, text: 'Instrumentos de vuelo y un mando de radio cifrada. La cabina entera cabe en tu mochila, desmontada.' }),
      ],
    },
    {
      title: 'Zona de cuarentena antigua',
      text: 'Lonas de plástico, cruces estampadas y un pasillo sellado con cinta de peligro que ya no impone a nadie. Excepto a ti.',
      options: [
        rollOption('Entrar con cuidado', 0.5, { loot: { vendaje: [1, 2], jarabe: [0, 1] }, text: 'Botiquines sellados y medicinas que la burocracia guardó mejor que la muerte. La cuarentena acabó hace décadas.' }, { injury: 'gripe', text: 'El aire del pasillo te entra cargado. Esa noche fiebras y escalofríos negocian tu temperatura.' }),
        sureOption('Respetar el sellado', { text: 'La cinta dice peligro. Las cintas mienten, pero ¿y si no? Hoy no juegas a esa lotería.' }),
      ],
    },
    {
      title: 'Casa con barricadas',
      text: 'Ventanas tapiadas desde dentro, sacos en la entrada y una mirilla que te observa sin describirte.',
      options: [
        rollOption('Llamar y negociar', 0.5, { lootLoss: { comida: 1 }, loot: { chatarra: [1, 2] }, text: 'Una escotilla se abre: cambio de comida por herramientas. El miedo negocia mejor que los mercados.' }, { text: 'Silencio absoluto. O no hay nadie, o hay alguien muy bueno en no haber nadie.' }),
        rollOption('Forzar la barricada', 0.4, { loot: { comida: [1, 2], tela: [0, 1] }, moral: -3, text: 'La casa estaba vacía de gente y llena de historia. Te llevas lo material y dejas lo demás, que pesa más.' }, { injury: 'herida_leve', text: 'Un dardo casero te encuentra el hombro desde una rendija. La casa se defiende sin dueño visible.' }),
      ],
    },
    {
      title: 'Torre de agua',
      text: 'Un depósito elevado domina el barrio. La escalera de mantenimiento sigue en pie, más o menos como tu fe en ella.',
      options: [
        sureOption('Subir y revisar el depósito', { loot: { agua_sucia: [5, 9] }, text: 'El fondo del depósito guarda agua vieja pero abundante. Y una vista del barrio entero: apuntas las rutas seguras.' }),
        sureOption('Registrar la base', { loot: { chatarra: [1, 2] }, text: 'Válvulas, herramientas de fontanero y un nido de ratas ilustres. El metal baja, el agua no.' }),
      ],
    },
    {
      title: 'Fábrica textil',
      text: 'Telares alineados como órganos de una catedral industrial. Los rollos de tela esperan una moda que ya no viene.',
      options: [
        sureOption('Cargar rollos de tela', { loot: { tela: [4, 6] }, text: 'Rollo tras rollo al hombro. Vendajes, ropa y mantas para meses. La fábrica cumple su turno póstumo.' }),
        sureOption('Buscar en la oficina', { loot: { tela: [1, 2], electronica: [0, 1] }, text: 'Una calculadora, un intercomunicador y calkos de patrones. Las oficinas siempre esconden electrónica.' }),
      ],
    },
    {
      title: 'Laboratorio improvisado',
      text: 'Bancos de trabajo con matraces, un rotulador con la palabra «NO TOCAR» y un olor a alcohol quemado.',
      options: [
        rollOption('Registrar los frascos', 0.5, { loot: { alcohol: [1, 2], tonico: [0, 1] }, text: 'Alcohol de quemar, tinturas etiquetadas a mano y un tónico que su autor juraba milagroso. La etiqueta dice «casi».' }, { injury: 'quemadura', text: 'Un frasco se rompe y su contenido decide prenderse. Las llamas químicas son rápidas y groseras.' }),
        sureOption('Leer los cuadernos', { moral: 2, text: 'Notas de un químico autodidacta intentando recrear penicilina. Llegó lejos. La última nota dice «probar en alguien». No firmada.' }),
      ],
    },
    {
      title: 'Piso francotirador activo',
      text: 'Cristales rotos en la acera: patrón de disparo reciente. Alguien trabaja desde ese piso ahora mismo.',
      options: [
        rollOption('Asaltar por la escalera', 0.3, { loot: { chatarra: [2, 3], combustible: [1, 1] }, text: 'Tres plantas a pulso y una pelea corta: el francotirador era un chaval con un rifle pesado. Su puesto, ahora tuyo.' }, { injury: 'herida_grave', text: 'Te estaba esperando. El primer disparo te roza y el segundo te derriba por la escalera. La retirada es una decisión médica.' }),
        sureOption('Cambiar de acera', { text: 'Los francotiradores defienden líneas concretas. Las líneas se cruzan por otro barrio.' }),
      ],
    },
    {
      title: 'Túnel de metro',
      text: 'La boca del túnel respira aire caliente. Al fondo, a dos paradas, brilla el día del otro lado.',
      options: [
        sureOption('Usarlo de atajo', { text: 'Veinte minutos de oscuridad, ecos y trenes que ya no existen. Sales al otro barrio con las piernas frescas y los nervios no.' }),
        sureOption('Registrar los vagones varados', { loot: { chatarra: [2, 3] }, text: 'Asientos, pasamanos y una máquina de billetes. El transporte público dona al refugio. Sin recibo.' }),
      ],
    },
    {
      title: 'Cartel de «zona limpia» falso',
      text: 'Un cartel pintado con esmero: «ZONA LIMPIA - AGUA Y COMIDA - REGISTRO GRATUITO». El esmero es lo que da miedo.',
      options: [
        rollOption('Seguir el cartel', 0.35, { loot: { comida: [2, 3], agua: [2, 3] }, text: 'Es real: una mesa de trueque bien atendida y agua de manantial. El mundo a veces hace cosas bonitas. A veces.' }, { injury: 'herida_grave', text: 'El registro gratuito incluye el registro de tu bolsillo, a golpes y con iniciativa. Escapas por un solar con menos de lo que llegaste.' }),
        sureOption('Ignorarlo', { text: 'Las ofertas demasiado buenas vienen con letra pequeña escrita en huesos.' }),
      ],
    },
    {
      title: 'Restos de un dron antiguo',
      text: 'Un dron de vigilancia cuelga de un toldo, con las hélices quietas y la cámara mirando al suelo. Vigiló hasta el final.',
      options: [
        sureOption('Despiezarlo', { loot: { electronica: [0, 1], baterias: [0, 1], chatarra: [0, 1] }, text: 'Cámara, servos y una batería con cargas por gastar. El dron termina su servicio en el Taller.' }),
        sureOption('Dejarlo colgado', { text: 'Le has visto el ángulo de vigilancia. Le dejas el turno eterno. Él entiende de turnos.' }),
      ],
    },
    {
      title: 'Persona atrapada bajo escombros',
      text: 'Un derrumbe reciente atrapa a alguien hasta la cintura. Grita consignas de ánimo a sí mismo, con poca convicción.',
      options: [
        rollOption('Rescatarlo', 0.55, { moral: 6, text: 'Gato hidráulico, cadenas de cajones y juramentos. Sale entero y te jura un favor: conoce cada refugio del distrito. Anotas direcciones.' }, { injury: 'herida_leve', text: 'Un muro secundario elige tu momento. Lo sacas; tú sales con la costilla protestando formalmente.' }),
        sureOption('Seguir tu camino', { moral: -5, text: 'Las consignas de ánimo se apagan a tus espaldas, una a una. La ciudad no repite los nombres de nadie.' }),
      ],
    },
    {
      title: 'Depósito de chatarra',
      text: 'Montañas ordenadas de metal por tipos y grosores. Alguien aquí tenía más organización que la mayoría de los gobiernos.',
      options: [
        sureOption('Cargar lo bueno', { loot: { chatarra: [3, 5], madera: [1, 2] }, text: 'Acero limpio, tubos, bisagras. El paraíso con olor a óxido. Cargas hasta que la espalda firma la renuncia.' }),
        sureOption('Buscar la caseta del encargado', { loot: { chatarra: [1, 2], baterias: [0, 1] }, text: 'Una radio, un ledger de pesos y una linterna industrial. El encargado llevaba cuentas del fin del mundo.' }),
      ],
    },
    {
      title: 'Señalización de otro refugio',
      text: 'Flechas amarillas pintadas en las esquinas, con un símbolo y distancias. Alguien marcó una ruta hasta casa.',
      options: [
        sureOption('Seguir las flechas un trecho', { text: 'La ruta lleva a un descampado con un pozo tapado y un cartel: «SE HA MUDADO. QUE LA TIERRA LES SEA LEVE». Copias las flechas por si acaso.' }),
        sureOption('Borrar las flechas', { moral: -2, text: 'Tizas y pinceladas sobre las flechas. No queda claro por qué lo hiciste. Tampoco a quién protegiste.' }),
      ],
    },
    {
      title: 'Zona con radiación residual',
      text: 'Un triángulo amarillo despintado advierte de lo que el ojo no ve. El Geiger del refugio sonaría aquí como una grillos',
      options: [
        rollOption('Cruzar rápido por el botín', 0.6, { loot: { chatarra: [2, 3], baterias: [0, 1] }, text: 'Dos minutos de carrera, veinte de vomitar opinions. El botín paga; el cuerpo cobra.' }, { injury: 'fiebre', text: 'Tres minutos de más. Esa noche el termómetro sube como si tuviera prisa. El polvo gris no se limpia con jabón.' }),
        sureOption('Rodear la zona', { text: 'Lo invisible es lo que mejor mata. La ruta larga y tu vida corta están de acuerdo.' }),
      ],
    },
    {
      title: 'Emisario escondido',
      text: 'Una voz desde un sótano te pide bajar sin armas. Dice que representa a alguien que «quiere hablar antes de que sea tarde».',
      options: [
        sureOption('Escucharlo con cautela', { moral: 2, text: 'Habla de un grupo grande que se organiza al oeste, con sellos y jerarquía. «Les gustaría conoceros». Apuntas. Los sellos, según parece, también.' }),
        rollOption('Seguirle el juego', 0.5, { loot: { comida: [1, 2] }, text: 'Te entrega una muestra: comida sellada con el sello de su grupo. «Un gesto». Se marcha por el túnel sin mirar atrás.' }, { injury: 'herida_leve', text: 'No estaba solo, y su «grupo» era dos primos con redes. Escapas con un corte y una opinión sobre los sellos.' }),
        sureOption('Irritarlo y subir', { text: 'Los mensajes son gratis. Bajar a un sótano sin armas, no. Le dejas hablando solo.' }),
      ],
    }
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
{
      title: 'Patrulla del refugio',
      text: 'Dos exploradores con chalecos cosidos y un símbolo ajeno os cortan el paso: "Territorio del Refugio del Norte. ¿Negocios?".',
      options: [
        sureOption('Declinar y retirarse', { text: 'Levantáis las manos y dais media vuelta. Un territorio marcado no es un lugar para genios de la improvisación.' }),
        rollOption('Proponer un trueque en el camino', 0.6, { loot: { comida: [1, 2], agua: [1, 2] }, text: 'Cambian sal por conservas sin bajar los rifles. El comercio en el yermo se hace con el gatillo medio apretado, pero se hace.' }, { text: 'Su jefe no autoriza tratos en ruta. Os escoltan hasta el límite del territorio y os dejan ir. Con educación y sin botín.' }),
        sureOption('Preguntar por su refugio', { text: 'Hablan poco y bien: SETENTA personas, agua limpia y un jefe que no admite preguntas. Anotáis lo poco que sueltan y os marcháis.' }),
      ],
    },
    {
      title: 'Emisario oficial',
      text: 'Un hombre con abrigo remendado y carpeta de cuero espera en un cruce. Dice que su refugio os ha estado observando por la radio. Quería conoceros en persona.',
      options: [
        sureOption('Escuchar su propuesta', { moral: 2, text: 'Propone canales abiertos, avisos de saqueadores y trueque de temporada. Nada de líos, solo supervivencia compartida. Anotáis la frecuencia y os separamos con un apretón de manos.' }),
        rollOption('Pedir una muestra de buena fe', 0.55, { loot: { comida: [1, 3], vendaje: [0, 1] }, text: 'Se encoge de hombros y entrega dos latas y un vendaje: "La primera ronda es nuestra". Los diplomáticos que dan regalos esperan algo. Siempre.' }, { text: '"No negociamos con mendigos", dice al fin, y se marcha con la carpeta bajo el brazo. El orgullo es caro. El suyo, sobre todo.' }),
        sureOption('Rechazarlo de raíz', { moral: -1, text: 'Le decís que vuestro refugio no habla con desconocidos. Asiente sin inmutarse: "Ya volveréis". Los emisarios siempre tienen razón a la larga.' }),
      ],
    },
    {
      title: 'Refugiados de su propio refugio',
      text: 'Tres personas con el sello de un refugio lejano huyen de él a paso ligero. Dicen que el Administrador raciona el agua mientras él bebe café. Piden que no los devolváis.',
      options: [
        sureOption('Escucharlos y dejarlos marchar', { moral: 3, text: 'Os cuentan cómo se organiza un refugio que funciona mejor que el vuestro, y cómo se pudre igual. Se van hacia el sur con una ración y una lección gratuita.' }),
        rollOption('Recogerlos y llevarlos al refugio', 0.6, { lootLoss: { comida: 1 }, moral: 4, text: 'Marchan detrás de vosotros hasta la compuerta. Tres pares de manos más, tres bocas más y una historia que a nadie le va a gustar oír.' }, { text: 'A mitad de camino cambia de idea: no quiere cambiar de jaula tan pronto. Os deja con la comida gastada y el deber cumplido a medias.' }),
        sureOption('Ofrecerles comida por información', { lootLoss: { comida: 1 }, loot: { semillas: [1, 2] }, text: 'A cambio de una cena, os entregan semillas de su invernadero y un mapa de las rutas de patrulla de su ex-refugio. Información a precio de sopa.' }),
      ],
    },
    {
      title: 'Exploradores heridos',
      text: 'Dos exploradores con el sello de otro refugio yacen junto al camino. Uno tiene la pierna rota; el otro, apenas fuerzas para pedir auxilio.',
      options: [
        rollOption('Curarlos y ayudarlos a volver', 0.7, { lootLoss: { vendaje: 1 }, moral: 6, text: 'Entablilláis la pierna, compartís agua y los escoltáis hasta su señal. "El Refugio del Norte no olvida", dice uno. Suena a amenaza y a promesa a la vez.' }, { injury: 'herida_leve', text: 'Mientras los curáis, su tercera compañera os embosca desde la maleza: no conocíais las reglas y disparó primero. Los mejores heroísmos terminan en vendas.' }),
        sureOption('Registrarlos y seguir', { loot: { chatarra: [1, 2], agua_sucia: [0, 1] }, moral: -5, text: 'Cogéis lo que tienen, que es poco, y los dejáis al cielo. El yermo no perdona ni premia. Solo contabiliza.' }),
        sureOption('Dejarlos donde están', { moral: -3, text: 'No son vuestros, no es vuestro problema. La pierna rota, en cambio, ahora es un problema de nadie. Y así se queda.' }),
      ],
    },
    {
      title: 'Intercambio comercial improvisado',
      text: 'Una mesa plegable en mitad del camino, dos comerciantes con balanza y mercancía al alcance de todos. "Paga en lo que tengas, llevate lo que quieras", dice el rótulo.',
      options: [
        sureOption('Comprar medicinas', { lootLoss: { chatarra: 2 }, loot: { vendaje: [1, 2] }, text: 'Chatarra por vendas. El cambio es justo y la balanza, sorprendentemente honesta. El yermo tiene sus islas de civilidad.' }),
        sureOption('Vender lo que sobra', { lootLoss: { comida: 2 }, loot: { chatarra: [2, 3], tela: [1, 2] }, text: 'Comida por materiales. Ellos comen caliente esta noche; vosotros repararéis algo mañana. Todos ganan. Casi sospechoso.' }),
        rollOption('Saquear la mesa y marchar', 0.3, { loot: { comida: [1, 2], tela: [1, 2] }, moral: -4, text: 'Un golpe en la mesa, los comerciantes corriendo y vosotros cargando. Cuesta poco. Se paga en reputación, y esa moneda nunca se devalúa: solo desaparece.' }, { injury: 'herida_leve', text: 'Los comerciantes, por lo visto, vendían también a saqueadores. Y esos defienden su inversión con escopeta.' }),
      ],
    },
    {
      title: 'Embajada improvisada',
      text: 'Una tienda con un estandarte cosido a mano y un hombre mayor con gafas rotas: "Embajada del Refugio 12. Abrimos de día. De noche, disparan los centinelas".',
      options: [
        sureOption('Solicitar una audiencia', { moral: 2, text: 'El embajador ofrece café de achicoria y charla de intereses comunes: rutas, plagas, saqueadores. Sale de la tienda con un acuerdo de no agresión y una visita pendiente.' }),
        rollOption('Proponer un tratado formal', 0.5, { loot: { comida: [2, 3], agua: [2, 3] }, moral: 3, text: 'Selláis un pacto de trueque y mutua defensa. Os entrega un sello de cera y una lista de precios. El yermo, por una vez, firma algo.' }, { text: 'El embajador escucha, asiente y pide tiempo. "Las embajadas también tienen parlamentos". Volveréis con las manos vacías, pero con la puerta abierta.' }),
        sureOption('Rechazar la formalidad', { text: 'Hablar sin contrato es como beber sin sed. El embajador lo entiende y os despide con un saludo que ya no es tan cálido.' }),
      ],
    },
    {
      title: 'Puerta abierta y silencio',
      text: 'La compuerta de un refugio menor está abierta de par en par. Dentro no se oye nada. La ceniza del hogar sigue tibia.',
      options: [
        rollOption('Descender con cautela', 0.5, { loot: { chatarra: [2, 4], tela: [1, 2], agua: [0, 1] }, text: 'Camas hechas, comida servida, nadie a quien servirla. Cargáis lo que queda y os marcháis antes de entenderlo del todo.' }, { injury: 'herida_grave', text: 'El silencio tenía dueño: un hombre con un hacha y mucha práctica. Escapáis peor de lo que entrasteis.' }),
        sureOption('Sellar la entrada', { moral: 1, text: 'Tapáis la compuerta con chatarra y seguís camino. Lo que ocurrió aquí ya ocurrió. Lo que pueda ocurrir dentro, que no os ocurra.' }),
      ],
    },
    {
      title: 'Quejas contra su Administrador',
      text: 'Un grupo de supervivientes os detalla, sin que se lo pidáis, todo lo que hace mal su Administrador: raciones, castigos, favoritos. Os miran como si pidiérais algo.',
      options: [
        sureOption('Escuchar sin comprometeros', { moral: 2, text: 'Anotáis nombres, números y rencillas. Un refugio que se desmorona es información, y la información no pide asilo ni bebe agua.' }),
        rollOption('Ofrecerles un lugar', 0.6, { lootLoss: { comida: 1 }, moral: 3, text: 'Dos aceptan y se os unen; los demás prefieren su jaula conocida. Marcháis con más gente y con la sensación de haber robado algo a otro refugio.' }, { text: 'Al oír el precio de la litera, todos prefieren su tiranía de siempre. La miseria, bien dosificada, también da confort.' }),
        sureOption('Aconsejarles obedecer', { moral: -2, text: 'Les decís que un mal Administrador es mejor que ninguno. Os miran como a un traidor y probablemente tengan razón.' }),
      ],
    },
    {
      title: 'Quieren unirse',
      text: 'Una familia de cuatro se planta en vuestro camino con todas sus cosas: dos maletas, un perro y una niña que no deja de toser. Dicen que su refugio se cerró.',
      options: [
        sureOption('Aceptarlos', { lootLoss: { comida: 1 }, moral: 4, text: 'Marchan detrás de vosotros hasta la compuerta. Cuatro bocas, dos manos de trabajo, un perro que discutir y una tos que vigilar.' }),
        sureOption('Darles provisiones y dirección', { lootLoss: { comida: 2 }, moral: 2, text: 'Comida para el camino y un mapa hacia otro refugio. No es caridad: es gestión. O eso diréis esta noche para dormir bien.' }),
        sureOption('Rechazarlos', { moral: -4, text: 'Les cerráis el camino con pocas palabras. La niña tose mientras os dais la vuelta. Esa tos se oirá mucho tiempo.' }),
      ],
    },
    {
      title: 'Amenaza directa',
      text: 'Un grupo armado con sello ajeno os da un mensaje aprendido de memoria: "Este valle es nuestro. El próximo refugio que enviéis aquí lo lamentaréis".',
      options: [
        sureOption('Retroceder y anotar', { moral: -1, text: 'Os retiráis sin dejar que se ponga feo. El valle es grande y las cuentas, a veces, se saldan desde una compuerta.' }),
        rollOption('Responder con firmeza', 0.5, { moral: 3, text: 'Les decís que el valle no tiene dueño y que vuestro refugio tampoco se esconde. Se miran entre ellos y se retiran murmurando. La suerte defiende a los que no temblan. A veces.' }, { injury: 'herida_grave', text: 'La firmeza se convierte en fuego cruzado y vosotros sois menos. Escapáis con la lección y con los agujeros correspondientes.' }),
        sureOption('Ofrecer un tributo', { lootLoss: { comida: 2 }, moral: -3, text: 'Entregáis comida y promesa de paso libre. Se van satisfechos. El tributo de hoy es la cuota de mañana, y todos lo sabéis.' }),
      ],
    },
    {
      title: 'Alianza contra los saqueadores',
      text: 'Un explorador de otro refugio os propone un plan: los saqueadores del oeste atacan a ambos por turnos. Juntos podrían cerrarles el paso.',
      options: [
        sureOption('Aceptar el plan', { moral: 4, text: 'Compartís rutas, horarios y señales. Dos refugios que se vigilan mutuamente valen más que diez que se temen. La propuesta se firma con sal y con tiros de prueba.' }),
        sureOption('Prometer que lo estudiaréis', { text: 'El explorador asiente sin presionar. Las alianzas, como el pan, mejor recién hechas. Pero siempre hay horno mañana.' }),
        sureOption('Rechazarlo', { moral: -2, text: 'Le explicáis que vuestro refugio no pelea guerras ajenas. El explorador se va. Los saqueadores, por su parte, siguen sin elegir bando: eligen a los dos.' }),
      ],
    },
    {
      title: 'Intercambio de prisioneros',
      text: 'Un emisario os espera con un prisionero encadenado: dice que es un explorador vuestro y que su refugio solo pide a cambio a uno de los suyos que tenéis en el Correccional.',
      options: [
        sureOption('Aceptar el intercambio', { moral: 3, text: 'Uno por uno, en mitad del camino, como en las películas viejas. El explorador vuelve a casa y el otro empieza la suya en una celda que al menos tiene techo.' }),
        sureOption('Negar tener a nadie', { moral: -2, text: 'El emisario asiente sin creeros. Se marcha con su prisionero. Si el explorador es vuestro, algún día lo sabréis. Y ese día será incómodo.' }),
        rollOption('Pedir rescate por el prisionero', 0.5, { loot: { comida: [2, 3], chatarra: [1, 2] }, moral: -3, text: 'El emisario paga y se va con cara de haber anotado algo. Los rescates son negocios. Los negocios dejan deudas.' }, { text: '"No negociamos con secuestradores", dice, y se marcha con su prisionero. Os quedáis con la deuda moral y sin el botín.' }),
      ],
    },
    {
      title: 'Espía descubierto',
      text: 'Un hombre con el sello de otro refugio os siguió durante toda la expedición. Lo pilláis anotando vuestras rutas. No huye: espera.',
      options: [
        rollOption('Interrogarlo', 0.6, { moral: -1, text: 'Habla más de lo que sabía: su refugio cuenta armas, raciones y puertas. Lo dejáis marchar con la cabeza gacha y vosotros con un mapa de vuestra propia fragilidad.' }, { text: 'Se calla como un pozo. Lo soltáis, pero las notas se quedan con vosotros.' }),
        sureOption('Dejarlo ir con un mensaje', { moral: 2, text: 'Le dais el cuaderno de vuelta y un mensaje: "La próxima vez, tocad la puerta". Se marcha corriendo. A veces el mejor espía es el que decide contar él primero.' }),
        sureOption('Retenerlo y llevároslo', { moral: -3, text: 'Lo atáis y lo lleváis al Correccional para interrogarlo bien. El Correccional ya sabe hacer su trabajo. El mensaje, con el tiempo, llegará a su refugio.' }),
      ],
    },
    {
      title: 'Ritual distinto',
      text: 'Al borde del camino, un grupo de otro refugio quema ofrendas y canta en un idioma que no reconocéis. Su líder os invita a observar, no a participar.',
      options: [
        sureOption('Observar con respeto', { moral: 3, text: 'El ritual dura una hora y habla de la tierra, del agua y de los que no volverán. Salís con la cabeza más clara y una invitación a volver. Los Devotos del refugio, cuando lo contéis, darán vueltas a la idea.' }),
        sureOption('Marchar sin intervenir', { text: 'Las oraciones ajenas no son asunto vuestro. Seguís camino con la canción pegada a la cabeza, que es lo único que os lleváis.' }),
        rollOption('Burlaros del ritual', 0.4, { moral: -5, text: 'Los devotos de ese refugio os miran sin odio, con algo peor: pena. El líder os bendice igual. Os marcháis con la burla amarga en la boca.' }, { injury: 'herida_leve', text: 'Un devoto no se cruza de brazos ante la burla. El palo, eso sí, no rezó con nosotros.' }),
      ],
    },
    {
      title: 'Tecnología diferente',
      text: 'Un refugio menor os muestra sus hallazgos: purificadores de agua hechos con piezas de coche y un generador que funciona con biogás. Piden a cambio un plano del vuestro.',
      options: [
        sureOption('Intercambiar conocimiento', { loot: { chatarra: [1, 2], electronica: [0, 1] }, moral: 3, text: 'Pasáis una tarde de croquis y promesas. Os lleváis ideas y ellos, las vuestras. La civilización, al parecer, se reconstruye a base de apuntes prestados.' }),
        sureOption('Rechazar el trato', { text: 'Los planos del refugio no se reparten a desconocidos. Ellos lo entienden mejor que vosotros: también se niegan a entregar sus secretos.' }),
      ],
    },
    {
      title: 'Refugio en mal estado',
      text: 'Un refugio menor agoniza: grietas, humedad, media población enferma. Su Administrador os pide ayuda sin levantar la vista, con la dignidad de quien ya la perdió.',
      options: [
        sureOption('Dar medicinas y comida', { lootLoss: { vendaje: 1, comida: 2 }, moral: 5, text: 'Entregáis lo que podéis. No comprará mucho tiempo, pero comprará algo. El Administrador apunta el nombre de vuestro refugio en una libreta de deudas que ya no podrá pagar.' }),
        rollOption('Ofrecer evacuarlos a vuestro refugio', 0.6, { lootLoss: { comida: 2 }, moral: 3, text: 'Doce personas aceptan y marchan tras vosotros. El resto prefiere morir en su casa, que también es una decisión. Vuestro refugio, por su parte, no ha dicho todavía la última palabra sobre doce bocas más.' }, { text: 'Solo cuatro aceptan; el resto desconfía de las compuertas ajenas. Marcháis con menos gente de la esperada y la misma sensación de haber estado casi a la altura.' }),
        sureOption('Registrar lo poco que queda', { loot: { chatarra: [2, 3], tela: [1, 2] }, moral: -6, text: 'Cogéis tuberías, mantas y un generador medio vivo. El Administrador no protesta: ya no le queda nada por perder, salvo la costumbre de mirar.' }),
      ],
    },
    {
      title: 'Refugio próspero',
      text: 'Un refugio grande, limpio y bien vigilado os recibe en la superficie con escolta y desconfianza. Tienen agua potable, generador y disciplina.',
      options: [
        rollOption('Proponer comercio', 0.55, { loot: { comida: [2, 3], agua: [2, 3] }, text: 'Aceptan trueque por lotes: chatarra por agua, comida por medicinas. Firman con un sello metálico. El comercio es el único idioma que todos hablan sin acento.' }, { text: '"No comerciamos con refugios que no conocemos", dice el portavoz. La puerta se cierra con elegancia y con rabia. Habrá que volver con mejor reputación.' }),
        sureOption('Observar y aprender', { moral: 2, text: 'Contáis paneles, cisternas y turnos. Un refugio que funciona es un curso gratuito. La envidia, bien administrada, también enseña.' }),
        sureOption('Pedir ayuda', { text: 'El portavoz os mira de arriba abajo y responde con una sonrisa que ya ha dicho no antes. Los prósperos no prestan. Solo presumen.' }),
      ],
    },
    {
      title: 'Puesto avanzado',
      text: 'Un pequeño puesto de otro refugio: dos cabañas, una torre baja y cuatro hombres armados que vigilan la ruta. Piden peaje a quien pase.',
      options: [
        sureOption('Pagar el peaje', { lootLoss: { comida: 1 }, text: 'Una lata por cabeza y paso libre. El peaje es caro porque la alternativa es peor. La matemática del yermo siempre sale así.' }),
        rollOption('Asaltar el puesto', 0.35, { loot: { chatarra: [2, 4], comida: [1, 3], combustible: [0, 2] }, moral: -4, text: 'Cuatro hombres y dos cabañas no son una guerra, son una cuenta. El puesto queda vacío y el otro refugio, tarde o temprano, lo sabrá.' }, { injury: 'herida_grave', text: 'La torre baja dispara más alto de lo que parece. Os retiráis a medio botín y con las heridas de la lección.' }),
        sureOption('Rodear el puesto', { text: 'Hay caminos que no pasan por cabañas. Los largos, eso sí. Siempre los largos.' }),
      ],
    },
    {
      title: 'Cadáveres con uniforme',
      text: 'Tres cuerpos con el uniforme de otro refugio, tirados en un barranco. Llevan semanas aquí. No hay señales de quién los dejó.',
      options: [
        sureOption('Registrar y enterrar', { loot: { chatarra: [1, 2] }, moral: 2, text: 'Cogéis lo útil y caváis tres hoyos. Un uniforme ajeno merece tierra, aunque sea prestada. El sello del refugio, en cambio, os lo lleváis de recuerdo incómodo.' }),
        sureOption('Anotar el sello y seguir', { text: 'Alguien está matando gente de ese refugio. O el refugio mata a los suyos. Ninguna opción es buena y ninguna es vuestra. Aún.' }),
      ],
    },
    {
      title: 'Mensaje clavado en poste',
      text: 'Un poste en el cruce, con un cartel clavado: "Al refugio del sur: respondan por el convoy perdido o habrá respuestas". Firmado con un sello que no conocéis.',
      options: [
        sureOption('Leer y memorizar', { moral: 1, text: 'No es vuestro convoy, ni vuestra deuda. Pero alguien del sur perdió algo y alguien del norte lo sabe. El mapa de rencillas del valle crece un punto.' }),
        sureOption('Arrancar el cartel', { moral: -2, text: 'Quitáis el mensaje del poste. No sabéis para quién era ni a quién ayudáis. A veces, la anonimato también es una decisión diplomática.' }),
      ],
    },
    {
      title: 'Niño de otro refugio',
      text: 'Un niño con el sello de otro refugio camina solo por el camino, con un frasco de agua medio vacío. Dice que se perdió de un grupo de exploradores hace dos días.',
      options: [
        sureOption('Llevarlo de vuelta', { lootLoss: { comida: 1 }, moral: 5, text: 'Lo guiáis hasta las marcas de su refugio. Su madre corre a abrazarlo y su padre, armado, baja el rifle lentamente. Hay días en que el yermo devuelve lo que quita.' }),
        sureOption('Llevarlo a vuestro refugio', { lootLoss: { comida: 1 }, moral: 3, text: 'Marcha detrás de vosotros hasta la compuerta. Su refugio lo buscará y os odiará por adelantado. Vuestro refugio, por su parte, gana una boca y pierde un favor.' }),
        sureOption('Darle agua y dejarlo seguir', { lootLoss: { agua: 1 }, moral: -4, text: 'Llenáis su frasco y lo dejáis en el camino. Es su refugio, su error, su camino. La lógica es impecable. El frasco, menos.' }),
      ],
    },
    {
      title: 'Desertores armados',
      text: 'Cuatro hombres con sello ajeno y armas al hombro os salen al paso: desertan de su refugio y piden pasar al vuestro. Llevan el equipo completo.',
      options: [
        sureOption('Aceptarlos y desarmarlos', { lootLoss: { comida: 1 }, moral: 1, text: 'Dejan las armas en el suelo y marchan tras vosotros. Cuatro pares de manos entrenadas y cuatro bocas desconfiadas. El Correccional, por si acaso, ya tiene celdas libres.' }),
        rollOption('Robarles el equipo y echarlos', 0.6, { loot: { chatarra: [2, 3] }, moral: -5, text: 'Los desarmáis sin dar explicaciones. Se van al bosque con las manos vacías y el rencor lleno. El equipo es bueno. La historia, no tanto.' }, { injury: 'herida_leve', text: 'Un desertor armado deja de ser desertor en el momento justo en que le pides el arma. Os lo demuestra con un tiro de aviso. Y otro de los que no avisan.' }),
        sureOption('Rechazarlos', { moral: -1, text: 'Les decís que no abrís la puerta a gente con fusil y rencor. Entienden la aritmética y se marchan. Los desertores, igual que los saqueadores, necesitan a alguien a quien sobrevivir.' }),
      ],
    },
    {
      title: 'Intercambio de gente',
      text: 'Un emisario propone algo raro: su refugio tiene exceso de manos y falta de semillas. Ofrece tres trabajadores por un lote de vuestro invernadero. "La gente también se trasplanta", dice.',
      options: [
        sureOption('Aceptar el intercambio', { lootLoss: { semillas: 2 }, moral: 1, text: 'Marchan tres trabajadores hacia vuestra compuerta con sus maletas y sus historias. El emisario se lleva las semillas con cara de haber hecho negocio. Todos tienen razón, que es lo peor.' }),
        sureOption('Negociar al alza', { lootLoss: { semillas: 1 }, loot: { comida: [1, 2] }, text: 'Regateáis: dos semillas por tres trabajadores y un saco de comida extra. El emisario asiente con una sonrisa de mercados antiguos. El trueque de gente, al parecer, también se regatea.' }),
        sureOption('Rechazar', { text: 'La gente no se cambia por semillas. El emisario se encoge de hombros: "Vuestra pérdida". Su sonrisa dice que ha hecho este trato antes.' }),
      ],
    },
    {
      title: 'Acusación de ataque',
      text: 'Un grupo de otro refugio os corta el camino con los rifles cargados: "Ustedes atacaron nuestro puesto la semana pasada. Dos muertos". No parece que vengan a negociar.',
      options: [
        sureOption('Negarlo con calma', { moral: -1, text: 'Juráis que no fuisteis vosotros. Se miran entre ellos, dudan, y se retiran con la amenaza de volver. Puede que fuera otro refugio. Puede que fuera vuestro. Solo vosotros lo sabéis.' }),
        rollOption('Dispersarse por el bosque', 0.5, { text: 'Corréis entre los árboles mientras los disparos levantan corteza. La acusación queda en el aire. Las balas, en el suelo.' }, { injury: 'herida_leve', text: 'Una bala encuentra la salida antes que vosotros. Escapáis con la herida y con una acusación que ahora sí tiene testigos.' }),
        sureOption('Ofrecer compensación', { lootLoss: { comida: 2 }, moral: -2, text: 'Entregáis comida y palabras de paz. Aceptan y se van. Si fuisteis vosotros, comprasteis silencio. Si no, pagasteis por algo que otro hizo. La diplomacia del yermo, en una frase.' }),
      ],
    },
    {
      title: 'Regalo envenenado',
      text: 'Una cesta con comida enlatada espera en un hito de piedras, con una nota: "De parte del Refugio 9. Bienvenidos a la región".',
      options: [
        rollOption('Probar la comida', 0.45, { loot: { comida: [2, 3] }, text: 'Todo está en perfecto estado. Coméis y cargáis el resto. Había que probarlo alguna vez, y el estómago lo agradece sin saber lo que estuvo a punto de pasar.' }, { injury: 'intoxicacion', text: 'Las latas estaban bien. El guiso dentro, no. Una noche de vómitos y una lección: los regalos del yermo se prueban con cuentagotas.' }),
        sureOption('Desechar todo', { text: 'La cesta va al barranco con la nota incluida. Quizá era un regalo honesto. El yermo, por desgracia, no tiene historial de honestidad que consultar.' }),
        sureOption('Guardar la nota como evidencia', { loot: { comida: [0, 1] }, text: 'Guardáis el papel con el sello y una lata para análisis. Si el Refugio 9 envenena vecinos, alguien debería saberlo. Y ese alguien sois vosotros.' }),
      ],
    },
    {
      title: 'Petición de ayuda médica',
      text: 'Una mujer con el sello de otro refugio os para: su hija tiene fiebre alta y su refugio se quedó sin jarabe. Ofrece a cambio lo que sea.',
      options: [
        sureOption('Dar medicinas', { lootLoss: { jarabe: 1 }, moral: 5, text: 'Le entregáis un frasco de jarabe de saúco y explicáis la dosis. Llora, agradece y os da una señal de su refugio: "Si algún día lo necesitan, toquen tres veces". Hay deudas que valen más que su pago.' }),
        rollOption('Cobrar por la ayuda', 0.7, { loot: { chatarra: [1, 3], comida: [1, 2] }, moral: -2, text: 'Pagáis con lo que tiene: chatarra, latas y humillación. La hija se cura igual. La madre, no sabemos qué cura tendrá.' }, { text: 'No tiene nada con qué pagar. Se marcha con la niña y con la deuda por cobrar. Las deudas de este tipo, tarde o temprano, se cobran en la compuerta de uno.' }),
        sureOption('Rechazar', { moral: -6, text: 'Le cerráis el paso. La mujer se aleja con la niña ardiendo de fiebre. Ese sonido de pasos alejándose no se borra con nada.' }),
      ],
    },
    {
      title: 'Intercambio de mapas',
      text: 'Un cartógrafo ambulante de otro refugio propone copiar mapas: él conoce el este, vosotros el oeste. "El papel es barato. Morir por desconocer el camino, no", dice.',
      options: [
        sureOption('Copiar mapas', { moral: 3, text: 'Pasáis una hora copiando rutas, peligros y pozos de agua. El mapa del refugio gana media región y vosotros, una relación. Los cartógrafos, en el yermo, valen por clérigos.' }),
        sureOption('Rechazar', { text: 'Los mapas del refugio no se comparten. El cartógrafo se encoge de hombros y se marcha con sus secretos intactos. El vuestro también.' }),
      ],
    },
    {
      title: 'Desafío de campeón',
      text: 'Un grupo de otro refugio os espera en un claro. Su líder propone un duelo: su mejor luchador contra el vuestro. "Si ganan, pasan libres. Si no, pagan peaje".',
      options: [
        rollOption('Aceptar el duelo', 0.5, { moral: 4, text: 'Vuestro explorador gana con sudor y un diente menos. El líder cumples su palabra y abren el camino. Los duelos, como los contratos, se hacen para cumplirlos.' }, { injury: 'herida_grave', text: 'Su campeón es mejor. Vuestro explorador acaba en el suelo y el peaje se paga con sangre. Los duelos también se pierden. Siempre en el mismo sitio: en la cara.' }),
        sureOption('Pagar el peaje', { lootLoss: { comida: 1 }, moral: -1, text: 'Entregáis la comida y pasáis. El líder sonríe: prefiere la cobardía pagadera a la valentía gratis. Los cobardes, al menos, vuelven.' }),
        sureOption('Rodear el claro', { text: 'Duelos, peajes y orgullos ajenos: todo eso se esquiva. La ruta larga no pregunta nada y no cobra nada.' }),
      ],
    },
    {
      title: 'Fuga masiva',
      text: 'Un grupo de veinte personas de otro refugio sube el camino hacia el vuestro. Un hombre al frente grita que su Administrador los deja morir de hambre. Piden entrar.',
      options: [
        rollOption('Guiarlos hasta la compuerta', 0.6, { lootLoss: { comida: 2 }, moral: 3, text: 'Veinte bocas llegan a la verja. Algunos serán manos, otros problemas, otros las dos cosas. El Administrador de su antiguo refugio, cuando lo sepa, tendrá opiniones.' }, { injury: 'herida_leve', text: 'Los guis hacia la compuerta y el refugio vecino manda una patrulla a cortar el paso. Hay empujones, un palo y veinte personas que ahora odian a dos Administradores.' }),
        sureOption('Darles comida y dirección', { lootLoss: { comida: 3 }, moral: 1, text: 'Comida para el camino y el nombre de otro refugio que quizá los reciba. No podéis con veinte. Nadie puede con veinte. La aritmética no es cruel: solo es aritmética.' }),
        sureOption('Cerrar el paso', { moral: -5, text: 'Bloqueáis el camino con amenazas. El grupo se dispersa hacia ninguna parte. Esa noche, en la compuerta, nadie duerme del todo bien.' }),
      ],
    },
    {
      title: 'Alianza temporal',
      text: 'Un emisario de otro refugio os propone algo con fecha de caducidad: una operación conjunta contra un campamento saqueador que estrangula el comercio del valle. "Después, cada uno a lo suyo", aclara.',
      options: [
        sureOption('Aceptar la operación', { moral: 4, loot: { combustible: [1, 2], chatarra: [1, 2] }, text: 'Dos refugios, un campamento saqueador menos. El botín se reparte con bisturí y sin discusión. La alianza caduca, como decían. Pero el valle respira, aunque sea un mes.' }),
        sureOption('Prometer ayuda futura', { moral: 1, text: 'Le decís que ahora no, pero que el enemigo común sigue ahí. El emisario asiente: "El campamento no se muda". Las alianzas pospuestas se pagan con intereses.' }),
        sureOption('Rechazar', { moral: -2, text: 'Rechazáis pelear guerras ajenas. El emisario se marcha con la propuesta bajo el brazo. Los saqueadores, mientras tanto, siguen estrangulando el valle. Y a vosotros también.' }),
      ],
    }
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
{
      title: 'Poca vigilancia',
      text: 'El campamento tiene las defensas desiertas. Un solo centinela, de espaldas, mirando hacia el otro lado del valle.',
      options: [
        rollOption('Colarse hasta las cajas', 0.7, { loot: { comida: [2, 4], combustible: [1, 2] }, text: 'Pasas como una sombra entre las tiendas. Las cajas ni siquiera estaban cerradas.' }, { injury: 'herida_leve', text: 'El centinela se gira al fin. Lo que sigue es una carrera y un corte de navaja de recuerdo.' }),
        sureOption('Marcar el campamento y marchar', { text: 'Puntos débiles, salidas, rutina del centinela. El papel aguanta mejor que la memoria.' }),
      ],
    },
    {
      title: 'Saqueador herido solo',
      text: 'Un saqueador sangra junto a un árbol caído. Sus compañeros lo dejaron aquí, como se deja un zapato roto. Te ha visto ya.',
      options: [
        sureOption('Curarlo a cambio de información', { lootLoss: { vendaje: 1 }, loot: { combustible: [1, 2], chatarra: [1, 2] }, text: 'Te señala con el dedo tembloroso dónde esconden el combustible y quién duerme con la llave. Un trato es un trato.' }),
        rollOption('Acabar con él', 0.8, { loot: { chatarra: [1, 2], comida: [0, 1] }, moral: -3, text: 'Rápido y sin ceremonia. Sus bolsillos pagan el disparo. Nadie hace preguntas a los muertos.' }, { injury: 'herida_leve', text: 'Saqueador, no cadáver: saca la pistola más rápido de lo que cabría esperar. Os separáis con saldos.' }),
        sureOption('Ignorarlo y seguir', { text: 'Se queda con su sangre y tú con tu conciencia. Ambos incomodan por igual.' }),
      ],
    },
    {
      title: 'Discusión interna',
      text: 'A gritos, a pocas decenas de metros: dos facciones del campamento se están comiendo vivas por el reparto del último botín.',
      options: [
        rollOption('Robar durante el escándalo', 0.7, { loot: { chatarra: [2, 3], tela: [1, 2] }, text: 'Nadie mira las cajas cuando están intentando matarse. Vosotros sí.' }, { text: 'La discusión termina antes de tiempo y el campamento entero ronda las afueras. Marcháis con las manos vacías.' }),
        sureOption('Observar y memorizar', { text: 'Quién manda, quién obedece, quién llora. Ese mapa humano vale más que cualquier caja.' }),
      ],
    },
    {
      title: 'Almacén de comida',
      text: 'Un almacén con candado nuevo y vigilancia de dos hombres aburridos. Huele a grano, conserva y fortuna.',
      options: [
        rollOption('Distraer y saquear', 0.5, { loot: { comida: [4, 7] }, text: 'Una piedra, un grito, dos idiotas corriendo tras nada. Cargáis hasta que la lona cruje.' }, { injury: 'herida_leve', text: 'La distracción funcionó a medias: media mochila y un corte de machete de propina.' }),
        sureOption('Dejarlo para otra noche', { text: 'Con vigilancia despierta, el hambre espera. Siempre espera.' }),
      ],
    },
    {
      title: 'El jefe no está',
      text: 'Un prisionero puteado se lo cuenta al oído: el jefe salió hace dos días con la mitad de los hombres. El campamento manda menos gente y menos miedo.',
      options: [
        rollOption('Golpear el campamento debilitado', 0.45, { loot: { combustible: [2, 4], chatarra: [2, 4], comida: [1, 3] }, text: 'Menos cañones, menos testigos. El golpe entra limpio y sale cargado.' }, { injury: 'herida_grave', text: 'Los que quedaron eran los más leales. Y los que más duele son los que pegan.' }),
        sureOption('Esperar a que vuelva el jefe', { text: 'Atacar un campamento con jefe ausente es táctica. Volver con menos gente, expedición. No hoy.' }),
      ],
    },
    {
      title: 'Celebración en el campamento',
      text: 'Música desafinada, botella pasando de mano en mano y risas que se oyen desde el bosque. Nadie está velando armas.',
      options: [
        rollOption('Robar entre las risas', 0.75, { loot: { comida: [2, 4], combustible: [1, 3] }, text: 'Cajas, sacos, una botella de recuerdo. Beben tan bien que ni escuchan el bosque.' }, { injury: 'herida_leve', text: 'Un borracho menos borracho que los demás os planta cara. El corte lo documenta.' }),
        sureOption('Marchar antes del amanecer', { text: 'Podría durar toda la noche. Vosotros no. Mejor no tentar a la suerte, que siempre cobra.' }),
      ],
    },
    {
      title: 'Te han visto',
      text: 'Un explorador del campamento, a diez metros, con el rifle ya al hombro. Os ha reconocido. Está decidiendo qué hacer con vosotros.',
      options: [
        rollOption('Abatirlo primero', 0.55, { loot: { chatarra: [1, 2] }, text: 'El disparo sale antes que su decisión. El bosque se lo traga sin ceremonia.' }, { injury: 'herida_grave', text: 'Fue un empate técnico y los empates los gana quien tiene refuerzos. Corréis, y la sangre marca el camino.' }),
        sureOption('Huir a la carrera', { text: 'Los árboles escupen plomo a vuestro alrededor hasta que la distancia os devuelve la vida.' }),
        sureOption('Levantar las manos y mentir', { text: 'Saqueadores de un grupo más al oeste, decís, y les soltáis un nombre inventado. Os creen y os dejan marchar. Los nombres inventados pagan bien.' }),
      ],
    },
    {
      title: 'Armas sin vigilancia',
      text: 'Una mesa fuera de una tienda, con rifles apilados y munición en cajas abiertas. Nadie la custodia. Parece un regalo. Sabe a trampa.',
      options: [
        rollOption('Cargar todo y desaparecer', 0.6, { loot: { chatarra: [3, 5], combustible: [1, 2] }, text: 'Rifles, cajas, correas. Nadie grita. A veces las trampas son solo mesas bien ordenadas.' }, { injury: 'herida_leve', text: 'El dueño de los rifles regresa por los pies. El tiroteo es breve y desigual.' }),
        sureOption('Dejarlas donde están', { text: 'Nada gratis en el yermo. Menos aún gratis y a la vista.' }),
      ],
    },
    {
      title: 'Niños en el campamento',
      text: 'Entre las tiendas hay críos: recogen leña, cuidan perros, portan munición. Saqueadores pequeños que ya son saqueadores.',
      options: [
        rollOption('Robar sin ser visto', 0.65, { loot: { comida: [2, 3] }, moral: -1, text: 'Evitáis el sendero de los críos y sacáis lo justo. No es por delicadeza. Es que con testigos pequeños siempre vuelven a por ti.' }, { injury: 'herida_leve', text: 'Un niño os delata a gritos. No os disparan: os persiguen a pedradas hasta el bosque.' }),
        sureOption('Marchar sin tocar nada', { text: 'Hay robos que cuestan más de lo que dan. Este campamento huele a cuentas pendientes del futuro.' }),
      ],
    },
    {
      title: 'Trato con otro grupo',
      text: 'Dos grupos de saqueadores se reúnen a mitad de camino, revisan un mapa y estrechan manos. Se oye la palabra "refugio".',
      options: [
        rollOption('Escuchar desde la maleza', 0.7, { moral: -2, text: 'Se van a repartir una zona entera, y su mapa tiene un círculo rojo donde no debería: vuestro refugio. Anotas cada palabra.' }, { injury: 'herida_leve', text: 'Una rama cruje bajo tu bota. Se dispersan buscando el ruido y una bala lo encuentra antes que a vosotros.' }),
        sureOption('Retirarse y avisar al refugio', { text: 'Corréis hacia la compuerta con la información más cara que ha traído una expedición nunca.' }),
      ],
    },
    {
      title: 'Saqueador borracho',
      text: 'Un hombre apoyado en un poste de vigilancia, casi dormido, con la botella más entera que él.',
      options: [
        rollOption('Interrogarlo con paciencia', 0.75, { loot: { combustible: [1, 2], comida: [1, 2] }, text: 'Cuenta todo: rutas, escondites, la cantina. Entre hipos, os dibuja hasta un mapa del almacén.' }, { text: 'Habla mucho y no dice nada. La bebida le ha borrado todo menos las canciones.' }),
        sureOption('Dejarlo dormir', { text: 'Mala baba hoy, buena mañana mañana. Lo dejáis roncar.' }),
      ],
    },
    {
      title: 'Perros de guarda',
      text: 'Tres perros grandes con cadenas cortas y colmillos largos. Los saqueadores del yermo no usan alarmas: usan esto.',
      options: [
        rollOption('Calmarlos con comida', 0.5, { lootLoss: { comida: 1 }, loot: { chatarra: [1, 2] }, text: 'Cecina y paciencia. Los perros deciden que sois familia y vosotros pasáis entre las tiendas sin que ladre nadie.' }, { injury: 'herida_leve', text: 'Un perro muerde antes de probar. Las cadenas, por suerte, aguantan más que tu piel.' }),
        sureOption('Rodear el campamento por el bosque', { text: 'Donde hay perros, hay gritos. Y donde hay gritos, hay balas. Mejor el camino largo.' }),
      ],
    },
    {
      title: 'Mapa del territorio',
      text: 'En una mesa de mando hay un mapa del valle con rutas, refugios y cruces rojas. Alguien ha estado haciendo inventario de la región.',
      options: [
        rollOption('Robar el mapa', 0.65, { loot: { chatarra: [1, 2] }, moral: 2, text: 'Lo arrancáis con la esquina de una taza encima. En el refugio, ese papel va a valer más que su peso en plomo.' }, { injury: 'herida_leve', text: 'El oficial del mapa entra justo cuando tú sales. Tropezáis con la mesa y él con un cuchillo.' }),
        sureOption('Memorizar y devolver al sitio', { text: 'Copiáis de memoria lo esencial y dejáis el papel intacto. Nadie notará la ausencia de lo que nunca faltó.' }),
      ],
    },
    {
      title: 'Fuga de prisionero',
      text: 'Un prisionero acaba de saltar la valla y el campamento entero sale tras él con antorchas y perros. El caos es total.',
      options: [
        rollOption('Robar durante la persecución', 0.75, { loot: { comida: [2, 3], chatarra: [1, 2] }, text: 'Todos corren hacia el bosque menos vosotros, que corréis hacia las cajas. El mejor momento para robar es cuando todos miran para otro lado.' }, { injury: 'herida_leve', text: 'Un perro olvidó su persecución y encontró la vuestra. El hombro paga el peaje.' }),
        sureOption('Ayudar al prisionero a escapar', { lootLoss: { comida: 1 }, moral: 5, text: 'Le abrís paso por una zanja y él desaparece entre los árboles. No os dará las gracias. Ya es bastante que siga vivo.' }),
        sureOption('Esconderse hasta que pase', { text: 'El caos también aplasta. Os hundís en la maleza hasta que el campamento vuelve a respirar.' }),
      ],
    },
    {
      title: 'Ritual violento',
      text: 'Alrededor de una hoguera, los saqueadores golpean a alguien encapuchado mientras un hombre con máscara de hueso sermonea. No es un juego.',
      options: [
        sureOption('Observar sin moverse', { moral: -4, text: 'Aprendéis cómo castigan aquí a los traidores. Lo aprendéis de la peor manera posible: mirando.' }),
        rollOption('Intervenir', 0.35, { moral: 6, loot: { chatarra: [1, 2] }, text: 'Dos disparos al aire, un encapuchado liberado y una carrera que ningún sacrificio ritual merece. El encapuchado desaparece sin decir su nombre.' }, { injury: 'herida_grave', text: 'Erais tres contra veinte. Las cuentas nunca salieron y la sangre lo confirma.' }),
        sureOption('Retirarse en silencio', { text: 'Ese campamento ha dejado de ser un campamento. Sois testigos y preferís no serlo por más tiempo.' }),
      ],
    },
    {
      title: 'Carne dudosa',
      text: 'Sobre el fuego, un puchero de carne gris que nadie quiere identificar. Los saqueadores comen con ganas y sin preguntas.',
      options: [
        rollOption('Robar una olla y marchar', 0.6, { loot: { comida: [2, 3] }, moral: -2, text: 'Cargáis con una olla entera de carne de origen desconocido. Hambre es hambre. La lista de ingredientes, por el bien de todos, es anónima.' }, { text: 'El cocinero os ve y el puchero se defiende solo: un cazo volador, un trapo quemado y una retirada temprana.' }),
        sureOption('Dejar el puchero en paz', { text: 'Comida que se defiende sola. Preferís no saber de qué huye.' }),
      ],
    },
    {
      title: 'Guardia dormida',
      text: 'Una centinela duerme en su puesto, con la escopeta abrazada como almohada. Su ronda tiene media hora de gracia.',
      options: [
        rollOption('Pasar a su lado en puntas de pie', 0.75, { loot: { comida: [1, 3], tela: [1, 2] }, text: 'Tres tiendas después, tenéis el botín y ella el mismo sueño. Buen negocio para ambos.' }, { injury: 'herida_leve', text: 'Se despierta al fin y su escopeta duerme menos. Escapáis con un perdigón incrustado de recuerdo.' }),
        rollOption('Quitarle el arma', 0.5, { loot: { chatarra: [2, 4] }, moral: -2, text: 'La escopeta cambia de dueña sin despertarla. Que sueñe con ella.' }, { text: 'Al tocar el arma, un gatillo soñoliento hace su trabajo. El disparo despierta a media colina.' }),
        sureOption('No arriesgarse', { text: 'Hay maneras más elegantes de morir que por una centinela dormida. Ninguna más ridícula, eso sí.' }),
      ],
    },
    {
      title: 'Discusión por el botín',
      text: 'Dos bandas saqueadoras discuten a voces el reparto de un botín grande. Las manos ya han llegado a las armas.',
      options: [
        rollOption('Esperar a que se maten entre ellos', 0.6, { loot: { chatarra: [2, 4], combustible: [1, 3] }, text: 'Cuando el humo baja, quedan dos y ambos cojean. Vosotros recogéis lo que la estupidez dejó sobre la mesa.' }, { injury: 'herida_leve', text: 'Los supervivientes, aún furiosos, os cazan a vosotros como desempate.' }),
        sureOption('Marchar antes del tiroteo', { text: 'Los asuntos de los saqueadores se arreglan a balazos. Vosotros, con los pies.' }),
      ],
    },
    {
      title: 'El mensajero',
      text: 'Un jinete llega al campamento con un saco y una carta sellada. Los saqueadores lo reciben con respeto, no con miedo. Eso dice mucho.',
      options: [
        rollOption('Interceptar al mensajero', 0.4, { loot: { comida: [1, 2], chatarra: [1, 2] }, text: 'Lo esperáis en el sendero. El saco es vuestro y la carta también. El jinete, para no complicar, se queda sin caballo y sin memoria.' }, { injury: 'herida_grave', text: 'El mensajero no viaja solo. Su escolta os deja tumbado en el foso de la carretera y encima cobra peaje.' }),
        sureOption('Dejarlo pasar', { text: 'Un jinete armado y una carta sellada: mal negocio, peor cálculo. Lo dejáis galopar.' }),
      ],
    },
    {
      title: 'Prisionera importante',
      text: 'Entre rejas improvisadas hay una mujer limpia, con marcas de haber sido alguien. Los saqueadores la vigilan con demasiado celo para ser nada común.',
      options: [
        rollOption('Rescatarla de noche', 0.4, { moral: 6, text: 'Cortáis la reja, ella no pregunta nada y desaparecéis juntos en el bosque. Al partir os susurra el nombre de dos refugios y de un aliado que no conocíais.' }, { injury: 'herida_grave', text: 'La reja cedió y la alarma también. Salís peor que entrasteis, y ella se queda. Al menos el dolor es recíproco.' }),
        sureOption('Dejarla donde está', { text: 'Cualquiera con esa vigilancia es problemática por partida doble. No es vuestro problema. Hoy.' }),
      ],
    },
    {
      title: 'Torre de vigilancia',
      text: 'Una torre de madera desde la que un vigía barre el valle con prismáticos. Con él ahí, nadie entra ni sale sin ser contado.',
      options: [
        rollOption('Silenciar al vigía', 0.5, { loot: { chatarra: [2, 3] }, moral: -2, text: 'Subís por el trasdós, y el vigía baja por el otro, de puntillas y sin prisa. La torre queda muda y el campamento, ciego.' }, { injury: 'herida_leve', text: 'El vigía oye la escalera antes que vosotros. Bajáis rodando, con el hombro dolorido y la torre avisando a todos.' }),
        sureOption('Esquivar su mirada', { text: 'Contáis sus vueltas y calculáis sus puntos ciegos. Hay formas más baratas de ser invisible.' }),
      ],
    },
    {
      title: 'Munición almacenada',
      text: 'Un furgón viejo con las puertas abiertas y cajas selladas de munición. El conductor yace medio fuera, dormido o algo peor.',
      options: [
        rollOption('Cargar todo lo posible', 0.65, { loot: { chatarra: [3, 5] }, text: 'Cajas tras cajas hasta que la mochila protesta. Lo demás lo dejáis para el próximo incauto. O para vosotros.' }, { injury: 'herida_leve', text: 'El conductor despierta al mover la primera caja, y no despierta de buen humor.' }),
        sureOption('Cerrar el furgón y marchar', { text: 'Munición marca fuegos, y fuegos marcan muertos. La dejáis donde yace, con su dueño.' }),
      ],
    },
    {
      title: 'Saqueadores enfermos',
      text: 'Media tienda de campa\u00f1a tose en coro. Los sanos les llevan agua cruda y se tapan la boca con la manga.',
      options: [
        rollOption('Robar aprovechando la desgracia', 0.7, { loot: { comida: [2, 3], chatarra: [1, 2] }, text: 'Los enfermos no persiguen a nadie y los sanos tienen miedo. Cargáis sin que nadie se levante.' }, { injury: 'resfriado', text: 'Algo os rozó al pasar junto a la tienda. Dos días después, la tos encuentra la manera de recordaros la visita.' }),
        sureOption('Evitar el campamento por completo', { text: 'La plaga no distingue banderas. Vosotros sí: os distinguen de los muertos, por ahora.' }),
      ],
    },
    {
      title: 'Falsa tregua',
      text: 'Un saqueador sale con las manos en alto y una bandera blanca. Ofrece trato, agua y paso libre. Sonríe demasiado bien para el yermo.',
      options: [
        rollOption('Aceptar el trato con cautela', 0.4, { loot: { agua: [1, 3], comida: [1, 2] }, text: 'El agua es real y el paso libre también. Alguien allí decidió que un trato honesto era más barato que una bala.' }, { injury: 'herida_grave', text: 'La bandera blanca era trapo de limpiar armas. La emboscada, en cambio, era completamente sincera.' }),
        sureOption('Rechazar y retroceder', { text: 'Las banderas blancas en el yermo son casi siempre pañuelos manchados de algo. Mejor no averiguar de qué.' }),
      ],
    },
    {
      title: 'Castigo del jefe',
      text: 'El jefe del campamento pega a un hombre delante de todos mientras el resto mira al suelo. Es un espectáculo de disciplina.',
      options: [
        rollOption('Robar durante el espectáculo', 0.7, { loot: { combustible: [1, 2], tela: [1, 2] }, text: 'Todos los ojos están en el jefe y sus puños. Los vuestros, en las cajas. Cada uno con su función.' }, { text: 'El castigo acaba antes de tiempo y el campamento vuelve a su rutina. Vosotros volvéis con las manos vacías.' }),
        sureOption('Observar y retirarse', { text: 'Ahora sabéis cómo se gobierna por el miedo. Y que el miedo, bien administrado, deja a todos mirando al suelo.' }),
      ],
    },
    {
      title: 'Fogata grande',
      text: 'Una hoguera enorme arde en el centro del campamento, visible desde kilómetros. O son muy confiados o quieren que los veáis.',
      options: [
        rollOption('Robar a la luz de la fogata', 0.6, { loot: { comida: [1, 3], combustible: [1, 2] }, text: 'La hoguera los ciega hacia el bosque y vosotros trabajáis desde el lado oscuro. El fuego calienta a unos y tapa a otros.' }, { injury: 'herida_leve', text: 'El centinela de ronda también aprovecha la luz. Su machete, de noche, se ve menos de lo que golpea.' }),
        sureOption('Quedarse a la distancia y marchar', { text: 'Si quieren ser vistos, que los vean. Vosotros preferís la oscuridad, que nunca ha pedido nada a cambio.' }),
      ],
    },
    {
      title: 'Ropa del refugio',
      text: 'En una cuerda de lavar cuelgan camisas con vuestro sello del refugio. Alguien de los vuestros está aquí. O estuvo.',
      options: [
        sureOption('Robarlas y llevarlas de vuelta', { loot: { tela: [1, 2] }, moral: -3, text: 'El sello es vuestro. La historia detrás, no. La ropa vuelve a casa y la pregunta también.' }),
        sureOption('Quemarlas y marchar', { moral: -4, text: 'El sello se convierte en ceniza. Quizá era más fácil no saber quién las llevó hasta aquí.' }),
      ],
    },
    {
      title: 'Animal enjaulado',
      text: 'Una jaula de chatarra con un cerdo dentro, gordo y furioso. Los saqueadores lo engordan para la próxima celebración.',
      options: [
        rollOption('Robar la jaula entera', 0.55, { loot: { cerdos: [1, 1] }, text: 'Un cerdo gritando, una carretilla y mucha fe. El Granja ganará un inquilino y la celebración de los saqueadores se queda sin invitado.' }, { injury: 'herida_leve', text: 'La jaula pesa, el cerdo pesa más y el grito despierta a medio campamento. El cerdo escapa. Vosotros también, con un palo en la espalda.' }),
        sureOption('Abrir la jaula y dejarlo ir', { moral: 3, text: 'El cerdo escapa al bosque como una exhalación. Los saqueadores cenarán sopa de rabia.' }),
        sureOption('Ignorarlo', { text: 'No es asunto vuestro. El cerdo, por lo visto, opina lo mismo de vosotros.' }),
      ],
    },
    {
      title: 'Reunión de líderes',
      text: 'En el campamento grande se han juntado los jefes de tres bandas. Gesticulan sobre un mapa del valle. Hablan de rutas, de cuotas y de "el problema del sur".',
      options: [
        rollOption('Escuchar desde el tejado', 0.55, { moral: -1, text: '"El problema del sur" sois vosotros. Copiáis nombres, plazos y rutas de convoy. La reunión acaba en apretón de manos y en vuestra libreta.' }, { injury: 'herida_leve', text: 'El tejado crujía desde que subisteis. La única diferencia es quién lo notó primero.' }),
        sureOption('Retirarse con lo visto', { text: 'Tres jefes juntos es mala suerte. Vosotros preferís la vuestra más doméstica.' }),
      ],
    },
    {
      title: 'Suministros médicos',
      text: 'Una tienda marcada con cruz roja guarda botiquines apilados. La vigilancia es de un hombre con una muleta y mal humor.',
      options: [
        rollOption('Distraerlo y saquear', 0.6, { loot: { vendaje: [1, 3], alcohol: [0, 1] }, text: 'Una pelea de nada, un vendedor que corre a verla, y vosotros con los botiquines. En el refugio, esto vale más que el oro.' }, { injury: 'herida_leve', text: 'Con una muleta y un machete se puede hacer mucho daño, resulta. Lo comprobáis en carne propia.' }),
        sureOption('Dejar la tienda intacta', { text: 'Robar medicinas a saqueadores es casi un servicio público. Casi. Hoy no.' }),
      ],
    },
    {
      title: 'El desertor',
      text: 'Un saqueador joven os espera en el borde del campamento, sin armas. Dice que se quiere ir de ahí y que sabe dónde guardan lo bueno.',
      options: [
        sureOption('Aceptar su información', { loot: { combustible: [2, 3], chatarra: [1, 2] }, text: 'Os lleva por senderos que no están en ningún mapa, os señala el almacén y desaparece hacia el sur. La deserción también es una forma de hambre.' }),
        rollOption('Usarlo y echarlo', 0.7, { loot: { combustible: [2, 3] }, moral: -3, text: 'Saqueáis con su ayuda y lo despacháis con una ración. Los traidores de un bando casi nunca son útiles dos veces.' }, { moral: -1, text: 'El campamento lo ve salir con vosotros. Ahora sois dos problemas en vez de uno. Marcháis por senderos que ya no existen en ningún mapa.' }),
        sureOption('Rechazarlo', { text: 'Un desertor puede ser trampa con piernas. Le dais la espalda y una plegaria.' }),
      ],
    },
    {
      title: 'Trampa perimetral',
      text: 'Hilos de pesca entre los arbustos, latas colgadas y minas artesanales de clavos. El perímetro está sembrado de matemática cruel.',
      options: [
        rollOption('Desactivar el camino y avanzar', 0.55, { loot: { chatarra: [1, 3] }, text: 'Corta hilos, retira latas, burla las minas con la paciencia de un relojero. Dentro del perímetro, las cajas están solas.' }, { injury: 'herida_leve', text: 'Una lata que no era, un hilo que sí. La explosión es pequeña, la herida suficiente para volver a casa.' }),
        sureOption('Rodear el perímetro', { text: 'Hay perímetros que se respetan. Este, por ejemplo.' }),
      ],
    },
    {
      title: 'Fogatas apagadas',
      text: 'El campamento está vacío: tiendas de pie, comida sobre el fuego, ceniza tibia. O se fueron hace una hora o quieren que creáis eso.',
      options: [
        rollOption('Registrar a fondo', 0.5, { loot: { comida: [2, 4], combustible: [1, 2], chatarra: [1, 2] }, text: 'Cargáis rápido y con la nuca fría. La suerte, esta vez, estaba de vuestro lado.' }, { injury: 'herida_grave', text: 'La ceniza era tibia porque la cena era cebo. El campamento no estaba vacío: solo estaba esperando.' }),
        sureOption('No arriesgarse', { text: 'Un campamento demasiado fácil es una pregunta. Vosotros preferís no oír la respuesta.' }),
      ],
    },
    {
      title: 'Gritos de tortura',
      text: 'Desde el interior de una tienda salen gritos y preguntas. Los centinelas del exterior fingen no oír. El yermo tiene su propia contabilidad.',
      options: [
        rollOption('Intervenir', 0.35, { moral: 6, text: 'Dos disparos, un encapuchado medio muerto y una huida por el barranco. No sabréis nunca su nombre, pero esta noche duerme. Vosotros, quizá no.' }, { injury: 'herida_grave', text: 'Éramos dos contra la tienda llena. La aritmética, otra vez, se pone de parte de los brutos.' }),
        sureOption('Retirarse sin mirar', { moral: -5, text: 'Los gritos os siguen hasta la compuerta. Hay cenizas que no se lavan con jabón.' }),
        sureOption('Anotar y marchar', { text: 'Guardáis el lugar, la hora y el número de hombres. La memoria, bien usada, también es un arma.' }),
      ],
    },
    {
      title: 'Alijo enterrado',
      text: 'Un montón de piedras recién movidas, con una tablilla marcada con una X. Alguien enterró algo aquí y planea volver.',
      options: [
        rollOption('Desenterrarlo todo', 0.75, { loot: { comida: [1, 3], chatarra: [1, 2], combustible: [0, 2] }, text: 'Latas selladas, munición y un frasco de combustible. Cuando el dueño vuelva, cavará con más fe que antes. Y con menos botín.' }, { text: 'Bajo las piedras solo hay tierra y una caja podrida. Alguien llegó antes y fue más rápido.' }),
        sureOption('Dejarlo tal cual', { text: 'La X sobre la tierra es un contrato con alguien que no conocéis. Hay contratos que mejor no firmar.' }),
      ],
    },
    {
      title: 'Bandera de otro refugio',
      text: 'Entre las tiendas ondea una bandera que no es saqueadora: es de un refugio del valle. O la tomaron por la fuerza o hay un trato sucio entre ambos.',
      options: [
        sureOption('Robar la bandera', { loot: { tela: [1, 2] }, moral: -2, text: 'La bandera baja sin ceremonia. En el refugio, algunos la reconocerán. Y algunos harán preguntas incómodas.' }),
        sureOption('Anotarlo y volver al refugio', { moral: 2, text: 'Un refugio que negocia con saqueadores es un dato que vale más que cualquier botín. Lo lleváis de vuelta con cuidado.' }),
      ],
    },
    {
      title: 'Guardia confundido',
      text: 'Un centinela os para a la luz de la antorcha, os mira y os saluda: "Volvéis tarde, ¿botín bueno?". Os ha confundido con alguien. Aún.',
      options: [
        rollOption('Seguirle el juego hasta las cajas', 0.6, { loot: { comida: [2, 3], combustible: [1, 2] }, text: 'Asentís, cargáis "vuestro" botín y os marcháis por la puerta equivocada, que es la correcta. La confusión es el mejor disfraz.' }, { injury: 'herida_leve', text: 'El verdadero dueño de vuestra cara aparece por la izquierda. La confusión se resuelve a machetazos.' }),
        sureOption('Despediros y marchar', { text: "Saludáis con la mano y desaparecéis en la oscuridad. Los milagros no se discuten: se agradecen y se aprovechan." }),
      ],
    },
    {
      title: 'Explosivos improvisados',
      text: 'En una mesa hay bidones, cable y un teléfono viejo: los saqueadores preparan cargas para volar algo. O a alguien.',
      options: [
        rollOption('Robar los explosivos', 0.45, { loot: { chatarra: [2, 4] }, text: 'Cargáis los bidones y el cable con la suavidad de un cirujano borracho. En el refugio, esto vale como herramienta o como amenaza. Normalmente como amenaza.' }, { injury: 'quemadura', text: 'Un cable mal aislado y una chispa de despedida. Vosotros salís ardiendo y la mesa, entera.' }),
        sureOption('Cortar la mecha de todo el plan', { moral: 1, text: 'Un nudo deshecho aquí, un cable suelto allá. Los explosivos ya no funcionan y nadie sabe por qué. Que se busquen la vida.' }),
        sureOption('No tocar nada', { text: 'Los explosivos y vosotros tenéis algo en común: ambos funcionan mejor a distancia.' }),
      ],
    },
    {
      title: 'Retirada apresurada',
      text: 'El campamento se evacúa a medias: carretas cargadas, gritos de "¡vamos, vamos!". Algo los ha espantado de aquí. O alguien.',
      options: [
        rollOption('Robar lo que dejen atrás', 0.7, { loot: { comida: [2, 3], tela: [1, 2], chatarra: [1, 2] }, text: 'En el caos de la retirada, cada caja olvidada es un regalo. Cargáis hasta que las espaldas protestan.' }, { text: 'Un carretillero vuelve por la última caja justo cuando entráis. Os veis un segundo y ambos decidimos que fue un malentendido.' }),
        sureOption('Seguir sus rastros', { loot: { chatarra: [0, 1] }, text: 'La estela de la retirada deja caídas: una lona, una caja rota, un zapato. Cosecha pequeña de una desgracia ajena.' }),
      ],
    }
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
