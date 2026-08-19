import Link from "next/link";
import { CategoryCard } from "../components/category-card";
import { ProductCard } from "../components/product-card";
import {
  countProductsByCategory,
  findCategoryBySlug,
  getCatalogData,
  processSteps,
} from "../lib/catalog";

export default function HomePage() {
  const { categories, featuredProducts, products } = getCatalogData();

  return (
    <main>
      <section className="overflow-hidden bg-[radial-gradient(circle_at_top_left,#f5f5f4,transparent_32rem),linear-gradient(135deg,#fafaf9,#f1f5f9)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-28">
          <div>
            <p className="inline-flex rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-bold text-stone-600 shadow-sm">
              Tienda personalizada · Catálogo + cotización
            </p>
            <h1 className="mt-8 max-w-4xl text-5xl font-black tracking-[-0.06em] text-stone-950 sm:text-6xl lg:text-7xl">
              Piezas con personalidad, listas para convertirse en regalo.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
              EG Makers diseña macetas, figuras de acción y llaveros musicales
              bajo pedido. Explora estilos base y solicita una cotización para
              adaptar color, tamaño, temática y fecha.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/catalogo"
                className="rounded-full bg-stone-950 px-6 py-3 text-sm font-black text-white shadow-lg shadow-stone-950/10 transition hover:-translate-y-0.5 hover:bg-stone-700"
              >
                Explorar catálogo
              </Link>
              <Link
                href="/cotiza"
                className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-black text-stone-950 transition hover:-translate-y-0.5 hover:border-stone-950"
              >
                Cotizar mi idea
              </Link>
            </div>
          </div>

          <div className="relative min-h-[30rem] rounded-[3rem] border border-white bg-white/70 p-5 shadow-2xl shadow-stone-300/40 backdrop-blur">
            <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-rose-200 blur-2xl" />
            <div className="absolute -bottom-8 left-8 h-32 w-32 rounded-full bg-lime-200 blur-2xl" />
            <div className="relative grid h-full gap-4">
              {categories.map((category, index) => (
                <div
                  key={category.id}
                  className="rounded-[2rem] p-6 shadow-sm transition hover:scale-[1.02]"
                  style={{
                    background: category.themeBackground,
                    color: category.themeForeground,
                    transform: `translateX(${index % 2 === 0 ? "0" : "2rem"})`,
                  }}
                >
                  <p className="text-xs font-black uppercase tracking-[0.25em] opacity-70">
                    {category.name}
                  </p>
                  <p className="mt-4 max-w-sm text-2xl font-black tracking-tight">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
              Categorías
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-stone-950">
              Paletas distintas, base minimalista.
            </h2>
          </div>
          <Link
            href="/tematicas"
            className="text-sm font-black text-stone-950 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-950"
          >
            Ver temáticas configurables
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              productsCount={countProductsByCategory(products, category.slug)}
            />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
              Destacados
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-stone-950">
              Puntos de partida para tu pedido.
            </h2>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={findCategoryBySlug(categories, product.categorySlug)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="rounded-[2rem] bg-stone-950 p-8 text-white lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-400">
                Proceso
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">
                Simple ahora, conectable al administrador después.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {processSteps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5"
                >
                  <span className="text-sm font-black text-stone-400">
                    0{index + 1}
                  </span>
                  <p className="mt-4 font-semibold leading-6">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
