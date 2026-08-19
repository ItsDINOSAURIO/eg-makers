export type AdminProductStatus = "Publicado" | "Borrador";

export type AdminQuoteStatus = "Nueva" | "En revisión" | "Cotizada";

export type AdminProduct = {
  id: string;
  name: string;
  category: string;
  status: AdminProductStatus;
  priceFrom: number;
  leadTime: string;
};

export type AdminQuote = {
  id: string;
  customerName: string;
  requestedProduct: string;
  status: AdminQuoteStatus;
  createdAt: string;
  message: string;
};

export type RegisterProductInput = {
  name: string;
  category: string;
  priceFrom: number;
  leadTime: string;
};

export type RegisterQuoteInput = {
  customerName: string;
  requestedProduct: string;
  message: string;
};
