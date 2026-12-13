export const HOURS_PER_SECOND = 24 / 120;

export const RESOURCES = [
  { id: 'comida', name: 'Comida', icon: '🍖' },
  { id: 'agua', name: 'Agua', icon: '💧' },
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
    id: 'generador', name: 'Generador', icon: '⚡', job: 'trabajar', buildable: false, powered: false,
    produces: { energia: [24, 42, 68] }, consumes: { combustible: [2, 4, 6] },
    upgradeCost: [{ madera: 12, chatarra: 12 }, { madera: 20, chatarra: 22 }],
  },
  {
    id: 'potabilizadora', name: 'Potabilizadora', icon: '💧', job: 'trabajar', buildable: false, powered: true,
    energiaUse: 10, produces: { agua: [9, 13, 19] },
    upgradeCost: [{ madera: 10, chatarra: 12 }, { madera: 18, chatarra: 20 }],
  },
  {
    id: 'invernadero', name: 'Invernadero', icon: '🌿', job: 'trabajar', buildable: false, powered: true,
    energiaUse: 8, produces: { comida: [6, 9, 14] }, uses: { semillas: 0.3 },
    upgradeCost: [{ madera: 12, chatarra: 6 }, { madera: 20, chatarra: 10 }],
  },
  {
    id: 'viviendas', name: 'Viviendas', icon: '🛏️', job: 'descansar', buildable: false, powered: false,
    capacity: [4, 8, 12], moralBonus: [0, 1, 2],
    upgradeCost: [{ madera: 10, chatarra: 4 }, { madera: 18, chatarra: 8 }],
  },
  {
    id: 'colmenar', name: 'Colmenar', icon: '🐝', job: 'trabajar', buildable: true, powered: false,
    buildCost: { madera: 14, chatarra: 4 },
    produces: { miel: [1, 2, 3] }, moralBonus: [0.5, 1, 1.5],
    upgradeCost: [{ madera: 12, chatarra: 6 }, { madera: 18, chatarra: 10 }],
  },
  {
    id: 'taller', name: 'Taller', icon: '🔨', job: 'trabajar', buildable: true, powered: false,
    buildCost: { madera: 10, chatarra: 8 },
    produces: { chatarra: [1, 2, 3] }, craft: true,
    upgradeCost: [{ madera: 10, chatarra: 8 }, { madera: 16, chatarra: 12 }],
  },
  {
    id: 'universidad', name: 'Universidad', icon: '🎓', job: 'estudiar', buildable: true, powered: true,
    buildCost: { madera: 18, chatarra: 12 }, energiaUse: 6,
    trainSpeed: [0.6, 1, 1.5],
    upgradeCost: [{ madera: 16, chatarra: 12 }, { madera: 24, chatarra: 18 }],
  },
  {
    id: 'radio', name: 'Estación de Radio', icon: '📻', job: 'trabajar', buildable: true, powered: true,
    buildCost: { madera: 14, chatarra: 14 }, energiaUse: 6,
    newcomerChance: [0.12, 0.2, 0.3], raidChance: [0.1, 0.06, 0.03],
    upgradeCost: [{ madera: 12, chatarra: 14 }, { madera: 18, chatarra: 20 }],
  },
  {
    id: 'recreacion', name: 'Recreación', icon: '🎲', job: 'trabajar', buildable: true, powered: false,
    buildCost: { madera: 12, chatarra: 4 },
    moralBonus: [1, 2, 3],
    upgradeCost: [{ madera: 10, chatarra: 4 }, { madera: 14, chatarra: 6 }],
  },
  {
    id: 'granja', name: 'Granja de Animales', icon: '🐄', job: 'trabajar', buildable: true, powered: false,
    buildCost: { madera: 16, chatarra: 6 },
    produces: { comida: [3, 5, 8] },
    upgradeCost: [{ madera: 14, chatarra: 6 }, { madera: 20, chatarra: 10 }],
  },
  {
    id: 'piscifactoria', name: 'Piscifactoría', icon: '🐟', job: 'trabajar', buildable: true, powered: true,
    buildCost: { madera: 14, chatarra: 10 }, energiaUse: 8,
    produces: { comida: [2, 4, 7] },
    upgradeCost: [{ madera: 12, chatarra: 8 }, { madera: 18, chatarra: 12 }],
  },
  {
    id: 'establo', name: 'Establo', icon: '🐎', job: 'trabajar', buildable: true, powered: false,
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
    id: 'armas', name: 'Sala de Armas y Armaduras', icon: '⚔️', job: 'trabajar', buildable: true, powered: false,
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
  infeccion: { name: 'Infección', icon: '🦠', eff: 0.5, drain: 10, worsenAfter: 36, worsensTo: null, treat: 'jarabe_mejorado' },
  resfriado: { name: 'Resfriado', icon: '🤧', eff: 0.8, drain: 0, worsenAfter: 48, worsensTo: 'infeccion', treat: 'jarabe' },
  intoxicacion: { name: 'Intoxicación', icon: '🤢', eff: 0.6, drain: 6, worsenAfter: 24, worsensTo: 'infeccion', treat: 'jarabe' },
  fractura: { name: 'Fractura', icon: '🦴', eff: 0, drain: 0, worsenAfter: 0, worsensTo: null, treat: 'vendaje', rest: true },
  agotamiento: { name: 'Agotamiento', icon: '😵', eff: 0.6, drain: 0, worsenAfter: 0, worsensTo: null, treat: null },
};

export const RECIPES = [
  { id: 'vendaje', name: 'Vendaje Medicinal', icon: '🩹', cost: { tela: 1, calendula: 1 } },
  { id: 'jarabe', name: 'Jarabe de Saúco', icon: '💊', cost: { agua: 1, sauco: 1 } },
  { id: 'jarabe_mejorado', name: 'Jarabe Mejorado', icon: '🧪', cost: { agua: 1, sauco: 1, miel: 1 } },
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
    loot: { madera: [2, 5], calendula: [1, 3], sauco: [1, 2], semillas: [0, 2], miel: [0, 1] },
  },
  {
    id: 'lago', name: 'Lago', icon: '🏞️', dist: 8, danger: 0.35,
    desc: 'Agua y peces, pero con niebla y campamentos hostiles.',
    loot: { agua: [5, 9], semillas: [0, 1], tela: [0, 2] },
  },
  {
    id: 'ciudad', name: 'Ciudad Abandonada', icon: '🏚️', dist: 12, danger: 0.55,
    desc: 'Chatarra, combustible y medicinas viejas entre edificios inestables.',
    loot: { chatarra: [2, 5], combustible: [3, 6], tela: [1, 3], semillas: [0, 1] },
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
        rollOption('Enfrentarse', 0.35, { loot: { miel: [2, 4], comida: [1, 3] }, text: 'Con esfuerzo abatís a la bestia. La carne y la miel son vuestras.' }, { injury: 'herida_grave', text: 'El oso os lanza contra un árbol. Sangráis mucho.' }),
        rollOption('Espantar con fuego', 0.6, { loot: { miel: [1, 3] }, text: 'El animal huye con el humo. Recogéis la miel.' }, { text: 'El fuego no lo asusta. Perdéis tiempo y algo de material.', lootLoss: { madera: 1 } }),
        sureOption('Retroceder', { text: 'No vale la pena arriesgar la piel por miel. Volvéis al camino.' }),
      ],
    },
    {
      title: 'Trampas de cazador',
      text: 'Casi pisáis una trampa de acero. Hay más alrededor y caza colgada.',
      options: [
        sureOption('Desactivarlas y quedárselas', { loot: { chatarra: [1, 2], comida: [1, 2] }, text: 'Manos firmes: recogéis las trampas y algo de carne seca.' }),
        rollOption('Buscar al cazador', 0.55, { loot: { comida: [2, 3] }, text: 'Un viejo cazador os observa desde su puesto. Comparte sal y consejos.' }, { injury: 'herida_leve', text: 'Eran trampas suyas y no le hacía gracia. Una pedrada en el brazo.' }),
        sureOption('Seguir de largo', { text: 'Dejáis el campamento tranquilo y avanzáis.' }),
      ],
    },
    {
      title: 'Ojos en la espesura',
      text: 'Una manada de lobos flacos os flanquea entre los árboles. Tienen más hambre que miedo.',
      options: [
        rollOption('Enfrentaros con fuego', 0.45, { loot: { comida: [2, 4] }, text: 'Un par de tiros y la manada se disuelve en el bosque. Uno queda para la olla.' }, { injury: 'herida_leve', text: 'Los lobos no retroceden. Escapáis a trompicones y alguien lleva la marca de unos dientes.' }),
        rollOption('Trepar a los árboles', 0.7, { text: 'Pasáis la noche incómodos en las ramas. Al alba los lobos ya se han ido.' }, { injury: 'herida_leve', text: 'La rama no aguanta. Caes mal, aunque los lobos deciden que no mereces el esfuerzo.' }),
        sureOption('Soltar comida y retroceder', { lootLoss: { comida: 1 }, text: 'Dejáis carne seca sobre la hojarasca. Los lobos comen y os dejan pasar. Todos ganan. Casi.' }),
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
        sureOption('Proponer un cambio', { lootLoss: { comida: 1 }, loot: { agua: [2, 4] }, text: 'Cambian agua y pescado por algo de lo vuestro. Hablan poco, pero son justos.' }),
        rollOption('Robar la pesca', 0.35, { loot: { comida: [3, 5] }, text: 'Los distraes con una piedra lanzada lejos y vaciáis sus cubos. Se lo merecen. Quizá.' }, { injury: 'herida_leve', text: 'Eran tres, no dos. Los remos hacen daño. Escapáis con las manos casi vacías.' }),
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
        rollOption('Entrar deprisa', 0.4, { loot: { tela: [2, 4], chatarra: [1, 3] }, text: 'Dos viajes, tres minutos. El humo os persigue hasta la calle.' }, { injury: 'herida_grave', text: 'El techo elige ese momento exacto para ceder. Os arrastran fuera, tosiendo y maldiciendo.' }),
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
      { label: 'Apagarlo con lo que haya', fx: st => { const s = st.randomHealthySurvivor(); if (s && Math.random() < 0.4) st.addCondition(s, 'herida_leve'); st.resources.madera = Math.max(0, st.resources.madera - 2); return 'La cadena humana funciona. Quemaduras menores y una sala ahumada.'; } },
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
  },,
];

export const NEWCOMER_STORIES = ['Ha llegado sola desde la superficie', 'La radio la atrajo con las emisiones', 'La expulsaron de otro refugio', 'Caminó tres días por el yermo'];
