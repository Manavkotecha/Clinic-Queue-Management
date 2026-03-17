import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "./context/authcontext";

export const metadata: Metadata = {
  title: "Clinic Queue Management",
  description: "Clinic Queue Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
