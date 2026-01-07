import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "IPED - Instituto Peruano de Enfermedades Digestivas",
  description: "Centro médico especializado en Gastroenterología en Lima. Endoscopía, colonoscopía, balón gástrico y tratamientos digestivos avanzados.",
  keywords: "gastroenterología, Lima, endoscopía, colonoscopía, balón gástrico, enfermedades digestivas, IPED",
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: "IPED - Instituto Peruano de Enfermedades Digestivas",
    description: "Centro médico especializado en Gastroenterología en Lima",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main className="min-h-screen pt-[120px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
