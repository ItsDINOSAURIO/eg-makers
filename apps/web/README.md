# Tienda Pública De EG Makers

## Propósito

Esta aplicación contiene la tienda pública de EG Makers. La tienda pública es la
parte visible para clientes o visitantes. Su función inicial es presentar
productos personalizados, explicar categorías, mostrar el proceso de cotización y
dirigir a la persona interesada hacia el formulario de solicitud.

En esta etapa todavía no existe conexión real con una base de datos. Los datos
de productos y categorías son temporales y están escritos dentro del código para
poder construir la interfaz primero.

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

Archivo actual:

- `store-data.ts`: tipos, productos, categorías y funciones de lectura temporal.

## Relación Con El Administrador

La tienda pública no debe duplicar lógica del administrador. En la etapa actual
usa datos temporales propios para diseñar la experiencia. Más adelante, ambas
aplicaciones deberán leer la misma base de datos.

La tienda pública deberá consumir productos, categorías y paletas configuradas
desde el administrador cuando exista conexión real a base de datos.

## Siguiente Etapa

La siguiente etapa de esta aplicación será reemplazar los datos temporales por
consultas a la base de datos y conectar el formulario de cotización con una ruta
de backend o con el administrador.
