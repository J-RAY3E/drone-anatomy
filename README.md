# Анатомия дрона · Anatomía del dron

**Sitio 3D interactivo para aprender la anatomía de un dron FPV de 5″** — trabajo creativo del curso «Защита и действия человека в условиях чрезвычайных ситуаций» (ИТМО, 2026–2027), Track 02 «Анатомия беспилотной системы». Formato: **3D / Web / motion**.

> Despiece interactivo de un cuadricóptero FPV 5″ en X: 12 componentes, 8 capítulos, ficha de 5 pestañas (con guía «de cero a la práctica»), simulador de configuración con diagnóstico y modo de ruta por waypoints. Todo en ruso (principal) con conmutador a español.

---

## Arranque rápido

Requisitos: Node.js 20+ (probado con Vite 8 / React 19 / three.js 0.187).

```bash
npm --prefix site install     # dependencias
npm --prefix site run dev     # servidor de desarrollo (http://localhost:5173)
npm --prefix site run build   # build estático en site/dist/
npm --prefix site run preview # sirve site/dist/ localmente
npm --prefix site run typecheck
```

El sitio es estático tras el build: `site/dist/` puede publicarse en Vercel, Netlify, GitHub Pages o cualquier hosting estático. No hay backend.

---

## Qué incluye

- **12 piezas clicables** (raycast en 3D + lista «Детали»): рама, мотор, винт, аккумулятор, ESC, полётный контроллер, FPV-камера, VTX, приёмник, GNSS, полезная нагрузка (экшн-камера), бузер и светодиоды.
- **8 capítulos** con cámara, grado de despiece y piezas destacadas automáticas.
- **Exploded view** animado, flujos de energía y señal, micromanimaciones con propósito (hover, pop de selección) y respeto a `prefers-reduced-motion`.
- **Ficha por componente**: 5 pestañas — Обзор · Функция · Связи · Ключевое · Путь (ES: Resumen · Función · Conexiones · Claves · Ruta); «Ключевое» son claves cualitativas sin medidas ni cifras de especificación, y la pestaña «Путь» es una guía de 4 niveles por pieza (para qué sirve → cómo funciona → qué falla → práctica).
- **Sistema «Проверь в действии»**: simulador didáctico con 6 parámetros, 6 presets, telemetría, diagnóstico con acción sugerida y vuelco visible en 3D. Al recargar nunca queda armado.
- **Modo ruta** (`Маршрут`/«Ruta» o tecla `M`): vista cenital, rejilla (1 celda = 5 м), hasta 10 waypoints numerados, distancia y tiempo estimado a 12 м/с didácticos, vuelo simulado por la ruta; `Escape` sale y restaura cámara, callouts y barra.
- **Callouts** con líneas guía y resolución de colisiones (0 solapamientos / 0 fuera del escenario en 1512×900, 1280×800 y 1024×768).
- **RU / ES**, teclado (`WASD`/`QE`/`RXFL`, `M`, `Escape`), modal de **13 fuentes** enlazadas y nota metodológica.
- **Rendimiento medido**: 285 draw calls y 99 110 triángulos renderizados (presupuesto <600 / <350 000); sin errores de consola.

### Nota sobre los datos

Las explicaciones de piezas y capítulos son **cualitativas**: no incluyen medidas ni cifras de especificación, solo identificadores generales de clase (5″, 6S, 4-в-1, bandas de 2,4/5,8 ГГц). Los intervalos de referencia de la clase 5″ y las fórmulas del simulador están documentados en `docs/FUENTES.md` (§3); el simulador y el vuelo por ruta son **modelos didácticos simplificados**. En Rusia, las БВС civiles de 0,15–30 кг están sujetas a **государственный учёт** (no «registro»); el procedimiento y las reglas de vuelo deben verificarse según la normativa vigente.

---

## Estructura del repositorio

```text
proyect-drones/
├── README.md                 ← este archivo
├── tb_dz_2026-2027.pdf       ← ТЗ del curso
├── docs/
│   ├── INFORME.md            ← informe del proyecto (ES)
│   ├── FUENTES.md            ← fuentes, método de verificación y modelo del simulador
│   ├── MODELO.md             ← análisis del referente, modelo 3D, QA y rendimiento
│   ├── PRESENTACION.md       ← guion de 13 diapositivas (RU) con notas para el autor
│   ├── presentacion.html     ← presentación autocontenida 16:9
│   └── presentacion.pdf      ← exportación PDF (13 páginas)
└── site/
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx · main.tsx
        ├── components/       ← Stage, InfoCard, PartGuide, SimCard, Lessons, SourcesModal, Sidebar, Drawer, Icon…
        ├── data/             ← parts.ts, chapters.ts, sources.ts, ui.ts, types.ts
        ├── sim/              ← model.ts (física didáctica compartida) · strings.ts
        ├── three/            ← DroneScene, buildDrone, modelKit, routeLayer, textures
        └── styles/           ← app.css, reference-ui.css, sim.css, part-guide.css, route.css
```

---

## Documentación

| Documento | Contenido |
|---|---|
| [`docs/INFORME.md`](docs/INFORME.md) | Informe completo: lectura del ТЗ, concepto, arquitectura, funcionalidades, equipo y roles, QA, riesgos, límites y entrega |
| [`docs/FUENTES.md`](docs/FUENTES.md) | 13 fuentes con URL y qué respalda cada una, notas de lectura, fórmulas del simulador didáctico y matiz sobre учёт БВС |
| [`docs/MODELO.md`](docs/MODELO.md) | Referente, brechas, modelo 3D implementado, presupuesto de rendimiento y especificación del modo ruta |
| [`docs/PRESENTACION.md`](docs/PRESENTACION.md) | Guion y contenido de las 13 diapositivas (notas «Визуал:»/«ES:» solo para el autor, fuera del PDF) |
| [`docs/presentacion.html`](docs/presentacion.html) · [`docs/presentacion.pdf`](docs/presentacion.pdf) | Deck autocontenido y su PDF (13 páginas, 16:9) |

---

## Equipo y aportes

Los nombres e ISU quedan como marcadores `[ФИО, ИСУ]` en la presentación; la tabla completa de roles y evidencia verificable está en el **slidedeck, diapositiva 11**, y en `docs/INFORME.md` §6. En resumen:

| Rol | Zona de responsabilidad | Evidencia principal |
|---|---|---|
| Capitán / 3D-lead | Modelo, materiales, despiece, cámara, animaciones, modo ruta, rendimiento | `site/src/three/*`, `Stage.tsx` |
| Desarrollo web | React, interacción, simulador, estado, build y despliegue | `App.tsx`, `site/src/sim/*`, `SimCard.tsx` |
| Contenido / investigación | Textos RU/ES, claves cualitativas, fuentes, capítulos y guía | `site/src/data/*`, `docs/FUENTES.md`, `docs/INFORME.md` |
| Diseño / motion / presentación | Sistema visual, callouts, iconos, tarjetas, deck HTML/PDF | `site/src/styles/*`, `InfoCard.tsx`, `PartGuide.tsx`, `docs/presentacion.*` |

> Si la entrega es de 3 personas, redistribuir la zona de «Diseño / motion / presentación».

---

## Antes de entregar

1. Completar `[ФИО, ИСУ]`, `[URL]` y `[коммиты]` en `docs/PRESENTACION.md` y regenerar el deck/PDF si se edita el guion.
2. Publicar `site/dist/` y probar el enlace en una ventana de incógnito.
3. Revisión nativa de los textos en ruso y español.
4. Enviar a **actions@itmo.ru** con asunto **`Онлайн задание_ИСУКапитана`**, adjuntando la presentación y el enlace o archivo del proyecto.
5. Confirmar la fecha límite en el LMS: en el ТЗ figura como «???».
