import './globals.css';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import { ThemeGrid } from '@/components/ThemeGrid';

export const metadata: Metadata = {
  title: 'Genuino Studio — Design & Code',
  description: 'UX/UI, Acessibilidade e Front-end de alta performance.',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-[#0a0a0a] text-[#eaeaea]">
        <ThemeGrid />
        <Header />
        <main className="pt-20">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}