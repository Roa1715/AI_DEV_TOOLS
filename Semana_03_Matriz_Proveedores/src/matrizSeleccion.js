"use strict";

/**
 * Semana 03 — Matriz ponderada de selección de proveedor de IA
 * Asistente de Conocimiento Riwi (CommonJS, cero dependencias)
 *
 * Evalúa 3 opciones del ecosistema (API comercial directa, intermediario de APIs
 * y modelo abierto autoalojado) sobre Calidad, Costo, Privacidad y Latencia,
 * aplicando umbral mínimo obligatorio de privacidad y análisis de sensibilidad.
 */

const CRITERIOS = ["calidad", "costo", "privacidad", "latencia"];
const EPSILON = 1e-6;

const OPCIONES_RIWI = [
  {
    id: "A",
    nombre: "API Comercial directa (Gemini 2.5 Flash)",
    tipo: "API Comercial directa",
    calidad: 5,
    costo: 4,
    privacidad: 4,
    latencia: 5,
  },
  {
    id: "B",
    nombre: "Intermediario de APIs (OpenRouter -> Claude Sonnet)",
    tipo: "Intermediario de APIs",
    calidad: 5,
    costo: 3,
    privacidad: 2,
    latencia: 3,
  },
  {
    id: "C",
    nombre: "Modelo Abierto autoalojado (Llama 3.1 8B local)",
    tipo: "Modelo Abierto local",
    calidad: 3,
    costo: 5,
    privacidad: 5,
    latencia: 2,
  },
];

const ESCENARIOS_SENSIBILIDAD = [
  {
    nombre: "Escenario 1 — Base equilibrado (Producción Riwi)",
    pesos: { calidad: 0.35, costo: 0.2, privacidad: 0.3, latencia: 0.15 },
    minimoPrivacidad: 3,
  },
  {
    nombre: "Escenario 2 — Máxima privacidad y soberanía de datos",
    pesos: { calidad: 0.15, costo: 0.15, privacidad: 0.6, latencia: 0.1 },
    minimoPrivacidad: 4,
  },
  {
    nombre: "Escenario 3 — Bajo costo y baja latencia (picos en aula)",
    pesos: { calidad: 0.2, costo: 0.35, privacidad: 0.15, latencia: 0.3 },
    minimoPrivacidad: 3,
  },
];

function validarPesos(pesos) {
  if (!pesos || typeof pesos !== "object") {
    throw new Error("Los pesos deben ser un objeto con calidad, costo, privacidad y latencia.");
  }

  let suma = 0;
  CRITERIOS.forEach(function (criterio) {
    const valor = pesos[criterio];
    if (typeof valor !== "number" || Number.isNaN(valor) || valor < 0 || valor > 1) {
      throw new Error("Peso inválido para '" + criterio + "': debe ser un número entre 0 y 1.");
    }
    suma += valor;
  });

  if (Math.abs(suma - 1) > EPSILON) {
    throw new Error(
      "La suma de los pesos debe ser igual a 1.00 (suma actual: " + suma.toFixed(4) + ")."
    );
  }
}

function validarOpcion(opcion) {
  if (!opcion || typeof opcion !== "object") {
    throw new Error("Cada opción debe ser un objeto válido.");
  }

  CRITERIOS.forEach(function (criterio) {
    const puntaje = opcion[criterio];
    if (typeof puntaje !== "number" || Number.isNaN(puntaje) || puntaje < 1 || puntaje > 5) {
      throw new Error(
        "Puntaje inválido en '" +
          (opcion.nombre || opcion.id || "opción") +
          "' para '" +
          criterio +
          "': debe estar entre 1 y 5."
      );
    }
  });
}

/**
 * Evalúa y ordena opciones según pesos ponderados y filtro de privacidad mínima.
 *
 * @param {Array<object>} opciones
 * @param {{ calidad: number, costo: number, privacidad: number, latencia: number }} pesos
 * @param {number} [minimoPrivacidad=3]
 */
function evaluarOpciones(opciones, pesos, minimoPrivacidad) {
  const umbral = typeof minimoPrivacidad === "number" ? minimoPrivacidad : 3;

  if (!Array.isArray(opciones) || opciones.length === 0) {
    throw new Error("Se requiere una lista no vacía de opciones.");
  }
  if (Number.isNaN(umbral) || umbral < 1 || umbral > 5) {
    throw new Error("minimoPrivacidad debe estar entre 1 y 5.");
  }

  validarPesos(pesos);

  const evaluadas = opciones.map(function (opcion) {
    validarOpcion(opcion);

    const puntajeBruto =
      opcion.calidad * pesos.calidad +
      opcion.costo * pesos.costo +
      opcion.privacidad * pesos.privacidad +
      opcion.latencia * pesos.latencia;

    const puntaje = Number(puntajeBruto.toFixed(2));
    const cumplePrivacidad = opcion.privacidad >= umbral;

    return {
      id: opcion.id,
      nombre: opcion.nombre,
      calidad: opcion.calidad,
      costo: opcion.costo,
      privacidad: opcion.privacidad,
      latencia: opcion.latencia,
      puntaje,
      estado: cumplePrivacidad
        ? "ELEGIBLE"
        : "DESCARTADA (privacidad " + opcion.privacidad + " < " + umbral + ")",
      cumplePrivacidad,
    };
  });

  const elegibles = evaluadas
    .filter(function (item) {
      return item.cumplePrivacidad;
    })
    .sort(function (a, b) {
      return b.puntaje - a.puntaje;
    });

  const descartadas = evaluadas
    .filter(function (item) {
      return !item.cumplePrivacidad;
    })
    .sort(function (a, b) {
      return b.puntaje - a.puntaje;
    });

  const ranking = elegibles.concat(descartadas).map(function (item, idx) {
    const esGanadora = elegibles.length > 0 && idx === 0;
    return {
      posicion: item.cumplePrivacidad ? idx + 1 : "-",
      id: item.id,
      opcion: item.nombre,
      calidad: item.calidad,
      costo: item.costo,
      privacidad: item.privacidad,
      latencia: item.latencia,
      puntaje: item.puntaje.toFixed(2),
      estado: esGanadora ? "GANADORA" : item.estado,
    };
  });

  return {
    pesos,
    minimoPrivacidad: umbral,
    ganadora: elegibles.length > 0 ? elegibles[0] : null,
    elegibles,
    descartadas,
    ranking,
  };
}

function ejecutarAnalisisCompleto() {
  console.log("=========================================================================");
  console.log("  MATRIZ DE SELECCIÓN DE PROVEEDOR DE IA — ASISTENTE DE CONOCIMIENTO RIWI");
  console.log("=========================================================================\n");

  const resumenSensibilidad = [];

  ESCENARIOS_SENSIBILIDAD.forEach(function (escenario) {
    const resultado = evaluarOpciones(
      OPCIONES_RIWI,
      escenario.pesos,
      escenario.minimoPrivacidad
    );

    console.log(">> " + escenario.nombre);
    console.log(
      "   Pesos: calidad=" +
        escenario.pesos.calidad.toFixed(2) +
        ", costo=" +
        escenario.pesos.costo.toFixed(2) +
        ", privacidad=" +
        escenario.pesos.privacidad.toFixed(2) +
        ", latencia=" +
        escenario.pesos.latencia.toFixed(2) +
        " (suma=1.00) | Umbral: privacidad >= " +
        escenario.minimoPrivacidad
    );

    console.table(resultado.ranking);

    const ganadoraTexto = resultado.ganadora
      ? "Opción " +
        resultado.ganadora.id +
        " — " +
        resultado.ganadora.nombre +
        " (" +
        resultado.ganadora.puntaje.toFixed(2) +
        ")"
      : "Ninguna opción cumplió el umbral de privacidad";

    console.log("   Resultado: " + ganadoraTexto + "\n");

    resumenSensibilidad.push({
      escenario: escenario.nombre,
      umbralPrivacidad: ">= " + escenario.minimoPrivacidad,
      ganadora: resultado.ganadora
        ? "Opción " + resultado.ganadora.id + " (" + resultado.ganadora.puntaje.toFixed(2) + ")"
        : "Ninguna",
      descartadas: resultado.descartadas.map(function (d) {
        return "Opción " + d.id;
      }).join(", ") || "Ninguna",
    });
  });

  console.log("=== Resumen comparativo del análisis de sensibilidad ===");
  console.table(resumenSensibilidad);
  console.log(
    "Conclusión: En operación equilibrada (4.50) y en picos de aula (4.50) gana la Opción A " +
      "(API Comercial directa). Al priorizar soberanía total de datos (privacidad=0.60, umbral>=4), " +
      "la ganadora cambia a la Opción C (Modelo Abierto local, 4.40). La Opción B (Intermediario) " +
      "se descarta en todos los escenarios por introducir un tercero adicional en la ruta de datos (privacidad=2)."
  );
}

if (require.main === module) {
  ejecutarAnalisisCompleto();
}

module.exports = {
  CRITERIOS,
  OPCIONES_RIWI,
  ESCENARIOS_SENSIBILIDAD,
  validarPesos,
  validarOpcion,
  evaluarOpciones,
};
