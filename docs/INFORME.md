# Анатомия дрона · Drone Anatomy
## Informe de proyecto — Track 02 «Беспилотники и БПЛА»

**Curso:** «Защита и действия человека в условиях чрезвычайных ситуаций», ИТМО, 2026–2027
**Tema elegido:** «Анатомия беспилотной системы» (Anatomía de un sistema no tripulado)
**Formato declarado:** 3D / Web / motion
**Resultado esperado según el ТЗ:** exploded view / escena 3D / animación con explicaciones
**Equipo previsto:** 3–4 personas (máximo permitido para esta tema: 4)

> Documento de trabajo en español para el equipo. La web y la presentación final se entregan en ruso (idioma del curso). El sitio incorpora conmutador RU / ES (y arquitectura lista para EN).

---

## 1. Lectura del encargo y encaje de la propuesta

### 1.1 Qué pide el PDF (resumen operativo)

| Requisito | Detalle del ТЗ | Cómo lo cubre el proyecto |
|---|---|---|
| Tema | Track 02: «Анатомия беспилотной системы» — mostrar visualmente los componentes principales de una plataforma no tripulada y sus funciones | Quirófano 3D interactivo de un cuadricóptero FPV de 5" con 12 componentes seleccionables |
| Formato | 3D / Web / motion | Web app 3D (WebGL) + animaciones de despiece, flujos de energía/señal y simulador |
| Resultado | Exploded view / escena 3D / animación con explicaciones | Exploded view animado, callouts, fichas por componente y 8 capítulos guiados |
| Equipo | 1–4 personas | 3–4 roles con aportes verificables (ver §6) |
| No duplicar la lección | Debe ampliar, sistematizar o visualizar | No reproduce una clase: convierte el contenido en un modelo interactivo autónomo |
| Autonomía | Debe entenderse sin comentario oral | Textos, leyendas, fichas y fuentes dentro del propio sitio |
| Fuentes | Lista de fuentes en la presentación o en el proyecto | Página/modal «Источники» + bibliografía en la presentación |
| Presentación | Archivo aparte, autosuficiente, legible en 3–5 min, con FIO/ISU/roles/aportes, tema, audiencia, tarea educativa, concepto, proceso, recursos, resultado y aprendizajes | Esqueleto de 12 diapositivas en `docs/PRESENTACION.md` |
| Entrega | actions@itmo.ru, asunto «Онлайн задание_ИСУКапитана», presentación + proyecto o enlace | Checklist en §10 |

### 1.2 Criterios de evaluación → decisiones de diseño

| Criterio (peso) | Decisión concreta |
|---|---|
| Contenido y fiabilidad (30 %) | Cada dato técnico con fuente; cifras marcadas como «típicas de la clase 5"» y no como universales; revisión cruzada con documentación de ArduPilot/PX4, FAA/EASA y fabricantes |
| Vínculo con la práctica del track (25 %) | El sitio responde a «¿de qué está hecho un dron y qué hace cada parte?», que es literalmente el enunciado de la tema |
| Valor educativo (20 %) | Recorrido guiado en 8 capítulos, progreso de partes exploradas, comprobación de comprensión y simulador de empuje/peso |
| Calidad de ejecución (15 %) | Modelo 3D procedural, materiales PBR, animación suave, UI responsive, sin errores de consola, carga rápida |
| Claridad y accesibilidad (10 %) | Jerarquía visual tipo «manual técnico», textos breves, callouts, contraste, navegación por teclado, `prefers-reduced-motion` |

### 1.3 Audiencia y tarea educativa

- **Audiencia primaria:** estudiantes del curso que perdieron las prácticas del track 2; sin conocimientos previos de aeronáutica.
- **Audiencia secundaria:** cualquier persona que quiera entender qué hay dentro de un dron.
- **Tarea educativa:** que al terminar el recorrido el usuario pueda (a) nombrar los 12 componentes y su función, (b) explicar la cadena batería → ESC → motor → hélice y la cadena de control receptor → controlador de vuelo → ESC, (c) distinguir los sensores de navegación de la carga útil, y (d) justificar la relación empuje/peso y las reglas básicas de seguridad.

---

## 2. Referente analizado: `learn-arduino-red.vercel.app`

### 2.1 Qué es y por qué funciona

Sitio de una sola página que enseña Arduino con una placa 3D interactiva, 16 lecciones, callouts conectados por líneas guía, panel de inspector con pestañas, tarjeta de código ejecutable, progreso y una estética de «papel técnico» muy reconocible.

**Lecciones que adoptamos (no copiamos):**

1. **Un objeto central, todo gira alrededor de él.** El modelo 3D ocupa el 60–65 % del viewport; la UI se ordena en sus bordes.
2. **Callouts con línea discontinua + punto luminoso.** Enseñan sin obligar a hacer clic.
3. **Estética cálida de manual:** papel crema, tinta azul marino, acento verde azulado y ámbar, retícula y pistas de PCB de fondo, tipografía condensada + mono.
4. **Microinteracciones con recompensa:** hover, selección, progreso, botón «Run».
5. **Contenido en capas:** leyenda breve → ficha → pestañas con detalle. Nadie se ahoga en texto.

### 2.2 Sistema visual medido en el referente

| Token | Valor observado | Uso en nuestro proyecto |
|---|---|---|
| Fondo papel | `#f6eddd` | Fondo del artboard |
| Tarjeta | `#fdf8ef` / `#fbf6ed` | Callouts, paneles |
| Tinta | `#26324d` | Texto principal, logo |
| Tinta suave | `#4f535a` / `#6c707a` | Texto secundario |
| Verde azulado | `#157f7d`, brillo `#1aa3a1` | Acento primario, selección, flujo de señal |
| Ámbar | `#f0a53a` | Acento secundario, flujo de energía, advertencias |
| Rojo | `#d64a3a` | Alertas, desarme, seguridad |
| Línea | `#d6c7b3`, `#bfae97` | Bordes, retícula, trazas |
| Titulares | Asap Semi Condensed (fallback Roboto Condensed para cirílico) | `--font-cond` |
| Texto | Asap (fallback Roboto) | `--font-sans` |
| Código / datos | JetBrains Mono | `--font-mono` |

### 2.3 Traducción de mecánicas al dominio del dron

| Mecánica del referente | Nuestra adaptación |
|---|---|
| Placa Arduino 3D | Cuadricóptero FPV 5" modelado por completo |
| 16 lecciones que recablean la placa | 8 capítulos que reconfiguran cámara, despiece, resaltados y flujos |
| Callouts de pines | Callouts de componentes (motor, hélice, FC, batería, cámara, VTX, GNSS, receptor) |
| Inspector Overview/Pinout/Example/Specs | Обзор / Функция / Связи / Характеристики |
| Tarjeta «Try it yourself» + Run | «Проверь в действии»: ARM + acelerador → hélices giran, el dron despega, telemetría |
| Flujo de corriente | Conmutador de flujos: energía (batería→ESC→motores) y señal (RX→FC→ESC) |
| Progreso 0/16 | Partes estudiadas 0/12 |
| 20 idiomas | RU (principal) + ES; arquitectura i18n para EN |

### 2.4 Diferencias deliberadas (valor propio, no clon)

- **Despiece real** (exploded view) como función estrella, no solo un objeto estático.
- **Simulador físico simplificado** que conecta la anatomía con el vuelo (empuje vs. peso).
- **Dos flujos visuales** (energía y señal) para explicar dos cadenas distintas.
- **Capítulos con configuración de escena** (cada capítulo «monta» el dron de una manera).
- **Fuentes y nota metodológica** visibles, requisito del curso.

---

## 3. Concepto del proyecto

**Nombre:** «Анатомия дрона» / «Anatomía del dron» — *Drone Anatomy*.
**Claim:** *«Разбери дрон. Пойми, как он летает.»* — «Desarma un dron. Entiende cómo vuela.»
**Formato:** web app 3D de una sola página, sin instalación, con enfoque de manual interactivo.

### 3.1 Plataforma modelada

Cuadricóptero FPV de 5 pulgadas en configuración **X**, clase habitual de freestyle:
- distancia entre motores ≈ 220–240 мм;
- masa al despegue ≈ 600–700 г con batería;
- 4 motores brushless 2207, 6S, ~1750–1950 KV;
- hélices 5.1" × 3 palas, pares CW/CCW;
- batería LiPo 6S 1300 мА·ч;
- controladora de vuelo + ESC 4-en-1;
- FPV analógico o HD, receptor 2.4 ГГц, GNSS;
- carga útil: cámara de acción.

> Nota metodológica: los valores son rangos típicos de la clase y se presentan como tales. La fuente de cada bloque está en `docs/FUENTES.md` y en el modal «Источники» del sitio.

### 3.2 Los 12 componentes

| # | RU | ES | Función en una frase |
|---|---|---|---|
| 1 | Рама | Chasis | Estructura que fija geometría, rigidez y centro de masas |
| 2 | Бесколлекторные двигатели | Motores brushless | Convierten energía eléctrica en par y empuje |
| 3 | Воздушные винты | Hélices | Transforman la rotación en empuje |
| 4 | Аккумулятор LiPo | Batería LiPo | Fuente de energía del conjunto |
| 5 | Регуляторы оборотов (ESC) | Reguladores ESC | Conmutan la corriente de las fases del motor |
| 6 | Полётный контроллер | Controladora de vuelo | Cerebro: lee sensores, calcula PID y reparte consignas |
| 7 | FPV-камера | Cámara FPV | Visión de baja latencia para el piloto |
| 8 | Видеопередатчик и антенна | VTX y antena | Envía el vídeo a las gafas o pantalla |
| 9 | Приёмник | Receptor RC | Recibe las órdenes del mando y aplica failsafe |
| 10 | GNSS-модуль | Módulo GNSS | Posición, rumbo y retorno automático |
| 11 | Полезная нагрузка | Carga útil | Cámara de acción / sensor de misión |
| 12 | Бузер и светодиоды | Zumbador y LEDs | Avisos sonoros y estado visual |

### 3.3 Los 8 capítulos

1. **Знакомство с дроном** — qué es un cuadricóptero, configuraciones, masa y empuje.
2. **Рама и компоновка** — fibra de carbono, brazos, apilado, vibraciones y centro de masas.
3. **Силовая установка** — batería → ESC → motor → hélice; KV, tensión, corriente, empuje/peso.
4. **Мозг: полётный контроллер** — IMU, lazo PID, mezcla de motores, firmware.
5. **Как дрон видит мир** — IMU, barómetro, GNSS, brújula y cámara; diferencia entre pilotar y navegar.
6. **Радиоканал** — 2.4 ГГц control, 5.8 ГГц vídeo, latencia, alcance, failsafe.
7. **Полезная нагрузка** — cámara de acción, estabilización, presupuesto de energía.
8. **Безопасность и проверка** — LiPo, hélices, checklist previo al vuelo, normas y ética.

Cada capítulo define: cámara, grado de despiece, partes resaltadas, flujo activo y ficha de texto. Es el equivalente a «recablear» del referente.

---

## 4. Arquitectura de información y funcionalidades

### 4.1 Pantalla principal (desktop)

```mermaid
flowchart LR
    subgraph Artboard["Artboard (fondo papel + retícula)"]
        NAV["Sidebar de iconos<br/>Home · Capítulos · Partes · Simulador · Ajustes · Idioma"]
        BRAND["Marca + claim"]
        STAGE["Escena 3D<br/>dron + callouts + líneas guía + barra de vistas"]
        STATS["Progreso<br/>partes 0/12"]
        INFO["Ficha contextual<br/>pestañas + texto + cifras"]
        SIM["Simulador<br/>ARM · acelerador · telemetría"]
        LESSONS["Tira de 8 capítulos"]
    end
    NAV --> STAGE
    STAGE --> INFO
    INFO --> SIM
    LESSONS --> STAGE
```

### 4.2 Modelo de interacción

```mermaid
flowchart TD
    A["Usuario"] -->|clic en pieza 3D| B["Seleccionar componente"]
    A -->|clic en callout| B
    A -->|elige capítulo| C["Configurar escena"]
    A -->|mueve acelerador| D["Simulación de vuelo"]
    B --> E["Ficha: Обзор · Функция · Связи · Характеристики"]
    B --> F["Progreso: +1 parte estudiada"]
    C --> G["Cámara + despiece + resaltado + flujo"]
    C --> H["Texto del capítulo"]
    D --> I["Hélices, altura, tensión, corriente, empuje"]
    D --> J["Aviso si empuje ≤ peso o batería baja"]
    E --> K["Estado persistido en localStorage"]
```

### 4.3 Backlog funcional (borrador para ir detallando)

**Must (v1, incluido en este borrador)**
- [x] Escena 3D con dron de 12 componentes, materiales PBR, sombras y entorno.
- [x] Órbita, paneo, zoom, teclas WASD/QE, presets de cámara y reset.
- [x] Exploded view animado con toggle y factor continuo.
- [x] Callouts HTML con líneas guía SVG y puntos de anclaje.
- [x] Selección por raycast + hover con resaltado.
- [x] Ficha por componente con 4 pestañas y datos.
- [x] Progreso de partes exploradas persistente.
- [x] 8 capítulos que reconfiguran la escena y muestran contenido.
- [x] Simulador ARM/acelerador con hélices, altura y telemetría.
- [x] Flujos de energía y señal animados.
- [x] RU/ES, responsive, reduced motion, navegación por teclado.
- [x] Modal de fuentes y nota metodológica.
- [x] Build de producción y despliegue en Vercel.

**Should (v1.1)**
- [ ] Quiz de 5–7 preguntas con puntuación y feedback.
- [ ] Slider de despiece manual (no solo toggle).
- [ ] Vista «sistema completo»: mando, gafas y enlace de radio en la escena.
- [ ] Versión EN completa.
- [ ] Capturas/OG image y metadatos sociales.
- [ ] Modo presentación a pantalla completa para la defensa.

**Could (v2)**
- [ ] Animación de flujo de aire y empuje por hélice.
- [ ] Comparador de clases (5" FPV vs. dron de cámara vs. ala fija).
- [ ] Audio de motores sintetizado.
- [ ] Exportar ficha PDF de cada componente.
- [ ] Tests E2E de Playwright en CI.

**Won't (por ahora)**
- Modelo GLTF externo pesado; física real de CFD; cuentas de usuario; backend.

---

## 5. Arquitectura técnica

### 5.1 Stack

| Capa | Elección | Motivo |
|---|---|---|
| Build | Vite 8 + TypeScript | Arranque rápido, build estático, ideal para Vercel |
| UI | React 19 | Componentes y estado predecibles |
| 3D | three.js (core + OrbitControls + RoomEnvironment) | Control total del modelo procedural, sin assets externos |
| Estilos | CSS propio con custom properties | Fidelidad al sistema visual, cero dependencias |
| Tipografía | @fontsource (Asap, Asap Semi Condensed, Roboto Condensed, JetBrains Mono) | Autoalojada, con subconjunto cirílico |
| Estado | React + localStorage | Progreso e idioma sin backend |
| QA | Playwright + capturas en Chromium | Verificación visual y de consola |

### 5.2 Estructura del repositorio

```mermaid
flowchart TD
    ROOT["proyect-drones/"] --> DOCS["docs/<br/>INFORME · PRESENTACION · FUENTES"]
    ROOT --> SITE["site/"]
    SITE --> SRC["src/"]
    SRC --> APP["App.tsx · main.tsx"]
    SRC --> SCENE["three/<br/>DroneScene · buildDrone · flows · materials"]
    SRC --> UI["ui/<br/>Sidebar · Brand · InfoCard · SimCard · Lessons · Callouts · Viewbar · Modals"]
    SRC --> DATA["data/<br/>parts.ts · chapters.ts · i18n/"]
    SRC --> CSS["styles/<br/>tokens.css · app.css"]
```

### 5.3 Principios de implementación

1. **Modelo procedural:** todo el dron se construye con geometría de three.js (sin GLTF). Ventajas: peso mínimo, control de piezas, despiece exacto y cero problemas de licencias.
2. **Datos separados de la vista:** `parts.ts` y `chapters.ts` son la única fuente de contenido; la UI y la escena los consumen.
3. **Un estado de escena:** `{ selectedPart, chapter, exploded, flow, sim }`; la escena reacciona con animaciones amortiguadas.
4. **Accesibilidad:** todos los controles son botones reales, foco visible, `aria-pressed`, textos alternativos y respeto a `prefers-reduced-motion`.
5. **Rendimiento:** DPR limitado, sombras suaves, materiales compartidos por pieza, sin postprocesado pesado; objetivo 60 fps en portátil integrado.

---

## 6. Equipo, roles y delegación

> **Supuesto de trabajo:** equipo de 3–4 personas. Ajustar nombres e ISU antes de la entrega. El ТЗ exige que cada persona tenga un aporte propio y verificable.

| Rol | Persona (ISU) | Zona de responsabilidad | Entregables |
|---|---|---|---|
| Capitán / 3D lead | _por completar_ | Modelo 3D, materiales, despiece, cámara, rendimiento | `buildDrone.ts`, escena, capturas de proceso |
| Web dev | _por completar_ | Arquitectura React, interacción, simulador, despliegue | App, build, enlace Vercel |
| Contenido / research | _por completar_ | Textos RU/ES, cifras, fuentes, fact-checking | `parts.ts`, `chapters.ts`, `FUENTES.md` |
| Diseño / motion | _por completar_ | Sistema visual, callouts, iconos, presentación, vídeo corto | Tokens, assets SVG, `PRESENTACION.md`/PDF |

### 6.1 Flujo de trabajo

```mermaid
flowchart LR
    R["Research + guion"] --> M["Modelo 3D blockout"]
    R --> V["Sistema visual"]
    M --> I["Integración escena"]
    V --> I
    I --> S["Simulador + capítulos"]
    S --> Q["QA visual y factual"]
    Q --> P["Presentación"]
    Q --> D["Deploy Vercel"]
    P --> E["Entrega actions@itmo.ru"]
    D --> E
```

### 6.2 Delegación ejecutada en esta sesión

| Paquete | Contenido | Salida |
|---|---|---|
| A. Investigación y fuentes | Verificación de datos de cada componente, rangos típicos, normativa y bibliografía | `docs/FUENTES.md` + correcciones a `parts.ts` |
| B. Textos y capítulos | Redacción RU de fichas y capítulos, revisión de claridad | `site/src/data/parts.ts`, `chapters.ts` |
| C. QA visual | Capturas desktop/móvil, errores de consola, contraste | `docs/QA.md` |
| D. Presentación | 12 diapositivas autosuficientes según el ТЗ | `docs/PRESENTACION.md` |

---

## 7. Contenido y fuentes

### 7.1 Esquema de ficha por componente

- **Qué es** (1–2 frases).
- **Función** (qué aporta al vuelo).
- **Conexiones** (con qué otros componentes interactúa y por qué protocolo/señal).
- **Cifras típicas** (con rango y advertencia de que depende de la clase).
- **Error común / seguridad** (1 consejo).

### 7.2 Fuentes de referencia (a verificar y ampliar en `docs/FUENTES.md`)

- ArduPilot Dev Team — documentación oficial (arquitectura de flight controller, IMU, EKF, failsafe).
- PX4 Autopilot — documentación oficial (control, estimación, seguridad).
- Betaflight — wiki oficial (FC, ESC, DShot, modos).
- ExpressLRS — documentación oficial (enlace RC, tasas de paquetes, failsafe).
- u-blox — hojas de datos de receptores GNSS (M10).
- FAA / EASA — guías de seguridad de baterías LiPo y operación de UAS.
- FAI — récords y clases de competición (contexto de clases).
- ITMO — materiales del curso y ТЗ 2026–2027.

> El sitio debe citar las fuentes en un modal accesible desde el pie y desde cada capítulo.

---

## 8. Presentación final (estructura propuesta)

1. Portada: nombre, track, formato, equipo (FIO + ISU).
2. Problema educativo y audiencia.
3. Tema y objetivo de aprendizaje (3 resultados medibles).
4. Concepto: «manual interactivo + exploded view».
5. Referente y diferencias (1 diapositiva, sin copiar).
6. Recorrido por la web (3 capturas: vista general, despiece, capítulo).
7. Cómo funciona la anatomía: las dos cadenas (energía y señal).
8. Simulador: empuje/peso y telemetría.
9. Proceso: cronograma y decisiones técnicas.
10. Roles y aportes reales de cada integrante.
11. Fuentes y verificación.
12. Resultado, enlace y aprendizajes.

Regla: cada diapositiva se entiende sin narración; 3–5 minutos de lectura.

---

## 9. Plan de trabajo (4 semanas)

```mermaid
gantt
    title Plan de producción
    dateFormat  YYYY-MM-DD
    axisFormat  %d.%m
    section Investigación
    Fuentes y guion           :a1, 2026-02-02, 7d
    Fact-checking             :a2, after a1, 5d
    section Diseño y 3D
    Blockout del dron         :b1, 2026-02-02, 5d
    Modelo final + materiales :b2, after b1, 7d
    Sistema visual y UI       :b3, 2026-02-04, 8d
    section Desarrollo
    Escena e interacción      :c1, after b2, 7d
    Capítulos y simulador     :c2, after c1, 5d
    QA y responsive           :c3, after c2, 4d
    section Entrega
    Presentación              :d1, 2026-03-02, 5d
    Deploy y entrega          :d2, after d1, 2d
```

Fechas orientativas; el ТЗ no fija plazo en el PDF (`???`). **Acción inmediata:** confirmar deadline en el LMS.

---

## 10. QA y checklist de entrega

### 10.1 Criterios de aceptación técnicos

- [ ] `npm run build` sin errores ni warnings bloqueantes.
- [ ] Sin errores en consola en Chrome/Firefox; WebGL2 disponible.
- [ ] 60 fps objetivo; DPR ≤ 2; carga < 3 s en red rápida.
- [ ] Desktop 1440×900 y móvil 390×844 usables.
- [ ] Todas las piezas se pueden seleccionar con ratón y teclado.
- [ ] Textos sin lorem ipsum; RU revisado por nativo.
- [ ] Enlaces del modal de fuentes funcionan.
- [ ] Metadatos: título, descripción, OG image.
- [ ] `prefers-reduced-motion` desactiva animaciones largas.
- [ ] Contraste AA en textos y botones.

### 10.2 Checklist del ТЗ

- [ ] Tema y equipo acordados con el curso.
- [ ] Tema no duplicado y registrado.
- [ ] Proyecto terminado y comprensible sin comentarios.
- [ ] Fuentes incluidas.
- [ ] Presentación con FIO/ISU/roles/aportes.
- [ ] Enlace o archivo adjunto listo.
- [ ] Correo a `actions@itmo.ru` con asunto `Онлайн задание_<ИСУ капитана>`.

---

## 11. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Exceso de alcance (querer un dron fotorrealista) | Alto | Modelo estilizado y legible; el valor está en la explicación, no en el render |
| WebGL no disponible en el equipo del evaluador | Medio | Mensaje de fallback con capturas y texto; la web sigue siendo navegable |
| Datos técnicos incorrectos | Alto (30 %) | Doble revisión + fuentes por bloque + lenguaje de rangos |
| Baja participación visible de algún integrante | Alto (ТЗ) | Registro de commits, capturas de proceso y tabla de aportes |
| Textos en ruso con errores | Medio | Revisión nativa + textos cortos |
| Plazo no confirmado | Medio | Entregar versión estable temprana y mejorar por iteraciones |

---

## 12. Decisiones abiertas (para el usuario)

1. **Idioma final:** RU obligatorio para el curso; ¿mantenemos ES como segundo idioma y añadimos EN?
2. **Equipo real:** nombres, ISU y número de integrantes (1–4).
3. **Tipo de dron:** mantengo el FPV 5" por su modularidad; alternativa: dron de cámara tipo consumer (más cercano al público general).
4. **Nombre:** «Анатомия дрона» vs. «Разбери дрон» vs. «Drone Anatomy».
5. **Presentación:** PDF exportado desde Markdown o PPTX/Google Slides.
6. **Deadline:** confirmar en el LMS.

---

## 13. Estado del borrador

- Informe: este documento.
- Web: `site/` (Vite + React + three.js), build de producción verificado.
- Fuentes: `docs/FUENTES.md` (investigación delegada).
- Presentación: `docs/PRESENTACION.md`.
- QA: `docs/QA.md` con capturas.

**Siguiente iteración sugerida:** cerrar las decisiones abiertas, sustituir textos provisionales por la versión revisada, añadir quiz y modo presentación, y grabar un vídeo corto de 60–90 s del despiece (refuerza el componente «motion» del formato).
