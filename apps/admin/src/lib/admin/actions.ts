"use server";

import { redirect } from "next/navigation";
import {
  adminCredentials,
  clearAdminSession,
  createAdminSession,
} from "./auth";

export async function loginAdmin(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  if (
    email === adminCredentials.email &&
    password === adminCredentials.password
  ) {
    await createAdminSession();
    redirect("/");
  }

  redirect("/login?error=credenciales");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/login");
}
