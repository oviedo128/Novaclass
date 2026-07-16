import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300","400","500","600","700","800","900"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700","900"],
  style: ["normal","italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Novaclass — Sistema Organizacional de Logro",
  description: "Plataforma educativa premium para docentes. Gestiona clases, alumnos, tareas y analítica en tiempo real.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#080808] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
