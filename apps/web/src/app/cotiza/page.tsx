import { listProducts } from "@eg-makers/database";

type QuotePageProps = {
  searchParams: Promise<{
    enviado?: string;
  }>;
};

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const products = listProducts();
  const params = await searchParams;

  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <section>
        <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
          Cotización
        </p>
        <h1 className="mt-3 text-5xl font-black tracking-[-0.05em] text-stone-950">
          Cuéntanos qué quieres crear.
        </h1>
        <p className="mt-5 text-lg leading-8 text-stone-600">
          Este formulario guarda la solicitud en la base SQLite local. El
          administrador puede verla desde el módulo de cotizaciones usando la
          misma base de datos.
        </p>
        <div className="mt-8 rounded-[2rem] bg-stone-950 p-6 text-white">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-400">
            Recomendación
          </p>
          <p className="mt-3 text-2xl font-black tracking-tight">
            Incluye tamaño, fecha ideal, colores y referencias.
          </p>
        </div>
      </section>

      <form
        action="/api/cotizaciones"
        method="post"
        className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm"
      >
        {params.enviado ? (
          <p className="mb-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">
            Cotización registrada localmente. Ya puede revisarse desde el
            administrador.
          </p>
        ) : null}
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-stone-700">
            Nombre
            <input
              required
              name="customerName"
              className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
              placeholder="Tu nombre"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-stone-700">
            Correo electrónico
            <input
              required
              type="email"
              name="email"
              className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
              placeholder="correo@ejemplo.com"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-stone-700">
            Teléfono
            <input
              name="phone"
              className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
              placeholder="Opcional"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-stone-700">
            Producto base
            <select
              name="productId"
              className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
              defaultValue=""
            >
              <option value="">Idea personalizada</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="mt-5 grid gap-2 text-sm font-bold text-stone-700">
          Detalles
          <textarea
            required
            name="message"
            rows={7}
            className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
            placeholder="Ejemplo: maceta de personaje, color verde, tamaño de escritorio, entrega para cumpleaños..."
          />
        </label>
        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-stone-950 px-6 py-4 text-sm font-black text-white transition hover:bg-stone-700"
        >
          Registrar cotización local
        </button>
        <p className="mt-4 text-center text-xs font-medium text-stone-500">
          SQLite es local: los datos se guardan en este equipo, no en un
          proveedor externo.
        </p>
      </form>
    </main>
  );
}
