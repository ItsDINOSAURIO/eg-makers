import type {
  AdminProduct,
  AdminQuote,
  RegisterProductInput,
  RegisterQuoteInput,
} from "./types";

// Datos temporales en memoria.
// Next.js ejecuta estas funciones del lado servidor. La información se perderá
// si el proceso se reinicia, por eso debe reemplazarse por base de datos.

const adminProducts: AdminProduct[] = [
  {
    id: "prod-minimal-planter",
    name: "Maceta minimal geométrica",
    category: "Macetas",
    status: "Publicado",
    priceFrom: 129,
    leadTime: "4 a 7 días",
  },
  {
    id: "prod-action-figure",
    name: "Figura de acción personalizada",
    category: "Figuras de acción",
    status: "Publicado",
    priceFrom: 349,
    leadTime: "8 a 14 días",
  },
  {
    id: "prod-music-keychain",
    name: "Llavero musical",
    category: "Llaveros musicales",
    status: "Borrador",
    priceFrom: 89,
    leadTime: "3 a 6 días",
  },
];

const adminQuotes: AdminQuote[] = [
  {
    id: "quote-001",
    customerName: "Cliente de ejemplo",
    requestedProduct: "Maceta personaje",
    status: "Nueva",
    createdAt: "2026-08-19",
    message:
      "Busca una maceta personalizada de escritorio con colores verdes y fecha de entrega para cumpleaños.",
  },
  {
    id: "quote-002",
    customerName: "Pedido musical",
    requestedProduct: "Llavero musical",
    status: "En revisión",
    createdAt: "2026-08-19",
    message:
      "Quiere un paquete de llaveros inspirados en un álbum para regalar en un evento.",
  },
];

export function listAdminProducts() {
  return adminProducts;
}

export function listAdminQuotes() {
  return adminQuotes;
}

export function registerAdminProduct(input: RegisterProductInput) {
  const product: AdminProduct = {
    id: `prod-${Date.now()}`,
    name: input.name,
    category: input.category,
    status: "Borrador",
    priceFrom: input.priceFrom,
    leadTime: input.leadTime,
  };

  adminProducts.unshift(product);
  return product;
}

export function registerAdminQuote(input: RegisterQuoteInput) {
  const quote: AdminQuote = {
    id: `quote-${Date.now()}`,
    customerName: input.customerName,
    requestedProduct: input.requestedProduct,
    status: "Nueva",
    createdAt: new Date().toISOString().slice(0, 10),
    message: input.message,
  };

  adminQuotes.unshift(quote);
  return quote;
}
