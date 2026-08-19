import { AdminShell } from "../../components/admin-shell";
import { listAdminQuotes } from "../../lib/admin/store";
import { adminApiUrls } from "../../lib/admin/urls";

export default function QuotesPage() {
  const adminQuotes = listAdminQuotes();

  return (
    <AdminShell
      title="Cotizaciones"
      description="Este módulo muestra solicitudes de ejemplo. La intención es diseñar el flujo de revisión antes de guardar solicitudes reales desde la tienda pública."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-5">
          {adminQuotes.map((quote) => (
            <article
              key={quote.id}
              className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">
                    {quote.id}
                  </p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
                    {quote.customerName}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    Producto solicitado: {quote.productName ?? "Idea personalizada"}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700">
                  {quote.status}
                </span>
              </div>
              <p className="mt-5 leading-7 text-slate-600">{quote.message}</p>
              <p className="mt-4 text-sm font-bold text-slate-400">
                Creada el {quote.createdAt}
              </p>
            </article>
          ))}
        </div>

        <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-slate-950">
            Registrar cotización manual
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Este formulario usa una ruta interna de backend de Next.js. La
            información queda en memoria mientras se crea la base de datos.
          </p>
          <form
            action={adminApiUrls.quotes}
            method="post"
            className="mt-6 grid gap-4"
          >
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Nombre del cliente
              <input
                name="customerName"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Cliente de ejemplo"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Correo electrónico
              <input
                name="email"
                type="email"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="correo@ejemplo.com"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Teléfono
              <input
                name="phone"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Opcional"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Mensaje
              <textarea
                name="message"
                rows={5}
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Describe la solicitud del cliente."
              />
            </label>
            <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-700">
              Registrar cotización temporal
            </button>
          </form>
        </section>
      </div>
    </AdminShell>
  );
}
