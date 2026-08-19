import Link from "next/link";
import { logoutAdmin } from "../lib/admin/actions";
import { requireAdminSession } from "../lib/admin/auth";
import { adminPageUrls } from "../lib/admin/urls";

const links = [
  { href: adminPageUrls.dashboard, label: "Resumen" },
  { href: adminPageUrls.products, label: "Productos" },
  { href: adminPageUrls.quotes, label: "Cotizaciones" },
];

type AdminShellProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export async function AdminShell({
  title,
  description,
  children,
}: AdminShellProps) {
  await requireAdminSession();

  return (
    <main className="min-h-dvh bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-slate-400">
              Administrador
            </p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950">
              EG Makers
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
              >
                {link.label}
              </Link>
            ))}
            <form action={logoutAdmin}>
              <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-700">
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-8">
          <h2 className="text-4xl font-black tracking-tight text-slate-950">
            {title}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            {description}
          </p>
        </div>
        {children}
      </section>
    </main>
  );
}
