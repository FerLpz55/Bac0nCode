/**
 * Build helper for AWS Amplify Hosting.
 *
 * Verifies the static frontend directory and, when API_BASE_URL is defined
 * in Amplify environment variables, generates frontend/config.js cleanly
 * without fragile inline shell/YAML quoting.
 */
import fs from "fs";
import path from "path";

const cwd = process.cwd();
const FRONTEND_DIR = path.basename(cwd) === "frontend" ? cwd : path.resolve(cwd, "frontend");
const INDEX_PATH = path.join(FRONTEND_DIR, "index.html");
const CONFIG_PATH = path.join(FRONTEND_DIR, "config.js");

if (!fs.existsSync(INDEX_PATH)) {
  console.error(`ERROR: No se encontró ${INDEX_PATH}. Verifica que la raíz del build sea el repositorio.`);
  process.exit(1);
}

const rawApiBaseUrl = (process.env.API_BASE_URL || "").trim();

if (!rawApiBaseUrl) {
  console.log("API_BASE_URL no definido: publicando en modo estático (Web Speech API + localStorage).");
  process.exit(0);
}

let parsedUrl;
try {
  parsedUrl = new URL(rawApiBaseUrl);
} catch {
  console.error(`ERROR: API_BASE_URL no es una URL válida: "${rawApiBaseUrl}"`);
  process.exit(1);
}

if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
  console.error(`ERROR: API_BASE_URL debe usar http:// o https:// (recibido: ${parsedUrl.protocol})`);
  process.exit(1);
}

const cleanApiBaseUrl = rawApiBaseUrl.replace(/\/+$/, "");
const voiceId = (process.env.POLLY_VOICE_ID || "Mia").trim() || "Mia";

const config = {
  apiBaseUrl: cleanApiBaseUrl,
  usePolly: process.env.USE_POLLY !== "false",
  pollyVoiceId: voiceId,
  requestTimeoutMs: 12000
};

const output = `window.LETRA_AMIGA_CONFIG = ${JSON.stringify(config, null, 2)};\n`;
fs.writeFileSync(CONFIG_PATH, output, "utf8");
console.log(`frontend/config.js generado para ${cleanApiBaseUrl} (voz Polly: ${voiceId}).`);

