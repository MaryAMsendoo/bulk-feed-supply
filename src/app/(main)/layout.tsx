// app/(main)/layout.tsx
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bulk Feed Supply Company Ltd. | Industrial Feed Manufacturing Nigeria",
  description: "Poultry and fish feed manufacturing for commercial farms, distributors and private-label brands. MOQ 5 tons. Ex-factory pricing. Makurdi, Benue State.",
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "5rem" }}>{children}</main>
      <Footer />
    </>
  );
}