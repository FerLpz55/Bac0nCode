import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { getHttpMethod, getRawPath, jsonResponse, parseJsonBody } from "../../lib/http.mjs";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true }
});

const TABLE_NAME = process.env.SESSIONS_TABLE || "LetraAmigaSesiones";
const TTL_DAYS = 90;

export async function handler(event) {
  const method = getHttpMethod(event);
  const rawPath = getRawPath(event);

  if (method === "GET" && rawPath.endsWith("/api/health")) {
    return jsonResponse(200, {
      status: "ok",
      service: "LetraAmiga Serverless Backend",
      stage: process.env.STAGE_NAME || "prod",
      table: TABLE_NAME,
      timestamp: new Date().toISOString()
    });
  }

  if (method === "POST") {
    return handleCreateSession(event);
  }

  if (method === "GET") {
    return handleGetSession(event);
  }

  return jsonResponse(405, { error: "Método HTTP no soportado." });
}

async function handleCreateSession(event) {
  let body;
  try {
    body = parseJsonBody(event);
  } catch {
    return jsonResponse(400, { error: "El cuerpo JSON no es válido." });
  }

  if (!body || typeof body !== "object" || !body.resumen) {
    return jsonResponse(400, {
      error: "Payload incompleto: se esperaba el objeto 'resumen' del dossier."
    });
  }

  const now = new Date();
  const sessionId =
    typeof body.sessionId === "string" && /^[a-zA-Z0-9_-]{6,64}$/.test(body.sessionId)
      ? body.sessionId
      : `la_${randomUUID()}`;

  const expiresAt = Math.floor(now.getTime() / 1000) + TTL_DAYS * 86400;

  const item = {
    sessionId,
    app: body.app || "LetraAmiga",
    createdAt: now.toISOString(),
    fecha_iso: body.fecha_iso || now.toISOString(),
    perfil_edad: body.perfil_edad || "pequenos",
    companero: body.companero || "Bacon",
    resumen: body.resumen,
    por_habilidad: body.por_habilidad || {},
    expiresAt
  };

  try {
    await ddb.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: item
      })
    );

    return jsonResponse(201, {
      saved: true,
      sessionId,
      createdAt: item.createdAt,
      table: TABLE_NAME
    });
  } catch (error) {
    console.error("DynamoDB PutCommand error:", error);
    return jsonResponse(502, {
      error: "No fue posible guardar la sesión en Amazon DynamoDB."
    });
  }
}

async function handleGetSession(event) {
  const sessionId = event?.pathParameters?.sessionId;
  if (!sessionId) {
    return jsonResponse(400, { error: "Falta el parámetro 'sessionId'." });
  }

  try {
    const result = await ddb.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: { sessionId }
      })
    );

    if (!result.Item) {
      return jsonResponse(404, { error: "Sesión no encontrada." });
    }

    return jsonResponse(200, { session: result.Item });
  } catch (error) {
    console.error("DynamoDB GetCommand error:", error);
    return jsonResponse(502, {
      error: "No fue posible consultar la sesión en Amazon DynamoDB."
    });
  }
}
