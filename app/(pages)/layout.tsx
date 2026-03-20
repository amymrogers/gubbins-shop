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
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1 p-8">
            {children}
          </main>
          <Footer/>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
