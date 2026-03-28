import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'US Digital Marketing Services',
  description: 'Scale your business with smart ads, lead generation, and data-driven marketing for measurable ROI.',
  metadataBase: new URL('https://usdigitalmarketingservices.com'),
  openGraph: {
    title: 'US Digital Marketing Services',
    description: 'Scale your business with smart ads, lead generation, and data-driven marketing for measurable ROI.',
    url: 'https://usdigitalmarketingservices.com',
    siteName: 'US Digital Marketing Services',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Digital Marketing Services',
    description: 'Scale your business with smart ads, lead generation, and data-driven marketing for measurable ROI.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans bg-[#050505] text-white antialiased selection:bg-[#0047ff] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
