# EG Makers

EG Makers es un proyecto personal y de aprendizaje para construir una tienda web orientada a la venta de articulos personalizados, comenzando por una experiencia simple para presentar el catalogo, tematicas, cotizaciones, informacion del proyecto y canales de contacto.

El objetivo del repositorio es avanzar de forma incremental siguiendo un roadmap, practicando buenas bases de desarrollo frontend, organizacion de commits y estructura de proyecto.

## Tecnologias

- Next.js
- React
- TypeScript
- Tailwind CSS
- pnpm
- Turborepo

## Estructura inicial

- `apps/web`: aplicacion web principal.
- `apps/admin`: administrador inicial para productos y cotizaciones.
- `packages`: espacio reservado para futuros paquetes compartidos del monorepo.

## Reglas primordiales del proyecto

- Mantener Next.js como framework principal. No crear un framework interno.
- Usar `src/app` para páginas y rutas visibles de cada aplicación.
- Usar `src/app/api` para rutas internas de backend cuando una aplicación necesite API.
- Usar `src/components` para componentes visuales reutilizables.
- Usar `src/lib` para funciones de apoyo, tipos, datos temporales y utilidades.
- Mantener la misma estructura base en `apps/web` y `apps/admin` para evitar inconsistencias.
- No versionar archivos generados por herramientas o subidos localmente, por ejemplo `next-env.d.ts`, `.next/`, `dist/`, archivos de base de datos local o imágenes cargadas en `apps/web/public/uploads/`.
- Escribir documentación explícita y sin asumir conocimiento previo.
- Evitar abreviaciones innecesarias en archivos Markdown.

## Comandos de desarrollo

- `pnpm dev`: inicia todas las aplicaciones que tengan modo de desarrollo.
- `pnpm dev:web`: inicia únicamente la tienda pública.
- `pnpm dev:admin`: inicia únicamente el administrador en el puerto `3001`.
- `pnpm db:init`: crea la base SQLite local y agrega datos semilla.
- `pnpm lint`: revisa el código con ESLint.
- `pnpm build`: construye las aplicaciones del monorepositorio.

## Estado del proyecto

El proyecto se encuentra en una etapa inicial. La prioridad actual es definir la estructura base de la aplicacion, las primeras rutas informativas y una navegacion sencilla para comenzar a iterar sobre el catalogo y el flujo de cotizacion.
