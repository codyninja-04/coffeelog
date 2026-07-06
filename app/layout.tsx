import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { createClient } from '@/lib/supabase/server';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'CoffeeLog — a tasting journal for the specialty coffee obsessed',
  description:
    'Log every cup, map it on the SCA flavour wheel, track your brews and build a palate vocabulary with help from Claude. A specialty coffee tasting journal built for Singapore third wave.',
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#1A0F07',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen font-sans">
        <Header authed={!!user} />
        <main className="pb-24 sm:pb-10">{children}</main>
        {user ? <BottomNav /> : null}
        <footer className="mt-16 border-t border-border py-8 text-center text-sm text-muted">
          <p>CoffeeLog. Taste more carefully.</p>
          <p className="mt-1">Built for the third wave curious.</p>
        </footer>
      </body>
    </html>
  );
}
