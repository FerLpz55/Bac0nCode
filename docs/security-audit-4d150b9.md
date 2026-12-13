# Auditoría de Seguridad (`4d150b9`) y Comparativa contra el Plan PWA + Modular

## 1. Qué entregó el commit `4d150b9` (Aciertos Clave)

El commit `4d150b9` (*"feat: Reorganizar proyecto para AWS Amplify"*) resolvió de forma limpia y funcional toda la **capa de integración inicial con AWS**:

- **Separación física `frontend/` y `backend/`:** Movió la interfaz a `frontend/` y configuró [`amplify.yml`](../amplify.yml#L1-L30) para publicar `baseDirectory: frontend` inyectando `API_BASE_URL` en [`frontend/config.js`](../frontend/config.js#L9-L17) durante el build sin romper el modo local.
- **Infraestructura como código con AWS SAM:** Creó [`backend/template.yaml`](../backend/template.yaml#L60-L206) con `HTTP API v2`, tabla DynamoDB `LetraAmigaSesiones` (`PAY_PER_REQUEST`, PITR y TTL de 90 días) y 3 funciones Lambda en Node.js 20 ARM64 (`speak`, `sessions`, `analyze`).
- **Cliente AWS con *fallback* de voz mejorado:** Añadió [`frontend/aws-api.js`](../frontend/aws-api.js#L8-L138) y mejoró el *fallback* de `Web Speech API` en [`frontend/app.js`](../frontend/app.js#L198-L350) con puntuación heurística para priorizar voces naturales en español (`es-MX`).
- **Dos controles de seguridad bien aplicados:**
  1. **Sin DOM XSS desde el LLM:** `renderBedrockGuidance()` en [`frontend/app.js`](../frontend/app.js#L1054-L1076) inserta la salida de Bedrock exclusivamente con `textContent`.
  2. **Sin inyección SSML en Polly:** `escapeXml()` en [`backend/src/functions/speak/index.mjs`](../backend/src/functions/speak/index.mjs#L9-L16) escapa `& < > " '` antes de envolver el texto en `<speak><prosody>`.

---

## 2. Auditoría Oficial con `cloudflare/security-audit` (`diff-review` + `gate.cjs`)

Se ejecutó el flujo oficial de revisión de cambios (`build-packet.cjs` → inspección de rutas y sumideros → `gate.cjs`) sobre el rango `1ca5940..4d150b9`.  
**Resultado del Gate:** `4 hallazgos (2 HIGH bloqueantes, 1 MEDIUM, 1 LOW)`.

> [!CAUTION]
> **Hallazgo Bloqueante 1 (HIGH · `CWE-770` · Cost & Spend Amplification):**  
> **Endpoints públicos `/api/speak` y `/api/analyze` permiten agotar el presupuesto de AWS**
> - **Ubicación:** [`backend/template.yaml`](../backend/template.yaml#L60-L75), [`backend/src/functions/speak/index.mjs`](../backend/src/functions/speak/index.mjs#L47-L71) y [`backend/src/functions/analyze/index.mjs`](../backend/src/functions/analyze/index.mjs#L55-L83).
> - **Traza:** Cualquier cliente sin autenticación en internet puede invocar `POST /api/speak` con cualquier texto arbitrario de hasta 600 caracteres (convirtiendo la Lambda en un proxy gratuito de **Amazon Polly Neural** sin caché en S3) o invocar `POST /api/analyze` con JSON pesado hacia **Amazon Bedrock Nova Lite**. Además, `LetraAmigaApi` no define `DefaultRouteSettings` (`ThrottlingBurstLimit` / `ThrottlingRateLimit`).
> - **Solución mínima:**
>   1. Configurar `DefaultRouteSettings` en `LetraAmigaApi` (ej. `ThrottlingRateLimit: 5`, `ThrottlingBurstLimit: 15`) + alarma de presupuesto en AWS.
>   2. En `/api/speak`, reemplazar texto libre `body.text` por un catálogo cerrado de `phraseId` del juego (o validar que `body.text` pertenezca al conjunto exacto de frases de LetraAmiga) y cachear los MP3 en S3/CloudFront.
>   3. Limitar el tamaño bruto de `event.body` (ej. `<= 4096` bytes) antes de parsear e invocar Bedrock.

---

> [!WARNING]
> **Hallazgo Bloqueante 2 (HIGH · `CWE-284` · Missing Authorization / Data Tampering):**  
> **Cualquier usuario puede sobrescribir sesiones ajenas en DynamoDB**
> - **Ubicación:** [`backend/src/functions/sessions/index.mjs`](../backend/src/functions/sessions/index.mjs#L53-L78) y [`backend/src/functions/analyze/index.mjs`](../backend/src/functions/analyze/index.mjs#L102-L116).
> - **Traza:** `handleCreateSession` acepta `body.sessionId` elegido por el cliente si cumple `/^[a-zA-Z0-9_-]{6,64}$/` y ejecuta `PutCommand` **sin `ConditionExpression: "attribute_not_exists(sessionId)"`**, sobrescribiendo silenciosamente cualquier sesión existente. De igual forma, `analyze/index.mjs` ejecuta `UpdateCommand` sobre cualquier `body.sessionId` sin verificar propiedad ni existencia previa.
> - **Solución mínima:** Generar siempre `sessionId = "la_" + randomUUID()` en el servidor con `ConditionExpression: "attribute_not_exists(sessionId)"`, y devolver un `writeToken` aleatorio (guardando su hash SHA-256 en el ítem) requerido en el `ConditionExpression` de `UpdateCommand` al adjuntar orientación de Bedrock.

---

### Hallazgos No Bloqueantes (`MEDIUM` y `LOW`)

1. **`MEDIUM` (`CWE-20` · Inyección de Prompt en Bedrock + Almacenamiento sin esquema):**
   - En [`backend/src/functions/analyze/index.mjs`](../backend/src/functions/analyze/index.mjs#L55-L74), `body.companero`, `body.perfil_edad`, `body.resumen` y `body.por_habilidad` se interpolan sin validar dentro del mensaje enviado a Bedrock (`JSON.stringify(telemetrySummary)`). Un atacante puede enviar instrucciones dentro de `companero` o `por_habilidad` para manipular el JSON que luego se persiste en DynamoDB (`bedrockGuidance`), además de guardar objetos anidados de hasta 400 KB en [`backend/src/functions/sessions/index.mjs`](../backend/src/functions/sessions/index.mjs#L60-L70).
   - **Solución:** Validar `perfil_edad` y `companero` contra `Set` cerrados (`pequenos`/`grandes`, `Bacon`/`Luna`/`Sol`/`Nube`/`Ámbar`), aceptar solo contadores enteros acotados (`0..10000`) en `resumen`, y filtrar `errors[]` contra la lista cerrada de etiquetas fonológicas.
2. **`LOW` (`CWE-200` · Exposición de metadatos internos en `/api/health`):**
   - En [`backend/src/functions/sessions/index.mjs`](../backend/src/functions/sessions/index.mjs#L17-L25), `GET /api/health` expone públicamente `TABLE_NAME` y `STAGE_NAME`. Conviene devolver únicamente `{ status: "ok" }`.
3. **Nota de despliegue (`Needs Validation`):**
   - `AllowedOrigin` tiene `Default: '*'` en [`backend/template.yaml`](../backend/template.yaml#L17-L22). Al desplegar en producción debe pasarse el dominio exacto `https://main.<app-id>.amplifyapp.com`.

---

## 3. Comparativa: Entrega Actual (`4d150b9`) vs. Plan PWA + Estructura Modular

```mermaid
flowchart LR
  subgraph Done["Ya resuelto en 4d150b9"]
    B1["Separación raíz frontend/ y backend/"]
    B2["Backend AWS SAM (Polly, DynamoDB, Bedrock)"]
    B3["amplify.yml + inyección de config.js"]
    B4["Cabeceras básicas en customHttp.yml"]
  end

  subgraph Missing["Falta respecto al Plan PWA"]
    P1["0% PWA: Sin manifest.webmanifest,\nsin Service Worker ni iconos instalables"]
    P2["Offline parcial: Caché de Polly solo en RAM (Map)\ny Google Fonts externo (falla sin internet)"]
    P3["Frontend monolítico: app.js de 1,364 líneas\ny scripts globales sin módulos ES"]
    P4["Seguridad: Sin THREAT-MODEL.md, sin CSP,\ny los 4 hallazgos del backend SAM"]
    P5["Sincronización: Guardado manual en vez de\ncola offline automática al volver Wi-Fi"]
  end

  Done --> Missing
```

| Dimensión | Estado actual en `main` (`4d150b9`) | Plan Objetivo | Brecha a cerrar |
| :--- | :--- | :--- | :--- |
| **Instalabilidad PWA** | **No es PWA.** No tiene `manifest.webmanifest`, `sw.js`, iconos `192`/`512`/`maskable`/`apple-touch-icon` ni `theme-color`. | PWA instalable en Android, iOS/iPadOS y escritorio con *Richer Install UI* y *App Shortcuts*. | **Falta al 100%** dentro de `frontend/`. |
| **Funcionamiento Offline** | **Solo mientras la pestaña siga abierta:** si cierras la app sin Wi-Fi, no vuelve a abrir. Las fuentes vienen de Google CDN y el caché de Polly (`new Map()`) se borra al recargar. | **100% Offline-First:** App Shell + fuentes `.woff2` locales pre-cacheados en Service Worker y audios MP3 de Polly persistidos en `Cache Storage`. | Agregar Service Worker, `.woff2` locales y persistir audios de Polly en `Cache Storage`. |
| **Estructura de `backend/`** | **Excelente.** AWS SAM (`backend/template.yaml` + 3 Lambdas ESM + eventos de prueba). | Carpeta `backend/` con contratos seguros e IAM mínimo. | **Conservar el AWS SAM** y aplicarle únicamente los 4 parches de seguridad. |
| **Estructura de `frontend/`** | **Monolito dentro de `frontend/`:** `app.js` subió a **1,364 líneas**, `styles.css` tiene ~1,350 líneas y se cargan 5 `<script>` globales en cascada. | Modularizado en `frontend/src/` (`core/`, `services/`, `domain/`, `graphics/`, `views/`, `styles/`) con ES Modules. | Dividir `frontend/app.js`, `svgs.js`, `data.js` y `styles.css` en módulos limpios respetando `config.js`. |
| **Sincronización DynamoDB** | Botón manual *"Guardar en DynamoDB"* en el Dossier; falla si en ese instante no hay red. | Cola *Outbox* local que encola la sesión offline y la sincroniza automáticamente al detectar `online`. | Añadir cola `pendingSync` en el servicio de sesiones. |
| **Seguridad & Gobernanza** | HSTS + `nosniff` + `X-Frame-Options` en `customHttp.yml`; sin CSP y sin `THREAT-MODEL.md`. | `THREAT-MODEL.md` v1 en la raíz + CSP estricta en `customHttp.yml` + validación estricta de esquemas y *throttling* en SAM. | Añadir `THREAT-MODEL.md`, CSP y endurecer las 3 Lambdas + `template.yaml`. |

---

## 4. Recomendación Estratégica: Cómo Unir Ambos Trabajos sin Fricción

La entrega actual en `main` encaja muy bien si **se respeta el contrato `frontend/` + `backend/` (AWS SAM) y la inyección de `config.js` en `amplify.yml`**, evolucionando en 3 pasos limpios:

1. **Respetar `amplify.yml` y `backend/` (SAM):** Mantener el flujo de despliegue (`sam deploy` + `API_BASE_URL` en Amplify). Usando **ES Modules nativos (`type="module"`) dentro de `frontend/src/`** + `frontend/sw.js`, el pipeline en AWS Amplify seguirá funcionando transparente.
2. **Parchear en `backend/` los 4 hallazgos de `security-audit`:**
   - *Throttling* en `template.yaml` + validación de frases permitidas en `/api/speak`.
   - `ConditionExpression` + `writeToken` en `/api/sessions` y `/api/analyze`.
   - Validación estricta de esquema numérico/enums antes de invocar Bedrock o guardar en DynamoDB.
3. **Convertir `frontend/` en PWA Modular Offline-First:**
   - Añadir `frontend/manifest.webmanifest`, `frontend/sw.js`, `frontend/icons/`, fuentes locales `frontend/fonts/*.woff2`, persistencia de audios Polly en `Cache Storage` (en vez de solo `Map` en memoria), modularizar `frontend/src/` y agregar `THREAT-MODEL.md` en la raíz.
