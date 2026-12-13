import { PollyClient, SynthesizeSpeechCommand } from "@aws-sdk/client-polly";
import { jsonResponse, parseJsonBody } from "../../lib/http.mjs";

const polly = new PollyClient({});

const ALLOWED_VOICES = new Set(["Mia", "Andres", "Lucia", "Sergio"]);
const MAX_TEXT_LENGTH = 600;

function escapeXml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSsml(text, slow) {
  const rate = slow
    ? process.env.POLLY_SLOW_RATE || "76%"
    : process.env.POLLY_NORMAL_RATE || "94%";
  const safeText = escapeXml(text);
  return `<speak><prosody rate="${rate}">${safeText}</prosody></speak>`;
}

async function streamToBuffer(stream) {
  if (!stream) return Buffer.alloc(0);
  if (typeof stream.transformToByteArray === "function") {
    const bytes = await stream.transformToByteArray();
    return Buffer.from(bytes);
  }
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

export async function handler(event) {
  let body;
  try {
    body = parseJsonBody(event);
  } catch {
    return jsonResponse(400, { error: "El cuerpo JSON no es válido." });
  }

  const text = String(body.text || "").trim();
  if (!text) {
    return jsonResponse(400, { error: "El campo 'text' es obligatorio." });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return jsonResponse(400, {
      error: `El texto supera el límite permitido de ${MAX_TEXT_LENGTH} caracteres.`
    });
  }

  const slow = Boolean(body.slow);
  const requestedVoice = String(body.voiceId || process.env.POLLY_VOICE_ID || "Mia");
  const voiceId = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : "Mia";
  const engine = process.env.POLLY_ENGINE || "neural";

  try {
    const command = new SynthesizeSpeechCommand({
      TextType: "ssml",
      Text: buildSsml(text, slow),
      OutputFormat: "mp3",
      VoiceId: voiceId,
      Engine: engine
    });

    const response = await polly.send(command);
    const audioBuffer = await streamToBuffer(response.AudioStream);

    return jsonResponse(200, {
      audioBase64: audioBuffer.toString("base64"),
      contentType: "audio/mpeg",
      voiceId,
      engine,
      slow
    });
  } catch (error) {
    console.error("Polly synthesis error:", error);
    return jsonResponse(502, {
      error: "No fue posible sintetizar el audio con Amazon Polly."
    });
  }
}
