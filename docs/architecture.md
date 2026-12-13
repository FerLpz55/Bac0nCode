# Arquitectura Serverless en AWS — LetraAmiga

Este documento describe la arquitectura completa de **LetraAmiga** en AWS, diseñada para escalar con costo mínimo (compatible con AWS Free Tier) y con degradación elegante (funciona 100% offline/local si el backend no está conectado).

## Diagrama de arquitectura

```mermaid
flowchart LR
    User["Estudiante / Familia / Docente (Móvil o Desktop)"]
    Amplify["AWS Amplify Hosting (frontend/)"]
    APIGW["Amazon API Gateway (HTTP API v2)"]
    SpeakFn["Lambda: SpeakFunction (Node.js 20 ARM64)"]
    SessionsFn["Lambda: SessionsFunction (Node.js 20 ARM64)"]
    AnalyzeFn["Lambda: AnalyzeFunction (Node.js 20 ARM64)"]
    Polly["Amazon Polly (Voz Neural Mia es-MX + SSML)"]
    DDB["Amazon DynamoDB (LetraAmigaSesiones, On-Demand + TTL)"]
    Bedrock["Amazon Bedrock (Amazon Nova Lite - Converse API)"]

    User -->|"HTTPS"| Amplify
    Amplify -->|"POST /api/speak"| APIGW
    Amplify -->|"POST/GET /api/sessions"| APIGW
    Amplify -->|"POST /api/analyze"| APIGW

    APIGW --> SpeakFn
    APIGW --> SessionsFn
    APIGW --> AnalyzeFn

    SpeakFn -->|"SynthesizeSpeech (SSML)"| Polly
    SessionsFn -->|"PutItem / GetItem"| DDB
    AnalyzeFn -->|"ConverseCommand"| Bedrock
    AnalyzeFn -->|"UpdateItem (opcional)"| DDB
```

## Componentes y responsabilidades

| Capa | Servicio AWS | Archivo clave | Función |
| :--- | :--- | :--- | :--- |
| Frontend | **AWS Amplify Hosting** | `amplify.yml`, `customHttp.yml`, `frontend/` | Publica el cuaderno web estático sobre HTTPS e inyecta `API_BASE_URL` en `frontend/config.js` en tiempo de build. |
| API | **Amazon API Gateway (HTTP API)** | `backend/template.yaml` | Expone los endpoints `/api/health`, `/api/speak`, `/api/sessions`, `/api/sessions/{sessionId}` y `/api/analyze` con CORS configurable. |
| Voz accesible | **AWS Lambda + Amazon Polly** | `backend/src/functions/speak/index.mjs` | Genera audio MP3 con voz neural en español (`Mia`) usando SSML (`<prosody rate="94%">` normal y `<prosody rate="76%">` lento). El frontend cachea el audio en memoria y hace fallback a Web Speech API si hay fallo de red. |
| Persistencia | **AWS Lambda + Amazon DynamoDB** | `backend/src/functions/sessions/index.mjs` | Guarda y consulta resúmenes de práctica en la tabla `LetraAmigaSesiones` con `PAY_PER_REQUEST`, PITR y TTL automático de 90 días. |
| Orientación IA | **AWS Lambda + Amazon Bedrock** | `backend/src/functions/analyze/index.mjs` | Invoca `amazon.nova-lite-v1:0` mediante `ConverseCommand` para redactar recomendaciones pedagógicas empáticas (no clínicas) para familia y aula. |

## Contratos de endpoints

### `GET /api/health`
Comprueba que el despliegue está activo.

### `POST /api/speak`
```json
{
  "text": "¿Qué palabra empieza con el sonido M, como manzana?",
  "slow": true,
  "voiceId": "Mia"
}
```
Respuesta `200`:
```json
{
  "audioBase64": "//uQx...",
  "contentType": "audio/mpeg",
  "voiceId": "Mia",
  "engine": "neural",
  "slow": true
}
```

### `POST /api/sessions` y `GET /api/sessions/{sessionId}`
Recibe el mismo payload JSON que muestra el Dossier (`perfil_edad`, `companero`, `resumen`, `por_habilidad`) y lo persiste en DynamoDB devolviendo `sessionId`.

### `POST /api/analyze`
Recibe el payload del Dossier (y opcionalmente `sessionId` para guardar el resultado en DynamoDB) y devuelve orientación estructurada en `guidance` (`summary`, `strengths`, `suggestions`, `homeActivity`, `disclaimer`).

## Seguridad y buenas prácticas aplicadas

- **Principio de mínimo privilegio (IAM):** cada función Lambda tiene permisos únicamente para el servicio que usa (`polly:SynthesizeSpeech`, `DynamoDBCrudPolicy` sobre `LetraAmigaSesiones`, `bedrock:InvokeModel` acotado a `amazon.nova-*`).
- **Sin secretos en el repositorio:** `.gitignore` bloquea `.env`, `samconfig.toml`, credenciales y `frontend/config.local.js`.
- **Sanitización SSML:** `SpeakFunction` escapa caracteres XML y limita el texto a 600 caracteres para evitar inyección SSML o abuso de cuota.
- **Cabeceras de seguridad:** `customHttp.yml` agrega HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` y `Cache-Control: no-store` para `/config.js`.
- **Arquitectura ARM64 (Graviton2):** menor latencia de arranque y menor costo por invocación en Lambda Node.js 20.
