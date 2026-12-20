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
  title: "Portofolio Undangan Pernikahan Digital",
  description:
    "Jasa pembuatan undangan pernikahan online modern lengkap dengan RSVP real-time, amplop digital, dan generator sebar WhatsApp.",
  openGraph: {
    title: "Portofolio Undangan Pernikahan Digital",
    description:
      "Lihat katalog demo undangan pernikahan online modern & elegan.",
    url: "https://undangan-nikah-gold-one.vercel.app",
    siteName: "Undangan Pernikahan Digital",
    images: [
      {
        url: "/images/prewed-1.jpeg",
        width: 1200,
        height: 630,
        alt: "Portofolio Undangan Pernikahan Digital",
      },
    ],
    locale: "id_ID",
    type: "website",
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