// app/(auth)/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account | Bulk Feed Supply Company Ltd.",
  description: "Login, register, or manage your Bulk Feed Supply account.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-sand-50">
      {children}
    </div>
  );
}