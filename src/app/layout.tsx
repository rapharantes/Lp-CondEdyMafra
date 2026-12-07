import type { Metadata } from "next";
import "./globals.css";
import { siteDescription, siteName, siteTitle, siteUrl } from "./site";

const shareDescription =
  "Lotes em condomínio fechado, com lazer e áreas verdes. Conheça o empreendimento e agende uma visita.";

const shareImage = {
  url: "/images/edy-mafra-compartilhamento.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Portaria e logomarca do Condomínio Edy Mafra em Lagoa Santa, MG",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: siteUrl.href },
  icons: { icon: "/images/favicon.png" },
  openGraph: {
    title: siteTitle,
    description: shareDescription,
    url: siteUrl.href,
    siteName,
    locale: "pt_BR",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: shareDescription,
    images: [{ url: shareImage.url, alt: shareImage.alt }],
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
