# Último Refugio

Videojuego de gestión de refugio subterráneo en 2D con vista lateral, inspirado en *Fallout Shelter* (construcción y gestión) y *This War of Mine* (supervivencia sombría y decisiones morales), según el Documento de Diseño del proyecto. 87 años después del Gran Colapso, eres el nuevo Administrador.

## Prototipo actual

### Refugio y construcción
- 15 tipos de sala del documento de diseño: Puerta, Generador, Potabilizadora, Invernadero, Viviendas, Colmenar, Taller, Universidad, Estación de Radio, Recreación, **Almacén**, Granja, Piscifactoría, Establo y Correccional.
- **Almacén**: sala ampliable que agranda la despensa del refugio. Sin almacén la despensa guarda 80 de comida y agua; con almacén suma 100/220/400 según nivel. Los excedentes que no caben se pierden con un aviso en el registro ("La despensa rebosa…").
- Construcción de salas nuevas y mejoras de nivel 1→3 con costes de madera y chatarra.
- Sistema de energía: el generador consume combustible; las salas con consumo eléctrico rinden menos si falta energía.
- Cada morador tiene un oficio pre-guerra (ingeniero, agricultor, médico, explorador, soldado, maestro, mecánico) que da bonus al trabajar en salas afines. La Universidad enseña habilidades nuevas.

### Sociedad y gobierno
- 5 facciones internas (Supervivencialistas, Renacentistas, Custodios del Orden, Los del Silencio, Los Devotos) con apoyo que reacciona a tus decisiones.
- Oficina del Administrador con 4 decretos: reducir raciones, estado de emergencia, apagones controlados y trabajo obligatorio.
- Faciones al límite provocan sabotajes, deserciones y paros laborales.
- Eventos internos con decisiones: averías, incendios, brotes, conflictos entre facciones, huelgas, llegadas por radio y asaltos a la puerta.

### Exploración (el yermo)
- 5 zonas: Bosque, Lago, Ciudad Abandonada, Otros Refugios y Campamento de Saqueadores, con distancia, peligro y botín propios.
- Encuentros narrativos estilo RPG con opciones reales (pelear, huir, negociar, registrar…); el resultado depende de habilidades y del caballo del Establo (más velocidad y mejor huida).
- Catálogo de 230 encuentros repartidos por zona: **Bosque 56**, **Lago 44**, **Ciudad Abandonada 55**, **Otros Refugios 33** y **Campamentos de Saqueadores 42**. Cada zona tiene su propia prosa y sus riesgos: animales y plantas en el bosque, agua y niebla en el lago, edificios y ruinas en la ciudad, diplomacia y traición en los otros refugios, y sigilo, botín y moral en los campamentos saqueadores.
- Búsqueda enfocada: antes de partir puedes elegir qué recurso buscar en esa zona; si aparece, se obtiene el doble.
- Pool personal de eventos: al partir, la expedición se lleva una selección de **hasta 5 encuentros posibles** de la zona, elegidos según cómo esté el explorador. Salud, moral, hambre, sed, fatiga y padecimientos inclinan la selección: quien parte en buen estado encuentra más eventos manejables (y al contrario). Los eventos de una misma expedición no se repiten y, en ruta, ahora ocurren entre 2 y 4.
- Informe de expedición: al volver, el explorador presenta un informe con todo lo obtenido y los daños nuevos sufridos.

### Salud y crafteo
- Padecimientos: herida leve/grave, infección, resfriado, intoxicación, fractura y agotamiento. Sin tratamiento empeoran (p. ej. herida → infección).
- Curas según el diseño: Vendaje Medicinal (tela + caléndula), Jarabe de Saúco (agua + saúco) y Jarabe Mejorado (con miel), fabricables en el Taller.
- Un médico asignado a Viviendas trata automáticamente cada mañana si hay medicinas.

### Armas y armaduras
- Sala de Armas y Armaduras (nueva sala construible): cada nivel desbloquea equipo mejor (nivel 1: garrote / ropa acolchada; nivel 2: machete / chaleco de chatarra; nivel 3: escopeta / armadura de placas).
- El explorador se equipa automáticamente con lo mejor de la armería al partir; las armas mejoran las opciones de combate y las armaduras pueden absorber golpes y reducir heridas del regreso.
- El equipo vuelve a la armería al regresar. Si el explorador muere en el yermo, se pierde.

### Llegadas a la puerta
### Inicio de partida
- Secuencia de apertura al crear una partida: cita de Einstein en pantalla negra (clic para avanzar), registro de traspaso de mando con botón "Asumir el cargo" y, al abrir por primera vez la Oficina (Gobierno), un informe de estado confidencial.
- Notas de refuerzo de una sola vez: al revisar Gobierno por segunda vez (equilibrio de facciones), al enviar la primera expedición (la superficie) y al abrir el Diario por primera vez (las llegadas a la puerta).
- Las partidas cargadas no repiten la secuencia; las banderas se guardan junto con la partida.

- 15 eventos de nuevas llegadas según el diseño: superviviente solitario, grupos de refugiados, especialistas, familias con niños, heridos, grupos armados, huidos de otros refugios, sospechosos, emisarios, fanáticos, niños solos, grupos agresivos, llegadas masivas (raro), portadores de noticias y desertores saqueadores.
- Cada llegada es un dilema con consecuencias reales: población, recursos, moral, facciones y riesgos (espías, caballos de Troya, contagios, fugas).
- Sin radio llega gente cada 5-7 días; con la Estación de Radio construida cada 2-4 días, pero también llegan más grupos peligrosos.

### El Legado del Anterior Administrador
- Primer arco narrativo del juego, con 5 capítulos que se desbloquean por días (3, 6, 9, 12 y 15) y decisiones persistentes.
- Empieza solo a partir del día 3 con el diario del anterior Administrador en la oficina: forzarlo, guardarlo o quemarlo.
- Según tus decisiones aparecen el panel falso del almacén, una frecuencia cifrada que emite cada noche, una mensajera en la verja y, al final, la verdad sobre qué planeaba tu predecesor.
- 7 finales posibles: verdad revelada, enterrada, convertida en propaganda, quemada en el capítulo 1, o el caso registrado, declarado o culpado a los saqueadores si nunca investigaste.
- Cada decisión mueve la moral y las facciones (Renacentistas, Custodios, Escépticos, Devotos, Supervivencialistas) y la Mensajera puede unirse al refugio.

### Taller (visibilidad de recetas)
- Cuando a una receta le faltan materiales, el Taller ahora muestra exactamente qué falta ("Falta: 2× Caléndula...") y dónde conseguirlo (Bosque: caléndula, saúco y miel; Ciudad: tela). El botón se deshabilita como "Faltan materiales".

### La Verdad de la Superficie (segundo arco)
- Arco de revelaciones progresivas que empieza alrededor del día 20 si ya has hecho varias expediciones: las mediciones del yermo no cuadran con los archivos del refugio.
- Sigue con el humo doméstico en el horizonte este, la voz de otro refugio que funciona (la Radio lo adelanta; sin ella, los equipos viejos la captan igual) y termina en la gran decisión: sellar la superficie para siempre, expandirse hacia el este o montar una expedición armada.
- Si eliges expandirte, la avanzada encuentra algo bajo los campos que no aparece en ningún mapa del Colapso, y decides si contarlo al refugio o sellar el informe.
- Cada decisión mueve moral, facciones y el rumbo del refugio.

### El Camino del Refugio
- Nuevo panel en Gobierno: un registro persistente de hacia dónde se inclina tu gobierno según tus decisiones en los arcos (Supervivencia pura, Renacimiento, Autoritarismo, Aislacionismo y Expansión).
- Las decisiones de "El Legado del Anterior Administrador" y de "La Verdad de la Superficie" ya alimentan el registro; futuros eventos y decretos lo harán también.
- El rumbo dominante cambiará el tono, los eventos disponibles y el tipo de problemas del refugio en próximas actualizaciones.

### El Legado del Anterior Administrador (fase 2)
- A partir del día 25, y solo si el arco original terminó sin quemar el diario, aparecen órdenes borradas: durante el hambre grande hubo «transferencias» al ala este sellada.
- Una testigo señala a la guardia de entonces (hoy respaldada por los Custodios del Orden); en el ala este hay una celda con arañazos y un cuaderno de raciones «reasignadas».
- La segunda firma de las órdenes pertenece a un hombre que aún vive en el refugio: puedes chantajearlo, acusarlo públicamente o guardar la firma como seguro.
- Y luego, la revelación mayor: una nota con fecha posterior a su muerte. El anterior Administrador puede estar vivo, y decidir su destino es el final del arco: perdonarlo, usarlo, juzgarlo o eliminarlo en silencio.
- Si quemaste el diario en el capítulo 1, esta fase nunca se abre. Si archivas las órdenes al principio, la fase se cierra en silencio.

### El Conflicto Interno (tercer arco)
- Nuevo sistema de **Tensión interna** (visible en Gobierno con barra y avisos): sube con la moral baja, el hambre, la brecha entre facciones, los encarcelamientos, las ejecuciones y los decretos duros; baja con la moral alta.
- Escalada narrativa según la tensión: rumores y símbolos pintados (día 12+), **huelga** que detiene la producción, **sabotaje** en una sala, **líder carismático** de la facción dominante y, con la tensión al límite, un **golpe distinto según quién domine**: los Custodios exigen el consejo permanente, los Supervivencialistas toman el almacén, los Renacentistas presentan su plan de apertura con firmas, los del Silencio preparan mochilas y los Devotos declaran el cisma.
- Termina en **La encrucijada**: reprimir todo movimiento, aliarte con el grupo dominante o sostener el equilibrio entre todos. Cada camino alimenta el Camino del Refugio.
- Encarcelar y ejecutar ya mueve la tensión; el Estado de emergencia y la reducción de raciones también.

### Diplomacia por radio
- Con la Estación de Radio emitiendo, a partir del día 10 llega el primer contacto con otro refugio (con nombre propio, aleatorio en cada partida). El tono de esa primera respuesta define la relación: abierta, cautelosa o amenazante.
- El estado de la relación (barra en Gobierno) decide qué llega por el canal: **caravanas comerciales** (tela y chatarra por comida y agua; como aliados, con regalo incluido), **peticiones de ayuda**, **emisarios hostiles que exigen tributo**, **represalias armadas** de noche y la **propuesta de alianza formal** (aviso de peligros, trueques preferentes y refugio mutuo).
- Traicionar una caravana da botín inmediato pero deja marca permanente: la relación se hunde, el otro refugio "recuerda la traición" y tarde o temprano llega la represalia. Con Puerta nivel 2 o armas en la armería se puede resistir con pérdidas menores.
- El contacto del arco La Verdad de la Superficie abre el canal diplomático directamente.

### Pandemias y cuarentena
- Las enfermedades infecciosas (resfriado, gripe, fiebre alta) **se contagian** entre moradores que conviven sin aislar: cuanto más gente sana haya, más rápido corre. La cadena es real: un resfriado sin tratar empeora a gripe, la gripe a fiebre alta y la fiebre puede terminar en infección mortal.
- En **Gobierno → Sanidad** ves a todos los enfermos con sus padecimientos y puedes tratarlos (si hay medicinas) o ponerlos en **cuarentena**: el aislado deja de contagiar, pero no trabaja, no puede salir de expedición y pierde moral día a día.
- Cada pocos días la sanidad del refugio evalúa la situación: si hay enfermos puede saltar un **brote** (toses en los pasillos), y si la cosa se extiende (3 o más enfermos a partir del día 15) llega la **pandemia**: fiebre que corre de litera en litera y moral por los suelos.
- Respuestas al brote: aislar a los enfermos (sube la tensión), repartir jarabes de saúco o dejarlo pasar. Ante la pandemia: **cuarentena total del ala enferma**, **cura masiva con Jarabe Mejorado** (cura a todos los enfermos de golpe y levanta la moral) o dejar que siga su curso, con lo que eso supone.
- Algunas llegadas del yermo vienen ya enfermas: aceptarlas sin mirar puede ser el origen del brote.

### Correccional
- Sala construible y mejorable: nivel 1 con 2 celdas, nivel 2 con 4 y nivel 3 con 6.
- En la pestaña **Gobierno** puedes encarcelar a cualquier morador y decidir su régimen: celda común, trabajos forzados (producen chatarra y madera), aislamiento total o reeducación (lo libera en 3 días con la moral recuperada).
- También puedes liberar o ejecutar. Cada decisión mueve las facciones: los Custodios del Orden aplauden la mano dura; los Renacentistas la detestan. Un preso hundido en la moral puede fugarse.
- El evento de denuncia de delito te obliga a juzgar: encarcelar, castigo público o perdón.

### Inventario y dificultad
- Pestaña **Inventario** con todos los recursos del refugio y el stock de la armería (armas y armaduras por nivel).
- La interfaz principal solo muestra lo esencial: comida, agua y electricidad.
- Economía exigente pero tratable: el consumo de comida y agua se ha ajustado a la baja (raciones por morador más moderadas) y los cultivos del Invernadero rinden más (45/65/95 según nivel). Con gestión activa (construir Granja, Piscifactoría, segundo Invernadero, sembrar y tratar enfermos) el refugio aguanta; sin gestión, la escasez vuelve en pocos días.

### Causas de muerte
- Cuando un morador muere, se registra la **causa**: inanición, deshidratación, enfermedad, heridas del yermo, fuga del Correccional, ejecución o desgaste.
- La pantalla de **Game Over** muestra un desglose: "Se perdieron N moradores: X por hambre, Y por enfermedad…".

### Crisis de hambruna y sed extrema
- Cuando la comida o el agua caen a cero, el refugio entra en **crisis**: un aviso rojo parpadeante en la cabecera y, en horas (no días), un evento de decisión obligatoria.
- **Hambruna**: activar raciones mínimas, moler las semillas del invernadero o aguantar. **Sed extrema**: destilar agua quemando combustible, beber del depósito sucio (con riesgo de intoxicación) o aguantar. Ignorar la crisis tiene precio: moral por los suelos y tensión creciente.
- La crisis se repite cada día mientras dure la escasez; nadie muere ya en silencio.

### Menú principal y pausa
- Al abrir el juego aparece el **menú principal** de la consola del Administrador: Crear partida, Cargar partida (si hay guardado), Opciones y Salir.
- El botón de pausa (o la tecla Esc) abre el **menú de pausa**: Reanudar partida, Opciones y Salir al menú principal (con autoguardado).
- **Opciones** (desde cualquier menú): efecto de pantalla CRT sí/no y consejos de ayuda sí/no, guardados en el navegador.

### Cadenas de producción
- **Combustible → Electricidad**: el Generador quema combustible del inventario (2/4/6 ⛽ por día según nivel). Sin combustible, la producción cae al 40% y con el depósito vacío se queda sin generación.
- **Agua no potable → Agua**: el **Lago** y los depósitos de lluvia dan **agua no potable** (🫗, nuevo recurso en el Inventario). La Potabilizadora la consume a razón de 1:1 para producir agua potable: sin agua no potable no produce nada (se avisa en su ficha).
- **Semillas → Siembra → Cosecha**: el Invernadero ya no produce comida pasiva. Pulsa **Plantar (5 🌱)** para gastar 5 semillas (se consiguen en el Bosque, la Ciudad y misiones); el cultivo tarda unos 3 días en crecer (más rápido con trabajadores) y al madurar da una cosecha de 30/45/70 comida según nivel. Tú decides cuándo sembrar.

### Estructuras repetibles
- Se pueden construir **varias salas del mismo tipo**: más Viviendas (14 🪵 + 6 🔧 cada una), colmenares, talleres, universidades, radios, granjas, piscifactorías, establos, correccionales… Cada instancia se construye, mejora, avería y repara por separado, y admite sus propios trabajadores.
- El refugio tiene **15 huecos** de sala: la ficha de Refugio muestra el espacio libre restante y cada tipo indica cuántas unidades ya tienes.
- La capacidad de literas **suma todas las Viviendas** (4/8/12 por cada una según nivel), así que construir más viviendas es la forma de superar el límite de población.

### Alimentos y cocina de campo
- **Carne y leche van directas a la cocina**: la caza del yermo (oso, lobos, trampas) y la Granja se convierten en comida al llegar al refugio, sin pasos extra.
- **Huevos y peces: criar o comer**: cuando una expedición vuelve con huevos o peces, se abre una ventana de decisión: incubarlos (gallinas en la Granja), soltarlos (cría en la Piscifactoría) o mandarlos directos a la cocina (1 a 1 con comida). También puedes decidir luego desde las fichas de la Granja y la Piscifactoría con los botones **Incubar huevos / Soltar peces** y **Convertir en comida**.
- **Política de cría configurable**: en la ficha de la Granja y de la Piscifactoría puedes fijar una política permanente: **Preguntar siempre** (por defecto, ventana de decisión cada vez), **Siempre criar** o **Siempre a la cocina**. Con una política activa ya no se interrumpe la partida en cada cosecha.
- **Ganado en la Granja**: ahora se crían gallinas, vacas y cerdos (hasta 6 de cada tipo).
  - Las **gallinas** ponen huevos (se incuban con 3 huevos → 1 gallina nueva).
  - Las **vacas** producen leche, que pasa directa a la cocina como comida.
  - Los **cerdos**, las vacas y las gallinas se pueden **sacrificar** desde la ficha de la Granja: +5, +8 y +2 comida respectivamente.
  - Llegan por encuentros del yermo: **"Una vaca sin dueño"** y **"Cerdos asilvestrados"** en el Bosque, **"Gallinas asilvestradas"** en el Lago. Si no hay Granja operativa o se pasa del aforo, el animal va a la cocina.
- **La Granja y la Piscifactoría no producen nada hasta tener cría**: la Piscifactoría solo arranca cuando le sueltas peces traídos del exterior (del Lago o de expediciones) y la Granja solo cuando tiene animales (huevos para incubar, vacas o cerdos traídos del yermo). Sin animales, su ficha avisa "SIN ANIMALES: NO produce". Con gallinas produce huevos; con gallinas y vacas produce huevos y leche.

### Nuevos ítems y medicinas avanzadas
- **Propóleo**: el Colmenar lo produce desde nivel 2. **Tónico de Propóleo** (propóleo + miel): cura la gripe y la fiebre alta mejor que el jarabe normal (el jarabe sigue sirviendo).
- **Infusión de Sauce** (corteza de sauce + agua + carbón activado): el tratamiento de la intoxicación. El **Carbón Activado** se fabrica con madera.
- **Extracto de Llantén** (llantén + alcohol): cura las infecciones. La corteza de sauce y el llantén crecen en el Bosque y el Lago; el alcohol se encuentra en la Ciudad.
- **Quemadura**: nueva afección (incendios, edificios en llamas) que se trata con vendaje.
- **Electrónica y baterías**: se encuentran en la Ciudad Abandonada; mejorar la Radio, la Universidad o la Piscifactoría ahora también las exige.

### Población y familias
- **Límite por literas**: la población máxima la marcan las Viviendas (4/8/12 literas según nivel). Mejorar Viviendas amplía el límite. Si no queda ni una litera libre, las llegadas a la puerta se bloquean (aparece un aviso en el Diario y los grupos se alejan sin abrir ventana de decisión).
- **Embarazo nocturno (evento raro)**: cada vez que empieza la noche, si hay al menos una litera libre, hay un 5% de probabilidades de que una moradora (sin embarazo ni hijos en curso, no exploradora, no presa y no en cuarentena) quede embarazada de un compañero. El embarazo dura 4 días.
- **Ciclo de crianza en 4 etapas**:
  1. **Bebé** (6 días): la madre deja su puesto para criarlo (trabaja en nada, come medio racion) y el padre redobla la jornada (producción ×1.25).
  2. **Niño** (8 días): corre por el refugio; la madre vuelve al trabajo a medio turno (producción ×0.5). Come 1 ración diaria.
  3. **Adolescente** (10 días): entra en la escuela técnica de la Universidad y aprende una habilidad al azar. Si no hay Universidad operativa, crece sin oficio.
  4. **Adulto**: se convierte en morador pleno del refugio, heredando la habilidad aprendida, y ocupa su litera (el cupo ya estaba reservado desde que nació).
- Los hijos aparecen en la pestaña **Moradores**, sección "Criaturas del refugio", con su etapa, padres y días que faltan para crecer. Todo persiste en el guardado.

### Electricidad regulada
- El Generador se regula solo: si la reserva ya cubre un par de días de consumo, baja el régimen (y ahorra combustible); cuando la reserva baja, vuelve a pleno rendimiento. La reserva ya no crece sin fin.

### Otros
- Ciclo día/noche: de 22:00 a 6:00 todos duermen; la superficie es hostil de noche.
- Diario del refugio con la crónica de tus días.
- Guardado y carga de partida: autoguardado cada amanecer, más botones manuales de guardar, cargar y reiniciar.
- Fin de partida si todos mueren, con opción de reiniciar.

## Cómo jugar

1. Sirve el juego con cualquier servidor estático: `npx serve .` o `python3 -m http.server 8000`.
2. Abre `http://localhost:8000`.
3. Selecciona un superviviente (panel izquierdo o clic en el refugio) y haz clic en una sala para asignarle tarea (trabajar, descansar o estudiar).
4. Pestaña **Refugio**: construir y mejorar salas. **Moradores**: asignar cada persona a su sala (cuantos más trabajen en una sala, más rápido produce; cada sala tiene un límite de puestos según su nivel, y la asignación se mantiene día tras día aunque llegue la noche). **Gobierno**: decretos y facciones. **Taller**: medicinas. **Yermo**: enviar expediciones. **Inventario**: recursos y armería. **Diario**: crónica.
5. Los eventos y encuentros abren ventanas de decisión que pausan el juego.
6. Controles: pausa y velocidad 1×/3×, más 💾 Guardar, 📂 Cargar y 🔄 Reiniciar.

## Dirección de arte

Las artes conceptuales del proyecto (carpeta `art/`) están integradas en el prototipo: Generador, Potabilizadora, Invernadero, Viviendas, Colmenar, Granja, Sala Recreativa, Puerta y Correccional muestran su ilustración según el nivel de la sala, tanto en el refugio como en los paneles. La Sala de Armas y la Estación de Radio usan su arte único (no cambian al subir de nivel), y la Oficina del Administrador ilumina la pestaña de Gobierno.

La interfaz del juego es la **consola del Administrador**: terminal de fósforo ámbar sobre fondo oscuro, con líneas de barrido CRT, tipografía monoespaciada y marcos de computadora de época.

Los moradores se presentan como **carnets de identificación** (foto de perfil, expediente, cargo y aptitudes). Para que cada morador muestre su retrato, sube su foto a `art/` con el nombre `perfil-<nombre>.jpg` en minúsculas y sin acentos (por ejemplo `perfil-marta.jpg`, `perfil-andres.jpg`, `perfil-oscar.jpg`); los nombres válidos son los del pool del juego: Marta, Andrés, Lucía, Elena, Tomás, Rosa, Iván, Carmen, Pablo, Nuria, Sergio, Aurora, Vega, Matías, Alba, Óscar, Inés y Bruno. Sin foto, el carnet muestra las iniciales.

Los **iconos de ítems y afecciones** viven en `art/ui/` (recortados de las hojas de arte originales): comida, agua, chatarra, madera, caléndula, saúco, miel, jarabe, jarabe mejorado, machete, electrónica, baterías, huevos, leche, sauce, llantén, infusión y extracto, más las afecciones resfriado, quemadura, fractura, fiebre, herida, intoxicación e infección. Se muestran en el HUD, el Inventario y los carnets; los recursos sin icono propio siguen usando su emoji mientras llega su arte.

## Tecnología

- JavaScript puro (ES modules) + Canvas 2D, sin dependencias ni build.
- Preparado para empaquetarse como app con **Capacitor** (Android/iOS) o **Electron** (escritorio).

## Pruebas

Simulación headless en Node (`node --check` + scripts de simulación de 10 días con decisiones automáticas): producción de energía con combustible, agua y comida estables, expediciones con encuentros y botín, progresión de enfermedades y reacciones de facciones.

## Hoja de ruta (próximas iteraciones)

- [x] Correccional operativo: encarcelar/juzgar moradores
- [x] Primer arco narrativo: El Legado del Anterior Administrador
- [x] Fase 2 del Legado: órdenes borradas, facción implicada, chantaje y el anterior Administrador vivo
- [x] Arco 3 El Conflicto Interno: tensión interna, huelga, sabotaje, líder carismático y golpes de facción
- [x] Diplomacia por radio: otro refugio con relación, comercio, ayuda, tributos, represalias y alianza
- [x] Segundo arco narrativo: La Verdad de la Superficie
- [x] Registro del Camino del Refugio (supervivencia, renacimiento, autoridad, aislamiento, expansión)
- [ ] Radio: propaganda, comercio y diplomacia con otros refugios
- [x] Armas y armaduras para expediciones (Sala de Armas y Armaduras)
- [x] Pandemias y cuarentena: contagio real, brotes, pandemia, cuarentena en Gobierno → Sanidad y cura masiva
- [ ] Arco narrativo del anterior Administrador
- [x] Límite de población por literas de Viviendas + embarazo y crianza en 4 etapas
- [x] Construcción de estructuras repetibles (más Viviendas, más salas del mismo tipo)
- [ ] Sprites y dirección de arte final (vista lateral completa del refugio)
