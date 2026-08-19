export default function ContactUsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
        Contacto
      </p>
      <h1 className="mt-3 max-w-3xl text-5xl font-black tracking-[-0.05em] text-stone-950">
        Hablemos de tu próxima pieza personalizada.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
        Usa este punto como referencia para conectar WhatsApp, Instagram o un
        buzón administrable en la siguiente fase del proyecto.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {[
          ["Cotizaciones", "Comparte medidas, temática y fecha ideal."],
          ["Seguimiento", "Consulta el avance de una pieza en producción."],
          ["Colaboraciones", "Propón eventos, paquetes o ventas por temporada."],
        ].map(([title, description]) => (
          <article
            key={title}
            className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm"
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

      <section className="mt-10 rounded-[2rem] bg-stone-950 p-8 text-white">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-400">
          Canal inicial
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight">
          Por ahora, dirige las solicitudes desde “Cotiza”.
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-stone-300">
          Cuando se conecte la base de datos, este módulo podrá mostrar estados,
          mensajes y solicitudes capturadas por el administrador.
        </p>
      </section>
    </main>
  );
}
