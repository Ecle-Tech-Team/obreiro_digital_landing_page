import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { SITE } from "./links";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

const TITULO = "Ceifeiro: gestão para igrejas";
const RESUMO = "Membros, ceifeiros, eventos, finanças e estoque da sua igreja em um só lugar. Pastor no computador, ceifeiros no celular.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITULO, template: "%s | Ceifeiro" },
  description: RESUMO,
  openGraph: { type: "website", locale: "pt_BR", siteName: "Ceifeiro", title: TITULO, description: RESUMO, url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2D6A4F" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <body>{children}</body>
    </html>
  );
}
