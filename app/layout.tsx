import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Inter, Manrope } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://vexacreative.com.br"),

  title: {
    default: " Vexa Marketing Inteligente",
    template: "%s | VEXA Marketing Inteligente",
  },

  description:
    "A VEXA transforma marcas por meio de audiovisual, tecnologia e estratégias digitais. Produção de vídeos, drone, conteúdo para redes sociais e desenvolvimento de sites modernos.",

  keywords: [
    "VEXA Agência de Marketing",
    "marketing digital",
    "produção audiovisual",
    "vídeos profissionais",
    "filmagem com drone",
    "drone 4K",
    "criação de conteúdo",
    "redes sociais",
    "desenvolvimento de sites",
    "criação de sites",
    "tecnologia",
    "Goiânia",
    "Goiás",
  ],

  authors: [
    {
      name: "VEXA Agência de Marketing",
      url: "https://vexamarketing.com.br",
    },
  ],

  creator: "VEXA Agência de Marketing",
  publisher: "VEXA Agência de Marketing",

  alternates: {
    canonical: "https://vexamareting.com.br/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://vexamarketing.com.br/",
    siteName: "VEXA Agência de Marketing",

    title: "VEXA Marketing Inteligente ",

    description:
      "Marketing que funciona de verdade!",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VEXA Agência de Marketing",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "VEXA Agência de Marketing",

    description:
      "Audiovisual, tecnologia e estratégias digitais para posicionar marcas e gerar novas oportunidades.",

    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#09090B",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${inter.variable} ${manrope.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}

        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}