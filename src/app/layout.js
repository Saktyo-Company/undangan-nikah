import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['500', '700'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600'],
});

export const metadata = {
  metadataBase: new URL("https://undangan-nikah-gold-one.vercel.app"),
  title: "Undangan Pernikahan — Dimas & Nabila",
  description:
    "Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di hari bahagia kami.",
  openGraph: {
    title: "The Wedding of Dimas & Nabila",
    description:
      "Minggu, 27 Desember 2026 • Klik tautan untuk membuka undangan dan konfirmasi kehadiran.",
    url: "https://undangan-nikah-gold-one.vercel.app",
    siteName: "Undangan Pernikahan Dimas & Nabila",
    images: [
      {
        url: "/images/prewed-1.jpeg",
        width: 1200,
        height: 630,
        alt: "Undangan Pernikahan Dimas & Nabila",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wedding of Dimas & Nabila",
    description:
      "Minggu, 27 Desember 2026 • Klik tautan untuk membuka undangan.",
    images: ["/images/prewed-1.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${playfair.variable} ${jakarta.variable}`}>
        {children}
      </body>
    </html>
  );
}