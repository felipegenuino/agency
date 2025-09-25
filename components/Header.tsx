// components/Header.tsx
import Link from 'next/link'
import { Nav } from './Nav'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/40 border-b border-white/5">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">genuino.studio</Link>
        <Nav />
      </div>
    </header>
  )
}