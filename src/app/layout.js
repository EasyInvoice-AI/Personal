import { Space_Mono, Playfair_Display, Mrs_Saint_Delafield, Poppins, Montserrat, Cormorant_Garamond, IBM_Plex_Mono, Inter } from "next/font/google";
import ScrollObserver from '@/components/ScrollObserver';
import "./globals.css";

const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const scriptFont = Mrs_Saint_Delafield({ subsets: ["latin"], weight: ["400"], variable: "--font-script" });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-poppins" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-montserrat" });

// DeadAccount brand fonts, same as deadaccount-website app/layout.tsx
const daDisplay = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-cormorant" });
const daMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });
const daSans = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter" });

const SITE_URL = "https://yousufimran.com";
const SHARE_IMAGE = `${SITE_URL}/avatar_links_sketch.png`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Yousuf Imran | Founder, Mangosteen Studio",
  description: "Founder, Mangosteen Studio. Life Long Learner. AE Evangelist. 20 years in enterprise sales — now building the tools I wish I had.",
  icons: {
    icon: '/favicon-yi.png',
    apple: '/favicon-yi.png',
  },
  openGraph: {
    title: "Yousuf Imran",
    description: "Founder, Mangosteen Studio. Life Long Learner. AE Evangelist.",
    images: [SHARE_IMAGE],
  },
  twitter: {
    // The share image is a 767x1024 portrait, so the small card crops it less.
    card: "summary",
    title: "Yousuf Imran",
    description: "Founder, Mangosteen Studio. Life Long Learner. AE Evangelist.",
    images: [SHARE_IMAGE],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${poppins.variable} ${montserrat.variable} ${daDisplay.variable} ${daMono.variable} ${daSans.variable}`}>
      <body className={`${spaceMono.variable} ${playfair.variable} ${scriptFont.variable} bg-[#323232] text-[#E0E0E0] antialiased selection:bg-[#00ff00] selection:text-black min-h-screen font-mono`}>
        <ScrollObserver />
        {children}
      </body>
    </html>
  );
}
