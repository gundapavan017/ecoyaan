import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "EcoPavan | Sustainable Living",
  description: "Your conscious choice for a better planet",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen`}>
        <CartProvider>
          <header className="sticky top-0 z-50 glass-card border-b border-secondary-100">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold italic">
                  E
                </div>
                <span className="text-xl font-bold tracking-tight text-secondary-900">EcoPavan</span>
              </div>
              <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-secondary-600">
                <a href="#" className="hover:text-primary-600 transition-colors">Shop</a>
                <a href="#" className="hover:text-primary-600 transition-colors">About</a>
                <a href="#" className="hover:text-primary-600 transition-colors">Sustainability</a>
              </nav>
              <div className="flex items-center gap-4">
                <button className="p-2 text-secondary-600 hover:text-primary-600 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                </button>
              </div>
            </div>
          </header>
          <main className="max-w-7xl mx-auto px-4 py-8">
            {children}
          </main>
          <footer className="mt-20 py-12 border-t border-secondary-100 text-center text-secondary-500 text-sm">
            <p>&copy; 2026 EcoPavan. All rights reserved.</p>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
