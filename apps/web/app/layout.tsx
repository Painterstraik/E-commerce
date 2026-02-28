import "./globals.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { EasterEggReveal } from "@/components/EasterEggReveal";
import { NewsletterPopup } from "@/components/NewsletterPopup";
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
          <Suspense fallback={<div className="h-20" />}>
            <Navbar />
          </Suspense>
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
