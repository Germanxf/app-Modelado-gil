# Lista de compras

Aplicación sencilla para anotar productos, marcar lo comprado y quitar artículos de la lista. Los cambios se guardan en el navegador.

## Arquitectura y flujo

- **Aplicación:** React 18 y Vite. La lista se guarda en el navegador.
- **Despliegue:** Vercel construye el proyecto con `npm run build` y publica `dist/`.
- **CI:** GitHub Actions instala dependencias con `npm ci`, ejecuta Vitest y construye en cada push y Pull Request a `main`.

## Historia y criterios de aceptación

**Historia:** Como persona que hace las compras de casa, quiero anotar lo que necesito y marcar lo que ya compré para no olvidarme de nada.

**Criterios:**

- Se puede agregar un producto a la lista.
- Se puede marcar y desmarcar un producto como comprado.
- Se puede eliminar un producto o quitar todos los ya comprados.
- Las pruebas cubren agregar, marcar y eliminar productos.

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

Cada push a la rama conectada en Vercel crea un despliegue. La aplicación es estática y no necesita backend. La lista se conserva en el navegador donde se usa.