import { existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

// Este paquete es la capa local de datos para aprendizaje.
// Usa SQLite mediante `better-sqlite3`, por eso no necesita Docker ni proveedor
// externo. Cuando se elija Supabase o Neon, esta capa será el punto natural
// para cambiar la conexión hacia PostgreSQL sin reescribir todas las páginas.

export type DatabaseCategory = {
  id: number;
  slug: string;
  name: string;
  description: string;
  themeBackground: string;
  themeForeground: string;
  themeAccent: string;
  themeSoft: string;
  sortOrder: number;
  isActive: number;
};

export type DatabaseProduct = {
  id: number;
  categoryId: number;
  categorySlug: string;
  categoryName: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  leadTime: string;
  priceFrom: number;
  imageUrl: string | null;
  imageAlt: string | null;
  isFeatured: number;
  isActive: number;
};

export type DatabaseQuote = {
  id: number;
  customerName: string;
  email: string;
  phone: string | null;
  productType: string;
  productId: number | null;
  productName: string | null;
  quantity: number | null;
  budget: number | null;
  deliveryDate: string | null;
  dimensions: string | null;
  colors: string | null;
  referenceUrl: string | null;
  message: string;
  status: string;
  createdAt: string;
};

export type CreateQuoteInput = {
  customerName: string;
  email: string;
  phone?: string;
  productType: string;
  productId?: number;
  quantity?: number;
  budget?: number;
  deliveryDate?: string;
  dimensions?: string;
  colors?: string;
  referenceUrl?: string;
  message: string;
};

export type CreateProductInput = {
  categorySlug: string;
  name: string;
  tagline: string;
  description: string;
  leadTime: string;
  priceFrom: number;
  imageUrl?: string;
  imageAlt?: string;
};

type StatementResult = {
  changes: number;
  lastInsertRowid: number | bigint;
};

type Statement = {
  all(...anonymousParameters: unknown[]): unknown[];
  get(...anonymousParameters: unknown[]): unknown;
  run(...anonymousParameters: unknown[]): StatementResult;
};

type DatabaseConnection = {
  exec(source: string): void;
  prepare(source: string): Statement;
  close(): void;
};

const require = createRequire(import.meta.url);
const Database = require("better-sqlite3") as new (
  location: string,
) => DatabaseConnection;

function findWorkspaceRoot(startDirectory: string) {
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

function ensureSchema(database: DatabaseConnection) {
  database.exec(`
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

  ensureColumn(database, "products", "image_url", "text");
  ensureColumn(database, "products", "image_alt", "text");
  ensureColumn(database, "quote_requests", "product_type", "text not null default ''");
  ensureColumn(database, "quote_requests", "quantity", "integer");
  ensureColumn(database, "quote_requests", "budget", "real");
  ensureColumn(database, "quote_requests", "delivery_date", "text");
  ensureColumn(database, "quote_requests", "dimensions", "text");
  ensureColumn(database, "quote_requests", "colors", "text");
  ensureColumn(database, "quote_requests", "reference_url", "text");
}

function ensureColumn(
  database: DatabaseConnection,
  tableName: string,
  columnName: string,
  columnDefinition: string,
) {
  const columns = database
    .prepare(`PRAGMA table_info(${tableName})`)
    .all() as Record<string, unknown>[];
  const columnExists = columns.some((column) => column.name === columnName);

  if (!columnExists) {
    database.exec(`alter table ${tableName} add column ${columnName} ${columnDefinition};`);
  }
}

function openDatabase() {
  mkdirSync(path.dirname(databaseFile), { recursive: true });
  const database = new Database(databaseFile);
  database.exec("PRAGMA foreign_keys = ON;");
  ensureSchema(database);
  return database;
}

function readRequiredText(value: string, fieldName: string) {
  const text = value.trim();

  if (!text) {
    throw new Error(`El campo ${fieldName} es obligatorio.`);
  }

  return text;
}

function mapCategory(row: Record<string, unknown>): DatabaseCategory {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    description: String(row.description),
    themeBackground: String(row.theme_background),
    themeForeground: String(row.theme_foreground),
    themeAccent: String(row.theme_accent),
    themeSoft: String(row.theme_soft),
    sortOrder: Number(row.sort_order),
    isActive: Number(row.is_active),
  };
}

function mapProduct(row: Record<string, unknown>): DatabaseProduct {
  return {
    id: Number(row.id),
    categoryId: Number(row.category_id),
    categorySlug: String(row.category_slug),
    categoryName: String(row.category_name),
    slug: String(row.slug),
    name: String(row.name),
    tagline: String(row.tagline),
    description: String(row.description),
    leadTime: String(row.lead_time),
    priceFrom: Number(row.price_from),
    imageUrl: row.image_url === null ? null : String(row.image_url),
    imageAlt: row.image_alt === null ? null : String(row.image_alt),
    isFeatured: Number(row.is_featured),
    isActive: Number(row.is_active),
  };
}

function mapQuote(row: Record<string, unknown>): DatabaseQuote {
  return {
    id: Number(row.id),
    customerName: String(row.customer_name),
    email: String(row.email),
    phone: row.phone === null ? null : String(row.phone),
    productType: String(row.product_type),
    productId: row.product_id === null ? null : Number(row.product_id),
    productName: row.product_name === null ? null : String(row.product_name),
    quantity: row.quantity === null ? null : Number(row.quantity),
    budget: row.budget === null ? null : Number(row.budget),
    deliveryDate: row.delivery_date === null ? null : String(row.delivery_date),
    dimensions: row.dimensions === null ? null : String(row.dimensions),
    colors: row.colors === null ? null : String(row.colors),
    referenceUrl: row.reference_url === null ? null : String(row.reference_url),
    message: String(row.message),
    status: String(row.status),
    createdAt: String(row.created_at),
  };
}

export function listCategories() {
  const database = openDatabase();

  try {
    const rows = database
      .prepare(
        `select *
         from categories
         where is_active = 1
         order by sort_order asc, name asc`,
      )
      .all() as Record<string, unknown>[];

    return rows.map(mapCategory);
  } finally {
    database.close();
  }
}

export function listProducts() {
  const database = openDatabase();

  try {
    const rows = database
      .prepare(
        `select
          products.*,
          categories.slug as category_slug,
          categories.name as category_name
        from products
        join categories on categories.id = products.category_id
        where products.is_active = 1
        order by products.created_at desc`,
      )
      .all() as Record<string, unknown>[];

    return rows.map(mapProduct);
  } finally {
    database.close();
  }
}

export function listQuotes() {
  const database = openDatabase();

  try {
    const rows = database
      .prepare(
        `select
          quote_requests.*,
          products.name as product_name
        from quote_requests
        left join products on products.id = quote_requests.product_id
        order by quote_requests.created_at desc`,
      )
      .all() as Record<string, unknown>[];

    return rows.map(mapQuote);
  } finally {
    database.close();
  }
}

export function createQuote(input: CreateQuoteInput) {
  const database = openDatabase();

  try {
    const result = database
      .prepare(
        `insert into quote_requests (
          customer_name,
          email,
          phone,
          product_type,
          product_id,
          quantity,
          budget,
          delivery_date,
          dimensions,
          colors,
          reference_url,
          message
        ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        readRequiredText(input.customerName, "customerName"),
        readRequiredText(input.email, "email"),
        input.phone?.trim() || null,
        readRequiredText(input.productType, "productType"),
        input.productId || null,
        input.quantity || null,
        input.budget || null,
        input.deliveryDate?.trim() || null,
        input.dimensions?.trim() || null,
        input.colors?.trim() || null,
        input.referenceUrl?.trim() || null,
        readRequiredText(input.message, "message"),
      );

    return Number(result.lastInsertRowid);
  } finally {
    database.close();
  }
}

export function createProduct(input: CreateProductInput) {
  const database = openDatabase();

  try {
    const category = database
      .prepare("select id from categories where slug = ? and is_active = 1")
      .get(input.categorySlug) as { id: number } | undefined;

    if (!category) {
      throw new Error("La categoría indicada no existe.");
    }

    const slug = input.name
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const result = database
      .prepare(
        `insert into products (
          category_id,
          slug,
          name,
          tagline,
          description,
          lead_time,
          price_from,
          image_url,
          image_alt
        ) values (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        category.id,
        `${slug}-${Date.now()}`,
        readRequiredText(input.name, "name"),
        readRequiredText(input.tagline, "tagline"),
        readRequiredText(input.description, "description"),
        readRequiredText(input.leadTime, "leadTime"),
        input.priceFrom,
        input.imageUrl?.trim() || null,
        input.imageAlt?.trim() || null,
      );

    return Number(result.lastInsertRowid);
  } finally {
    database.close();
  }
}
