import type { RegisterProductInput, RegisterQuoteInput } from "./types";

function readRequiredText(formData: FormData, fieldName: string) {
  const value = String(formData.get(fieldName) ?? "").trim();

  if (!value) {
    throw new Error(`El campo ${fieldName} es obligatorio.`);
  }

  return value;
}

export function parseProductFormData(formData: FormData): RegisterProductInput {
  const priceFrom = Number(formData.get("priceFrom"));

  if (!Number.isFinite(priceFrom) || priceFrom < 0) {
    throw new Error("El precio inicial debe ser un número válido.");
  }

  return {
    name: readRequiredText(formData, "name"),
    category: readRequiredText(formData, "category"),
    priceFrom,
    leadTime: readRequiredText(formData, "leadTime"),
  };
}

export function parseQuoteFormData(formData: FormData): RegisterQuoteInput {
  return {
    customerName: readRequiredText(formData, "customerName"),
    requestedProduct: readRequiredText(formData, "requestedProduct"),
    message: readRequiredText(formData, "message"),
  };
}
