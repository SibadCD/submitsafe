**URL:** https://sibadcd.github.io/submitsafe/

# SubmitSafe

Aplicación web del proyecto del Progreso 3 de Interacción Humano-Computador (UDLA): el prototipo de Figma de SubmitSafe, que evaluamos en el Progreso 1 y medimos en el Progreso 2, ahora funcionando y publicado. SubmitSafe ayuda al estudiante a entregar una tarea sin confundir **archivo cargado** con **tarea entregada**.

**Equipo:** NRC 5447, Equipo 07: Davis Cuenca, Joaquín Castillo, Axel Paredes y Camila Murillo.

**Repositorio:** https://github.com/SibadCD/submitsafe

## Estado

- **Sprint 1 (cerrado):** H01 (ver estado y requisitos), H02 (seleccionar el PDF, que se conserva al recargar) y H04 (estado de error, adelantada). Detalle en [docs/05-sprints.md](docs/05-sprints.md).
- **Sprint 2:** H03, H05 y H08 (aviso de entrega pendiente, vista previa y confirmación del envío).

## Cómo probarla

1. Abrir la URL en el computador o en el celular (o `index.html` con doble clic).
2. "Seleccionar archivo (PDF válido)" y elegir un PDF de hasta 20 MB (o arrastrarlo a la zona de carga).
3. Ver el nombre y el tamaño del archivo con el estado "Pendiente de entrega"; recargar la página y comprobar que el archivo sigue ahí.
4. "Probar con archivo inválido (.docx)" muestra el estado de error.

## Qué va dónde

| Qué | Dónde | De dónde sale |
|---|---|---|
| Problema, interfaz original y qué es "funcionando" | [docs/00-proyecto.md](docs/00-proyecto.md) | Progreso 1 |
| Persona, escenario, hallazgos heurísticos | [docs/01-persona.md](docs/01-persona.md) | Progreso 1 |
| Encuesta, entrevistas y métricas (línea base) | [docs/02-investigacion.md](docs/02-investigacion.md) | Progreso 2 |
| Pantallas, textos y capturas del Figma | [docs/03-figma.md](docs/03-figma.md) y [docs/figma/](docs/figma/) | Progreso 2 (Figma y Funcionamiento de la solución) |
| Colores, tipografía y espaciado | [docs/DESIGN.md](docs/DESIGN.md) y [css/tokens.css](css/tokens.css) | Nuestro Figma |
| Historias de usuario y plan de sprints | [docs/04-backlog.md](docs/04-backlog.md) | Taller ágil (semana 11) |
| Lo que pasa en el sprint | [docs/05-sprints.md](docs/05-sprints.md) | Semana 12 (sprint 1) |
| Declaración de uso de IA | [docs/06-ia.md](docs/06-ia.md) | Cada sesión con la IA |
| Tecnología: qué usamos, cómo se ejecuta y cómo se publica | [docs/07-tecnologia.md](docs/07-tecnologia.md) | Nuestra elección |
| Instrucciones para el agente | [AGENTS.md](AGENTS.md) | Ya está escrito: no lo cambien salvo que el docente lo pida |
| Prompts listos | [prompts/](prompts/) | Para copiar y pegar |
| Skills de diseño y evaluación heurística | [.agents/skills/](.agents/skills/) | Ya están: el agente las usa al diseñar una pantalla y al revisar |
| La aplicación | `index.html`, `css/`, `js/` | La construye el agente, la revisamos nosotros |
| Nombre e ícono para instalarla en el celular | `manifest.json` e `img/` | Nuestro Figma (el emblema de la app) |

## Tecnología y publicación

La plantilla del curso (HTML, CSS y JavaScript sin build), publicada en GitHub Pages desde `main`. Cómo se ejecuta, cómo se publica y cómo está organizado el código: [docs/07-tecnologia.md](docs/07-tecnologia.md).

## Uso de IA

Se usó Claude (Anthropic) para construir el sprint 1 a partir de nuestro Figma y nuestros informes. Qué hizo la IA y qué revisamos nosotros: [docs/06-ia.md](docs/06-ia.md).

---

Plantilla original del curso: [hci-proyecto-template](https://github.com/AndSanG/hci-proyecto-template).
