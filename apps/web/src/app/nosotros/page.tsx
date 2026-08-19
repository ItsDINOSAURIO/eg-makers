export default function WePage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
          Nosotros
        </p>
        <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-[-0.05em] text-stone-950">
          Un taller digital para convertir ideas personales en objetos físicos.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
          EG Makers nace como una tienda web de productos personalizados. La
          primera etapa presenta catálogo y cotizaciones; la segunda conectará
          inventario, pedidos y administración.
        </p>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-16 md:grid-cols-3 lg:px-8">
          {[
            [
              "Hecho a medida",
              "Cada pieza parte de una idea, referencia o regalo.",
            ],
            [
              "Visual configurable",
              "Las categorías tendrán paletas editables desde el administrador.",
            ],
            [
              "Crecimiento gradual",
              "Primero tienda clara; después datos, permisos y gestión.",
            ],
          ].map(([title, description]) => (
            <article
              key={title}
              className="rounded-[2rem] border border-stone-200 bg-stone-50 p-6"
            >
              <h2 className="text-2xl font-black tracking-tight text-stone-950">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
