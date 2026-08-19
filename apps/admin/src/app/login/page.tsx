import { redirect } from "next/navigation";
import { loginAdmin } from "../../lib/admin/actions";
import { adminCredentials, isAdminAuthenticated } from "../../lib/admin/auth";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const isAuthenticated = await isAdminAuthenticated();
  const params = await searchParams;

  if (isAuthenticated) {
    redirect("/");
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-slate-950 px-5 py-12">
      <section className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-2xl shadow-black/20">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-slate-400">
          Acceso temporal
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
          Administrador EG Makers
        </h1>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Esta validación está escrita directamente en código para iniciar el
          panel antes de conectar base de datos, usuarios reales y datos semilla.
        </p>

        <form action={loginAdmin} className="mt-8 grid gap-4">
          <label className="grid gap-2 text-sm font-bold text-slate-700">
            Correo electrónico
            <input
              name="email"
              type="email"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
              defaultValue={adminCredentials.email}
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-slate-700">
            Contraseña
            <input
              name="password"
              type="password"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
              defaultValue={adminCredentials.password}
            />
          </label>
          {params.error ? (
            <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              Las credenciales no coinciden con la validación temporal.
            </p>
          ) : null}
          <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-700">
            Entrar al administrador
          </button>
        </form>
      </section>
    </main>
  );
}
