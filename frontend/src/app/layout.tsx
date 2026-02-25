import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import Header from "@/components/Header";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Matrimony - Find Your Life Partner",
  description: "Your trusted platform for finding a compatible life partner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${sourceSans.variable} min-h-screen bg-stone-50 font-sans text-stone-800 antialiased`}
      >
        <AuthProvider>
          <Header />
          <main className="min-h-[calc(100vh-72px)]">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
