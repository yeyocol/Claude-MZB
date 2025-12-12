import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NO MANEJAS UNA G. TE CONVIERTES EN UNA. | Mercedes-Benz G-Class Case Study",
  description: "La G-Class como objeto cultural de poder, moda y presencia. Case study de campaña híbrida social-first.",
  openGraph: {
    title: "NO MANEJAS UNA G. TE CONVIERTES EN UNA.",
    description: "La G-Class como objeto cultural de poder, moda y presencia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
