/**
 * Self-contained static build script for AWS Amplify Gen 3 (`./frontend`).
 *
 * Copies public static assets into `frontend/dist/` and, when `API_BASE_URL`
 * is set in Amplify environment variables, generates `frontend/dist/config.js`.
 */
import fs from "fs";
import path from "path";

const FRONTEND_DIR = process.cwd();
const DIST_DIR = path.join(FRONTEND_DIR, "dist");
const INDEX_PATH = path.join(FRONTEND_DIR, "index.html");

if (!fs.existsSync(INDEX_PATH)) {
  console.error(`ERROR: No se encontró ${INDEX_PATH}. Ejecuta este build dentro de frontend/.`);
  process.exit(1);
}

const EXCLUDED = new Set([
  "dist",
  "node_modules",
  "package.json",
  "package-lock.json",
  "build.mjs",
  "amplify.jsonc"
]);

function copyDir(srcDir, destDir, isRoot = false) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (isRoot && EXCLUDED.has(entry.name)) continue;
    if (entry.name.startsWith(".")) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath, false);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

fs.rmSync(DIST_DIR, { recursive: true, force: true });
copyDir(FRONTEND_DIR, DIST_DIR, true);

const rawApiBaseUrl = (process.env.API_BASE_URL || "").trim();
if (rawApiBaseUrl) {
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
  const cfg = {
    apiBaseUrl: cleanApiBaseUrl,
    usePolly: process.env.USE_POLLY !== "false",
    pollyVoiceId: voiceId,
    requestTimeoutMs: 12000
  };
  fs.writeFileSync(
    path.join(DIST_DIR, "config.js"),
    `window.LETRA_AMIGA_CONFIG = ${JSON.stringify(cfg, null, 2)};\n`,
    "utf8"
  );
  console.log(`dist/config.js generado para ${cleanApiBaseUrl} (voz Polly: ${voiceId}).`);
} else {
  console.log("API_BASE_URL no definido: dist/ generado en modo estático (Web Speech API + localStorage).");
}

