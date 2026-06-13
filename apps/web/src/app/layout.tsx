import type { Metadata } from 'next';
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--font-archivo' });
const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin', 'cyrillic'], variable: '--font-jetbrains' });

export const metadata: Metadata = {
  title: 'Portfolio — Fullstack Developer',
  description:
    'Fullstack developer portfolio: APIs, databases, infrastructure and interfaces. Python, TypeScript, NestJS, Next.js, PHP/Laravel, Docker.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${archivo.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
