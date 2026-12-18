# Анатомия дрона · Anatomía del dron
## Informe del proyecto — Track 02 «Анатомия беспилотной системы»

**Curso:** «Защита и действия человека в условиях чрезвычайных ситуаций», ИТМО, 2026–2027
**Tema:** «Анатомия беспилотной системы» (Анатомия дрона)
**Formato:** 3D / Web / motion — aplicación web interactiva con escena 3D, exploded view, guía por niveles y simulador didáctico
**Plataforma modelada:** cuadricóptero FPV de 5″ en configuración X
**Equipo:** 3–4 personas (campos `[ФИО, ИСУ]` pendientes de completar)
**Estado:** versión funcional completa (sitio + informe + presentación + fuentes)
**Fecha:** diciembre de 2026

> Documento de trabajo en español para el equipo. El sitio y la presentación final se entregan en ruso (idioma del curso); el sitio incorpora conmutador RU / ES. Las fichas de piezas y capítulos usan explicaciones cualitativas sin medidas ni cifras de especificación; los intervalos de referencia de la clase 5″ quedan documentados en `docs/FUENTES.md` y el simulador está marcado como modelo didáctico simplificado. Las fuentes y su método de verificación están en `docs/FUENTES.md`.

---

## 1. Lectura del encargo y encaje de la propuesta

### 1.1 Qué pide el ТЗ (resumen operativo)

Fuente: `tb_dz_2026-2027.pdf` (Творческое задание, курс «Защита и действия человека в условиях чрезвычайных ситуаций», 2026–2027).

| Requisito del ТЗ | Cómo lo cubre el proyecto |
|---|---|
| Tema del track 02: «Анатомия беспилотной системы» — mostrar visualmente los componentes principales de una plataforma no tripulada y sus funciones | Escena 3D interactiva de un cuadricóptero FPV 5″ con 12 componentes seleccionables, sus funciones, conexiones y claves cualitativas |
| Formato admitido: 3D / Web / motion; resultado esperado: exploded view / 3D-сцена / анимация с пояснениями | Web app 3D (WebGL) con exploded view animado, flujos de energía y señal, animación de vuelco por centrado y simulador |
| Equipo: 1–4 personas; cada participante con rol, zona y aporte verificable | Tabla de roles y aportes en §6; los nombres/ISU son marcadores a completar |
| No duplicar la lección: ampliar, sistematizar, visualizar, adaptar | No reproduce una clase: convierte la anatomía en un manual interactivo con guía «de cero a la práctica», capítulos con cámara y simulación de fallos de configuración |
| Autonomía: comprensible sin comentario oral | Textos, leyendas, fichas, diagnóstico del simulador y fuentes dentro del propio sitio |
| Fuentes: lista de fuentes en la presentación o en el proyecto | Modal «Источники» dentro del sitio (13 fuentes) + `docs/FUENTES.md` + diapositiva de fuentes en la presentación |
| Presentación: archivo aparte, autosuficiente, legible en 3–5 min, con nombre/track, ФИО e ИСУ, roles y aportes, tema, audiencia, tarea educativa, concepto, proceso, recursos, resultado, aprendizajes | `docs/PRESENTACION.md` (13 diapositivas) + `docs/presentacion.html` autocontenido + `docs/presentacion.pdf` |
| Entrega: `actions@itmo.ru`, asunto `Онлайн задание_ИСУКапитана`, presentación + proyecto o enlace | Checklist en §10 |

### 1.2 Criterios de evaluación → decisiones concretas

| Criterio | Decisión en el proyecto |
|---|---|
| Contenido y fiabilidad | Cada bloque técnico apoyado en documentación oficial (Betaflight, ArduPilot, PX4, ExpressLRS, u-blox, TI, FAA, EASA, Воздушный кодекс РФ); explicaciones cualitativas sin medidas ni cifras de especificación; referencias de clase y umbrales documentados aparte; simulador etiquetado como modelo simplificado; `docs/FUENTES.md` con control de enlaces y matices |
| Vínculo con la práctica del track | El recorrido responde literalmente a «¿de qué está hecho un dron y qué hace cada parte?»: 12 piezas, 2 cadenas, 8 capítulos y guía por pieza |
| Valor educativo | Guía «от нуля до практики» en 4 niveles por pieza (para qué sirve → cómo funciona → qué falla → práctica); capítulos guiados; simulador con diagnóstico y fallos visibles; progreso 0/12 |
| Calidad de ejecución | Modelo 3D procedural (sin GLTF externo), materiales PBR, animaciones suaves, UI responsive, sin errores de consola, build estático |
| Claridad y accesibilidad | Jerarquía de manual técnico, textos breves con detalle progresivo, callouts sin solapamientos, contraste, teclado, `prefers-reduced-motion` |

### 1.3 Audiencia y tarea educativa

- **Audiencia primaria:** estudiantes del curso que no cursaron las prácticas del track 2 y no tienen base de aeronáutica ni electrónica.
- **Audiencia secundaria:** cualquier persona que quiera entender qué lleva dentro un dron y por qué vuela.
- **Tarea educativa:** al terminar el recorrido el usuario debe poder:
  1. nombrar los 12 componentes de un FPV 5″ y explicar la función de cada uno;
  2. describir la cadena de energía (batería → ESC → motor → hélice) y la cadena de control (mando → receptor → controladora → ESC), distinguiendo el canal de vídeo;
  3. distinguir sensores de navegación y percepción (IMU, barómetro, GNSS, cámara) de la carga útil;
  4. justificar la relación empuje/peso (TWR), explicar por qué un centrado incorrecto o una batería insuficiente hacen fallar el vuelo y aplicar un checklist básico de seguridad.

### 1.4 Resultados de aprendizaje observables en el sitio

| Resultado | Dónde lo practica el usuario |
|---|---|
| Conocer las 12 piezas y su función | Escena 3D + ficha por pieza; contador «изучено 0/12» |
| Entender el nivel «cero a práctica» de cada pieza | Pestaña «Путь» / «Ruta»: 4 niveles por pieza en RU/ES |
| Ver las dos cadenas y el vídeo | Flujos animados de energía y señal + capítulo 6 |
| Comprender empuje/peso y fallos de configuración | Simulador: parámetros, presets, telemetría, diagnóstico y vuelco en 3D |
| Aplicar seguridad y normativa básica | Capítulo 8 + notas de seguridad por pieza + fuentes |

---

## 2. Referente analizado: `learn-arduino-red.vercel.app`

### 2.1 Qué se adopta

Sitio de una sola página que enseña Arduino con una placa 3D interactiva, lecciones, callouts con líneas guía, inspector con pestañas, tarjeta práctica y progreso. Se adoptan los principios, no el contenido ni el código:

1. **Un objeto central.** El modelo 3D ocupa la mayor parte del viewport y la interfaz se ordena en sus bordes.
2. **Callouts con línea guía.** Explican sin obligar a hacer clic; al hacer clic abren la ficha.
3. **Estética de manual técnico.** Retícula, tipografía condensada + mono, acentos de color con significado (energía / señal / alerta).
4. **Contenido en capas.** Leyenda breve → ficha → pestañas con detalle; nadie se satura de texto.
5. **Microinteracciones con recompensa.** Hover, selección, progreso, botón de prueba.

### 2.2 Traducción al dominio del dron

| Mecánica del referente | Adaptación en «Анатомия дрона» |
|---|---|
| Placa Arduino 3D | Cuadricóptero FPV 5″ procedural con 12 piezas |
| Lecciones que reconfiguran la placa | 8 capítulos que reconfiguran cámara, despiece, piezas resaltadas y flujo |
| Callouts de pines | Callouts de componentes con líneas guía y detección de solapamientos |
| Inspector con pestañas | Обзор · Функция · Связи · Ключевое · **Путь** (guía de 4 niveles) |
| Tarjeta «Try it yourself» | «Проверь в действии»: ARM + gas + parámetros de configuración + diagnóstico |
| Flujo de corriente | Conmutador de flujos: energía (ámbar) y señal (turquesa) |
| Progreso 0/16 | Piezas exploradas 0/12 + capítulos visitados |

### 2.3 Diferencias deliberadas (valor propio)

- **Exploded view animado** como función principal, no solo un objeto estático.
- **Guía «de cero a la práctica» por pieza** (4 niveles: por qué existe, cómo funciona, qué falla, práctica de selección/mantenimiento), integrada en la ficha y bilingüe RU/ES.
- **Simulador v2 configurable** que conecta anatomía y vuelo: 6 parámetros, 6 presets, telemetría y diagnóstico; los fallos se ven en el panel y en la escena 3D (el dron se vuelca de morro o de cola, las hélices se detienen, los LEDs cambian).
- **Dos flujos visuales** separados (energía y señal/vídeo).
- **Capítulos con puesta en escena** propia (cámara, despiece, piezas, flujo).
- **Estética propia de banco técnico oscuro** (madera/marrón profundo, ámbar y turquesa) en lugar de replicar el papel crema del referente.
- **Fuentes y advertencia metodológica** visibles en el propio sitio.

---

## 3. Concepto y contenido

**Nombre:** «Анатомия дрона» / «Anatomía del dron».
**Claim:** «Разбери дрон. Пойми, как он летает.» / «Desarma un dron. Entiende cómo vuela.»
**Formato:** web app 3D de una sola página, sin instalación ni backend, con enfoque de manual técnico interactivo.

### 3.1 Plataforma modelada

Cuadricóptero FPV de 5″ en configuración **X**, clase habitual de freestyle:

- distancia entre motores ≈ 220–240 мм;
- masa al despegue ≈ 600–700 г con batería;
- 4 motores brushless 2207, 6S, ~1750–1950 KV;
- hélices 5,1″ × 3 palas, pares CW/CCW;
- batería LiPo 6S 1300 мА·ч;
- controladora de vuelo + ESC 4-en-1;
- vídeo FPV, receptor 2,4 ГГц, GNSS;
- carga útil: cámara de acción.

> Nota metodológica: estos valores son referencias internas de la clase 5″ (no especificaciones de un producto concreto) y no se muestran como cifras en las fichas del sitio: allí las piezas y los capítulos usan claves cualitativas. La trazabilidad está en `docs/FUENTES.md`.

### 3.2 Los 12 componentes

| # | RU | ES | Función en una frase |
|---|---|---|---|
| 1 | Рама | Chasis | Estructura que fija geometría, rigidez y centro de masas |
| 2 | Бесколлекторный двигатель | Motor brushless | Convierte energía eléctrica en par y empuje |
| 3 | Воздушный винт | Hélice | Transforma la rotación en empuje |
| 4 | Аккумулятор LiPo | Batería LiPo | Fuente de energía del conjunto |
| 5 | Регулятор оборотов (ESC) | Regulador ESC | Conmuta la corriente de las fases del motor |
| 6 | Полётный контроллер | Controladora de vuelo | Cerebro: lee sensores, calcula PID y reparte consignas |
| 7 | FPV-камера | Cámara FPV | Visión de baja latencia para el piloto |
| 8 | Видеопередатчик и антенна | VTX y antena | Envía el vídeo a las gafas o pantalla |
| 9 | Приёмник | Receptor RC | Recibe las órdenes del mando y aplica failsafe |
| 10 | GNSS-модуль | Módulo GNSS | Posición, rumbo y retorno automático |
| 11 | Полезная нагрузка | Carga útil | Cámara de acción / sensor de misión |
| 12 | Бузер и светодиоды | Zumbador y LEDs | Avisos sonoros y estado visual |

Cada pieza tiene en `site/src/data/parts.ts`: nombre y nombre completo, resumen, descripción general, función en el vuelo (con nota de seguridad o error común), conexiones, 4 claves cualitativas sin medidas ni cifras de especificación y **guía de 4 niveles** (RU y ES).

### 3.3 Los 8 capítulos

| # | RU | ES | Contenido |
|---|---|---|---|
| 01 | Знакомство с дроном | Conoce el dron | Qué es un cuadricóptero, configuración X, masa y empuje, dos cadenas |
| 02 | Рама и компоновка | Chasis y disposición | Fibra de carbono, brazos, apilado, vibraciones, centro de masas |
| 03 | Силовая установка | Planta motriz | Batería → ESC → motor → hélice; KV, tensión, corriente, TWR |
| 04 | Мозг: полётный контроллер | El cerebro: controladora de vuelo | IMU, lazo PID, mezcla de motores, firmware |
| 05 | Как дрон видит мир | Cómo percibe el dron | IMU, barómetro, GNSS, brújula y cámara; pilotar vs. navegar |
| 06 | Радиоканал: управление и видео | Radioenlace: control y vídeo | 2,4 ГГц control, 5,8 ГГц vídeo, latencia, alcance, failsafe |
| 07 | Полезная нагрузка | Carga útil | Cámara de acción, estabilización, presupuesto de energía |
| 08 | Безопасность и предполётная проверка | Seguridad y comprobación previa | LiPo, hélices, checklist, normas y ética |

Cada capítulo define cámara, grado de despiece, piezas resaltadas, flujo activo y texto bilingüe (lead, cuerpo, puntos clave y resumen cualitativo).

### 3.4 Guía «de cero a la práctica» (pestaña «Путь» / «Ruta»)

Para cada una de las 12 piezas se añadieron 4 niveles breves y acumulativos:

1. **Para qué sirve** — necesidad y papel en el sistema.
2. **Cómo funciona** — principio físico/eléctrico en lenguaje accesible.
3. **Qué falla y errores típicos** — modos de fallo y errores de montaje.
4. **Práctica: elección y mantenimiento** — cómo elegir, revisar y mantener en un FPV 5″.

Es el principal aporte de valor educativo: convierte una ficha descriptiva en una ruta de aprendizaje autónoma, y evita que el principiante tenga que buscar en foros qué mirar primero.

### 3.5 Simulador v2: configuración, diagnóstico y fallos visibles

El simulador deja de ser un simple control de gas y pasa a ser un **laboratorio de configuración** con 6 parámetros ajustables y 6 presets:

| Parámetro | Rango | Efecto en el modelo |
|---|---|---|
| Batería (celdas) | 4S / 6S | 4S reduce el empuje disponible (factor 0,62) y aumenta la corriente necesaria |
| Capacidad | 850–1800 мА·ч | Afecta a la autonomía y a la resistencia interna (caída de tensión) |
| Empuje máx. del motor | 400–1400 г (nominal 6S, hélice 4,3″) | Escala el empuje total y la corriente a plena potencia |
| Masa | 400–1600 г | Peso a levantar; determina TWR y gas de viraje |
| Centrado (CG) | −20…+20 % | Inclina el dron; fuera de ±11 % se vuelca de morro/cola |
| Paso de hélice | 2,8–5,0″ | Escala el empuje con exponente 0,9 |

**Presets:** Норма (normal), ЦТ вперёд (CG adelantado, vuelca de morro), ЦТ назад (CG atrasado, vuelca de cola), Слабый мотор (4S, 620 г/motor, 950 г de masa), Перегруз (4S, 800 г/motor, 1500 г), Батарея 4S. Los presets arman el dron para que el fallo se vea de inmediato.

**Telemetría:** tensión del pack y por celda, corriente, potencia, empuje, TWR instantáneo y máximo, RPM, altura, tiempo de vuelo y tiempo de viraje.

**Diagnóstico:** el modelo evalúa el estado y devuelve el problema más grave con título, explicación y **cómo corregirlo**. Códigos cubiertos: vuelco de morro/cola (aviso y accidente), centrado desplazado, sin sustentación, empuje insuficiente, margen bajo, sobrepeso, caída crítica de tensión, tensión baja, nota 4S, y estados correctos (en tierra, en vuelo).

**Fallos visibles en 3D:**

- inclinación progresiva del dron según el CG y el gas;
- **vuelco hacia delante o hacia atrás** con giro del cuerpo alrededor de su centro, apoyo sobre el morro/cola, parada de hélices y LEDs rojos;
- aviso de CG con oscilación y hélices a velocidad reducida;
- LEDs que pasan de turquesa a ámbar/rojo según tensión y estado;
- sombra que se despega y se difumina con la altura;
- el dron se recupera al corregir el CG o desarmar.

La física es un modelo didáctico (empuje ∝ gas², caída de tensión lineal con la corriente, umbrales declarados en `docs/FUENTES.md` §3) y así se indica en la interfaz.

---

## 4. Arquitectura de información y funcionalidades

### 4.1 Pantalla principal (escritorio)

```mermaid
flowchart LR
    subgraph Artboard["Banco técnico (tema oscuro + retícula)"]
        NAV["Sidebar<br/>Обзор · Разделы · Детали · Настройки · Источники · Язык"]
        BRAND["Marca + claim + progreso"]
        STAGE["Escena 3D<br/>dron + callouts + flujos + barra de vistas"]
        INFO["Ficha contextual<br/>Обзор · Функция · Связи · Ключевое · Путь"]
        SIM["Simulador<br/>ARM · газ · parámetros · presets · telemetría · diagnóstico"]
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
    A -->|elige preset o mueve parámetros| D["Simulación y diagnóstico"]
    A -->|elige ajuste de vistas| V["Despiece · flujos · etiquetas · cámara"]
    A -->|Маршрут / tecla M| R["Modo ruta: rejilla cenital, waypoints 1…10, vuelo simulado"]
    B --> E["Ficha: 5 pestañas, incluida Путь (4 niveles)"]
    B --> F["Progreso: +1 pieza explorada"]
    C --> G["Cámara + despiece + resaltado + flujo"]
    C --> H["Texto del capítulo (RU/ES)"]
    D --> I["Hélices, inclinación, vuelco, altura, LEDs"]
    D --> J["Telemetría + diagnóstico con solución"]
    R --> L["Salir (M/Escape): restaura cámara, callouts y barra de vistas"]
    E --> K["Estado persistido en localStorage"]
```

### 4.3 Funcionalidades implementadas

- [x] Escena 3D con dron de 12 piezas, modelo procedural enriquecido (carbono con cantos laminados y tornillería, motores anodizados con bobinado, LiPo con envoltura/correas/XT60, PCBs oscuras con serigrafía, cámara con lente, antenas, GPS, cámara de acción, zumbador), materiales PBR, rig de luz cálido de estudio con `PCFShadowMap`, mantel de banco de trabajo y sombra de contacto.
- [x] Órbita, paneo, zoom, teclas WASD/QE/R/X/F/L, presets de cámara y reset.
- [x] Exploded view animado con toggle y factor por capítulo.
- [x] Micromanimaciones de selección: hover ámbar suave (0,55) y pop de escala 7,5 % ease-back (~1,15 s) con pulso de emisión compuesto con el despiece; desactivadas con `prefers-reduced-motion`; sin restos de transformaciones tras cambios rápidos.
- [x] Modo ruta (desktop y móvil): botón «Маршрут»/«Ruta» o tecla `M`; cámara cenital en perspectiva; rejilla técnica (1 celda = 5 м); waypoints numerados 1…10 por clic (clic de nuevo a <0,2 unidades lo elimina), botón «Точка»/«Punto» y «Очистить»; ruta origen→puntos→origen con distancia (м) y tiempo estimado a 12 м/с didácticos (marcado como vuelo simulado); «Лететь»/«Стоп» anima el dron por la ruta con rumbo y altura; al salir (botón, `M`, Escape o cambio de capítulo) se restauran cámara, callouts y barra de vistas; callouts y selección ocultos/bloqueados durante el modo; puntos conservados al reentrar; `reducedMotion` completa el vuelo en ~60 ms; textos RU/ES.
- [x] Callouts HTML con líneas guía SVG, anclajes 3D y **resolución de colisiones** (sin solapamientos ni desbordes del escenario, con obstáculos de la UI); chip de hover reubicado bajo el escenario (`bottom:62px`) para no tapar callouts; pastilla de ayuda oscura legible y degradado de scroll en la ficha.
- [x] Selección por raycast + hover con resaltado; sin selección no quedan resaltados azules/turquesa en el modelo.
- [x] Ficha por pieza con 5 pestañas; guía de 4 niveles RU/ES. En pantallas bajas de portátil (1366×768, 1280×720) la ficha mantiene 300 px mínimos y el rail derecho se desplaza para que el contenido de la pieza sea legible al hacer clic.
- [x] 8 capítulos bilingües que reconfiguran la escena.
- [x] Progreso de piezas exploradas y capítulos visitados, persistente.
- [x] Flujos animados de energía y señal.
- [x] Simulador v2 con 6 parámetros, 6 presets, telemetría, diagnóstico y vuelco en 3D; estado saneado al recargar (nunca restaura ARM).
- [x] Modal de fuentes con 13 fuentes enlazadas y nota metodológica.
- [x] RU / ES, responsive, reduced motion, navegación por teclado.
- [x] Pulido visual: banco técnico oscuro con trazas de circuito, tiles de lección ilustrados, tarjetas compactas, popover de parámetros sobre la tarjeta del simulador.
- [x] Build de producción y despliegue estático (Vercel o cualquier hosting estático).
- [x] Rendimiento medido dentro de presupuesto: 285 draw calls y 99 110 triángulos renderizados (58 412 únicos), 171 mallas, 19 texturas, 10 programas, 136 geometrías (límites <600 / <350 000).
- [x] Documentación: informe, análisis de modelo (`docs/MODELO.md`), fuentes, guion y deck autocontenido HTML/PDF, `README.md` raíz.

### 4.4 Fuera de alcance (consciente)

- Física real de vuelo o CFD; acoplamiento de los 4 motores en ejes de actitud; viento.
- Backend, cuentas de usuario, analítica.
- Quiz con puntuación, versión EN completa, exports PDF por pieza.
- Audio sintetizado de motores.

---

## 5. Arquitectura técnica

### 5.1 Stack

| Capa | Elección | Motivo |
|---|---|---|
| Build | Vite + TypeScript | Arranque rápido, build estático ideal para Vercel |
| UI | React 19 | Componentes y estado predecibles |
| 3D | three.js (core, OrbitControls, RoomEnvironment, RoundedBoxGeometry) | Modelo procedural sin assets externos |
| Estilos | CSS propio con custom properties | Sistema visual coherente, sin dependencias |
| Tipografía | @fontsource (Asap, Roboto Condensed, Roboto, JetBrains Mono) | Autoalojada, con subconjunto cirílico |
| Estado | React + localStorage | Progreso, idioma, ajustes y configuración del simulador sin backend |
| QA | Playwright + Chromium (scripts locales), `tsc --noEmit`, build de Vite | Verificación visual, funcional y de consola |

### 5.2 Estructura del repositorio

```mermaid
flowchart TD
    ROOT["proyect-drones/"] --> DOCS["docs/<br/>INFORME · MODELO · PRESENTACION · presentacion.html/.pdf · FUENTES"]
    ROOT --> README["README.md"]
    ROOT --> TZ["tb_dz_2026-2027.pdf"]
    ROOT --> SITE["site/"]
    SITE --> SRC["src/"]
    SRC --> APP["App.tsx · main.tsx"]
    SRC --> THREE["three/<br/>DroneScene · buildDrone · modelKit · routeLayer · textures"]
    SRC --> COMP["components/<br/>Stage · InfoCard · PartGuide · SimCard · Lessons · SourcesModal · Sidebar · Drawer · Icon …"]
    SRC --> SIM["sim/<br/>model.ts · strings.ts"]
    SRC --> DATA["data/<br/>parts.ts · chapters.ts · sources.ts · ui.ts · types.ts"]
    SRC --> CSS["styles/<br/>app.css · reference-ui.css · sim.css · part-guide.css · route.css"]
```

### 5.3 Decisiones de implementación

1. **Modelo procedural:** todo el dron se construye con geometría de three.js (sin GLTF). Ventajas: peso mínimo, control total de piezas, despiece exacto y cero problemas de licencias.
2. **Datos separados de la vista:** `parts.ts`, `chapters.ts`, `sources.ts`, `ui.ts` y `sim/strings.ts` son la única fuente de contenido; la UI y la escena los consumen.
3. **Modelo del simulador puro y compartido:** `sim/model.ts` contiene configuración, telemetría, integración de vuelo, evaluación de diagnóstico, presets y saneado. Lo usan tanto `SimCard` (panel) como `DroneScene` (3D) con el mismo `stepFlight`, de modo que la altura, la inclinación y el vuelco coinciden en ambos.
4. **Tilt group en la escena:** el grupo `lift` se reparenta bajo un pivote en el centro del cuerpo para que el vuelco rote alrededor del centro de masas y el morro/cola no se hundan en el suelo.
5. **Un estado de escena:** `{ selectedPart, chapter, exploded, flow, sim }`; la escena reacciona con animaciones amortiguadas.
6. **Persistencia segura:** `localStorage` guarda idioma, progreso, ajustes y `da_sim`; al recargar se fuerza `armed: false, throttle: 0` y se sanean los rangos.
7. **Accesibilidad:** controles reales, foco visible, `aria-pressed`/`aria-expanded`/`role="status"`, textos alternativos, `prefers-reduced-motion` y reducción de animaciones.
8. **Rendimiento:** DPR limitado, materiales compartidos, sin postprocesado pesado; medición con `renderer.info` (285 draw calls / 99 110 triángulos) dentro de presupuesto.
9. **Enriquecimiento 3D sin romper API:** `buildDrone.ts` + `modelKit.ts` mantienen las 12 piezas, anclas y métodos públicos de `DroneScene`; `model-metrics.mjs` y `test-callouts.mjs` validan presupuesto y colisiones tras los cambios.
10. **Modo ruta como capa de escena:** `routeLayer.ts` dibuja rejilla/waypoints/ruta en three.js (comparten perspectiva y oclusión); la interacción y el HUD viven en `Stage.tsx` + `route.css`; la restauración de cámara al salir se hace en `Stage` (no dentro de `setRouteMode`), y la velocidad 12 м/с es un parámetro didáctico declarado, no una especificación.

### 5.4 Sistema visual

Tema oscuro de «banco técnico inmersivo» (`site/src/styles/reference-ui.css`): fondo marrón/madera `#493719`, tarjetas `#30220d`, tinta clara `#e8d8b4`, turquesa `#2bd2d0` (señal/acción), ámbar `#e0a744` (energía/aviso), rojo `#dd6654` (peligro), retícula y trazas de fondo. Tipografías: Roboto Condensed (titulares), Asap (texto), JetBrains Mono (datos). El contraste se apoya en el contraste cálido/frío y en etiquetas mono.

---

## 6. Equipo, roles y aportes

> **Importante:** sustituir `[ФИО, ИСУ]` por los datos reales antes de entregar. El ТЗ exige que cada participante tenga rol, zona de responsabilidad y parte realmente realizada. Si el equipo es de 3 personas, eliminar la cuarta fila y redistribuir su zona.

| Rol | Persona (ФИО, ИСУ) | Zona de responsabilidad | Aporte verificable (archivos/artefactos) |
|---|---|---|---|
| Capitán / 3D lead | `[ФИО, ИСУ]` | Modelo 3D, materiales, despiece, cámara, animaciones, modo ruta, rendimiento | `site/src/three/buildDrone.ts`, `modelKit.ts`, `routeLayer.ts`, `DroneScene.ts`, `textures.ts`, `Stage.tsx`; capturas de la escena |
| Web dev | `[ФИО, ИСУ]` | Arquitectura React, interacción, simulador, persistencia, build y deploy | `App.tsx`, `sim/model.ts`, `sim/strings.ts`, `SimCard.tsx`, `Stage.tsx`, configuración de despliegue |
| Contenido / investigación | `[ФИО, ИСУ]` | Textos RU/ES, claves cualitativas, fuentes, fact-checking, guía de 4 niveles y capítulos | `site/src/data/parts.ts`, `chapters.ts`, `sources.ts`, `ui.ts`, `docs/FUENTES.md`, `docs/INFORME.md` |
| Diseño / motion / presentación | `[ФИО, ИСУ]` | Sistema visual, callouts, iconos, tarjetas, presentación HTML/PDF | `site/src/styles/*.css`, `Icon.tsx`, `InfoCard.tsx`, `PartGuide.tsx`, `docs/PRESENTACION.md`, `docs/presentacion.html/.pdf` |

### 6.1 Flujo de trabajo

```mermaid
flowchart LR
    R["Investigación y guion"] --> M["Modelo 3D y escena"]
    R --> V["Sistema visual"]
    M --> I["Integración y capítulos"]
    V --> I
    I --> S["Guía 4 niveles + simulador v2"]
    S --> Q["QA visual, funcional y factual"]
    Q --> P["Informe y presentación"]
    Q --> D["Build y deploy"]
    P --> E["Entrega actions@itmo.ru"]
    D --> E
```

### 6.2 Paquetes de trabajo ejecutados

| Paquete | Contenido | Salida |
|---|---|---|
| A. Investigación y fuentes | Documentación oficial, normativa, control de enlaces, distinción dato/modelo | `docs/FUENTES.md`, `site/src/data/sources.ts` |
| B. Contenido y didáctica | 12 piezas × 5 pestañas × 2 idiomas, guía 4 niveles, 8 capítulos con puesta en escena | `parts.ts`, `chapters.ts`, `PartGuide.tsx`, `part-guide.css` |
| C. Escena 3D e interacción | Modelo procedural, despiece, flujos, callouts con colisiones, selección y hover | `buildDrone.ts`, `DroneScene.ts`, `Stage.tsx`, `app.css` |
| D. Simulador v2 | Modelo puro, parámetros, presets, diagnóstico, telemetría y vuelco 3D | `sim/model.ts`, `sim/strings.ts`, `SimCard.tsx`, `sim.css`, integración en `DroneScene.ts` |
| E. Presentación y QA | 13 diapositivas RU+ES, HTML autocontenido, PDF, pruebas Playwright, build | `PRESENTACION.md`, `presentacion.html`, `presentacion.pdf`, capturas |

---

## 7. Contenido y fuentes

### 7.1 Esquema de la ficha por pieza

- **Обзор** — qué es y por qué está ahí.
- **Функция** — papel en el vuelo y nota práctica de seguridad/error común.
- **Связи** — con qué se conecta y por qué protocolo/señal.
- **Ключевое** / «Claves» — 4 claves cualitativas sin medidas ni cifras de especificación.
- **Путь** / «Ruta» — guía de 4 niveles (para qué sirve → cómo funciona → qué falla → práctica).

### 7.2 Fuentes

La lista completa, el método y el control de enlaces están en **`docs/FUENTES.md`**. Resumen:

- Documentación de proyectos abiertos: Betaflight, ArduPilot, PX4, ExpressLRS.
- Hardware: u-blox MAX-M10S (GNSS), Texas Instruments SPRABQ2 (conmutación/FOC de motores brushless).
- Seguridad y normativa: FAA (registro, Remote ID, baterías de litio), EASA (Reglas de acceso fácil UAS, categoría abierta), Воздушный кодекс РФ ст. 33 (учёт БВС от 0,15 кг).
- Encargo: `tb_dz_2026-2027.pdf` y portal de la asignatura.

**Matices documentados:** las fichas del sitio evitan medidas y cifras de especificación y usan claves cualitativas; los intervalos de referencia de la clase 5″ y los umbrales del simulador están en `docs/FUENTES.md` (§3), y el simulador es un modelo didáctico con parámetros propios (no especificaciones). En Rusia los БВС civiles de 0,15–30 кг están sujetos a **государственный учёт** (no registro estatal), y el procedimiento y las reglas de uso del espacio aéreo deben consultarse en la normativa vigente.

---

## 8. Presentación final

Estructura de 13 diapositivas (3–5 minutos de lectura), en ruso con línea de apoyo en español; archivos: `docs/PRESENTACION.md`, `docs/presentacion.html` (autocontenido, 16:9) y `docs/presentacion.pdf`.

1. Portada: nombre, track, formato, curso, equipo (`[ФИО, ИСУ]`), enlace.
2. Problema y audiencia.
3. Tema y resultados de aprendizaje.
4. Concepto y formato: manual interactivo + exploded view.
5. Referente y diferencias.
6. Recorrido por el sitio (capturas: vista general, despiece, guía de pieza).
7. Dos cadenas + vídeo.
8. Guía «de cero a la práctica» + simulador v2 (configuración, fallos, vuelco).
9. Modelo 3D y motion (procedural, materiales, animaciones, callouts).
10. Proceso y decisiones técnicas.
11. Equipo: roles y aportes verificables.
12. Fuentes y verificación.
13. Resultado, enlace, límites y próximos pasos.

Regla: cada diapositiva se entiende sin narración; las notas «Визуал» y «ES» son solo para el autor y no se exportan al PDF.

---

## 9. Proceso de trabajo

| Fase | Trabajo realizado | Artefactos |
|---|---|---|
| 1. Investigación | Lectura del ТЗ, del referente y de documentación oficial; definición de referencias de clase, textos cualitativos y fuentes | `FUENTES.md`, notas de contenido |
| 2. Contenido | 12 piezas (overview/role/connections/specs/note/guide), 8 capítulos bilingües, textos de UI | `parts.ts`, `chapters.ts`, `ui.ts` |
| 3. Diseño y 3D | Sistema visual, modelo procedural, materiales, callouts, flujos, despiece, enriquecimiento y micromanimaciones | `buildDrone.ts`, `modelKit.ts`, `DroneScene.ts`, `app.css`, `textures.ts` |
| 4. Interacción | Escena, selección/hover, capítulos, progreso, teclado, modo ruta, responsive | `Stage.tsx`, `routeLayer.ts`, `route.css`, `App.tsx`, `InfoCard.tsx`, `Lessons.tsx` |
| 5. Guía y simulador | Pestaña «Путь» (4 niveles); simulador v2 con diagnóstico y vuelco 3D | `PartGuide.tsx`, `sim/*`, `SimCard.tsx`, `sim.css` |
| 6. QA y entrega | Typecheck, build, pruebas Playwright de simulador, callouts, rail, ruta y móvil; métricas de rendimiento; presentación HTML/PDF; `README.md`; este informe | `docs/*`, `README.md`, capturas |

---

## 10. QA y checklist de entrega

### 10.1 Verificaciones realizadas

- [x] `npm --prefix site run typecheck` sin errores.
- [x] `npm --prefix site run build` sin errores (build estático en `site/dist/`).
- [x] Sin errores de consola en Chromium (Playwright) en carga y en las pruebas funcionales.
- [x] Simulador: CG adelantado → fase «УПАЛ», diagnóstico «Авария: дрон упал на нос», altura 0; CG atrasado equivalente; motor débil → «Мало тяги: на грани взлёта»; normal → «Полёт нормальный»; ES traduce fase y diagnóstico.
- [x] Persistencia: el estado del simulador se guarda y al recargar nunca queda armado.
- [x] Callouts: 0 solapamientos y 0 tarjetas fuera del escenario en 1512×900, 1280×800 y 1024×768.
- [x] Sin selección no hay resaltados azul/turquesa en el modelo; solo se iluminan la pieza seleccionada (ámbar) y la de hover.
- [x] Conmutador RU/ES en interfaz, piezas, capítulos, guía, simulador y fuentes.
- [x] Fuentes: 13 entradas enlazadas y sincronizadas con `docs/FUENTES.md`; enlaces comprobados (salvo portal con login).
- [x] `prefers-reduced-motion`: reduce animaciones de cámara, despiece, giro, wobble y pop; en modo ruta el vuelo termina de forma instantánea (~60 ms).
- [x] Revisión visual móvil (390×844): sin desbordamiento horizontal (`docX: 0`), escenario 490 px de alto, callouts ocultos en layout móvil, 0 errores de consola.
- [x] Modo ruta verificado con Playwright (`test-route.mjs`): entra por botón y por `M`; añade/quita waypoints; botón de punto y limpiar; reproduce y detiene el vuelo; persiste puntos al salir/entrar; Escape sale y restaura cámara/callouts/barra; el modal de fuentes tiene prioridad de Escape; cambiar de capítulo sale del modo; HUD en ES; reduced-motion completa en ~60 ms; móvil 390×844 sin desbordes; 0 errores de consola.
- [x] Ficha por pieza legible en portátiles: `.info-card` con `min-height:300px` y `.rail` desplazable; en 1366×768 la ficha mide 300 px (cuerpo 206 px) y en 1280×720 300 px, con las 5 pestañas y el texto visibles tras pulsar callout, malla 3D o lista «Детали»; 1440×900 y 1512×900 conservan la línea base (328 px); 0 errores de consola.
- [x] Explicaciones sin guiones largos ni medidas dudosas: piezas y capítulos en RU/ES usan claves cualitativas sin cifras de especificación; el simulador conserva sus parámetros marcados como didácticos y el modal de fuentes los umbrales normativos; verificado con `verify-rewrite.mjs` (0 guiones largos, 0 cifras de especificación en fichas, 5 pestañas visibles en 1366×768 y 0 errores de consola).
- [x] Test de humo tras el enriquecimiento 3D y el pulido UI: 0 errores de consola, 4 callouts visibles, hover-chip sin solapar callouts (`overlapsCallouts: 0`), ficha ~328 px con parámetros cerrados, popover de parámetros dentro del rail.
- [x] Métricas de rendimiento (`model-metrics.mjs`): 285 draw calls, 99 110 triángulos renderizados (58 412 únicos), 171 mallas, 19 texturas, 10 programas, 136 geometrías — dentro de <600 / <350 000.
- [x] Presentación: 13 diapositivas, sin desbordes, 0 errores de consola, 0 peticiones externas; PDF de 13 páginas 16:9 con texto exportado sin líneas «Визуал:»/«ES:».
- [ ] Revisión nativa del texto ruso y del texto español.
- [ ] Completar `[ФИО, ИСУ]` y enlaces reales (`[URL]`, commits).

### 10.2 Checklist del ТЗ

- [ ] Tema y formato acordados/registrados en el curso.
- [ ] Equipo real definido (1–4) y datos en la presentación.
- [ ] Proyecto comprensible sin comentario oral.
- [ ] Fuentes incluidas en el proyecto y en la presentación.
- [ ] Presentación con nombre, track, ФИО/ИСУ, roles, zona y aporte real.
- [ ] Enlace o archivo adjunto probado en incógnito.
- [ ] Correo a `actions@itmo.ru` con asunto `Онлайн задание_ИСУКапитана`.
- [ ] Plazo confirmado en el LMS (en el ТЗ figura «???»).

---

## 11. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Exceso de alcance (fotorrealismo, física real) | Alto | Modelo estilizado y legible; el valor está en la explicación, no en el render |
| WebGL no disponible | Medio | Mensaje de fallback con texto; el contenido y las fuentes siguen accesibles |
| Datos técnicos incorrectos | Alto | Claves cualitativas sin medidas dudosas, referencias de clase documentadas, fuentes oficiales, distinción dato/modelo, control de enlaces |
| Confusión del simulador con un simulador real | Medio | Etiqueta «упрощённая модель», nota al pie y §3 de `FUENTES.md` con las fórmulas |
| Normativa rusa mal resumida | Medio | Nota matizada (учёт 0,15–30 кг), enlace al Воздушный кодекс, aviso de que el procedimiento y las reglas de vuelo deben verificarse |
| Baja participación visible | Alto | Tabla de roles y aportes + commits/archivos; completar nombres |
| Textos en ruso con errores | Medio | Revisión nativa pendiente; textos breves |
| Plazo no confirmado | Medio | Versión estable temprana; entregar y mejorar por iteraciones |

---

## 12. Limitaciones y próximos pasos

**Limitaciones asumidas:** el simulador es didáctico (no modela actitud completa, viento ni dinámica acoplada de los 4 rotores); no hay backend ni cuentas; el modelo 3D es procedural y estilizado; la versión EN no está traducida; no hay quiz. El modo ruta usa una rejilla simplificada de 1 celda = 5 м simulados y una velocidad de crucero didáctica de 12 м/с (≈43 km/h), plausible para un 5″ pero no una especificación universal; el vuelo por ruta es simbólico y no sustituye a una planificación real.

**Próximos pasos posibles:**

1. Revisión nativa de textos y sustitución de marcadores de equipo.
2. Quiz de 5–7 preguntas con retroalimentación.
3. Versión EN completa y modo presentación a pantalla completa.
4. Capturas/OG image y metadatos sociales; grabación de un clip de 60–90 s del despiece (refuerza el componente «motion»).
5. Ampliar el modo ruta (p. ej. autonomía estimada según batería/consumo real del simulador) si se quiere mayor profundidad.

---

## 13. Estado y cómo ejecutar

- **Sitio:** `site/` — Vite + React + TypeScript + three.js. Desarrollo: `npm --prefix site install` y `npm --prefix site run dev`; build: `npm --prefix site run build`; salida estática en `site/dist/`.
- **README:** `README.md` (arranque rápido, estructura, funcionalidades, entrega).
- **Informe:** `docs/INFORME.md` (este documento).
- **Análisis del modelo 3D:** `docs/MODELO.md` (brechas frente al referente, modelo implementado, rendimiento y modo ruta).
- **Fuentes:** `docs/FUENTES.md`, sincronizado con `site/src/data/sources.ts`.
- **Presentación:** `docs/PRESENTACION.md` (guion), `docs/presentacion.html` (deck autocontenido 16:9), `docs/presentacion.pdf` (exportación).
- **ТЗ:** `tb_dz_2026-2027.pdf`.

*Fin del informe. Antes de entregar: completar nombres/ISU, URL y confirmar plazo en el LMS.*
