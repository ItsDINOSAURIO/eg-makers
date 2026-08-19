// Este módulo concentra los tipos y datos temporales de la tienda pública.
// La intención es que la interfaz pueda avanzar sin esperar una conexión real
// a base de datos. Cuando exista el administrador, estos arreglos deberán
// reemplazarse por consultas a las tablas documentadas en la carpeta docs.

export type ThemePreset = {
  background: string;
  foreground: string;
  accent: string;
  soft: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  theme: ThemePreset;
};

export type ProductVariant = {
  id: string;
  label: string;
  priceFrom: number;
};

export type Product = {
  id: string;
  name: string;
  categorySlug: string;
  tagline: string;
  description: string;
  leadTime: string;
  featured: boolean;
  variants: ProductVariant[];
};

export type QuoteRequest = {
  customerName: string;
  email: string;
  phone?: string;
  productId?: string;
  message: string;
};

export const categories: Category[] = [
  {
    id: "cat-planters",
    name: "Macetas",
    slug: "macetas",
    description:
      "Piezas decorativas para plantas, escritorios y regalos con acabados limpios.",
    theme: {
      background: "#f3f0e7",
      foreground: "#2f392d",
      accent: "#7c8f57",
      soft: "#dfe5cf",
    },
  },
  {
    id: "cat-action",
    name: "Figuras de acción",
    slug: "figuras-accion",
    description:
      "Personajes, coleccionables y esculturas con actitud para vitrinas o setups.",
    theme: {
      background: "#eef2ff",
      foreground: "#20213f",
      accent: "#6d5dfc",
      soft: "#dcd9ff",
    },
  },
  {
    id: "cat-music",
    name: "Llaveros musicales",
    slug: "llaveros-musicales",
    description:
      "Accesorios pequeños inspirados en canciones, artistas, discos y momentos.",
    theme: {
      background: "#fff1f2",
      foreground: "#3f1f2a",
      accent: "#e85d75",
      soft: "#ffd7df",
    },
  },
];

export const products: Product[] = [
  {
    id: "prod-minimal-planter",
    name: "Maceta minimal geométrica",
    categorySlug: "macetas",
    tagline: "Decoración sencilla con personalidad.",
    description:
      "Maceta personalizada para escritorio, repisa o regalo con color y tamaño a elegir.",
    leadTime: "4 a 7 días",
    featured: true,
    variants: [
      { id: "mini", label: "Mini", priceFrom: 129 },
      { id: "desk", label: "Escritorio", priceFrom: 189 },
      { id: "gift", label: "Regalo completo", priceFrom: 249 },
    ],
  },
  {
    id: "prod-character-planter",
    name: "Maceta personaje",
    categorySlug: "macetas",
    tagline: "Tu personaje favorito convertido en maceta.",
    description:
      "Diseño temático para plantas pequeñas, ideal para fandoms, oficinas y detalles únicos.",
    leadTime: "5 a 9 días",
    featured: true,
    variants: [
      { id: "basic", label: "Básica", priceFrom: 199 },
      { id: "painted", label: "Pintada a mano", priceFrom: 299 },
    ],
  },
  {
    id: "prod-action-figure",
    name: "Figura de acción personalizada",
    categorySlug: "figuras-accion",
    tagline: "Una pieza hecha para destacar.",
    description:
      "Figura decorativa por encargo con postura, temática y colores definidos junto al cliente.",
    leadTime: "8 a 14 días",
    featured: true,
    variants: [
      { id: "standard", label: "Estándar", priceFrom: 349 },
      { id: "collector", label: "Coleccionista", priceFrom: 549 },
    ],
  },
  {
    id: "prod-music-keychain",
    name: "Llavero musical",
    categorySlug: "llaveros-musicales",
    tagline: "Un recuerdo pequeño para canciones enormes.",
    description:
      "Llavero inspirado en artista, canción, álbum o fecha especial con empaque opcional.",
    leadTime: "3 a 6 días",
    featured: false,
    variants: [
      { id: "single", label: "Individual", priceFrom: 89 },
      { id: "duo", label: "Pareja", priceFrom: 159 },
      { id: "pack", label: "Pack evento", priceFrom: 399 },
    ],
  },
];

export const processSteps = [
  "Elige una categoría o comparte tu idea.",
  "Definimos tamaño, colores, texto y fecha ideal.",
  "Recibes cotización y confirmas el diseño.",
  "Fabricamos, revisamos y coordinamos la entrega.",
];

export const featuredProducts = products.filter((product) => product.featured);

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return products.filter((product) => product.categorySlug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(price);
}
