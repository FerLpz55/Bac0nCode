import { PollyClient, SynthesizeSpeechCommand } from "@aws-sdk/client-polly";
import { jsonResponse, MAX_BODY_BYTES, parseJsonBody, RequestBodyError } from "../../lib/http.mjs";
import { resolveAllowedPhrase } from "../../lib/phrases.mjs";

const polly = new PollyClient({});

const ALLOWED_VOICES = new Set(["Mia", "Andres", "Lucia", "Sergio"]);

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
    body = parseJsonBody(event, MAX_BODY_BYTES);
  } catch (err) {
    const status = err instanceof RequestBodyError ? err.statusCode : 400;
    return jsonResponse(status, { error: err.message || "El cuerpo JSON no es válido." });
  }

  const canonicalText = resolveAllowedPhrase({
    phraseId: body.phraseId,
    text: body.text
  });
  if (!canonicalText) {
    return jsonResponse(400, {
      error: "La frase solicitada no pertenece al catálogo permitido de LetraAmiga."
    });
  }

  const slow = Boolean(body.slow);
  const requestedVoice = String(body.voiceId || process.env.POLLY_VOICE_ID || "Mia");
  const voiceId = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : "Mia";
  const engine = process.env.POLLY_ENGINE || "neural";

  try {
    const command = new SynthesizeSpeechCommand({
      TextType: "ssml",
      Text: buildSsml(canonicalText, slow),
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
