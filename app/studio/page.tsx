// app/studio/page.tsx
export default function Page() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 space-y-6">
      <h1 className="text-4xl font-semibold">Studio</h1>
      <p className="text-neutral-400">
        Estúdio enxuto liderado por Felipe Genuino. Acessibilidade, UX e performance como base.
      </p>
      <ul className="grid md:grid-cols-2 gap-4 text-sm text-neutral-400">
        <li>✔ 12+ anos em UX/A11y</li>
        <li>✔ Design Systems</li>
        <li>✔ Next.js/SwiftUI/Rails</li>
        <li>✔ Workshops e formação</li>
      </ul>
    </section>
  )
}