# Último Refugio

Videojuego de supervivencia y gestión de refugio inspirado en *This War of Mine* y *Fallout Shelter*: administra un búnker, cuida de tus supervivientes y saca a los más valientes a saquear la ciudad en ruinas.

## Prototipo actual (v0.1)

- Vista del refugio en sección con 4 salas: Dormitorio, Cocina, Taller y Depósito.
- 3 supervivientes con roles (cocinera, mecánico, exploradora) y 5 estadísticas: vida, hambre, sed, fatiga y moral.
- Ciclo día/noche: de 22:00 a 6:00 todos duermen automáticamente.
- Recursos (comida, agua, materiales) que se consumen y se producen según las tareas asignadas.
- Expediciones de saqueo: envía a un superviviente a la superficie 6 horas; vuelve con botín… o lesionado.
- Eventos aleatorios y diario del refugio.

## Cómo jugar

1. Sirve el juego con cualquier servidor estático, por ejemplo:
   - `npx serve .`
   - o `python3 -m http.server 8000`
2. Abre `http://localhost:8000` en el navegador.
3. Haz clic en un superviviente del panel izquierdo para seleccionarlo y haz clic en una sala del refugio para asignarle una tarea (trabajar o descansar).
4. Usa el botón de cada tarjeta para enviar al superviviente de expedición. Con la exploradora el riesgo es menor y el botín mayor.
5. Controles superiores: pausa y velocidad (1× / 3×).

## Tecnología

- JavaScript pánico (ES modules) + Canvas 2D, sin dependencias ni build.
- Pensado para empaquetarse después como app con **Capacitor** (Android/iOS) o **Electron** (escritorio).

## Hoja de ruta

- [ ] Construcción y mejora de salas (nuevos niveles del refugio)
- [ ] Sistema de crafting en el taller
- [ ] Más supervivientes, personalidad y decisiones morales
- [ ] Mapa de exploración por distritos con encuentros
- [ ] Invasiones, enfermos, temporada de invierno
- [ ] Guardado y carga de partida
- [ ] Sprites y arte final
