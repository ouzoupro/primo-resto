import type { Metadata } from 'next';
import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/contexts/ThemeContext';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Primo Resto Thiès | Restaurant · Lounge · Billard · Fast-Food · Dibiteri',
  description:
    'Primo Resto à Thiès : restaurant, lounge, salle billard, fast-food, dibiteri, salle chicha. Un cadre convivial pour déguster, jouer et se détendre.',
  openGraph: {
    title: 'Primo Resto Thiès',
    description: 'Restaurant · Lounge · Billard · Fast-Food · Dibiteri à Thiès, Sénégal',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${playfair.variable} ${sourceSans.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
