import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NO MANEJAS UNA G. TE CONVIERTES EN UNA. | Mercedes-Benz G-Class Case Study',
  description: 'Campaña híbrida social-first para Mercedes-Benz G-Class. Un case study de estrategia cultural, dirección creativa y IA generativa.',
  keywords: 'Mercedes-Benz, G-Class, Creative Strategy, AI, Social-First, Campaign',
  authors: [{ name: 'Creative & AI Strategist' }],
  openGraph: {
    title: 'NO MANEJAS UNA G. TE CONVIERTES EN UNA.',
    description: 'La G-Class como objeto cultural de poder, moda y presencia.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="bg-deep-black text-chrome antialiased">
        {children}
      </body>
    </html>
  )
}
