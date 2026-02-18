import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { SearchProvider } from "@/context/SearchContext";
import { ToastProvider } from "@/components/ui/Toast";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PrimeTech Hub | Premium Laptops & Electronics",
    template: "%s | PrimeTech Hub",
  },
  description:
    "Your trusted source for certified refurbished and new laptops. Every device tested, verified, and backed by warranty.",
  keywords: ["laptops", "electronics", "refurbished laptops", "business laptops", "gaming laptops"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <SearchProvider>
            <ToastProvider>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </ToastProvider>
          </SearchProvider>
        </CartProvider>
      </body>
    </html>
  );
}
