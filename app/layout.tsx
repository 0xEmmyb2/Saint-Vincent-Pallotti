import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Inter } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { school } from "@/content/school";
import "./globals.css";

// The same pair scroll.show uses: Geist for headings, Inter for everything else.
const display = Geist({ variable: "--font-geist", subsets: ["latin"] });
const body = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  ...(school.website && { metadataBase: new URL(school.website) }),
  openGraph: { siteName: school.name, type: "website" },
  title: { default: `${school.name}, Masaka`, template: `%s | ${school.name}` },
  description: "A Catholic school in Masaka, Kigali, run by the Pallottine Missionary Sisters. Daycare, kindergarten, primary, secondary, special needs, Cambridge and TVET.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        {/* Vercel Web Analytics: visits by page, country, device and referrer. No cookies. */}
        <Analytics />
      </body>
    </html>
  );
}
