

'use client';
import * as Dialog from '@radix-ui/react-dialog';
import Link from 'next/link';
import { Menu, X, Instagram, Dribbble, Twitter, Youtube, Phone } from 'lucide-react';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/studio', label: 'Studio' },
  { href: '/contact', label: 'Contact' },
];

const socials = [
  { href: 'https://instagram.com', label: 'Instagram', Icon: Instagram },
  { href: 'https://dribbble.com', label: 'Dribbble', Icon: Dribbble },
  { href: 'https://x.com', label: 'X', Icon: Twitter },
  { href: 'https://youtube.com', label: 'YouTube', Icon: Youtube },
  { href: 'https://wa.me/5548999999999', label: 'WhatsApp', Icon: Phone },
];

export default function MobileMenu() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          aria-label="Abrir menu"
          className="md:hidden inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5"
        >
          <Menu className="w-5 h-5" aria-hidden />
          <span className="text-sm">Menu</span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/70" />
        <Dialog.Content
          className="fixed inset-0 bg-[#0a0a0a] p-6 pt-20 overflow-y-auto"
          aria-label="Menu de navegação"
        >
          <div className="absolute top-4 right-4">
            <Dialog.Close asChild>
              <button
                aria-label="Fechar menu"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5"
              >
                <X className="w-5 h-5" aria-hidden />
                <span className="text-sm">Fechar</span>
              </button>
            </Dialog.Close>
          </div>

          <nav className="space-y-2">
            {nav.map(({ href, label }) => (
              <Dialog.Close asChild key={href}>
                <Link
                  href={href}
                  className="block px-4 py-4 text-lg rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10"
                >
                  {label}
                </Link>
              </Dialog.Close>
            ))}
          </nav>

          <div className="mt-10 pt-6 border-t border-white/10">
            <p className="text-sm text-neutral-400 mb-3">Siga-nos</p>
            <ul className="grid grid-cols-2 gap-3">
              {socials.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
                  >
                    <Icon className="w-5 h-5" aria-hidden />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}