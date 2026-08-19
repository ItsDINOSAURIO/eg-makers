import { AdminShell } from "../../components/admin-shell";
import { RequiredAdminForm } from "../../components/required-admin-form";
import { listAdminProducts, listAdminQuotes } from "../../lib/admin/store";
import { adminApiUrls } from "../../lib/admin/urls";
import { listCategories } from "@eg-makers/database";

type QuotesPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function QuotesPage({ searchParams }: QuotesPageProps) {
  const params = await searchParams;
  const adminQuotes = listAdminQuotes();
  const adminProducts = listAdminProducts();
  const categories = listCategories();
  const hasRequiredFieldsError = params?.error === "campos-obligatorios";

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
                    Tipo: {quote.productType || "Sin tipo"} · Producto:{" "}
                    {quote.productName ?? "Idea personalizada"}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700">
                  {quote.status}
                </span>
              </div>
              <dl className="mt-5 grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 md:grid-cols-2">
                <div>
                  <dt className="font-black text-slate-950">Cantidad</dt>
                  <dd>{quote.quantity ?? "No indicada"}</dd>
                </div>
                <div>
                  <dt className="font-black text-slate-950">Presupuesto</dt>
                  <dd>{quote.budget ? `$${quote.budget}` : "No indicado"}</dd>
                </div>
                <div>
                  <dt className="font-black text-slate-950">Entrega ideal</dt>
                  <dd>{quote.deliveryDate ?? "No indicada"}</dd>
                </div>
                <div>
                  <dt className="font-black text-slate-950">Medidas</dt>
                  <dd>{quote.dimensions ?? "No indicadas"}</dd>
                </div>
                <div>
                  <dt className="font-black text-slate-950">Colores</dt>
                  <dd>{quote.colors ?? "No indicados"}</dd>
                </div>
                <div>
                  <dt className="font-black text-slate-950">Referencia</dt>
                  <dd>{quote.referenceUrl ?? "No indicada"}</dd>
                </div>
              </dl>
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
            información se guarda en la base local SQLite del proyecto.
          </p>
          <p className="mt-4 text-xs font-bold text-slate-500">
            Los campos marcados con <span className="text-red-600">*</span> son
            obligatorios.
          </p>
          <RequiredAdminForm
            action={adminApiUrls.quotes}
            className="mt-6 grid gap-4"
            initialAlert={hasRequiredFieldsError}
          >
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Nombre del cliente <span className="text-red-600">*</span>
              </span>
              <input
                data-required-field="true"
                name="customerName"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Cliente de ejemplo"
              />
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="customerName"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Correo electrónico <span className="text-red-600">*</span>
              </span>
              <input
                data-required-field="true"
                name="email"
                type="email"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="correo@ejemplo.com"
              />
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="email"
              >
                Esta zona es obligatoria.
              </span>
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
              <span>
                Tipo de producto <span className="text-red-600">*</span>
              </span>
              <select
                data-required-field="true"
                name="productType"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                defaultValue=""
              >
                <option value="">Selecciona una categoría</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="productType"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Producto base
              <select
                name="productId"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                defaultValue=""
              >
                <option value="">Idea personalizada</option>
                {adminProducts.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Cantidad
                <input
                  type="number"
                  min="1"
                  name="quantity"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                  placeholder="Ejemplo: 2"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Presupuesto aproximado
                <input
                  type="number"
                  min="0"
                  name="budget"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                  placeholder="Ejemplo: 500"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Fecha ideal de entrega
                <input
                  type="date"
                  name="deliveryDate"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Medidas o tamaño
                <input
                  name="dimensions"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                  placeholder="Ejemplo: 12 cm de alto"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Colores deseados
                <input
                  name="colors"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                  placeholder="Ejemplo: verde, negro y dorado"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Enlace de referencia
                <input
                  type="url"
                  name="referenceUrl"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                  placeholder="https://..."
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Mensaje <span className="text-red-600">*</span>
              </span>
              <textarea
                data-required-field="true"
                name="message"
                rows={5}
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Describe la solicitud del cliente."
              />
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="message"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-700">
              Registrar cotización temporal
            </button>
          </RequiredAdminForm>
        </section>
      </div>
    </AdminShell>
  );
}
