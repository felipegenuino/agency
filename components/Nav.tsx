'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/studio', label: 'Studio' },
  { href: '/contact', label: 'Contact' },
];

export function Nav() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <nav className="hidden md:flex relative">
      {links.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <div
            key={href}
            className="relative px-4 py-2 rounded-xl text-sm"
            onMouseEnter={() => setHovered(href)}
            onMouseLeave={() => setHovered(null)}
          >
            <Link
              href={href}
              className={`relative z-10 ${
                active ? 'text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {label}
            </Link>
            {(hovered === href || active) && (
              <motion.div
                layoutId="navHighlight"
                className="absolute inset-0 bg-white/10 rounded-xl"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}