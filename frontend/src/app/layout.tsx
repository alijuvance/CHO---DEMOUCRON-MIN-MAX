import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import QueryProvider from '@/components/QueryProvider';
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Demoucron Min-Max',
  description: 'Système Intelligent d\'Ordonnancement et d\'Optimisation de Projet',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${inter.className} bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100`}>
        <ThemeProvider>
          <QueryProvider>
            <main className="min-h-screen">
              {children}
            </main>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}