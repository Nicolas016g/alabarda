import type { Metadata, Viewport } from "next";
import { archivo, blankMagic, workSans } from "@/lib/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { GooFilter } from "@/components/art/Drips";
import { Analytics } from "@/components/util/Analytics";
import { Preloader } from "@/components/util/Preloader";
import { Providers } from "./providers";
import { site } from "@/data/site";
import "./globals.css";

const title = "Alabarda | Marketing criativo para marcas extraordinárias";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s | Alabarda",
  },
  description: site.description,
  alternates: { canonical: "/" },
  keywords: [
    "agência de marketing",
    "marketing criativo",
    "branding",
    "social media",
    "audiovisual",
    "tráfego pago",
    "sites",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Alabarda",
    title,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  icons: {
    icon: [{ url: "/assets/marca/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f0f8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${workSans.variable} ${blankMagic.variable}`}
    >
      <body suppressHydrationWarning>
        <GooFilter />
        <Providers>
          <CustomCursor />
          <Preloader />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
