import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../../../../lib/admin/auth";
import { parseQuoteFormData } from "../../../../lib/admin/forms";
import {
  listAdminQuotes,
  registerAdminQuote,
} from "../../../../lib/admin/store";
import { adminPageUrls } from "../../../../lib/admin/urls";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "No autorizado" }, { status: 401 });
  }

  return NextResponse.json({ quotes: listAdminQuotes() });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.redirect(new URL(adminPageUrls.login, request.url));
  }

  try {
    const formData = await request.formData();
    const input = parseQuoteFormData(formData);
    registerAdminQuote(input);
  } catch {
    return NextResponse.redirect(
      new URL(`${adminPageUrls.quotes}?error=campos-obligatorios`, request.url),
    );
  }

  return NextResponse.redirect(new URL(adminPageUrls.quotes, request.url));
}
