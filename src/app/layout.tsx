import type { Metadata } from "next";
import "./globals.css";

const title = "Condomínio Edy Mafra | Lotes em Lagoa Santa";
const description =
  "Conheça o Condomínio Edy Mafra em Lagoa Santa. Lotes a partir de 500 m², espaços de lazer e financiamento próprio em até 156 vezes.";

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title,
  description,
  icons: { icon: "/images/favicon.png" },
  openGraph: {
    title,
    description,
    siteName: "Condomínio Edy Mafra",
    locale: "pt_BR",
    type: "website",
    images: process.env.SITE_URL
      ? [{ url: "/images/hero-portaria.webp", alt: "Perspectiva ilustrada da portaria do Condomínio Edy Mafra" }]
      : undefined,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MDMQSGBB" />
        <script
          id="gtm-init"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag() {
                window.dataLayer.push(arguments);
              }
              gtag("js", new Date());
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
