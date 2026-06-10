import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bulk Feed Supply Company Ltd. | Industrial Feed Manufacturing Nigeria",
  description: "Poultry and fish feed manufacturing for commercial farms, distributors and private-label brands. MOQ 5 tons. Ex-factory pricing. Makurdi, Benue State.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif" }} className="antialiased">
        <Navbar />
        <main style={{ paddingTop: "5rem" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
