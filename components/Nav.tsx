// components/Nav.tsx
'use client'
import * as NavigationMenu from '@radix-ui/react-navigation-menu'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

export function Nav() {
  const pathname = usePathname()
  const Item = ({ href, children }: any) => (
    <NavigationMenu.Item>
      <NavigationMenu.Link asChild>
        <Link href={href} className={clsx(
          'px-3 py-2 rounded-xl text-sm transition',
          pathname === href ? 'bg-white/10 text-white' : 'text-neutral-400 hover:text-white hover:bg-white/5'
        )}>{children}</Link>
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  )
  return (
    <NavigationMenu.Root className="flex gap-1">
      <NavigationMenu.List className="flex items-center gap-1">
        <Item href="/">Home</Item>
        <Item href="/services">Services</Item>
        <Item href="/work">Work</Item>
        <Item href="/studio">Studio</Item>
        <Item href="/contact">Contact</Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  )
}