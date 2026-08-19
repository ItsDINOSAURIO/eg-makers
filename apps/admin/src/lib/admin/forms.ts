import type {
  CreateProductInput,
  CreateQuoteInput,
} from "@eg-makers/database";

function readRequiredText(formData: FormData, fieldName: string) {
  const value = String(formData.get(fieldName) ?? "").trim();

  if (!value) {
    throw new Error(`El campo ${fieldName} es obligatorio.`);
  }

  return value;
}

export function parseProductFormData(formData: FormData): CreateProductInput {
  const priceFrom = Number(formData.get("priceFrom"));

  if (!Number.isFinite(priceFrom) || priceFrom < 0) {
    throw new Error("El precio inicial debe ser un número válido.");
  }

  return {
    categorySlug: readRequiredText(formData, "categorySlug"),
    name: readRequiredText(formData, "name"),
    tagline: readRequiredText(formData, "tagline"),
    description: readRequiredText(formData, "description"),
    leadTime: readRequiredText(formData, "leadTime"),
    priceFrom,
  };
}

export function parseQuoteFormData(formData: FormData): CreateQuoteInput {
  const productIdValue = String(formData.get("productId") ?? "").trim();
  const productId = productIdValue ? Number(productIdValue) : undefined;

  if (productId !== undefined && !Number.isFinite(productId)) {
    throw new Error("El producto indicado no es válido.");
  }

  return {
    customerName: readRequiredText(formData, "customerName"),
    email: readRequiredText(formData, "email"),
    phone: String(formData.get("phone") ?? "").trim() || undefined,
    productId,
    message: readRequiredText(formData, "message"),
  };
}
