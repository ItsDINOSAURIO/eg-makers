import { AdminShell } from "../../components/admin-shell";
import { formatAdminPrice } from "../../lib/admin/formatters";
import { listAdminProducts } from "../../lib/admin/store";
import { adminApiUrls } from "../../lib/admin/urls";
import { listCategories } from "@eg-makers/database";

export default function ProductsPage() {
  const adminProducts = listAdminProducts();
  const categories = listCategories();

  return (
    <AdminShell
      title="Productos"
      description="Este módulo permite visualizar productos temporales y deja preparado el formulario para agregar productos nuevos cuando exista base de datos."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-xl font-black text-slate-950">
              Productos registrados temporalmente
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {adminProducts.map((product) => (
              <article
                key={product.id}
                className="grid gap-4 px-6 py-5 md:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="text-lg font-black text-slate-950">
                    {product.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {product.categoryName} · Producción de {product.leadTime}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 md:justify-end">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">
                    {product.isActive ? "Publicado" : "Borrador"}
                  </span>
                  <span className="font-black text-slate-950">
                    Desde {formatAdminPrice(product.priceFrom)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-slate-950">
            Agregar producto
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            El formulario registra datos en memoria por ahora. El guardado real
            se implementará después con base de datos y datos semilla.
          </p>
          <form
            action={adminApiUrls.products}
            method="post"
            className="mt-6 grid gap-4"
          >
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Nombre del producto
              <input
                name="name"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Ejemplo: Figura personalizada"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Categoría
              <select
                name="categorySlug"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
              >
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Frase breve
              <input
                name="tagline"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Ejemplo: Pieza única hecha a medida"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Descripción
              <textarea
                name="description"
                rows={4}
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Describe el producto para la tienda."
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Precio inicial
              <input
                type="number"
                min="0"
                name="priceFrom"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="199"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Tiempo de producción
              <input
                name="leadTime"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="4 a 7 días"
              />
            </label>
            <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-700">
              Registrar producto temporal
            </button>
          </form>
        </section>
      </div>
    </AdminShell>
  );
}
