import { createQuote } from "@eg-makers/database";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const productIdValue = String(formData.get("productId") ?? "").trim();
    const productId = productIdValue ? Number(productIdValue) : undefined;

    createQuote({
      customerName: String(formData.get("customerName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? "") || undefined,
      productId,
      message: String(formData.get("message") ?? ""),
    });
  } catch {
    return NextResponse.redirect(
      new URL("/cotiza?error=campos-obligatorios", request.url),
    );
  }

  return NextResponse.redirect(new URL("/cotiza?enviado=1", request.url));
}
