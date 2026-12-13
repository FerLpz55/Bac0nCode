# LetraAmiga

Cuaderno web interactivo para practicar conciencia fonológica en niñas y niños de 4 a 9 años con dislexia. Desarrollado para el **Hackathon AWS x Código Facilito (Reto 4: Videojuegos)**.

## Vista previa (Mobile-First)

| Portada editorial | Compañeros en SVG | Sendero de lectura | Tren de sílabas |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/portada-mobile.png" width="210" alt="Portada mobile-first de LetraAmiga" /> | <img src="docs/screenshots/companeros-mobile.png" width="210" alt="Selector de compañeros ilustrados en SVG" /> | <img src="docs/screenshots/sendero-mobile.png" width="210" alt="Sendero de lectura con estaciones fonológicas" /> | <img src="docs/screenshots/tren-silabas-mobile.png" width="210" alt="Minijuego Tren de Sílabas con vagones SVG" /> |

| Vestidor acoplado (Bacon) | Dossier para familia y aula | Modo oscuro + espaciado dislexia |
| :---: | :---: | :---: |
| <img src="docs/screenshots/vestidor-bacon-mobile.png" width="210" alt="Vestidor con accesorios SVG sobre Bacon" /> | <img src="docs/screenshots/dossier-familia-mobile.png" width="210" alt="Dossier pedagógico editorial" /> | <img src="docs/screenshots/modo-oscuro-dislexia.png" width="210" alt="Modo oscuro cálido con espaciado amplio para dislexia" /> |

## Contexto

Cerca del 10% de la población en edad escolar presenta dislexia, con dificultades frecuentes en conciencia fonológica, discriminación de letras simétricas (`b/d`, `p/q`) y segmentación silábica. Muchas plataformas infantiles utilizan temporizadores y sistemas de vidas que elevan la ansiedad frente al error.

**LetraAmiga** plantea la práctica como un cuaderno ilustrado sin relojes ni penalizaciones, guiado por síntesis de voz a dos velocidades y acompañado por cinco personajes ilustrados en SVG (incluyendo a **Bacon**).

## Características

- **Dos etapas por edad:** Etapa Semilla (4–6 años: *Burbuja de Sonidos* y *Eco de Rimas*) y Etapa Explorador (7–9 años: *Espejo de Letras* y *Tren de Sílabas*).
- **Sistema gráfico artesanal en SVG:** Cinco compañeros ilustrados (Bacon, Luna, Sol, Nube y Ámbar) con vestidor de accesorios vectoriales acoplados y 30 pictogramas de vocabulario propios.
- **Lectura accesible:** Tipografía **Lexend**, papel cálido de bajo deslumbramiento, modo oscuro nativo (`color-scheme` + `light-dark()`), tres escalas tipográficas respetuosas del sistema operativo, espaciado amplio para dislexia y narración normal o lenta.
- **Dossier para Familia y Aula:** Registro cualitativo sin presión de tiempo, indicadores por estación fonológica, sugerencias de juego en casa, impresión a PDF, persistencia en DynamoDB y orientación pedagógica con Amazon Bedrock.
- **Resiliencia Offline-First:** Funciona 100% en local (Web Speech API + `localStorage`) y activa automáticamente **Amazon Polly**, **Amazon DynamoDB** y **Amazon Bedrock** en cuanto se configura `API_BASE_URL`.

## Estructura del proyecto

```text
.
├── amplify.yml                              # Build spec para AWS Amplify Hosting (publica frontend/)
├── customHttp.yml                           # Cabeceras de seguridad HTTP para Amplify
├── .env.example                             # Plantilla de variables de entorno (sin secretos)
├── frontend/                                # Aplicación web estática mobile-first
│   ├── index.html                           # Marcado semántico, <dialog> y <details>
│   ├── styles.css                           # Sistema visual editorial, temas y container queries
│   ├── config.js                            # Configuración runtime (API_BASE_URL inyectado por Amplify)
│   ├── aws-api.js                           # Cliente HTTP para Polly, DynamoDB y Bedrock (con caché)
│   ├── svgs.js                              # Personajes, accesorios, iconos y pictogramas SVG
│   ├── data.js                              # Banco de 20 retos fonológicos y datos de prueba
│   └── app.js                               # Estado, voz (Polly + fallback), navegación y dossier
├── backend/                                 # Infraestructura y funciones Serverless (AWS SAM + Node.js 20)
│   ├── template.yaml                        # Plantilla SAM: HTTP API, 3 Lambdas, DynamoDB e IAM
│   ├── samconfig.toml.example               # Plantilla para `sam deploy`
│   ├── events/                              # Payloads de ejemplo para `sam local invoke`
│   └── src/
│       ├── package.json                     # Dependencias AWS SDK v3 (ESM, Node.js 20)
│       ├── lib/http.mjs                     # Helpers compartidos de respuesta JSON y CORS
│       └── functions/
│           ├── speak/index.mjs              # Lambda -> Amazon Polly (SSML normal/lento)
│           ├── sessions/index.mjs           # Lambda -> Amazon DynamoDB + /api/health
│           └── analyze/index.mjs            # Lambda -> Amazon Bedrock (Amazon Nova Lite)
└── docs/
    ├── architecture.md                      # Diagrama Mermaid, contratos de API y seguridad IAM
    └── screenshots/                         # Capturas móviles del diseño
```

## Desarrollo local rápido

Para abrir el frontend sin necesidad de credenciales AWS:

```bash
python3 -m http.server 8080 --directory frontend
```

Abre `http://localhost:8080` en tu navegador. La app usará automáticamente Web Speech API y `localStorage`.

## Despliegue en AWS (Paso a paso)

Consulta todos los detalles técnicos y el diagrama de servicios en [`docs/architecture.md`](docs/architecture.md).

### 1. Desplegar el backend Serverless (AWS SAM)

Requisitos: [AWS CLI](https://docs.aws.amazon.com/cli/) configurado (`aws configure`), [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/) y Node.js 20+.

```bash
cd backend
sam build
sam deploy --guided
```

> **Nota sobre Bedrock:** Asegúrate de tener habilitado el acceso al modelo `Amazon Nova Lite` (`amazon.nova-lite-v1:0`) en **Amazon Bedrock -> Model access** dentro de tu región (recomendado: `us-east-1`).

Al terminar, SAM imprimirá el valor de **`ApiBaseUrl`** en los Outputs, por ejemplo:

```text
https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod
```

Puedes verificarlo al instante con:

```bash
curl https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod/api/health
```

### 2. Publicar el frontend en AWS Amplify Hosting

1. Sube este repositorio a GitHub (la cuenta que conecte AWS Amplify debe tener permisos sobre el repositorio para instalar la GitHub App de AWS Amplify; si trabajas desde un fork, conecta tu propio fork).
2. En la consola de **AWS Amplify**, selecciona **Create new app** -> **GitHub** y elige la rama `main`.
3. **Importante:** **NO marques** *"My app is a monorepo"*. Amplify detectará automáticamente [`amplify.yml`](amplify.yml) en la raíz (que ejecuta [`scripts/amplify-build.mjs`](scripts/amplify-build.mjs) y publica únicamente `frontend/`) junto con [`customHttp.yml`](customHttp.yml).
4. En **Amplify -> Hosting -> Environment variables**, agrega (opcional):
   - `API_BASE_URL` = la URL `ApiBaseUrl` generada por `sam deploy` (si la omites, la app funciona en modo estático sin backend).
   - `POLLY_VOICE_ID` = `Mia` (opcional).
5. Lanza un redeploy y (opcionalmente) actualiza el parámetro `AllowedOrigin` en SAM con tu dominio final de Amplify para restringir CORS en producción.

Para probar exactamente el build de Amplify en local antes de hacer `push`:

```bash
node scripts/amplify-build.mjs
# Con backend:
API_BASE_URL=https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod node scripts/amplify-build.mjs
```
