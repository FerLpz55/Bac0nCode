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
- **Dossier para Familia y Aula:** Registro cualitativo sin presión de tiempo, indicadores por estación fonológica, sugerencias de juego en casa, impresión a PDF y exportación JSON lista para AWS.

## Estructura

```text
.
├── index.html          # Marcado semántico mobile-first, <dialog> y <details>
├── styles.css          # Sistema visual editorial, temas y container queries
├── svgs.js             # Personajes, accesorios, iconos y pictogramas SVG
├── data.js             # Banco de 20 retos fonológicos y datos de prueba
├── app.js              # Estado, síntesis de voz, navegación y dossier
├── docs/screenshots/   # Capturas móviles del diseño
└── README.md
```

## Despliegue en AWS Amplify

1. Sube los archivos del repositorio a GitHub.
2. En la consola de **AWS Amplify**, selecciona *Create new app* y conecta la rama principal.
3. Al no requerir paso de compilación, Amplify publica `index.html` directamente sobre HTTPS.

## Arquitectura sugerida con AWS

- **AWS Amplify:** Hosting estático con entrega continua desde GitHub.
- **Amazon Polly (SSML):** Sustitución directa de `speak()` en `app.js` por voces neuronales en español (`Mia` / `Andrés`) con control de velocidad `<prosody rate="85%">`.
- **Amazon DynamoDB + Amazon Bedrock:** Envío del payload JSON del dossier hacia una función AWS Lambda para persistir sesiones y redactar orientaciones pedagógicas con Amazon Nova Lite.
