import type { Metadata } from "next";
import { LenisProvider } from "@/components/lenis-provider";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { StickyMobileBar } from "@/components/sticky-mobile-bar";
import { global } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://carminascurry.com"),
  title: {
    default: "Carmina's Curry — Hot Goan food, cooked to perfection, served fast",
    template: "%s · Carmina's Curry",
  },
  description:
    "Carmina's Curry is a Goan curry brand. Build your own bowl: pick a carb, a curry, a protein. Real recipes, cooked to perfection. Open 10 AM to 10 PM, every day.",
  openGraph: {
    type: "website",
    title: "Carmina's Curry — Verna Industrial Estate, Goa",
    description:
      "Goan curry brand. Build your own bowl. Real recipes, cooked to perfection. Fair prices. Open 10 AM to 10 PM, every day.",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carmina's Curry — Verna, Goa",
    description: "Hot food for hungry people. Verna Industrial Estate, Goa.",
    images: ["/images/og-default.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>
          <Nav data={global} />
          <main>{children}</main>
          <Footer data={global} />
          <StickyMobileBar />
        </LenisProvider>
      </body>
    </html>
  );
}
