import { AdminShell } from "../../components/admin-shell";
import { RequiredAdminForm } from "../../components/required-admin-form";
import { formatAdminPrice } from "../../lib/admin/formatters";
import { listAdminProducts } from "../../lib/admin/store";
import { adminApiUrls } from "../../lib/admin/urls";
import { listCategories } from "@eg-makers/database";

type ProductsPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const adminProducts = listAdminProducts();
  const categories = listCategories();
  const hasRequiredFieldsError = params?.error === "campos-obligatorios";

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
                className="grid gap-4 px-6 py-5 md:grid-cols-[auto_1fr_auto]"
              >
                <div
                  className="h-16 w-16 rounded-2xl bg-slate-100 bg-cover bg-center"
                  style={
                    product.imageUrl
                      ? { backgroundImage: `url(${product.imageUrl})` }
                      : undefined
                  }
                />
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
            El formulario registra productos en la base local SQLite. Esos
            productos también se muestran en la tienda pública.
          </p>
          <p className="mt-4 text-xs font-bold text-slate-500">
            Los campos marcados con <span className="text-red-600">*</span> son
            obligatorios.
          </p>
          <RequiredAdminForm
            action={adminApiUrls.products}
            className="mt-6 grid gap-4"
            initialAlert={hasRequiredFieldsError}
          >
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Nombre del producto <span className="text-red-600">*</span>
              </span>
              <input
                data-required-field="true"
                name="name"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Ejemplo: Figura personalizada"
              />
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="name"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Tipo de producto / categoría{" "}
                <span className="text-red-600">*</span>
              </span>
              <select
                data-required-field="true"
                name="categorySlug"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
              >
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="categorySlug"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Frase breve <span className="text-red-600">*</span>
              </span>
              <input
                data-required-field="true"
                name="tagline"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Ejemplo: Pieza única hecha a medida"
              />
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="tagline"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Descripción <span className="text-red-600">*</span>
              </span>
              <textarea
                data-required-field="true"
                name="description"
                rows={4}
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Describe el producto para la tienda."
              />
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="description"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Precio inicial <span className="text-red-600">*</span>
              </span>
              <input
                data-required-field="true"
                type="number"
                min="0"
                name="priceFrom"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="199"
              />
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="priceFrom"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              <span>
                Tiempo de producción <span className="text-red-600">*</span>
              </span>
              <input
                data-required-field="true"
                name="leadTime"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="4 a 7 días"
              />
              <span
                className="hidden text-xs font-bold text-red-600"
                data-required-message="leadTime"
              >
                Esta zona es obligatoria.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Link de imagen principal
              <input
                type="url"
                name="imageUrl"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="https://... o /products/imagen.svg"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Archivo de imagen desde el equipo
              <input
                type="file"
                name="imageFile"
                accept=".svg,.png,.jpg,.jpeg,.webp,.gif,image/svg+xml,image/png,image/jpeg,image/webp,image/gif"
                className="rounded-2xl border border-dashed border-slate-300 px-4 py-3 text-sm outline-none transition file:mr-4 file:rounded-full file:border-0 file:bg-slate-950 file:px-4 file:py-2 file:text-sm file:font-black file:text-white focus:border-slate-950"
              />
              <span className="text-xs leading-5 text-slate-500">
                Formatos permitidos: SVG, PNG, JPG, JPEG, WEBP y GIF. Si se
                sube archivo y también se escribe un link, el archivo tendrá
                prioridad.
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Descripción de la imagen
              <input
                name="imageAlt"
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-950"
                placeholder="Ejemplo: Maceta geométrica color verde"
              />
            </label>
            <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-700">
              Registrar producto temporal
            </button>
          </RequiredAdminForm>
        </section>
      </div>
    </AdminShell>
  );
}
