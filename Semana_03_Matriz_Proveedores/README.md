# Semana 03 — Matriz de Selección de Proveedores de IA

En esta tercera semana se construye un criterio técnico y cuantitativo para elegir el proveedor/modelo que impulsará el **Asistente de Conocimiento Riwi**. En lugar de elegir «por moda», comparamos 3 opciones reales del ecosistema con la misma plantilla de prompt, los mismos 5 casos de prueba, 4 criterios ponderados (`suma(pesos) === 1`), un filtro obligatorio de privacidad y un análisis de sensibilidad.

---

## Archivos incluidos

- **`matriz-seleccion-proveedor.md`**: Documento completo con:
  - Comparativa de las 3 opciones (**Opción A**: API Comercial directa — Gemini 2.5 Flash; **Opción B**: Intermediario — OpenRouter/Claude Sonnet; **Opción C**: Modelo Abierto autoalojado — Llama 3.1 8B local).
  - Plantilla de prompt idéntica y resultados de los **5 casos de prueba estandarizados**.
  - Tabla de puntajes 1–5 en **Calidad, Costo, Privacidad y Latencia**.
  - Cálculo ponderado con umbral obligatorio `privacidad >= 3`.
  - Análisis de sensibilidad en 3 escenarios de pesos + justificación y *trade-offs*.
- **`src/matrizSeleccion.js`**: Implementación ejecutable en Node.js (CommonJS, cero dependencias) de `evaluarOpciones(opciones, pesos, minimoPrivacidad)` con validación de pesos (`sum === 1`), validación de rangos `1–5`, filtro de privacidad mínima, tablas formateadas (`console.table`) y ejecución automática de los 3 escenarios de sensibilidad.

---

## Los 4 criterios y el filtro de privacidad

| Criterio | Qué mide | Escala |
| :--- | :--- | :---: |
| **Calidad** | Exactitud sobre fuentes de Riwi, citas correctas, honestidad en «no sé» y derivación en alto impacto. | 1 a 5 |
| **Costo** | Costo operativo por volumen de consultas del clan e infraestructura requerida. | 1 a 5 |
| **Privacidad** | Control de datos bajo Ley 1581, ausencia de terceros innecesarios y política de no entrenamiento. | 1 a 5 |
| **Latencia** | Tiempo de respuesta percibido por los coders, incluyendo picos simultáneos en aula. | 1 a 5 |

**Regla de filtro mínimo (`privacidad >= 3`):** Ninguna opción que exponga las consultas a terceros adicionales sin justificación (como la Opción B con `privacidad = 2`) puede ser seleccionada, sin importar su puntaje en los demás criterios.

---

## Cómo ejecutar la matriz en Node.js

Requiere Node.js (v16 o superior), sin instalar paquetes externos:

```bash
cd Semana_03_Matriz_Proveedores
node src/matrizSeleccion.js
```

### Resultado esperado
Verás 3 tablas de evaluación y una tabla resumen de sensibilidad:
- **Escenario 1 (Base equilibrado, `min_priv >= 3`):** Gana **Opción A** (`4.50`), segunda **Opción C** (`3.85`), **Opción B** descartada (`3.40`, `privacidad 2 < 3`).
- **Escenario 2 (Máxima privacidad, `min_priv >= 4`):** Gana **Opción C** (`4.40`), segunda **Opción A** (`4.25`), **Opción B** descartada (`2.70`, `privacidad 2 < 4`).
- **Escenario 3 (Bajo costo y baja latencia, `min_priv >= 3`):** Gana **Opción A** (`4.50`), segunda **Opción C** (`3.70`), **Opción B** descartada (`3.25`, `privacidad 2 < 3`).
