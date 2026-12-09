# Registro de despliegues

Aplicación sencilla para registrar versiones publicadas, identificar la versión estable y practicar una reversión. Es una app estática React/Vite y se despliega en Vercel.

## Arquitectura y flujo

- **Aplicación:** React 18 y Vite. El historial se guarda en el navegador.
- **Despliegue:** Vercel construye el proyecto con `npm run build` y publica `dist/`.
- **CI:** GitHub Actions instala dependencias con `npm ci`, ejecuta Vitest y construye en cada push y Pull Request a `main`.

## Historia y criterios de aceptación

**Historia:** Como responsable del proyecto, quiero registrar las versiones desplegadas y restaurar la última estable si una entrega presenta problemas.

**Criterios:**

- Se puede registrar una versión con un resumen y queda marcada como activa.
- Se rechazan números de versión duplicados.
- Se puede marcar la versión activa como estable y volver a ella con el botón de restauración.
- Las pruebas cubren registro, duplicados y rollback.

## Requisitos y ejecución

- Node.js 20 o superior y npm.
- Cuenta Vercel conectada al repositorio para el despliegue automático.
- GitHub Actions para pruebas y build; no requiere secretos de despliegue.

Instala, prueba y compila:

```bash
npm ci
npm test
npm run build
```

Para probar cambios en desarrollo: `npm run dev`. Para el artefacto de producción: `npm run build`. Vercel sirve la carpeta `dist`; la app no depende de Express ni de endpoints del servidor.

## Ramas y revisión

- `main` es la rama integrada y debe mantenerse desplegable.
- Trabaja cada cambio en `feat/<nombre>` y abre un Pull Request hacia `main`.
- GitHub Actions debe pasar pruebas y build antes de integrar.
- Un compañero revisa el cambio y su relación con la historia, criterios y pruebas.

## Despliegue y recuperación

Cada push a la rama conectada en Vercel crea un despliegue. En Vercel se puede promover un despliegue anterior desde la lista de despliegues si una versión falla. En la aplicación, **Restaurar estable** cambia la versión activa del registro para practicar y documentar el rollback. El historial de ejemplo se guarda en el navegador y no reemplaza el control de versiones real de Vercel.