# Modelo 3D: análisis de brechas frente al referente y plan de enriquecimiento

**Proyecto:** «Анатомия дрона» / «Anatomía del dron» — Track 02 «Анатомия беспилотной системы»
**Curso:** «Защита и действия человека в условиях чрезвычайных ситуаций», ИТМО, 2026–2027
**Referente visual:** `https://learn-arduino-red.vercel.app` (captura: `/tmp/opencode/ref-loaded.png`, 18.12.2026)
**Alcance:** modelo procedural del cuadricóptero FPV 5″ en `site/src/three/` (geometría, materiales, escena, modo ruta) y su puesta en escena en `site/src/components/Stage.tsx`, `site/src/styles/route.css` y `site/src/three/DroneScene.ts`.
**Documento de trabajo en español.** Los textos del sitio y la presentación se entregan en ruso.

---

## 1. Objetivo y método

El ТЗ pide una **сцена 3D / exploded view / animación con explicaciones** que permita entender la anatomía de una plataforma no tripulada sin narración. El modelo no es un fin decorativo: cada pieza debe ser reconocible, seleccionable y explicable.

Este documento:

1. descompone qué hace visualmente fuerte al referente;
2. inventaría el modelo base (geometría, materiales, escena, interacción);
3. identifica brechas concretas y su impacto didáctico/visual;
4. registra el plan de mejora y los invariantes que no se pueden romper;
5. fija presupuesto de rendimiento y criterios de aceptación verificables.

La comparación se hizo sobre capturas reales de ambos sitios a 1512×900 (referente: `ref-loaded.png`; nuestro estado base: `deck-overview-clean.png`, `deck-exploded.png`, `guide-fixed.png`, `deck-cg.png`).

---

## 2. Qué hace fuerte al referente (y qué no se copia)

| Recurso del referente | Por qué funciona | Decisión en nuestro proyecto |
|---|---|---|
| Tablero Arduino con densidad alta de componentes pequeños (pines, chips, condensadores, tornillos, serigrafía) | La vista cercana premia la inspección: siempre hay un detalle nuevo que mirar | **Adoptar:** subir densidad de detalle en motor, stack, batería, cables y tornillería |
| Materiales con contraste claro (PCB azul oscuro, metal, plásticos, serigrafía blanca) y luz direccional con sombras | El objeto se lee escultórico, no como un bloque de color | **Adoptar:** materiales más oscuros/contrastados, mejor esquema de luces y sombra de contacto |
| Tarjetas flotantes grandes con icono enmarcado, título condensado y 2 líneas | Jerarquía clarísima; se leen sin acercarse | **Adoptar con límite:** tarjetas compactas (ya hay solucionador de colisiones) pero con mejor jerarquía icono/título |
| Miniaturas ilustradas por lección (objetos 3D junto al título) | La tira de lecciones se siente un índice visual, no una lista | **Adoptar:** tiles con más riqueza gráfica (sin bitmaps pesados) |
| Trazas de circuito y marcas técnicas en el fondo | Da contexto temático y profundidad sin competir con el objeto | **Adoptar:** decoración de fondo sutil (traces/retícula) con `pointer-events: none` |
| Tarjeta «Try it yourself» con código | Conecta teoría y práctica | **No aplica:** el equivalente es el simulador v2 de configuración + diagnóstico |
| Estética papel crema | Identidad del referente | **No copiar:** identidad propia de banco técnico oscuro (madera/marrón, turquesa y ámbar) |
| Modelo estático (órbita) | Suficiente para una placa | **Superar:** despiece animado, flujos, simulación con vuelco |

---

## 3. Inventario del modelo base (v0, antes de la iteración)

Todo es procedural (sin GLTF ni assets externos). En la v0 eran `buildDrone.ts` (~680 líneas), `textures.ts` (~200 líneas), `DroneScene.ts` (~800 líneas). **Estado final v1:** `buildDrone.ts` 1 118 líneas + `modelKit.ts` 274 líneas (helpers de tornillería, cables, PCBs, pegatinas), `textures.ts` 25,8 KB (carbono, PCB, etiqueta LiPo, pantalla, lente, parche GNSS, mantel de banco de trabajo) y `routeLayer.ts` (rejilla cenital, waypoints y ruta). El inventario siguiente describe la v0 y se conserva como línea base de la comparación.

### 3.1 Piezas y geometría

| Pieza | Grupos/objetos | Geometría base | Despiece (dir, dist) |
|---|---|---|---|
| `frame` (рама) | `frameBase`, `frameTop` | Placa inferior 0.98×1.5, 4 brazos con tiras de acento, 4 postes + arandelas, jaula de cámara, placa superior 0.86×1.12 con 4 tornillos | `frameTop` sube 0.42 |
| `motor` (×4) | 4 clones de plantilla | Base, «devanado» de cobre, campana turquesa 0.2, tapa, 6 cajas oscuras como «ventanas», eje | Radial 0.58 |
| `prop` (×4) | 4 grupos | Cubo, 3 palas (geometría propia), tuerca + cono; pares CW/CCW en ámbar/turquesa | Radial 1.0 |
| `battery` | Grupo + etiqueta | Caja 0.78×0.3×1.32, etiqueta impresa, 2 correas, cables rojo/negro, conector XT60 | Atrás/arriba 1.6 |
| `esc` | Grupo | PCB 0.66×0.66, 4 MOSFET, 2 condensadores, pads dorados, 12 cables de fase cortos | Abajo 0.7 |
| `fc` | Grupo | PCB 0.56×0.56, 4 gomas, MCU+escudo, IMU, barómetro, fila de pines, USB-C | Arriba 0.9 |
| `camera` | Grupo + `camTilt` | Cuerpo 0.3×0.28×0.24, aro, lente con emisivo azul, cristal, soporte | Adelante 0.92 |
| `vtx` | Grupo | PCB 0.34×0.42, disipador con 5 aletas, chip, conector, mástil + cápsula de antena | Atrás 0.95 |
| `receiver` | Grupo | PCB 0.24×0.18, chip+escudo, 2 antenas dipolo con punta turquesa | Atrás/izq. 0.72 |
| `gps` | Grupo | Base carbono, mástil 0.5, módulo 0.175, parche cerámico, acento | Arriba/atrás 1.0 |
| `payload` | Grupo + `payloadTilt` | Cámara de acción 0.52×0.36×0.3, pantalla trasera, lente, soporte TPU | Arriba/adelante 1.12 |
| `buzzer` | Grupo | Cilindro 0.062 con tapa y orificio; tiras LED en los brazos comparten `ledMaterial` | Abajo/atrás 0.5 |

### 3.2 Texturas y materiales

- Texturas procedurales en canvas: `carbonTexture` (twill), `pcbTexture(label, base, accent)` (ESC/FC/VTX), `batteryLabelTexture`, `glowTexture`, `ringTexture`, `softShadowTexture`.
- Materiales `MeshStandardMaterial`; algunos con `emissive` base guardado en `userData` para resaltar.
- Escena: `ACESFilmicToneMapping` (exposición 1.02), `RoomEnvironment` (intensidad 0.6), hemisférica + key direccional con sombras 2048 + fill azulada + rim turquesa, plano `ShadowMaterial` (opacidad 0.16) y blob shadow 4.6×4.6.

### 3.3 Interacción y animación existentes

- Órbita (`OrbitControls`), WASD/QE, zoom, reset, 4 poses de capítulo + `FREE_POSE`/`EXPLODED_POSE`.
- Despiece animado con `damp` (excepto `reducedMotion`, que salta al valor).
- Simulador v2: `stepFlight()` compartido; altura 16 м → 1.28 unidades; pivote de inclinación en y=0.36; vuelco de morro/cola, hélices, LEDs, blob shadow.
- Flujos de energía (ámbar) y señal (turquesa) con sprites aditivos.
- Resaltado: solo pieza seleccionada (ámbar, emisivo 0.42–0.64 + pulso) o hover (turquesa, 0.55·0.6); **sin selección no hay tinte turquesa/azul**.
- Anclas: 12 objetos vacíos hijos del objeto anfitrión de cada pieza; `getAnchors()` proyecta a pantalla; `Stage.tsx` resuelve colisiones de callouts.

---

## 4. Matriz de brechas (diagnóstico)

Severidad: **A** = afecta la percepción de calidad o la lectura; **B** = mejora notable; **C** = detalle fino.

| # | Dimensión | Referente | Nuestro modelo base (v0) | Sev. | Acción |
|---|---|---|---|---|---|
| G1 | Materiales | Contraste fuerte entre PCB oscuro, metal, plásticos; reflexiones creíbles | Marco y brazos se leen como plástico azul-gris; el tejido de carbono casi no se percibe a distancia de escena; campanas turquesa uniformes; batería bloque azul claro | A | Tejido de carbono más marcado (twill + clearcoat/rugosidad), campanas grafito/anodizado con aro de acento, metales más metálicos, PCB más oscuras con serigrafía legible |
| G2 | Iluminación y sombra | Luz clave cálida + sombras claras; el objeto «pesa» | Luz relativamente plana; sombra de contacto tenue; poco rim/key | A | Reequilibrar key/fill/rim, reforzar sombra de contacto, añadir plataforma/sombra suave y contraste cálido-frío |
| G3 | Densidad de detalle | Decenas de componentes pequeños, tornillos, pines, serigrafía | Falta tornillería visible, ventanas reales de campana (hoy cajas oscuras), cables entre módulos, conectores, etiquetas pequeñas | A | Añadir tornillos/standoffs, ranuras/ventanas en campana, cables curvos (ESC↔FC, FC↔cámara/VTX/RX), conectores, etiquetas y detalles de hélice |
| G4 | Batería | — | Caja + etiqueta plana; cables y XT60 básicos | B | Etiqueta más rica (texto/estructura), correas con hebilla, cable de balance, envoltura con brillo |
| G5 | Hélices y motores | — | Palas estilizadas; raíz y cubo simples | B | Mejor silueta/brillo de pala, cubo con tornillos, tuerca nyloc, devanado de cobre visible |
| G6 | Micromanimación de selección | — | Solo cambio de emisivo + anillo; sin gesto de confirmación | B | «Pop» suave al seleccionar (escala relativa con retorno) + pulso de emisivo; hover más suave; `prefers-reduced-motion` desactiva el pop |
| G7 | Encuadre / presencia | El tablero ocupa la mayor parte del lienzo | El dron ocupa ~35 % del ancho del escenario; mucho aire alrededor | B | No romper el solucionador de callouts: ajustar como máximo pose por defecto si el test sigue en 0 solapamientos; priorizar detalle sobre zoom |
| G8 | Fondo del escenario | Trazas de circuito, marcas, papel con textura | Rejilla diagonal repetitiva, sin trazas ni marco técnico | B | Decoración CSS/escena sutil: trazas en esquinas, viñeta, marco existente; sin bloquear el raycast |
| G9 | Tarjetas de lección | Miniaturas ilustradas grandes | Tiles de icono planos | B | Tiles con fondo esquemático por capítulo, número y estado visitado |
| G10 | Callouts | Tarjetas grandes, icono enmarcado, jerarquía | Tarjetas oscuras compactas y legibles pero con jerarquía menor | C | No cambiar tamaño (invariante de colisiones); refinar contraste/icono si no altera geometría |
| G11 | Modo ruta | No existe | No existe en v0 | B | **Implementado:** rejilla cenital en perspectiva, waypoints numerados 1…10 (clic añade/quita), ruta origen→puntos→origen, vuelo simulado y salida limpia (§7) |
| G12 | Rendimiento | — | Sin medición registrada | — | Presupuestar y medir con `renderer.info` (§6) |

---

## 5. Plan de mejora y estado

### 5.1 Invariantes que no se pueden romper

1. **Sin selección no hay resaltado azul/turquesa** en el modelo (solo selección ámbar y hover).
2. **Callouts:** 0 solapamientos y 0 tarjetas fuera del escenario en 1512×900, 1280×800 y 1024×768 (`/tmp/opencode/test-callouts.mjs`). Cualquier cambio de anclas o tamaño de tarjeta exige re-ejecutarlo.
3. **Despiece:** `explode` y `applyExplode()` siguen funcionando por pieza; la selección/micromanimación no debe dejar transforms sucios.
4. **Simulador:** `stepFlight` compartido; vuelco de morro/cola, altura, LEDs y shadow siguen funcionando (CG adelantado → «УПАЛ» / «Авария: дрон упал на нос»).
5. **`prefers-reduced-motion`:** sin pop/pulso animado; despiece y cámara instantáneos.
6. **API de `DroneScene`:** métodos públicos usados por `Stage.tsx` sin cambios de firma.
7. **WebGL/SwiftShader:** la escena debe cargar sin errores de consola y renderizar estable en Chromium con SwiftShader.

### 5.2 Estado de ejecución

> Actualizar esta tabla al cerrar cada iteración.

| Bloque | Estado | Notas |
|---|---|---|
| G1 Materiales | Implementado y verificado | Carbono con tejido y cantos laminados, estátores anodizados, PCB oscuras con serigrafía, LiPo con envoltura/etiquetas; sin azul/turquesa en idle (`now-home.png`) |
| G2 Iluminación | Implementado y verificado | Rig cálido de estudio (key 2.8, fill 0.68, rims turquesa/ámbar, hemi, env 0.85), `PCFShadowMap`, mantel de banco de trabajo (oculto en modo ruta) |
| G3 Detalle geométrico | Implementado y verificado | Tornillos/standoffs, campanas con ventanas, cables entre módulos, conectores, antenas, cámara de acción, GPS, zumbador (`modelKit.ts`) |
| G4–G5 Batería/hélices/motores | Implementado y verificado | LiPo con correas/XT60/balance, palas de policarbonato ahumado con puntas de color y torsión, motores con bobinado visible |
| G6 Micromanimación selección | Implementado y verificado | Hover ámbar 0.55 con desvanecimiento; selección con pulso + pop de escala 7.5 % ease-back (~1,15 s) compuesto con despiece; `reducedMotion` desactiva el pop; sin restos tras cambios rápidos |
| G7–G8 Encuadre/fondo | Parcial deliberado | G8: retícula/trazas de circuito y viñeta en CSS (`pointer-events:none`), mantel 3D; G7: no se forzó zoom para no romper el solucionador de callouts (0/0 en 3 anchos) |
| G9–G10 Tiles/callouts | Implementado / límite consciente | G9: tiles con miniatura esquemática, número y estado; G10: tarjetas compactas sin cambiar tamaño; chip de hover reubicado abajo (`bottom:62px`) para no tapar callouts (0 solapamientos) |
| G11 Modo ruta | Implementado y verificado | `routeLayer.ts` + `Stage.tsx` + `route.css`; botón `Маршрут`/`Ruta` o tecla `M`, 12 м/с didácticos, Escape sale y restaura cámara/callouts; ver §7 |
| G12 Rendimiento | Medido dentro de presupuesto | 285 draw calls, 99 110 triángulos renderizados (58 412 únicos), 171 mallas, 19 texturas, 10 programas, 136 geometrías — frente a <600 / <350 000 (§6) |

---

## 6. Presupuesto de rendimiento y verificación

- Objetivo orientativo: **< 350 000 triángulos** y **< 600 draw calls** en la escena completa; DPR limitado a 2; sin postprocesado pesado.
- **Medición final** (`/tmp/opencode/model-metrics.mjs`, Playwright Chromium + SwiftShader, tras ~7 s de carga): **285 draw calls**, **99 110 triángulos** renderizados (**58 412** únicos en mallas), **171 mallas**, 19 texturas, 10 programas, 136 geometrías, 117 objetos que proyectan sombra. Dentro del presupuesto con margen amplio; no hizo falta fusionar ni instanciar.
- Pruebas de aceptación:
  - `npm --prefix site run typecheck` y `npm --prefix site run build` sin errores.
  - Consola sin errores en Chromium (SwiftShader).
  - Capturas 1512×900: reposo, despiece (`x`), pieza seleccionada, simulación ЦТ вперёд, modo ruta (`/tmp/opencode/deck-*.png`, `route-flight.png`).
  - `node /tmp/opencode/test-callouts.mjs` → 0/0/0 solapamientos y 0 fuera en 1512×900, 1280×800 y 1024×768.
  - `node /tmp/opencode/check-rail.mjs` → `.info-card` ~328 px, popover de parámetros dentro del rail, cierre con clic fuera.
  - `node /tmp/opencode/diag-sizes.mjs` → en 1366×768 y 1280×720 `.info-card` = 300 px (cuerpo 206 px) con 5 pestañas y texto visibles; `.rail` 510/462 px con `scrollHeight` 651 px; 1440×900 y 1512×900 sin cambios (328 px); 0 errores.
  - `node /tmp/opencode/test-sim.mjs` → ЦТ вперёд «УПАЛ», motor débil «НЕ ВЗЛЕТАЕТ», normal «В ВОЗДУХЕ» / «В ВОЗДУХЕ» ES, 0 errores.
  - `node /tmp/opencode/test-route.mjs` → entrar/salir (botón, `M`, Escape), añadir/quitar puntos, persistencia, vuelo completo, capítulo sale del modo, modal con prioridad de Escape, ES, reduced-motion ~60 ms.
  - `prefers-reduced-motion: reduce` → sin animación de pop/pulso; despiece, cámara y ruta instantáneos o de 60 ms.

---

## 7. Modo ruta (implementado)

Objetivo didáctico: mostrar la diferencia entre **pilotar** (cap. 6) y **navegar por waypoints** (cap. 5) usando GNSS/rumbo, y visualizar por qué la geometría de la ruta y la autonomía importan.

1. **Entrada:** botón «Маршрут» / «Ruta» en la barra de vistas o tecla `M` (`Escape` también sale). En modo ruta se ocultan callouts, líderes, viewbar y chip de hover; se bloquean atajos de escena (`x`, `l`) y la selección por raycast.
2. **Cámara:** vista cenital en perspectiva (`pos ≈ [0, 7.2, 0.01]`, `target [0, 0, 0]`); al salir `Stage` restaura la pose de cámara previa (la restauración vive en `Stage`, no dentro de `DroneScene.setRouteMode`).
3. **Rejilla:** `routeLayer.ts` dibuja un plano cenital con cuadrícula técnica (1 celda = 5 м simulados; área ±3,1 × ±2,6 unidades) y la ruta origen → puntos → origen; el mantel del banco de trabajo se oculta.
4. **Waypoints:** clic en la rejilla añade un punto numerado 1…10; clic a <0,2 unidades de un punto existente lo elimina (alternar); botón «Точка»/«Punto» en la barra añade un punto de ejemplo si hay hueco; botón «Очистить» borra. Distancia y tiempo estimado se calculan con velocidad de crucero didáctica de **12 м/с** (≈43 km/h, plausible para un 5″ pero simplificada y marcada como vuelo simulado). Los puntos se conservan al salir y volver a entrar (estado de `Stage`).
5. **Vuelo:** botón «Лететь» anima el dron a lo largo de la ruta con orientación al rumbo y altura simulada; «Стоп» cancela; al terminar vuelve a la pose base y notifica `onRouteDone`. Con `reducedMotion`, el vuelo se completa de forma instantánea (callback a los ~60 ms, sin interpolación larga).
6. **Textos RU/ES:** cadenas en `site/src/data/ui.ts` (HUD, barra, estados, nota de velocidad 12 м/с).
7. **QA:** `test-route.mjs` cubre escritorio, `M`/Escape, modal, cambio de capítulo, ES y reduced-motion; `mobile` sin desbordes; 0 errores de consola.

---

## 8. Próximos pasos

1. Revisión nativa de textos RU/ES y sustitución de marcadores `[ФИО, ИСУ]`/`[URL]` antes de enviar.
2. Ampliaciones opcionales fuera del alcance actual: quiz de comprobación, versión EN completa, modo presentación a pantalla completa y motion-clip de 60–90 s.
3. Re-medir rendimiento si se añade geometría nueva y re-ejecutar `test-callouts.mjs`, `test-route.mjs` y `test-sim.mjs`.
