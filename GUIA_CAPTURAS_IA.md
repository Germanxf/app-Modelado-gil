# Guía de capturas y prompts para el informe DevOps

Usa esta guía para obtener evidencias auténticas del proyecto PULSO. La IA puede ayudarte a ordenar la práctica y redactar pies de figura, pero no puede sustituir ejecuciones reales ni inventar enlaces, resultados, revisiones o despliegues. Oculta correos, tokens, secretos y datos personales antes de compartir capturas.

## Preparación

1. Confirma la rama y el repositorio: `git status --short --branch` y `git remote -v`.
2. Ejecuta `npm ci`, `npm test` y `npm run build`. Conserva la salida con fecha o toma una captura de cada resultado relevante.
3. En GitHub, abre el repositorio y confirma que la rama de trabajo y el workflow `.github/workflows/ci.yml` sean accesibles al docente.
4. Usa capturas completas y legibles. En Windows, `Win + Shift + S` permite seleccionar el área; no recortes el nombre del workflow, estado, commit o URL cuando sean parte de la evidencia.

## Capturas sugeridas para el PDF

| Evidencia | Qué debe verse | Cómo obtenerla |
| --- | --- | --- |
| Repositorio y estrategia | Nombre del repositorio, rama de trabajo y README | Página principal del repositorio; incluye la sección de ramas del README en otra captura si no cabe. |
| Workflow | Nombre CI, disparadores, instalación, pruebas y build | Abre `.github/workflows/ci.yml` en GitHub. |
| Prueba fallida | Ejecución roja, nombre del test, salida del paso de pruebas y commit | Usa una rama temporal `evidencia/fallo-ci`; introduce una aserción temporal incorrecta, sube el commit y abre la ejecución fallida en Actions. |
| Corrección exitosa | Ejecución verde del commit que corrige el fallo, con pruebas y build exitosos | Corrige la aserción, vuelve a subir y captura el run verde. No borres la ejecución fallida anterior. |
| Producto operativo | PULSO mostrando Operativo, métricas y comprobaciones disponibles | En una terminal: `npm ci`, `npm run build`, `npm start`; abre `http://localhost:8080`. |
| Caso de error del producto | Aviso de servicio no disponible y error de conexión | Detén `npm start` con `Ctrl + C`, actualiza la página y captura el mensaje visible. No simules este resultado en un editor de imágenes. |
| Recuperación | Panel nuevamente operativo tras reiniciar | Ejecuta `npm start` otra vez y pulsa Actualizar. Captura el estado recuperado. |
| Revisión y trazabilidad | Pull Request, revisor real, relación con criterio y prueba | Captura el PR y su revisión solo después de que un compañero la haya realizado. |

La guía no incluye credenciales. Si el docente pide acceso cloud, configura el secreto en **Settings > Secrets and variables > Actions** de GitHub y jamás incluyas su valor en capturas. El CI de este proyecto no requiere secreto porque se usa el despliegue local permitido por la práctica.

## Fallo controlado de CI

Hazlo en una rama temporal, no en `main`. Mantén intacta la prueba original del estado sano y agrega temporalmente una expectativa imposible, por ejemplo `expect(1).toBe(2)`, dentro de un test. Confirma y sube ese cambio para que GitHub Actions registre el fallo real. Captura el job y el commit; luego elimina solo la expectativa temporal, confirma la corrección y sube de nuevo. La ejecución fallida debe permanecer visible en el historial junto con la exitosa.

Si el proyecto ya tiene un cambio pendiente, coordina antes de crear commits de demostración. Al terminar, integra a `main` únicamente la versión corregida. No pegues tokens ni secretos en prompts, issues o registros compartidos.

## Prompts para pedir asistencia a una IA

Adapta los corchetes con datos reales. Adjunta el `README.md`, el workflow o la salida que corresponda; nunca le pidas a la IA que fabrique una captura.

**1. Preparar el recorrido de validación**

> Estoy realizando la práctica DevOps de IS-505 con el repositorio [URL real] y la rama [rama]. Revisa el README y `.github/workflows/ci.yml` que adjunto. Dame pasos exactos para ejecutar pruebas, build y servidor local en Windows PowerShell, indicando qué salida real debo comprobar. No inventes resultados ni enlaces; señala cualquier dato que falte.

**2. Documentar fallo y corrección en Actions**

> Quiero demostrar de manera controlada un test fallido y su corrección en GitHub Actions. Con base en estos tests y workflow adjuntos, indícame qué expectativa temporal puedo cambiar, cómo crear una rama temporal, qué comando usar para confirmar y subirla, dónde encontrar el run fallido y cómo restaurar el test antes de subir la corrección. No cambies archivos ni supongas que el run ya ocurrió.

**3. Capturar funcionamiento y caso de error**

> Para este proyecto Express + React, explícame cómo iniciar el panel, verificar `/health` y `/api/metrics`, provocar un error local deteniendo el servidor y confirmar la recuperación. Devuélveme una lista de capturas con el texto que debe ser visible y un pie de figura sugerido. No inventes métricas ni me pidas exponer secretos.

**4. Redactar las páginas del informe**

> Ayúdame a organizar un informe de 4–6 páginas para esta práctica usando solo estas evidencias reales adjuntas: [lista y enlaces]. Relaciona cada evidencia con reproducibilidad, pipeline, análisis del fallo, despliegue local, recuperación, secretos e historia/criterio/prueba. Marca como pendiente cualquier evidencia que no adjunté y no inventes aportes individuales, aprobación de compañeros, ejecuciones ni despliegues.

**5. Revisar legibilidad y privacidad**

> Revisa estas capturas para el informe: dime si se leen el nombre del workflow, el estado, el commit y la salida relevante; identifica correos, tokens, secretos o información personal que deba ocultar. No alteres el contenido de resultados y no infieras valores que no se ven.

## Orden recomendado del informe

1. Introducción, historia y criterios de aceptación.
2. Arquitectura mínima: React/Vite, Express y endpoints.
3. Pipeline: workflow, run fallido controlado y run corregido.
4. Producto: recorrido sano, caso de error y recuperación local.
5. Estrategia de rollback, tratamiento de secretos, revisión entre pares y aportes individuales.

Antes de entregar, comprueba los enlaces desde una sesión sin permisos especiales, exporta a PDF, confirma que no exceda 10 MB y verifica que todas las capturas correspondan a ejecuciones reales.