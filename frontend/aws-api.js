/**
 * Cliente HTTP ligero para los servicios Serverless de LetraAmiga en AWS:
 *   - POST /api/speak     -> Amazon Polly (SSML con voz neural es-MX)
 *   - POST /api/sessions  -> Amazon DynamoDB (persistencia de sesiones)
 *   - GET  /api/sessions/:id -> Amazon DynamoDB (consulta de sesión)
 *   - POST /api/analyze   -> Amazon Bedrock (Amazon Nova Lite, orientación pedagógica)
 */
const LetraAmigaAWS = (() => {
  const audioCache = new Map();
  const MAX_CACHE_ENTRIES = 60;
  const sessionWriteTokens = new Map();
  const MAX_WRITE_TOKENS = 20;

  function getConfig() {
    return window.LETRA_AMIGA_CONFIG || {};
  }

  function getBaseUrl() {
    const raw = String(getConfig().apiBaseUrl || "").trim();
    return raw.replace(/\/+$/, "");
  }

  function isConfigured() {
    return /^https?:\/\//i.test(getBaseUrl());
  }

  async function requestJson(path, { method = "GET", body = null, timeoutMs } = {}) {
    const baseUrl = getBaseUrl();
    if (!baseUrl) {
      throw new Error("AWS_NOT_CONFIGURED");
    }

    const controller = new AbortController();
    const effectiveTimeout = timeoutMs || Number(getConfig().requestTimeoutMs) || 12000;
    const timer = setTimeout(() => controller.abort(), effectiveTimeout);

    try {
      const headers = { Accept: "application/json" };
      if (body !== null) {
        headers["Content-Type"] = "application/json";
      }

      const response = await fetch(`${baseUrl}${path}`, {
        method,
        headers,
        body: body !== null ? JSON.stringify(body) : undefined,
        signal: controller.signal
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = data.error || data.message || `HTTP ${response.status}`;
        const err = new Error(message);
        err.status = response.status;
        throw err;
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  function rememberAudio(key, audioUrl) {
    if (audioCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = audioCache.keys().next().value;
      audioCache.delete(oldestKey);
    }
    audioCache.set(key, audioUrl);
  }

  async function synthesizeSpeech(text, slow = false) {
    const cfg = getConfig();
    if (!isConfigured() || cfg.usePolly === false) {
      return null;
    }

    const normalizedText = String(text || "").trim();
    if (!normalizedText) return null;

    const voiceId = cfg.pollyVoiceId || "Mia";
    const cacheKey = `${voiceId}::${slow ? "slow" : "normal"}::${normalizedText}`;
    if (audioCache.has(cacheKey)) {
      return { audioUrl: audioCache.get(cacheKey), voiceId, cached: true };
    }

    const data = await requestJson("/api/speak", {
      method: "POST",
      body: {
        text: normalizedText,
        slow: Boolean(slow),
        voiceId
      },
      timeoutMs: 8000
    });

    if (!data.audioBase64) {
      throw new Error("Respuesta de Polly sin audio");
    }

    const mime = data.contentType || "audio/mpeg";
    const audioUrl = `data:${mime};base64,${data.audioBase64}`;
    rememberAudio(cacheKey, audioUrl);

    return {
      audioUrl,
      voiceId: data.voiceId || voiceId,
      cached: false
    };
  }

  function rememberWriteToken(sessionId, writeToken) {
    if (!sessionId || !writeToken) return;
    if (sessionWriteTokens.size >= MAX_WRITE_TOKENS) {
      const oldestKey = sessionWriteTokens.keys().next().value;
      sessionWriteTokens.delete(oldestKey);
    }
    sessionWriteTokens.set(sessionId, writeToken);
  }

  async function saveSession(payload) {
    const result = await requestJson("/api/sessions", {
      method: "POST",
      body: payload
    });
    if (result?.sessionId && result?.writeToken) {
      rememberWriteToken(result.sessionId, result.writeToken);
    }
    return result;
  }

  async function getSession(sessionId) {
    return requestJson(`/api/sessions/${encodeURIComponent(sessionId)}`, {
      method: "GET"
    });
  }

  async function analyzeDossier(payload) {
    let outgoingPayload = payload;
    if (
      payload &&
      typeof payload === "object" &&
      payload.sessionId &&
      !payload.writeToken &&
      sessionWriteTokens.has(payload.sessionId)
    ) {
      outgoingPayload = {
        ...payload,
        writeToken: sessionWriteTokens.get(payload.sessionId)
      };
    }
    return requestJson("/api/analyze", {
      method: "POST",
      body: outgoingPayload,
      timeoutMs: 25000
    });
  }

  return {
    isConfigured,
    getBaseUrl,
    synthesizeSpeech,
    saveSession,
    getSession,
    analyzeDossier
  };
})();
