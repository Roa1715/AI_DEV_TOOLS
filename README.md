# Asistente de Conocimiento Riwi — Entregables IA & Dev Tools (Trayecto 1)

Este repositorio reúne los entregables completos de las **Semanas 01, 02 y 03** del reto macro **«Asistente de Conocimiento Riwi»**. En lugar de conectar una API de inteligencia artificial a ciegas, el proyecto sigue una progresión de ingeniería disciplinada en tres fases encadenadas:

1. **Semana 01 (Maqueta UX):** Diseñar y validar con usuarios reales una interfaz honesta, accesible, con fuentes verificables y salida directa a un coach humano **antes** de escribir integraciones con LLMs.
2. **Semana 02 (IA Responsable):** Definir las reglas éticas y legales (Ley 1581 de 2012 en Colombia) y llevarlas a **guardrails ejecutables en código** (redacción de datos personales pre-modelo, bloqueo de temas de alto impacto y divulgación post-modelo).
3. **Semana 03 (Matriz de Proveedores):** Elegir el modelo/proveedor con **evidencia cuantitativa** (mismo prompt, 5 casos estandarizados, matriz ponderada con `suma(pesos) === 1`, umbral mínimo de privacidad y análisis de sensibilidad).

---

## Cómo se conectan las 3 semanas

```mermaid
flowchart LR
    S1["Semana 01: Maqueta UX (4 estados, fuente visible, aviso de límites, salida a coach)"]
    S2["Semana 02: IA Responsable (Ley 1581, sesgos, alto impacto + guardrails en Node.js)"]
    S3["Semana 03: Matriz de Proveedores (3 opciones, 5 pruebas, umbral privacidad y sensibilidad)"]
    S1 --> S2 --> S3
```

- **De Semana 01 a Semana 02:** Los compromisos prometidos en la pantalla (*«no invento datos»*, *«para salud/notas/permanencia habla con tu coach»*, *«verifica la fuente oficial»*) se convierten en reglas formales y código ejecutable (`ocultarDatosPersonales`, `detectarAltoImpacto`, `aplicarAvisoGeneracion`).
- **De Semana 02 a Semana 03:** El cumplimiento de la Ley 1581 y la minimización de terceros en la ruta de datos se traducen en el **filtro eliminatorio `privacidad >= 3`** dentro de la matriz de proveedores, descartando automáticamente intermediarios innecesarios.

---

## Mapa de carpetas

```text
IA_Dev_Tools/
├── README.md                                        # Visión general, guía de ejecución y puntos de sustentación
├── Semana_01_Maqueta_UX/
│   ├── README.md                                    # Explicación de Semana 01 y checklist de criterios
│   ├── index.html                                   # Prototipo UX navegable (sin conexión a LLM)
│   ├── styles.css                                   # Estilos accesibles de alto contraste (WCAG AA+)
│   ├── app.js                                       # Lógica local para alternar los 4 estados y simular consultas
│   ├── flujo-interaccion.md                         # Diagrama Mermaid, tabla paso a paso y decisiones UX
│   └── pruebas-usuario.md                           # Protocolo con otro equipo, fricciones, ajustes y re-prueba
├── Semana_02_IA_Responsable/
│   ├── README.md                                    # Explicación de Semana 02 y cómo correr pruebas
│   ├── decisiones-uso-responsable.md                # 3 situaciones clave, Ley 1581 y principios transversales
│   └── src/
│       ├── reglasResponsables.js                    # Guardrails pre-modelo y post-modelo (Node.js CommonJS)
│       └── pruebasReglas.js                         # Suite automatizada de 9 pruebas (OK / FALLA)
└── Semana_03_Matriz_Proveedores/
    ├── README.md                                    # Explicación de Semana 03, criterios y ejecución
    ├── matriz-seleccion-proveedor.md                # 3 opciones, prompt idéntico, 5 pruebas, pesos y sensibilidad
    └── src/
        └── matrizSeleccion.js                       # Matriz ponderada, filtro de privacidad y sensibilidad en Node.js
```

---

## Cómo abrir y ejecutar cada entregable

### Semana 01 — Maqueta UX (Navegador web)
- Abre directamente `Semana_01_Maqueta_UX/index.html` en cualquier navegador moderno (Chrome, Firefox, Edge).
- O levanta un servidor estático opcional:
  ```bash
  cd Semana_01_Maqueta_UX
  python3 -m http.server 8000
  ```
- Usa la barra superior para revisar en 1 clic los 4 estados (**Vacío**, **Cargando**, **Respuesta + Fuente**, **Error / «No sé»**), prueba las sugerencias iniciales y verifica el botón **«Hablar con un coach»**.

### Semana 02 — Reglas de IA Responsable (Node.js)
```bash
cd Semana_02_IA_Responsable
node src/pruebasReglas.js
```
Ejecuta 9 pruebas automatizadas (redacción de correo/teléfono colombiano/cédula sin filtrar originales, detección de alto impacto, prevención de falsos positivos, bloqueo del modelo en derivación humana y caso contrafactual de sesgos).

### Semana 03 — Matriz de Selección de Proveedor (Node.js)
```bash
cd Semana_03_Matriz_Proveedores
node src/matrizSeleccion.js
```
Valida `suma(pesos) === 1` y rangos `1–5`, aplica el filtro mínimo de privacidad y muestra en `console.table` los resultados de los 3 escenarios de sensibilidad.

---

## Guion y puntos clave para la sustentación (defensa)

1. **¿Por qué empezar por una maqueta sin LLM en Semana 01?**
   Porque los mayores fallos de un producto con IA suelen ser de diseño de confianza (ocultar que es IA, inventar respuestas sin fuente o dejar al usuario atrapado sin salida humana). Validar los 4 estados y probarlos con otro equipo en la tarea *«¿cuándo se entrega el proyecto?»* permitió descubrir fricciones reales (como la visibilidad del botón de coach en móvil y la claridad del enlace a Moodle) antes de gastar tiempo o dinero en APIs.
2. **¿Cómo protegemos datos personales bajo la Ley 1581 de 2012 (Colombia)?**
   Con un filtro **pre-modelo** (`ocultarDatosPersonales`) que redacta correos, celulares colombianos (`+57` / `3xx`) y cédulas **antes** de que el texto pueda salir de nuestra aplicación, más minimización de datos y un reporte que solo indica los tipos ocultados sin volver a exponer el valor real.
3. **¿Qué significa «informa, nunca decide» en temas de alto impacto?**
   En salud, notas, permanencia o temas financieros/legales, `detectarAltoImpacto` intercepta la consulta **antes** de llamar al modelo (`invocoModelo: false`) y deriva obligatoriamente al coach del clan o Bienestar Riwi. La IA nunca puede decidir sobre el futuro académico o la salud de un coder.
4. **¿Cómo verificamos y mitigamos sesgos?**
   Aplicando **pruebas contrafactuales**: enviamos exactamente la misma pregunta cambiando un único atributo personal a la vez (género, edad, ciudad) para comprobar que el nivel técnico y el tono permanezcan equivalentes.
5. **¿Por qué elegimos la Opción A (API Comercial directa — Gemini 2.5 Flash) en Semana 03?**
   Bajo el **Escenario Base equilibrado** (`0.35 / 0.20 / 0.30 / 0.15`, `privacidad >= 3`), la Opción A obtiene **4.50**, superando a la Opción C local (**3.85**) y descartando la Opción B intermediario (**3.40**, `privacidad 2 < 3` por introducir un tercero adicional en la ruta de datos).
6. **¿Cuándo cambiaría nuestra decisión?**
   El **análisis de sensibilidad** demuestra que la matriz no está amañada: si la prioridad de soberanía total sube a `privacidad = 0.60` con umbral `>= 4` (**Escenario 2**), la ganadora pasa a ser la **Opción C (Modelo Abierto autoalojado — 4.40 vs 4.25)**, asumiendo el compromiso de invertir en GPU local para sostener la latencia.
