/**
 * Configuración de runtime para conectar el frontend con AWS.
 *
 * - Modo local / offline: deja `apiBaseUrl` vacío ("") para operar 100% con
 *   Web Speech API y localStorage sin errores.
 * - En AWS Amplify: el archivo `amplify.yml` inyecta automáticamente el valor
 *   de la variable de entorno `API_BASE_URL` durante el despliegue.
 */
window.LETRA_AMIGA_CONFIG = Object.assign(
  {
    apiBaseUrl: "",
    usePolly: true,
    pollyVoiceId: "Mia",
    requestTimeoutMs: 12000
  },
  window.LETRA_AMIGA_CONFIG || {}
);
