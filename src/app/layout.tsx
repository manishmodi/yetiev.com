import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import bladeBoth from "@/assets/blade-both.jpg";

const display = Big_Shoulders({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const description =
  "Yeti EV builds electric two-wheelers and managed fleets for Nepal's riders, delivery companies and ride-hailing operators. Meet the Yeti Blade: 180 km on a single charge.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Yeti EV | Electric two-wheelers and fleets for Nepal",
    template: "%s | Yeti EV",
  },
  description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Yeti EV | Electric two-wheelers and fleets for Nepal",
    description,
    images: [{ url: bladeBoth.src, width: bladeBoth.width, height: bladeBoth.height }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0c1a33",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-snow"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
