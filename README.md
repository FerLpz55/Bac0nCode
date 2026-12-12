# 🌱 LetraAmiga — Juego Web Inclusivo para Dislexia (4 a 9 años)

Proyecto para el **Hackathon AWS x Código Facilito (Reto 4: Videojuegos)**.

## 🎯 Problemática
La dislexia afecta aproximadamente al 10% de los niños en edad escolar, dificultando la asociación entre sonidos y letras (conciencia fonológica, letras espejo `b/d` y `p/q`, y segmentación de sílabas). La mayoría de las apps educativas tradicionales utilizan temporizadores y penalizaciones que generan ansiedad y abandono.

**LetraAmiga** convierte la práctica en un espacio seguro, sin relojes ni castigos, guiado por voz y acompañado de una mascota virtual (incluyendo a **Bacon 🥓**) que premia el esfuerzo.

## ✨ Características principales
- **2 niveles por edad:** Pequeños (4–6 años: *Burbuja de Sonidos* y *Juego de Rimas*) y Grandes (7–9 años: *Cazador de Letras Espejo* y *Tren de Sílabas*).
- **5 compañeros virtuales:** Luna, Sol, Nube, Ámbar y **Bacon** (ilustración *pixel art* SVG), con armario de accesorios desbloqueables con estrellas.
- **Accesibilidad anti-estrés visual:** Tipografía **Lexend**, fondo crema suave, tema oscuro, 3 tamaños de fuente, espaciado extra para dislexia y controles de voz normal 🔊 y despacito 🐢.
- **Reporte para Papás y Maestros (`📊`):** Telemetría invisible, gráfica por habilidad, análisis de patrones, recomendaciones prácticas, impresión a PDF y exportación JSON lista para **AWS DynamoDB + Amazon Bedrock**.

## 📁 Estructura del repositorio
```text
letra-amiga/
├── index.html      # Estructura semántica y pantallas
├── styles.css      # Estilos accesibles, tema oscuro y responsive
├── data.js         # 20 retos, mascotas (con SVG de Bacon) y sesión demo
├── app.js          # Lógica de minijuegos, voz, estado y reporte
└── README.md       # Documentación del proyecto
```

## 🚀 Cómo desplegar en AWS Amplify (2 minutos)
1. Sube estos archivos a tu repositorio de **GitHub**.
2. Entra a la consola de **AWS Amplify** → *Create new app* → conecta tu repositorio y rama `main`.
3. Al ser HTML, CSS y JS estáticos (sin *build step*), Amplify detectará `index.html` automáticamente y publicará tu URL pública.

## ☁️ Integración sugerida con servicios AWS
- **AWS Amplify:** Hosting público con HTTPS y despliegue continuo desde GitHub.
- **Amazon Polly (SSML):** Reemplazar la función `speak()` en `app.js` para consumir audios neuronales en español (`Mia` / `Andrés`) con `<prosody rate="85%">`.
- **Amazon DynamoDB + Amazon Bedrock:** Enviar el JSON generado en el **Reporte para Papás y Maestros** a una función **AWS Lambda** para guardar el historial y redactar recomendaciones personalizadas.
