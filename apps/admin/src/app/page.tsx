import Link from "next/link";
import { AdminShell } from "../components/admin-shell";
import { StatCard } from "../components/stat-card";
import { listAdminProducts, listAdminQuotes } from "../lib/admin/store";
import { adminPageUrls } from "../lib/admin/urls";

export default function AdminHomePage() {
  const adminProducts = listAdminProducts();
  const adminQuotes = listAdminQuotes();
  const publishedProducts = adminProducts.filter(
    (product) => product.status === "Publicado",
  );
  const pendingQuotes = adminQuotes.filter(
    (quote) => quote.status !== "Cotizada",
  );

  return (
    <AdminShell
      title="Resumen inicial"
      description="Este panel muestra módulos básicos para administrar productos y cotizaciones antes de conectar una base de datos real."
    >
      <div className="grid gap-5 md:grid-cols-3">
        <StatCard
          label="Productos"
          value={String(adminProducts.length)}
          helper={`${publishedProducts.length} productos publicados en los datos temporales.`}
        />
        <StatCard
          label="Cotizaciones"
          value={String(adminQuotes.length)}
          helper={`${pendingQuotes.length} solicitudes requieren seguimiento.`}
        />
        <StatCard
          label="Autenticación"
          value="Demo"
          helper="La sesión usa una cookie temporal creada con credenciales hardcodeadas."
        />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Link
          href={adminPageUrls.products}
          className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">
            Módulo
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
            Productos
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            Revisa productos existentes y prepara la interfaz para agregar
            nuevos productos cuando exista persistencia.
          </p>
        </Link>
        <Link
          href={adminPageUrls.quotes}
          className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">
            Módulo
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
            Cotizaciones
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            Consulta solicitudes de ejemplo para diseñar el flujo de atención
            antes de guardar información real.
          </p>
        </Link>
      </div>
    </AdminShell>
  );
}
