const DEFAULT_ORIGIN = process.env.ALLOWED_ORIGIN || "*";

export const MAX_BODY_BYTES = 4096;

export class RequestBodyError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "RequestBodyError";
    this.statusCode = statusCode;
  }
}

export function buildCorsHeaders() {
  return {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": DEFAULT_ORIGIN,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Accept"
  };
}

export function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: buildCorsHeaders(),
    body: JSON.stringify(payload)
  };
}

export function getHttpMethod(event) {
  return (
    event?.requestContext?.http?.method ||
    event?.httpMethod ||
    "GET"
  ).toUpperCase();
}

export function getRawPath(event) {
  return event?.rawPath || event?.path || "/";
}

export function parseJsonBody(event, maxBytes = MAX_BODY_BYTES) {
  if (event?.body === undefined || event?.body === null || event?.body === "") {
    return {};
  }

  if (typeof event.body === "object") {
    const serialized = JSON.stringify(event.body);
    if (Buffer.byteLength(serialized, "utf8") > maxBytes) {
      throw new RequestBodyError(
        `El cuerpo excede el límite permitido de ${maxBytes} bytes.`,
        413
      );
    }
    return event.body;
  }

  if (typeof event.body !== "string") {
    throw new RequestBodyError("El cuerpo JSON no es válido.", 400);
  }

  let rawText;
  if (event.isBase64Encoded) {
    const maxBase64Chars = Math.ceil(maxBytes / 3) * 4 + 4;
    if (event.body.length > maxBase64Chars) {
      throw new RequestBodyError(
        `El cuerpo excede el límite permitido de ${maxBytes} bytes.`,
        413
      );
    }
    const decoded = Buffer.from(event.body, "base64");
    if (decoded.length > maxBytes) {
      throw new RequestBodyError(
        `El cuerpo excede el límite permitido de ${maxBytes} bytes.`,
        413
      );
    }
    rawText = decoded.toString("utf8");
  } else {
    if (Buffer.byteLength(event.body, "utf8") > maxBytes) {
      throw new RequestBodyError(
        `El cuerpo excede el límite permitido de ${maxBytes} bytes.`,
        413
      );
    }
    rawText = event.body;
  }

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new RequestBodyError("El cuerpo JSON no es válido.", 400);
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new RequestBodyError("El cuerpo debe ser un objeto JSON.", 400);
  }

  return parsed;
}
