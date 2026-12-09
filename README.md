# Mis notas

Aplicación sencilla para guardar recordatorios, pendientes, ideas y listas de compras. Cada nota tiene título, texto y categoría; se puede buscar y eliminar. Los cambios se guardan en el navegador.

## Arquitectura y flujo

- **Aplicación:** React 18 y Vite. Las notas se guardan en el navegador.
- **Despliegue:** Vercel construye el proyecto con `npm run build` y publica `dist/`.
- **CI:** GitHub Actions instala dependencias con `npm ci`, ejecuta Vitest y construye en cada push y Pull Request a `main`.

## Historia y criterios de aceptación

**Historia:** Como estudiante, quiero guardar y buscar notas de distintos tipos para encontrar rápido mis recordatorios e ideas.

**Criterios:**

- Se puede crear una nota con título, contenido y categoría.
- Se puede buscar por palabras del título, contenido o categoría.
- Se puede eliminar una nota.
- Las pruebas cubren creación, búsqueda y eliminación.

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

## Despliegue

Cada push a la rama conectada en Vercel crea un despliegue. La aplicación es estática y no necesita backend. Las notas se conservan en el navegador donde se crean.