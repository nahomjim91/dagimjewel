import Header from "@/components/Header";
import "./globals.css";
import { Cinzel } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Heritage in Gold",
  description: "Crafted with passion, inspired by tradition",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${cinzel.className} bg-black min-h-screen text-white`}>
        <Header />
        {/* Add padding to prevent content from hiding behind fixed header */}
        <main className="pt-24">
          {children}
        </main>
      </body>
    </html>
  );
}