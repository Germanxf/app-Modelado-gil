# PULSO: monitor de estado del servicio

Aplicación de observabilidad ligera para comprobar la disponibilidad de un servicio y consultar métricas básicas del proceso. Sustituye el tablero Kanban por un producto directamente relacionado con calidad operativa, pruebas y despliegue.

## Arquitectura y flujo

- **Frontend:** React 18 y Vite; muestra el resultado de salud, uptime, plataforma, memoria, CPU y puerto.
- **Backend:** Express (`server.js`) sirve `dist/` y expone `GET /health` y `GET /api/metrics`.
- **CI:** GitHub Actions instala dependencias con `npm ci`, ejecuta Vitest y construye con Vite en cada push y Pull Request hacia `main`. No requiere una cuenta cloud ni secretos para validarse.
- **Ejecución/despliegue reproducible:** Express sirve la compilación local en el puerto 8080. El workflow verifica calidad y build; no publica automáticamente en una nube.

La configuración `amplify.yml` heredada solo construye archivos estáticos; por sí sola no despliega el backend Express que necesita el panel. Para esta entrega se documenta y valida el modo local reproducible.

## Historia y criterios de aceptación

**Historia:** Como responsable del equipo, quiero consultar la salud y las métricas básicas del servicio para identificar rápidamente una caída y confirmar su recuperación.

**Criterios:**

- Al iniciar, el panel consulta `/health` y `/api/metrics` y presenta las respuestas disponibles.
- Al actualizar, vuelve a consultar ambos endpoints.
- Si `/health` responde con error o no se puede conectar, muestra un estado no disponible y una explicación visible.
- Las pruebas automatizadas cubren estado sano, respuesta HTTP 503 y actualización.

## Requisitos y ejecución

- Node.js 20 o superior y npm.
- GitHub Actions para la integración continua; no se necesita configurar secretos para el flujo local.

Instala, prueba y compila:

```bash
npm ci
npm test
npm run build
```

Para ejecutar el servidor con la compilación:

```bash
npm start
```

Abre `http://localhost:8080`. Verifica también `http://localhost:8080/health` y `http://localhost:8080/api/metrics`. La configuración de Vite permite el desarrollo en `http://localhost:3000` con `npm run dev`, mientras `npm start` corre en otra terminal y atiende las llamadas API mediante proxy.

## Ramas y revisión

- `main` es la rama integrada y debe mantenerse desplegable.
- Trabaja cada cambio en `feat/<nombre>` y abre un Pull Request hacia `main`.
- GitHub Actions debe pasar pruebas y build antes de integrar.
- Un compañero revisa el cambio y su relación con la historia, criterios y pruebas.

## Despliegue local y recuperación

El modo local reproducible es el destino de despliegue documentado para esta práctica; no tiene coste y no usa secretos. Para reproducir la caída, detén `npm start` y actualiza el panel: debe mostrar el error de conexión. Inicia de nuevo el servidor y pulsa **Actualizar** para confirmar la recuperación.

Para volver a una versión estable, identifica el commit estable y crea un commit de reversión con `git revert <commit>`. Después ejecuta `npm ci`, `npm run build` y `npm start`, y valida los dos endpoints. No publiques credenciales ni valores de secretos en código, registros o capturas.

## Evidencias de la práctica

La guía [GUIA_CAPTURAS_IA.md](GUIA_CAPTURAS_IA.md) detalla las capturas del informe, el fallo controlado de CI, las pruebas sanas y fallidas, la verificación local y prompts para pedir ayuda a una IA sin inventar evidencias.