import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../../../../lib/admin/auth";
import { parseProductFormData } from "../../../../lib/admin/forms";
import {
  listAdminProducts,
  registerAdminProduct,
} from "../../../../lib/admin/store";
import { adminPageUrls } from "../../../../lib/admin/urls";

export const runtime = "nodejs";

const allowedImageTypes = new Map([
  ["image/svg+xml", "svg"],
  ["image/png", "png"],
  ["image/jpeg", "jpg"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
]);

function findWorkspaceRoot(startDirectory: string) {
  let currentDirectory = startDirectory;

  while (currentDirectory !== path.dirname(currentDirectory)) {
    if (existsSync(path.join(currentDirectory, "pnpm-workspace.yaml"))) {
      return currentDirectory;
    }

    currentDirectory = path.dirname(currentDirectory);
  }

  return startDirectory;
}

function buildSafeFileName(file: File) {
  const extension = allowedImageTypes.get(file.type);
  const baseName = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return `${baseName || "producto"}-${Date.now()}.${extension}`;
}

async function saveProductImageFile(formData: FormData) {
  const imageFile = formData.get("imageFile");

  if (!(imageFile instanceof File) || imageFile.size === 0) {
    return;
  }

  if (!allowedImageTypes.has(imageFile.type)) {
    throw new Error("El formato de imagen no está permitido.");
  }

  const maxFileSizeInBytes = 5 * 1024 * 1024;

  if (imageFile.size > maxFileSizeInBytes) {
    throw new Error("La imagen no debe superar 5 MB.");
  }

  const fileName = buildSafeFileName(imageFile);
  const publicUploadsDirectory = path.join(
    findWorkspaceRoot(process.cwd()),
    "apps",
    "web",
    "public",
    "uploads",
    "products",
  );

  await mkdir(publicUploadsDirectory, { recursive: true });
  await writeFile(
    path.join(publicUploadsDirectory, fileName),
    Buffer.from(await imageFile.arrayBuffer()),
  );

  formData.set("imageUrl", `/uploads/products/${fileName}`);
}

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
    await saveProductImageFile(formData);
    const input = parseProductFormData(formData);
    registerAdminProduct(input);
  } catch {
    return NextResponse.redirect(
      new URL(`${adminPageUrls.products}?error=campos-obligatorios`, request.url),
    );
  }

  return NextResponse.redirect(new URL(adminPageUrls.products, request.url));
}
