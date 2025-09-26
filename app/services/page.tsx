// app/services/page.tsx
export default function Page() {
  const services = [
    {
      t: 'Discovery & Estratégia',
      b: ['JTBD, métricas, roadmap', 'Workshops e priorização'],
    },
    {
      t: 'UX/UI & Prototipação',
      b: ['Pesquisa, fluxos, wireframes', 'Design responsivo e handoff'],
    },
    {
      t: 'Acessibilidade (A11y)',
      b: ['Auditoria WCAG 2.2', 'Capacitação e QA'],
    },
    {
      t: 'Front-end & Integrações',
      b: ['Next.js, APIs, SEO', 'PWA e performance'],
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="text-4xl font-semibold">Serviços</h1>
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {services.map((s) => (
          <div
            key={s.t}
            className="p-6 rounded-2xl bg-white/5 border border-white/10"
          >
            <h3 className="text-xl font-medium">{s.t}</h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-400 list-disc list-inside">
              {s.b.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
