// app/page.tsx
import Link from 'next/link'
import { ThreeHero } from '@/components/ThreeHero'

export default function Page() {
  return (
    <section className="relative overflow-hidden">
      <ThreeHero />
      <div className="mx-auto max-w-7xl px-4 py-28">
        <h1 className="text-5xl md:text-7xl font-semibold leading-tight">
          Experiências <span className="text-violet-500">acessíveis</span> que performam e emocionam.
        </h1>
        <p className="mt-6 max-w-2xl text-neutral-400">
          Design systems, UX/UI e front-end com foco em acessibilidade, SEO e velocidade.
        </p>
        <div className="mt-10 flex gap-3">
          <Link href="/work" className="px-5 py-3 rounded-xl bg-violet-600 text-white">Ver projetos</Link>
          <Link href="/services" className="px-5 py-3 rounded-xl border border-white/10">Serviços</Link>
        </div>
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {[
            { t: 'Acessibilidade end-to-end', d: 'WCAG 2.2, WAI-ARIA, QA com leitores de tela.' },
            { t: 'Design Systems', d: 'Tokens, bibliotecas e documentação que escalam.' },
            { t: 'Front-end Next.js', d: 'SSR/SSG, PWA, animações e Core Web Vitals.' },
          ].map((c) => (
            <div key={c.t} className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-lg font-medium">{c.t}</h3>
              <p className="text-sm text-neutral-400 mt-2">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}