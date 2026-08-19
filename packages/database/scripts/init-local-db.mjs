import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

function findWorkspaceRoot(startDirectory) {
  let currentDirectory = startDirectory;

  while (currentDirectory !== path.dirname(currentDirectory)) {
    if (existsSync(path.join(currentDirectory, "pnpm-workspace.yaml"))) {
      return currentDirectory;
    }

    currentDirectory = path.dirname(currentDirectory);
  }

  return startDirectory;
}

const databaseFile = path.join(
  findWorkspaceRoot(process.cwd()),
  "data",
  "eg-makers.local.sqlite",
);

mkdirSync(path.dirname(databaseFile), { recursive: true });

const database = new Database(databaseFile);

database.exec(`
  PRAGMA foreign_keys = ON;

  create table if not exists categories (
    id integer primary key autoincrement,
    slug text not null unique,
    name text not null,
    description text not null default '',
    theme_background text not null default '#fafaf9',
    theme_foreground text not null default '#1c1917',
    theme_accent text not null default '#78716c',
    theme_soft text not null default '#e7e5e4',
    sort_order integer not null default 0,
    is_active integer not null default 1,
    created_at text not null default current_timestamp
  );

  create table if not exists products (
    id integer primary key autoincrement,
    category_id integer not null references categories(id),
    slug text not null unique,
    name text not null,
    tagline text not null default '',
    description text not null default '',
    lead_time text not null default '',
    price_from real not null default 0,
    image_url text,
    image_alt text,
    is_featured integer not null default 0,
    is_active integer not null default 1,
    created_at text not null default current_timestamp
  );

  create table if not exists quote_requests (
    id integer primary key autoincrement,
    customer_name text not null,
    email text not null,
    phone text,
    product_type text not null default '',
    product_id integer references products(id),
    quantity integer,
    budget real,
    delivery_date text,
    dimensions text,
    colors text,
    reference_url text,
    message text not null,
    status text not null default 'Nueva',
    created_at text not null default current_timestamp
  );

  create table if not exists admin_users (
    id integer primary key autoincrement,
    email text not null unique,
    role text not null default 'admin',
    created_at text not null default current_timestamp
  );
`);

function ensureColumn(tableName, columnName, columnDefinition) {
  const columns = database.prepare(`PRAGMA table_info(${tableName})`).all();
  const columnExists = columns.some((column) => column.name === columnName);

  if (!columnExists) {
    database.exec(`alter table ${tableName} add column ${columnName} ${columnDefinition};`);
  }
}

ensureColumn("products", "image_url", "text");
ensureColumn("products", "image_alt", "text");
ensureColumn("quote_requests", "product_type", "text not null default ''");
ensureColumn("quote_requests", "quantity", "integer");
ensureColumn("quote_requests", "budget", "real");
ensureColumn("quote_requests", "delivery_date", "text");
ensureColumn("quote_requests", "dimensions", "text");
ensureColumn("quote_requests", "colors", "text");
ensureColumn("quote_requests", "reference_url", "text");

const categories = [
  [
    "macetas",
    "Macetas",
    "Piezas decorativas para plantas, escritorios y regalos con acabados limpios.",
    "#f3f0e7",
    "#2f392d",
    "#7c8f57",
    "#dfe5cf",
    1,
  ],
  [
    "figuras-accion",
    "Figuras de acción",
    "Personajes, coleccionables y esculturas con actitud para vitrinas o setups.",
    "#eef2ff",
    "#20213f",
    "#6d5dfc",
    "#dcd9ff",
    2,
  ],
  [
    "llaveros-musicales",
    "Llaveros musicales",
    "Accesorios pequeños inspirados en canciones, artistas, discos y momentos.",
    "#fff1f2",
    "#3f1f2a",
    "#e85d75",
    "#ffd7df",
    3,
  ],
];

const insertCategory = database.prepare(`
  insert into categories (
    slug,
    name,
    description,
    theme_background,
    theme_foreground,
    theme_accent,
    theme_soft,
    sort_order
  )
  values (?, ?, ?, ?, ?, ?, ?, ?)
  on conflict(slug) do update set
    name = excluded.name,
    description = excluded.description,
    theme_background = excluded.theme_background,
    theme_foreground = excluded.theme_foreground,
    theme_accent = excluded.theme_accent,
    theme_soft = excluded.theme_soft,
    sort_order = excluded.sort_order,
    is_active = 1
`);

for (const category of categories) {
  insertCategory.run(...category);
}

const products = [
  [
    "macetas",
    "maceta-minimal-geometrica",
    "Maceta minimal geométrica",
    "Decoración sencilla con personalidad.",
    "Maceta personalizada para escritorio, repisa o regalo con color y tamaño a elegir.",
    "4 a 7 días",
    129,
    "/products/maceta-minimal.svg",
    "Maceta minimal geométrica con fondo cálido.",
    1,
  ],
  [
    "macetas",
    "maceta-personaje",
    "Maceta personaje",
    "Tu personaje favorito convertido en maceta.",
    "Diseño temático para plantas pequeñas, ideal para fandoms, oficinas y detalles únicos.",
    "5 a 9 días",
    199,
    "/products/maceta-personaje.svg",
    "Maceta personalizada inspirada en personaje.",
    1,
  ],
  [
    "figuras-accion",
    "figura-accion-personalizada",
    "Figura de acción personalizada",
    "Una pieza hecha para destacar.",
    "Figura decorativa por encargo con postura, temática y colores definidos junto al cliente.",
    "8 a 14 días",
    349,
    "/products/figura-accion.svg",
    "Figura de acción personalizada en vitrina.",
    1,
  ],
  [
    "llaveros-musicales",
    "llavero-musical",
    "Llavero musical",
    "Un recuerdo pequeño para canciones enormes.",
    "Llavero inspirado en artista, canción, álbum o fecha especial con empaque opcional.",
    "3 a 6 días",
    89,
    "/products/llavero-musical.svg",
    "Llavero musical personalizado con forma decorativa.",
    0,
  ],
];

const selectCategory = database.prepare("select id from categories where slug = ?");
const insertProduct = database.prepare(`
  insert into products (
    category_id,
    slug,
    name,
    tagline,
    description,
    lead_time,
    price_from,
    image_url,
    image_alt,
    is_featured
  )
  values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  on conflict(slug) do update set
    category_id = excluded.category_id,
    name = excluded.name,
    tagline = excluded.tagline,
    description = excluded.description,
    lead_time = excluded.lead_time,
    price_from = excluded.price_from,
    image_url = excluded.image_url,
    image_alt = excluded.image_alt,
    is_featured = excluded.is_featured,
    is_active = 1
`);

for (const product of products) {
  const [categorySlug, ...productValues] = product;
  const category = selectCategory.get(categorySlug);

  if (!category) {
    throw new Error(`No existe la categoría ${categorySlug}`);
  }

  insertProduct.run(category.id, ...productValues);
}

database
  .prepare(
    `insert into admin_users (email, role)
     values (?, ?)
     on conflict(email) do update set role = excluded.role`,
  )
  .run("admin@egmakers.local", "admin");

database.close();

console.log(`Base de datos local inicializada en ${databaseFile}`);
