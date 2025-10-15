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
// if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
//   window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
//     ...window.__REACT_DEVTOOLS_GLOBAL_HOOK__,
//     inject: () => {},
//     onCommitFiberRoot: () => {},
//     onCommitFiberUnmount: () => {},
//   };
// }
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