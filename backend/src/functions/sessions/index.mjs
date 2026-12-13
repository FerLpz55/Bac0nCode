import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import {
  getHttpMethod,
  getRawPath,
  jsonResponse,
  MAX_BODY_BYTES,
  parseJsonBody,
  RequestBodyError
} from "../../lib/http.mjs";
import {
  generateWriteToken,
  hashWriteToken,
  isValidSessionId,
  validateSessionPayload,
  ValidationError
} from "../../lib/validation.mjs";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true }
});

const TABLE_NAME = process.env.SESSIONS_TABLE || "LetraAmigaSesiones";
const TTL_DAYS = 90;

export async function handler(event) {
  const method = getHttpMethod(event);
  const rawPath = getRawPath(event);

  if (method === "GET" && rawPath.endsWith("/api/health")) {
    return jsonResponse(200, { status: "ok" });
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
    body = parseJsonBody(event, MAX_BODY_BYTES);
  } catch (err) {
    const status = err instanceof RequestBodyError ? err.statusCode : 400;
    return jsonResponse(status, { error: err.message || "El cuerpo JSON no es válido." });
  }

  let validated;
  try {
    validated = validateSessionPayload(body);
  } catch (err) {
    const message = err instanceof ValidationError ? err.message : "Payload inválido.";
    return jsonResponse(400, { error: message });
  }

  const now = new Date();
  const sessionId = `la_${randomUUID()}`;
  const writeToken = generateWriteToken();
  const writeTokenHash = hashWriteToken(writeToken);
  const expiresAt = Math.floor(now.getTime() / 1000) + TTL_DAYS * 86400;

  const item = {
    sessionId,
    writeTokenHash,
    createdAt: now.toISOString(),
    ...validated,
    expiresAt
  };

  try {
    await ddb.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: item,
        ConditionExpression: "attribute_not_exists(sessionId)"
      })
    );

    return jsonResponse(201, {
      saved: true,
      sessionId,
      writeToken,
      createdAt: item.createdAt
    });
  } catch (error) {
    if (error?.name === "ConditionalCheckFailedException") {
      return jsonResponse(409, { error: "Conflicto al generar identificador de sesión." });
    }
    console.error("DynamoDB PutCommand error:", error);
    return jsonResponse(502, {
      error: "No fue posible guardar la sesión en Amazon DynamoDB."
    });
  }
}

async function handleGetSession(event) {
  const sessionId = event?.pathParameters?.sessionId;
  if (!isValidSessionId(sessionId)) {
    return jsonResponse(400, { error: "Identificador 'sessionId' inválido." });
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

    const { writeTokenHash: _hiddenHash, ...safeSession } = result.Item;
    return jsonResponse(200, { session: safeSession });
  } catch (error) {
    console.error("DynamoDB GetCommand error:", error);
    return jsonResponse(502, {
      error: "No fue posible consultar la sesión en Amazon DynamoDB."
    });
  }
}
