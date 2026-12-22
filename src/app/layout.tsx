import type { Metadata, Viewport } from "next";
import { Figtree, Hedvig_Letters_Serif } from "next/font/google";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { clinic } from "@/data/clinic";
import "./globals.css";

const display = Hedvig_Letters_Serif({ weight: "400", subsets: ["latin"], variable: "--font-hedvig", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: clinic.name,
  description: clinic.description,
};

export const viewport: Viewport = { themeColor: "#42202f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
