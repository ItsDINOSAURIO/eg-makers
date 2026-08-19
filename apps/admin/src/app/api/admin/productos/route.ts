import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../../../../lib/admin/auth";
import { parseProductFormData } from "../../../../lib/admin/forms";
import {
  listAdminProducts,
  registerAdminProduct,
} from "../../../../lib/admin/store";
import { adminPageUrls } from "../../../../lib/admin/urls";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "No autorizado" }, { status: 401 });
  }

  return NextResponse.json({ products: listAdminProducts() });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.redirect(new URL(adminPageUrls.login, request.url));
  }

  try {
    const formData = await request.formData();
    const input = parseProductFormData(formData);
    registerAdminProduct(input);
  } catch {
    return NextResponse.redirect(
      new URL(`${adminPageUrls.products}?error=campos-obligatorios`, request.url),
    );
  }

  return NextResponse.redirect(new URL(adminPageUrls.products, request.url));
}
