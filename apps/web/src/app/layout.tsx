import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Hind_Siliguri, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/lib/i18n';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['400', '500', '600', '700', '800'],
});

const bangla = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  variable: '--font-bangla',
  weight: ['400', '500', '600', '700'],
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Future International School & College — Smart School Portal',
  description:
    'Modern mobile-first Academic, Attendance, Admit Card & Finance Management Portal for Future International School & College.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${bangla.variable} ${mono.variable}`}>
      <body className="antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
