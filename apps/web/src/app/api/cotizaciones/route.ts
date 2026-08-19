import { createQuote } from "@eg-makers/database";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const productIdValue = String(formData.get("productId") ?? "").trim();
    const productId = productIdValue ? Number(productIdValue) : undefined;
    const quantityValue = String(formData.get("quantity") ?? "").trim();
    const budgetValue = String(formData.get("budget") ?? "").trim();
    const quantity = quantityValue ? Number(quantityValue) : undefined;
    const budget = budgetValue ? Number(budgetValue) : undefined;

    createQuote({
      customerName: String(formData.get("customerName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? "") || undefined,
      productType: String(formData.get("productType") ?? ""),
      productId,
      quantity,
      budget,
      deliveryDate: String(formData.get("deliveryDate") ?? "") || undefined,
      dimensions: String(formData.get("dimensions") ?? "") || undefined,
      colors: String(formData.get("colors") ?? "") || undefined,
      referenceUrl: String(formData.get("referenceUrl") ?? "") || undefined,
      message: String(formData.get("message") ?? ""),
    });
  } catch {
    return NextResponse.redirect(
      new URL("/cotiza?error=campos-obligatorios", request.url),
    );
  }

  return NextResponse.redirect(new URL("/cotiza?enviado=1", request.url));
}
