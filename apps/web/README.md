# Tienda Pública De EG Makers

## Propósito

Esta aplicación contiene la tienda pública de EG Makers. La tienda pública es la
parte visible para clientes o visitantes. Su función inicial es presentar
productos personalizados, explicar categorías, mostrar el proceso de cotización y
dirigir a la persona interesada hacia el formulario de solicitud.

En esta etapa se puede usar una base SQLite local. SQLite permite guardar datos
en un archivo dentro del equipo sin Docker y sin proveedor externo.

## Cómo Ejecutar La Tienda Pública

Desde la raíz del monorepositorio ejecutar:

```bash
pnpm dev:web
```

La tienda pública usa el puerto `3000`. Después de iniciar el servidor, abrir:

```text
http://localhost:3000
```

## Estructura De La Aplicación

Esta aplicación sigue la estructura normal de Next.js. No debe crear un
framework interno propio. La organización debe mantenerse simple y fácil de
entender.

### Carpeta `src/app`

Esta carpeta contiene las rutas de la tienda pública. En Next.js, cada carpeta
dentro de `src/app` puede representar una dirección visible en el navegador.

Rutas actuales:

- `/`: página de inicio.
- `/catalogo`: catálogo de productos.
- `/tematicas`: explicación de categorías y estilos visuales.
- `/cotiza`: formulario visual de cotización.
- `/contactanos`: información de contacto.
- `/nosotros`: explicación del proyecto.

### Carpeta `src/components`

Esta carpeta contiene componentes visuales reutilizables. Un componente visual es
una pieza de interfaz que puede usarse en más de una página.

Componentes actuales:

- `site-header.tsx`: encabezado principal.
- `site-footer.tsx`: pie de página.
- `category-card.tsx`: tarjeta para una categoría.
- `product-card.tsx`: tarjeta para un producto.

### Carpeta `src/lib`

Esta carpeta contiene utilidades y datos temporales. Una utilidad es una función
o archivo de apoyo que no representa una página completa.

Archivos actuales:

- `catalog.ts`: lectura de categorías, productos y destacados desde SQLite local.

## Base De Datos Local

Antes de probar cotizaciones con el administrador, ejecutar:

```bash
pnpm db:init
```

Este comando crea el archivo:

```text
data/eg-makers.local.sqlite
```

Ese archivo no debe subirse a GitHub porque contiene datos locales.

## Relación Con El Administrador

La tienda pública no debe duplicar lógica del administrador. Ambas aplicaciones
leen y escriben sobre la misma base SQLite local durante aprendizaje.

Si el administrador registra un producto, ese producto queda guardado en SQLite y
puede aparecer en el catálogo público de `apps/web`.

Cuando se elija Supabase o Neon, la misma idea se mantendrá: tienda y
administrador deberán usar una sola base de datos compartida.

## Siguiente Etapa

La siguiente etapa de esta aplicación será reemplazar los datos temporales por
consultas a la base de datos y conectar el formulario de cotización con una ruta
de backend o con el administrador.
