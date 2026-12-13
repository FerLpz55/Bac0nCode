import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import {
  jsonResponse,
  MAX_BODY_BYTES,
  parseJsonBody,
  RequestBodyError
} from "../../lib/http.mjs";
import {
  hashWriteToken,
  isValidSessionId,
  isValidWriteTokenFormat,
  validateSessionPayload,
  ValidationError
} from "../../lib/validation.mjs";

const bedrock = new BedrockRuntimeClient({});
const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true }
});

const MODEL_ID = process.env.BEDROCK_MODEL_ID || "amazon.nova-lite-v1:0";
const TABLE_NAME = process.env.SESSIONS_TABLE || "LetraAmigaSesiones";

const SYSTEM_PROMPT = `Eres un especialista en pedagogía de la lectoescritura y acompañamiento familiar para niñas y niños de 4 a 9 años con dislexia que practican en la app LetraAmiga.

Reglas estrictas:
1. Responde únicamente en español cálido, claro, empático y práctico para familias y docentes.
2. Nunca emitas diagnósticos médicos ni clínicos; aclara que el acompañamiento es educativo y lúdico.
3. No penalices ni dramatices los errores ni el uso de audio lento o pistas: interpreta esos apoyos como herramientas valiosas de aprendizaje.
4. Devuelve EXCLUSIVAMENTE un objeto JSON válido (sin bloques markdown ni texto adicional) con esta estructura exacta:
{
  "summary": "Párrafo breve (2-3 frases) celebrando el esfuerzo y resumiendo la sesión.",
  "strengths": ["Fortaleza concreta 1", "Fortaleza concreta 2"],
  "suggestions": ["Sugerencia pedagógica concreta 1", "Sugerencia pedagógica concreta 2"],
  "homeActivity": "Una actividad breve de 5 minutos sin pantallas para jugar en casa o en el aula.",
  "disclaimer": "Esta orientación es únicamente pedagógica y no sustituye una evaluación clínica o psicopedagógica."
}`;

function extractJsonObject(rawText) {
  const cleaned = String(rawText || "").trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : cleaned;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("El modelo no devolvió un JSON reconocible.");
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

export async function handler(event) {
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

  const hasSessionId = body.sessionId !== undefined && body.sessionId !== null && body.sessionId !== "";
  let sessionId = null;
  let writeTokenHash = null;

  if (hasSessionId) {
    if (!isValidSessionId(body.sessionId)) {
      return jsonResponse(400, { error: "Identificador 'sessionId' inválido." });
    }
    if (!isValidWriteTokenFormat(body.writeToken)) {
      return jsonResponse(403, {
        error: "Se requiere un 'writeToken' válido para actualizar la sesión."
      });
    }
    sessionId = body.sessionId;
    writeTokenHash = hashWriteToken(body.writeToken);
  }

  const telemetrySummary = {
    perfil_edad: validated.perfil_edad,
    companero: validated.companero,
    resumen: validated.resumen,
    por_habilidad: validated.por_habilidad
  };

  try {
    const command = new ConverseCommand({
      modelId: MODEL_ID,
      system: [{ text: SYSTEM_PROMPT }],
      messages: [
        {
          role: "user",
          content: [
            {
              text: `Analiza esta sesión de práctica fonológica en LetraAmiga y genera la orientación pedagógica en el JSON solicitado:\n${JSON.stringify(telemetrySummary, null, 2)}`
            }
          ]
        }
      ],
      inferenceConfig: {
        maxTokens: 600,
        temperature: 0.4,
        topP: 0.9
      }
    });

    const response = await bedrock.send(command);
    const textBlocks = (response?.output?.message?.content || [])
      .map((part) => part.text || "")
      .join("\n");

    let guidance;
    try {
      guidance = extractJsonObject(textBlocks);
    } catch {
      guidance = {
        summary: textBlocks.trim(),
        strengths: [],
        suggestions: [],
        homeActivity: "",
        disclaimer:
          "Esta orientación es únicamente pedagógica y no sustituye una evaluación clínica o psicopedagógica."
      };
    }

    const generatedAt = new Date().toISOString();

    if (sessionId && writeTokenHash) {
      try {
        await ddb.send(
          new UpdateCommand({
            TableName: TABLE_NAME,
            Key: { sessionId },
            ConditionExpression:
              "attribute_exists(sessionId) AND writeTokenHash = :expectedHash",
            UpdateExpression:
              "SET bedrockGuidance = :g, analyzedAt = :t, bedrockModelId = :m",
            ExpressionAttributeValues: {
              ":expectedHash": writeTokenHash,
              ":g": guidance,
              ":t": generatedAt,
              ":m": MODEL_ID
            }
          })
        );
      } catch (ddbErr) {
        if (ddbErr?.name === "ConditionalCheckFailedException") {
          return jsonResponse(403, {
            error: "Token de escritura inválido o sesión inexistente."
          });
        }
        console.warn("No se pudo adjuntar orientación a DynamoDB:", ddbErr.message);
      }
    }

    return jsonResponse(200, {
      modelId: MODEL_ID,
      generatedAt,
      guidance
    });
  } catch (error) {
    console.error("Bedrock ConverseCommand error:", error);
    return jsonResponse(502, {
      error: "No fue posible generar la orientación pedagógica con Amazon Bedrock."
    });
  }
}
