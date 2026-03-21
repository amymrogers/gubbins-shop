import type { Metadata } from "next";
import "@/styles/globals.css";
import { CartProvider } from "@/components/Cart/CartProvider";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Gubbins",
  description: "A shop for all my stuff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col batik">
        <CartProvider>
          <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
            <Header />
            <main className="flex-1 p-8">
              {children}
            </main>
            <Footer />
          </div>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
