import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Autenticación temporal para aprendizaje.
// Esto no reemplaza una autenticación real. Solo permite proteger el panel antes
// de crear usuarios en base de datos o integrar un proveedor de autenticación.

export const adminCredentials = {
  email: "admin@egmakers.local",
  password: "admin123",
};

const adminCookieName = "eg_makers_admin_session";
const adminCookieValue = "hardcoded-admin-session";

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get(adminCookieName)?.value === adminCookieValue;
}

export async function requireAdminSession() {
  const isAuthenticated = await isAdminAuthenticated();

  if (!isAuthenticated) {
    redirect("/login");
  }
}

export async function createAdminSession() {
  const cookieStore = await cookies();

  cookieStore.set(adminCookieName, adminCookieValue, {
    httpOnly: true,
    maxAge: 60 * 60 * 8,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(adminCookieName);
}
