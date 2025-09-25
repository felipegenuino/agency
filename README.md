# Agência — Starter

## Setup
```bash
pnpm create next-app@latest agencia-site --ts --eslint --app --src-dir=false --tailwind --import-alias "@/*"
cd agencia-site
# substitua arquivos pelo conteúdo deste starter
pnpm i framer-motion swiper three @react-three/fiber @react-three/drei @radix-ui/react-navigation-menu @radix-ui/react-dialog next-pwa clsx
pnpm dev
```

## Lighthouse
- Use imagens next/image em produção
- Ative fontes hospedadas localmente
- Configure headers de cache e prefetch

## PWA
- já incluso manifest + next-pwa (registro automático)


## Arquitetura
app/
  layout.tsx
  page.tsx                // Home
  services/page.tsx
  work/page.tsx
  studio/page.tsx
  contact/page.tsx
  api/contact/route.ts    // handler do formulário (email/webhook)
components/
  Header.tsx  Footer.tsx  Nav.tsx
  PageTransition.tsx  ThemeGrid.tsx
  ThreeHero.tsx
  ServiceCard.tsx  CaseCard.tsx
public/
  icons/*
  manifest.webmanifest