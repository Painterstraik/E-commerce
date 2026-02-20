import "./globals.css";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { EasterEggReveal } from "@/components/EasterEggReveal";
import { CartProvider } from "@/lib/cart";

export const metadata: Metadata = {
  title: "Plug & Scrub",
  description: "Moderne PC Komponenten und Reinigungsutensilien."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <ChatWidget />
          <NewsletterPopup />
          <EasterEggReveal />
        </CartProvider>
      </body>
    </html>
  );
}
