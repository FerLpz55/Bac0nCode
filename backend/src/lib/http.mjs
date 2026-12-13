const DEFAULT_ORIGIN = process.env.ALLOWED_ORIGIN || "*";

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

export function parseJsonBody(event) {
  if (!event?.body) {
    return {};
  }
  if (typeof event.body === "object") {
    return event.body;
  }

  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, "base64").toString("utf8")
    : event.body;

  return JSON.parse(raw);
}
