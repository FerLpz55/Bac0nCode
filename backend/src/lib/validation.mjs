import { createHash, randomBytes } from "node:crypto";

export const ALLOWED_AGE_GROUPS = new Set(["pequenos", "grandes"]);
export const ALLOWED_COMPANIONS = new Set(["Bacon", "Luna", "Sol", "Nube", "Ámbar"]);
export const ALLOWED_SKILLS = new Set([
  "sonido_inicial",
  "rima",
  "letras_espejo",
  "ordenar_silabas"
]);

export const ALLOWED_ERROR_TAGS = new Set([
  "sonido_s",
  "sonido_g",
  "sonido_m",
  "sonido_p",
  "sonido_l",
  "rima_ato",
  "rima_eso",
  "rima_eja",
  "rima_en",
  "rima_ella",
  "b/d",
  "p/q",
  "3_silabas",
  "4_silabas"
]);

export const MAX_COUNTER = 10000;
const MAX_ERRORS_PER_SKILL = 50;
const SESSION_ID_PATTERN =
  /^la_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

export function generateWriteToken() {
  return randomBytes(32).toString("base64url");
}

export function hashWriteToken(token) {
  return createHash("sha256").update(String(token), "utf8").digest("hex");
}

export function isValidSessionId(value) {
  return typeof value === "string" && SESSION_ID_PATTERN.test(value);
}

export function isValidWriteTokenFormat(value) {
  return typeof value === "string" && /^[A-Za-z0-9_-]{16,256}$/.test(value);
}

function readBoundedInt(obj, key, { min = 0, max = MAX_COUNTER, required = false } = {}) {
  const val = obj[key];
  if (val === undefined) {
    if (required) {
      throw new ValidationError(`Falta el campo numérico obligatorio 'resumen.${key}'.`);
    }
    return 0;
  }
  if (typeof val !== "number" || !Number.isInteger(val) || val < min || val > max) {
    throw new ValidationError(
      `El campo 'resumen.${key}' debe ser un entero entre ${min} y ${max}.`
    );
  }
  return val;
}

function readBoundedNumber(obj, key, { min = 0, max = MAX_COUNTER, required = false } = {}) {
  const val = obj[key];
  if (val === undefined) {
    if (required) {
      throw new ValidationError(`Falta el campo numérico obligatorio 'resumen.${key}'.`);
    }
    return 0;
  }
  if (typeof val !== "number" || !Number.isFinite(val) || val < min || val > max) {
    throw new ValidationError(
      `El campo 'resumen.${key}' debe ser un número entre ${min} y ${max}.`
    );
  }
  return Math.round(val * 100) / 100;
}

function validateSkills(rawSkills) {
  if (rawSkills === undefined) {
    return {};
  }
  if (!rawSkills || typeof rawSkills !== "object" || Array.isArray(rawSkills)) {
    throw new ValidationError("El campo 'por_habilidad' debe ser un objeto válido.");
  }

  const sanitized = {};
  for (const [skillKey, skillValue] of Object.entries(rawSkills)) {
    if (!ALLOWED_SKILLS.has(skillKey)) {
      throw new ValidationError(`Habilidad no permitida: '${skillKey}'.`);
    }
    if (!skillValue || typeof skillValue !== "object" || Array.isArray(skillValue)) {
      throw new ValidationError(`Datos inválidos para la habilidad '${skillKey}'.`);
    }

    const completed = readBoundedInt(skillValue, "completed", { min: 0, max: MAX_COUNTER });
    const firstTry = readBoundedInt(skillValue, "firstTry", { min: 0, max: MAX_COUNTER });
    if (firstTry > completed) {
      throw new ValidationError(
        `En '${skillKey}', 'firstTry' no puede superar a 'completed'.`
      );
    }

    let errors = [];
    if (skillValue.errors !== undefined) {
      if (!Array.isArray(skillValue.errors) || skillValue.errors.length > MAX_ERRORS_PER_SKILL) {
        throw new ValidationError(
          `En '${skillKey}', 'errors' debe ser un arreglo de máximo ${MAX_ERRORS_PER_SKILL} elementos.`
        );
      }
      errors = skillValue.errors.map((tag) => {
        const normalizedTag = typeof tag === "string" ? tag.trim() : "";
        if (!ALLOWED_ERROR_TAGS.has(normalizedTag)) {
          throw new ValidationError(`Etiqueta de error no permitida en '${skillKey}'.`);
        }
        return normalizedTag;
      });
    }

    sanitized[skillKey] = { completed, firstTry, errors };
  }

  return sanitized;
}

export function validateSessionPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ValidationError("Payload inválido.");
  }

  const perfilEdad =
    typeof body.perfil_edad === "string" ? body.perfil_edad.trim() : "";
  if (!ALLOWED_AGE_GROUPS.has(perfilEdad)) {
    throw new ValidationError("El campo 'perfil_edad' debe ser 'pequenos' o 'grandes'.");
  }

  const companero =
    typeof body.companero === "string" ? body.companero.trim().normalize("NFC") : "";
  if (!ALLOWED_COMPANIONS.has(companero)) {
    throw new ValidationError("El campo 'companero' no pertenece al catálogo permitido.");
  }

  const rawResumen = body.resumen;
  if (!rawResumen || typeof rawResumen !== "object" || Array.isArray(rawResumen)) {
    throw new ValidationError("El campo 'resumen' es obligatorio y debe ser un objeto.");
  }

  const retosCompletados = readBoundedInt(rawResumen, "retos_completados", {
    required: true
  });
  const aciertosPrimerIntento = readBoundedInt(rawResumen, "aciertos_primer_intento");
  if (aciertosPrimerIntento > retosCompletados) {
    throw new ValidationError(
      "'resumen.aciertos_primer_intento' no puede superar a 'resumen.retos_completados'."
    );
  }

  const resumen = {
    retos_completados: retosCompletados,
    aciertos_primer_intento: aciertosPrimerIntento,
    precision_pct: readBoundedNumber(rawResumen, "precision_pct", { min: 0, max: 100 }),
    estrellas_ganadas: readBoundedInt(rawResumen, "estrellas_ganadas"),
    estrellas_disponibles: readBoundedInt(rawResumen, "estrellas_disponibles"),
    tiempo_promedio_seg: readBoundedNumber(rawResumen, "tiempo_promedio_seg", {
      min: 0,
      max: MAX_COUNTER
    }),
    audios_normales: readBoundedInt(rawResumen, "audios_normales"),
    audios_despacito: readBoundedInt(rawResumen, "audios_despacito"),
    pistas_usadas: readBoundedInt(rawResumen, "pistas_usadas")
  };

  const porHabilidad = validateSkills(body.por_habilidad);

  let fechaIso = new Date().toISOString();
  if (body.fecha_iso !== undefined) {
    if (
      typeof body.fecha_iso !== "string" ||
      body.fecha_iso.length > 40 ||
      Number.isNaN(Date.parse(body.fecha_iso))
    ) {
      throw new ValidationError("El campo 'fecha_iso' debe ser una fecha ISO válida.");
    }
    fechaIso = new Date(body.fecha_iso).toISOString();
  }

  return {
    app: "LetraAmiga",
    fecha_iso: fechaIso,
    perfil_edad: perfilEdad,
    companero,
    resumen,
    por_habilidad: porHabilidad
  };
}
