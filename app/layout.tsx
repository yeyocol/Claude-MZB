import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0a0a',
};

export const metadata: Metadata = {
  title: "NO MANEJAS UNA G. TE CONVIERTES EN UNA. | Mercedes-Benz G-Class Case Study",
  description: "La G-Class como objeto cultural de poder, moda y presencia. Case study de campaña híbrida social-first con IA Generativa. Dirección creativa y estrategia cultural.",
  keywords: [
    "Mercedes-Benz G-Class",
    "Case Study",
    "Campaña Social-First",
    "IA Generativa",
    "Dirección Creativa",
    "Estrategia Cultural",
    "Instagram Reels",
    "TikTok Marketing",
    "Lujo Cultural"
  ],
  authors: [{ name: "Creative & AI Strategist" }],
  creator: "Creative & AI Strategist",
  openGraph: {
    title: "NO MANEJAS UNA G. TE CONVIERTES EN UNA.",
    description: "La G-Class como objeto cultural de poder, moda y presencia.",
    type: "website",
    locale: "es_ES",
    siteName: "Mercedes-Benz G-Class Case Study",
  },
  twitter: {
    card: "summary_large_image",
    title: "NO MANEJAS UNA G. TE CONVIERTES EN UNA.",
    description: "La G-Class como objeto cultural de poder, moda y presencia.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
