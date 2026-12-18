# Fuentes, método de verificación y límites

**Proyecto:** «Анатомия дрона» / «Anatomía del dron» — Track 02 «Анатомия беспилотной системы»
**Curso:** «Защита и действия человека в условиях чрезвычайных ситуаций», ИТМО, 2026–2027
**Fecha de comprobación de enlaces:** 18.12.2026
**Documento sincronizado con:** `site/src/data/sources.ts` (modal «Источники» / «Fuentes» del sitio)

---

## 1. Cómo se verificó la información

1. **Fuente por afirmación.** Cada bloque técnico del sitio (12 piezas y 8 capítulos) se Contrastó con documentación oficial de proyectos abiertos (Betaflight, ArduPilot, PX4, ExpressLRS), con documentación de fabricantes (u-blox, Texas Instruments) y con normativa o guías oficiales (FAA, EASA, Воздушный кодекс РФ).
2. **Explicaciones cualitativas en el sitio.** Las fichas de piezas y los capítulos usan explicaciones y claves cualitativas: no incluyen medidas ni cifras de especificación, porque dependen de motores, hélices, batería, masa y configuración. Solo se conservan identificadores generales de clase (5″, 6S, 4-в-1, bandas de 2,4/5,8 ГГц) y los parámetros marcados como didácticos en el simulador. El modal de fuentes lo advierte.
3. **Coherencia interna.** Las referencias de clase que se conservan en este documento (masa 600–700 г, 6S, 1300 мА·ч, empuje 1,0–1,5 кг por motor, 220–240 мм) y los parámetros del simulador se contrastaron entre sí para que la explicación cualitativa del sitio no se contradiga.
4. **Separación entre dato y modelo.** El simulador del sitio es un **modelo didáctico simplificado**; sus umbrales y coeficientes no se presentan como especificaciones de fabricante (ver §3).
5. **Verificación de enlaces.** Todos los enlaces de la tabla se comprobaron con petición HTTP (código 200) el 18.12.2026, salvo el portal de la asignatura, que exige autorización y no respondió desde el entorno de desarrollo; el texto del ТЗ se comprobó contra el PDF local `tb_dz_2026-2027.pdf`.

---

## 2. Fuentes utilizadas

| # | Fuente | Organización | URL | Qué respalda | Dónde se usa en el sitio |
|---|---|---|---|---|---|
| 1 | Betaflight Wiki & Docs | Betaflight | <https://betaflight.com/docs/wiki> | Firmware de la controladora de vuelo: modos de vuelo, DShot, failsafe, OSD, configuración de receptor y telemetría. | Piezas `fc`, `esc`, `receiver`, `vtx`; capítulos 4 y 6 |
| 2 | ArduPilot Copter Documentation | ArduPilot | <https://ardupilot.org/copter/> | Arquitectura de autopiloto, lazos de control, navegación GNSS, modos de vuelo y registro de datos. | Piezas `fc`, `gps`; capítulos 4 y 5 |
| 3 | PX4 User Guide | PX4 / Dronecode | <https://docs.px4.io/main/en/> | Conceptos básicos del stack de vuelo, actuadores/ESC, asignación de motores, referencia de airframes. | Piezas `fc`, `esc`; capítulos 3 y 4 |
| 4 | ExpressLRS Documentation | ExpressLRS | <https://www.expresslrs.org/> | Enlace de radio abierto para RC: bandas de 2,4 ГГц y 868/915 МГц, tasas de paquetes, telemetría y alcance. | Pieza `receiver`; capítulo 6 |
| 5 | u-blox MAX-M10S module | u-blox | <https://www.u-blox.com/en/product/max-m10s-module> | Receptor GNSS de la familia M10: recepción concurrente de las principales constelaciones, bajo consumo, detección de interferencias. | Pieza `gps`; capítulo 5 |
| 6 | Sensored Field Oriented Control of 3-Phase Permanent Magnet Synchronous Motors (SPRABQ2, 2013) | Texas Instruments | <https://www.ti.com/lit/an/sprabq2/sprabq2.pdf> | Conmutación electrónica de motores de imán permanente, PWM y control vectorial (FOC) como principio de funcionamiento. | Piezas `motor`, `esc`; capítulo 3 |
| 7 | Register Your Drone | FAA (EE. UU.) | <https://www.faa.gov/uas/getting_started/register_drone> | Contexto internacional: registro de drones, excepción para aeronaves de 250 г o menos (0,55 lb) en operación recreativa limitada, Remote ID y vigencia. | Capítulo 8 (seguridad) |
| 8 | Remote Identification | FAA (EE. UU.) | <https://www.faa.gov/uas/getting_started/remote_id> | Identificación remota de UAV como requisito regulatorio contemporáneo. | Capítulo 8 (seguridad) |
| 9 | PackSafe: Lithium batteries | FAA (EE. UU.) | <https://www.faa.gov/hazmat/packsafe/lithium-batteries> | Riesgos de las baterías de litio: fuga térmica, daños, sobrecarga y normas de transporte. | Pieza `battery`; capítulo 8 |
| 10 | Easy Access Rules for Unmanned Aircraft Systems | EASA (UE) | <https://www.easa.europa.eu/en/document-library/regulations/easy-access-rules-unmanned-aircraft-systems> | Marco europeo de UAS: categorías Open/Specific/Certified, clases C0…C6 y requisitos de operación. | Capítulo 8 (seguridad) |
| 11 | Open category: drone operations | EASA (UE) | <https://www.easa.europa.eu/en/domains/drones-air-mobility/drones-air-mobility-landscape/open-category-drone-operations> | Operación en categoría abierta: subcategorías A1…A3, límites de masa y distancia. | Capítulo 8 (seguridad) |
| 12 | Воздушный кодекс РФ, ст. 33 (ред. от 25.05.2026) | КонсультантПлюс / РФ | <https://www.consultant.ru/document/cons_doc_LAW_13744/009711b4b9730b8597cfd79d7160a30bcae04d60/> | Registro y **государственный учёт** de aeronaves: los БВС civiles con masa máxima al despegue **de 0,15 кг a 30 кг** están sujetos a государственный учёт; el registro estatal aplica a los БВС fuera de ese supuesto. | Pieza `battery`/capítulo 8: nota «учёт БВС от 0,15 до 30 кг» |
| 13 | Творческое задание 2026/27 · Трек 02 «Беспилотники и БПЛА» | ИТМО | `tb_dz_2026-2027.pdf` (raíz del repositorio); <https://actions.itmo.ru/> | Tema, formato admitido, tamaño de equipo, estructura obligatoria de la presentación, criterios de evaluación y datos de entrega (`actions@itmo.ru`, asunto `Онлайн задание_ИСУКапитана`). | Estructura del proyecto, informe y presentación |

### Notas de lectura de las fuentes

- **Texas Instruments (SPRABQ2)** describe control vectorial de motores síncronos de imán permanente; en el sitio se cita como explicación del **principio** de conmutación electrónica, no como hoja de especificaciones de un ESC FPV concreto (muchos ESC FPV usan conmutación sin sensores, trapezoidal o FOC).
- **u-blox MAX-M10S** es un módulo de la familia M10; el sitio describe la función del GNSS en un dron FPV sin afirmar que un modelo comercial concreto incorpore exactamente ese módulo.
- **FAA y EASA** se usan como **contexto internacional** de seguridad y regulación; no son la norma aplicable en Rusia. Las reglas rusas se citan por separado (fuente 12).
- **Betaflight, ArduPilot, PX4 y ExpressLRS** son proyectos de código abierto con documentación viva; las páginas pueden cambiar de estructura, por lo que se enlaza la documentación principal y no fragmentos efímeros.

---

## 3. Qué NO es una fuente bibliográfica: el simulador didáctico

El simulador «Проверь в действии» / «Pruébalo en marcha» y las animaciones de vuelco asociadas son un **modelo físico simplificado con fines explicativos**. Sus números son parámetros del modelo, no especificaciones de un producto real:

| Elemento del simulador | Valor / fórmula | Naturaleza |
|---|---|---|
| Empuje instantáneo | `T = T_max · throttle²` (0 cuando está desarmado) | Simplificación didáctica de la relación empuje–gas |
| Batería 4S frente a 6S | factor de empuje 0,62 sobre el valor nominal 6S | Aproximación cualitativa: menos tensión ⇒ menos RPM y menos empuje |
| Paso de hélice | factor `(paso / 4,3)^0,9` | Aproximación cualitativa del efecto del paso |
| Resistencia interna por celda | `R_cell = 0,009 · 1300 / capacidad_mAh` (Ω) | Parámetro inventado para que una batería pequeña «sufra» más bajo carga |
| Caída de tensión | `V_pack = cells · 4,2 − I · R_cell · cells` | Modelo lineal de caída bajo carga; un modelo real es no lineal |
| Corriente a plena potencia | `I_full = 110 · (T_max/1200)^1,5 · (22,2 / V_nom)` (A) | Orden de magnitud plausible para 5″; no es una medición |
| Umbrales TWR | sin sustentación `< 1,0`; mínimo `< 1,35`; margen cómodo `< 1,8` | Criterios didácticos de la clase; la comunidad suele citar TWR de confort ≈ 3–4 para 5″ FPV |
| Umbrales de centrado (CG) | seguro `±6 %`; vuelco `> 11 %` | **Parámetros didácticos del modelo** para visualizar el vuelco; no existe un «±6 %» universal: el límite real depende de la geometría y del controlador |
| Umbrales de tensión | aviso `< 3,35 V/celda`; crítico `< 3,05 V/celda` | Valores prácticos orientativos bajo carga; no son un corte normativo |
| Altura máxima simulada | 16 м (mapeada a 1,28 unidades de escena) | Límite de la animación |
| Tiempo de vuelo | `capacidad · 0,8 · 60 / (1000 · I)` con corriente de víspera | Estimación de capacidad utilizable del 80 % |

**Advertencia visible en la interfaz:** cada tarjeta del simulador indica «упрощённая модель» / «modelo simplificado» y una nota al pie aclara que los números son parámetros del modelo y no sirven para planificar un vuelo real.

### Referencias de clase para el equipo (no se muestran como cifras en las fichas del sitio)

Los siguientes valores son **referencias internas de la clase 5″ FPV**, no especificaciones universales; se obtuvieron cruzando documentación de los proyectos de la tabla con prácticas de la comunidad y se dejaron como intervalos amplios. Las fichas y capítulos del sitio ya no los muestran como cifras: usan claves cualitativas.

- distancia entre motores 220–240 мм; masa al despegue 600–700 г con batería;
- motores 2207, KV 1750–1950 (para 6S); hélices 5,1″ × 3 palas; batería LiPo 6S 1300 мА·ч;
- empuje por motor con hélice 5″: 1,0–1,5 кг;
- LiPo: 4,2 V por celda al 100 %, 3,7 V nominal, almacenaje ≈ 3,8 V, descarga recomendada sin bajar de 3,3–3,5 V por celda;
- marco regulatorio ruso: umbral de 0,15 кг (fuente 12); el modal de fuentes cita el intervalo 0,15–30 кг.

Si se necesita un dato exacto de un componente concreto (por ejemplo, empuje de un motor 2207 a 6S con una hélice determinada), debe consultarse la tabla del fabricante de ese motor y hélice; el sitio no sustituye esas hojas de datos.

---

## 4. Matiz importante: учёт БВС en Rusia

El sitio evita cifras en las fichas y menciona cualitativamente el учёт estatal de las БВС civiles; el intervalo 0,15–30 кг aparece en el modal de fuentes y en este documento. El matiz correcto, según el artículo 33 del Воздушный кодекс РФ, es:

- **Registro estatal (государственная регистрация):** obligatorio para los БВС en general, salvo los БВС civiles con masa máxima al despegue **≤ 30 кг**.
- **Учёт estatal (государственный учёт):** obligatorio para los БВС civiles con masa máxima al despegue **de 0,15 кг a 30 кг** (y para ultraligeros pilotados ≤ 115 кг), a cargo del órgano federal autorizado.

Por lo tanto, un dron FPV de 5″ (≈ 0,6–0,7 кг) cae en el régimen de **учёт**, no de registro. Además:

- el **procedimiento vigente** (registro, plazos, marcas, documentos) se establece por actos normativos del Gobierno/Ministerio de Transporte y puede cambiar; el sitio no reproduce el procedimiento;
- el **uso del espacio aéreo** (permisos, zonas prohibidas, restricciones locales, NOTAM) es un régimen distinto y debe consultarse antes de cada vuelo;
- la información del sitio es **educativa** y no constituye asesoría legal.

---

## 5. Control de enlaces (18.12.2026)

| Recurso | Resultado |
|---|---|
| betaflight.com/docs/wiki | 200 OK |
| ardupilot.org/copter/ | 200 OK |
| docs.px4.io/main/en/ | 200 OK |
| expresslrs.org | 200 OK |
| u-blox.com/en/product/max-m10s-module | 200 OK (la antigua página `m10-series` devuelve 404) |
| ti.com/lit/an/sprabq2/sprabq2.pdf | 200 OK (PDF, 10 pp.) |
| faa.gov/uas/getting_started/register_drone | 200 OK |
| faa.gov/uas/getting_started/remote_id | 200 OK |
| faa.gov/hazmat/packsafe/lithium-batteries | 200 OK |
| easa.europa.eu/.../easy-access-rules-unmanned-aircraft-systems | 200 OK |
| easa.europa.eu/.../open-category-drone-operations | 200 OK |
| consultant.ru/document/cons_doc_LAW_13744/009711b4b9730b8597cfd79d7160a30bcae04d60/ | 200 OK |
| actions.itmo.ru | Sin respuesta desde el entorno de desarrollo (portal con autorización); texto del ТЗ verificado en `tb_dz_2026-2027.pdf` |

Si algún enlace deja de responder, debe sustituirse también en `site/src/data/sources.ts` para que el modal del sitio y este documento sigan coincidiendo.

---

## 6. Trazabilidad por componente y capítulo

| Pieza / capítulo | Fuentes principales |
|---|---|
| Рама / chasis; cap. 2 | Conocimiento de clase 5″ + documentos de airframes PX4/ArduPilot (configuración X, tamaños de stack) |
| Мотор, винт, ESC; cap. 3 | TI SPRABQ2 (conmutación/FOC), PX4 (actuadores/ESC), Betaflight (DShot) |
| Аккумулятор; cap. 1, 3, 8 | FAA PackSafe (litio), Воздушный кодекс РФ (учёт БВС), referencias de clase LiPo (documento) |
| Полётный контроллер, приёмник, VTX; cap. 4, 6 | Betaflight Wiki, ArduPilot Copter, ExpressLRS |
| Камера, VTX; cap. 6 | ExpressLRS (enlace de control), documentación de Betaflight (OSD/VTX), banda de 5,8 ГГц |
| GNSS; cap. 5 | u-blox MAX-M10S, ArduPilot (navegación GNSS) |
| Полезная нагрузка; cap. 7 | PX4 / ArduPilot (masa y autonomía), física de empuje/peso del simulador didáctico |
| Бузер и светодиоды; cap. 4, 8 | Betaflight (avisos, failsafe, OSD/LED), práctica de la clase |
| Безопасность; cap. 8 | FAA (registro, Remote ID, litio), EASA (categorías Open/Specific/Certified), Воздушный кодекс РФ ст. 33 |

---

*Documento de trabajo del equipo. Antes de la entrega final: sustituir los marcadores de equipo en el informe y la presentación y confirmar el plazo en el LMS.*
