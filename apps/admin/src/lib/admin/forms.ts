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
    imageUrl: String(formData.get("imageUrl") ?? "").trim() || undefined,
    imageAlt: String(formData.get("imageAlt") ?? "").trim() || undefined,
  };
}

export function parseQuoteFormData(formData: FormData): CreateQuoteInput {
  const productIdValue = String(formData.get("productId") ?? "").trim();
  const productId = productIdValue ? Number(productIdValue) : undefined;
  const quantityValue = String(formData.get("quantity") ?? "").trim();
  const budgetValue = String(formData.get("budget") ?? "").trim();
  const quantity = quantityValue ? Number(quantityValue) : undefined;
  const budget = budgetValue ? Number(budgetValue) : undefined;

  if (productId !== undefined && !Number.isFinite(productId)) {
    throw new Error("El producto indicado no es válido.");
  }

  if (quantity !== undefined && (!Number.isFinite(quantity) || quantity < 1)) {
    throw new Error("La cantidad debe ser un número válido.");
  }

  if (budget !== undefined && (!Number.isFinite(budget) || budget < 0)) {
    throw new Error("El presupuesto debe ser un número válido.");
  }

  return {
    customerName: readRequiredText(formData, "customerName"),
    email: readRequiredText(formData, "email"),
    phone: String(formData.get("phone") ?? "").trim() || undefined,
    productType: readRequiredText(formData, "productType"),
    productId,
    quantity,
    budget,
    deliveryDate: String(formData.get("deliveryDate") ?? "").trim() || undefined,
    dimensions: String(formData.get("dimensions") ?? "").trim() || undefined,
    colors: String(formData.get("colors") ?? "").trim() || undefined,
    referenceUrl: String(formData.get("referenceUrl") ?? "").trim() || undefined,
    message: readRequiredText(formData, "message"),
  };
}
