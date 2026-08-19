import { ProductCard } from "../../components/product-card";
import {
  findCategoryBySlug,
  getCatalogData,
  getProductsByCategory,
} from "../../lib/catalog";

export default function CatalogPage() {
  const { categories, products } = getCatalogData();

  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
          Catálogo versión inicial
        </p>
        <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-[-0.05em] text-stone-950">
          Productos base para personalizar sin complicar el primer pedido.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
          El catálogo lee categorías y productos desde SQLite local. Los
          productos registrados desde el administrador pueden aparecer aquí.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.slug}`}
              className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-black text-stone-700 transition hover:border-stone-950 hover:text-stone-950"
            >
              {category.name}
            </a>
          ))}
        </div>

        <div className="mt-10 space-y-16">
          {categories.map((category) => (
            <section key={category.id} id={category.slug} className="scroll-mt-28">
              <div
                className="rounded-[2rem] p-8"
                style={{
                  background: category.themeBackground,
                  color: category.themeForeground,
                }}
              >
                <p className="text-sm font-black uppercase tracking-[0.25em] opacity-70">
                  Categoría
                </p>
                <h2 className="mt-3 text-4xl font-black tracking-tight">
                  {category.name}
                </h2>
                <p className="mt-4 max-w-2xl leading-7">
                  {category.description}
                </p>
              </div>
              <div className="mt-6 grid gap-5 lg:grid-cols-3">
                {getProductsByCategory(products, category.slug).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    category={findCategoryBySlug(categories, product.categorySlug)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
