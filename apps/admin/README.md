# Administrador De EG Makers

## Propósito

Esta aplicación contiene el primer administrador de EG Makers. El administrador
es la zona privada donde se podrán revisar cotizaciones y registrar productos.

En esta etapa todavía no existe una base de datos conectada. Por esa razón, los
datos visibles son temporales y están escritos en archivos de código.

Ahora también existe una base SQLite local para probar el flujo entre tienda y
administrador sin Docker y sin proveedor externo.

## Cómo Ejecutar El Administrador

Desde la raíz del monorepositorio ejecutar:

```bash
pnpm dev:admin
```

El administrador usa el puerto `3001`. Después de iniciar el servidor, abrir:

```text
http://localhost:3001
```

## Credenciales Temporales

El acceso usa credenciales hardcodeadas. Esto significa que el correo y la
contraseña están escritos directamente en el código.

```text
Correo electrónico: admin@egmakers.local
Contraseña: admin123
```

Esta solución solo sirve para aprendizaje y para avanzar el diseño inicial. No
debe usarse en producción.

## Base De Datos Local

Antes de probar productos o cotizaciones, ejecutar:

```bash
pnpm db:init
```

Este comando crea el archivo:

```text
data/eg-makers.local.sqlite
```

La tienda pública y el administrador usan ese mismo archivo. Por ejemplo, si una
persona registra una cotización desde `apps/web`, el administrador puede leerla
desde `/cotizaciones`.

## Estructura De La Aplicación

Esta aplicación sigue la estructura normal de Next.js. No debe crear un
framework interno propio. La separación entre frontend y backend se hace con las
herramientas de Next.js:

- Las páginas visibles viven en `src/app`.
- Las rutas internas de backend viven en `src/app/api`.
- Los componentes visuales viven en `src/components`.
- Las funciones de apoyo viven en `src/lib`.

### Carpeta `src/app`

Esta carpeta contiene las páginas del administrador.

Rutas actuales:

- `/login`: pantalla de acceso temporal.
- `/`: resumen inicial del administrador.
- `/productos`: gestión visual de productos.
- `/cotizaciones`: gestión visual de cotizaciones.

### Carpeta `src/app/api`

Esta carpeta contiene rutas internas de backend usando Route Handlers de
Next.js. Un Route Handler permite responder a solicitudes HTTP desde la misma
aplicación Next.js.

Rutas actuales:

- `GET /api/admin/productos`: devuelve productos temporales.
- `POST /api/admin/productos`: registra un producto temporal.
- `GET /api/admin/cotizaciones`: devuelve cotizaciones temporales.
- `POST /api/admin/cotizaciones`: registra una cotización temporal.

### Carpeta `src/components`

Esta carpeta contiene componentes visuales reutilizables del administrador.

Componentes actuales:

- `admin-shell.tsx`: estructura visual protegida del administrador.
- `stat-card.tsx`: tarjeta de indicador para el resumen.

### Carpeta `src/lib/admin`

Esta carpeta contiene funciones de apoyo del administrador. No es un framework
interno; solo agrupa lógica simple que las páginas y rutas de API necesitan.

Archivos actuales:

- `auth.ts`: sesión temporal por cookie y validación hardcodeada.
- `actions.ts`: acciones de inicio y cierre de sesión.
- `store.ts`: lectura y escritura de datos usando SQLite local.
- `forms.ts`: lectura básica de formularios.
- `urls.ts`: direcciones internas centralizadas.
- `formatters.ts`: formato visual de precios.
- `types.ts`: tipos de productos y cotizaciones.

## Módulos Incluidos

### Resumen

Muestra indicadores básicos para entender el estado del administrador.

### Productos

Muestra productos desde SQLite local y un formulario para registrar nuevos
productos en la misma base local.

### Cotizaciones

Muestra solicitudes de cotización guardadas en SQLite local. Más adelante estas
solicitudes deberán seguir usando una base compartida, pero en PostgreSQL.

## Siguiente Etapa

La siguiente etapa debe decidir si la base final será Supabase o Neon, migrar el
esquema a PostgreSQL y reemplazar SQLite local por la conexión de producción.
