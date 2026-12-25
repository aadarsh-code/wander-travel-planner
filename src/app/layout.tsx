import localFont from "next/font/local";
import type { Metadata } from "next";
import { url } from "@/config/site";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Effects from "@/components/animations/Effects";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./hero.css";
import "./editorial.css";
import "./tools.css";
const serif = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
    },
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--serif",
  adjustFontFallback: "Times New Roman",
});
const sans = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--sans",
});
const mono = localFont({
  src: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  variable: "--mono",
});
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: "WANDER. Beyond the Ordinary.", template: "%s · WANDER." },
  description:
    "Discover landscapes, explore local itineraries and plan a journey of your own with WANDER.",
  openGraph: { images: ["/images/iceland-0.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={serif.variable + " " + sans.variable + " " + mono.variable}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Effects />
      </body>
    </html>
  );
}
