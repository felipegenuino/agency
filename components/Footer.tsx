// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-6 md:grid-cols-3 text-sm text-neutral-400">
        <div>© {new Date().getFullYear()} Genuino Studio</div>
        <div>Acessibilidade • Performance • UX</div>
        <div className="md:text-right">Next.js + Tailwind</div>
      </div>
    </footer>
  )
}