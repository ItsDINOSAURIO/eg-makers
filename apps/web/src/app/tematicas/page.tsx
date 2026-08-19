import { CategoryCard } from "../../components/category-card";
import { countProductsByCategory, getCatalogData } from "../../lib/catalog";

export default function ThemesPage() {
  const { categories, products } = getCatalogData();

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
        Temáticas
      </p>
      <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-[-0.05em] text-stone-950">
        Una base visual sobria que cambia de color según cada universo.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
        En la versión inicial estas paletas viven en el sitio web. En la
        siguiente fase el administrador podrá configurar colores, categorías y
        productos sin tocar código.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            productsCount={countProductsByCategory(products, category.slug)}
          />
        ))}
      </div>

      <section className="mt-16 rounded-[2rem] border border-stone-200 bg-white p-8">
        <h2 className="text-3xl font-black tracking-tight text-stone-950">
          Próxima configuración desde el administrador
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            "Paleta por categoría",
            "Orden de aparición",
            "Productos destacados",
          ].map((item) => (
            <div key={item} className="rounded-3xl bg-stone-50 p-5">
              <p className="font-black text-stone-950">{item}</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Campo previsto para conectarse a la base de datos cuando exista
                el administrador.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
