import type { Metadata } from "next";
import { Bebas_Neue, JetBrains_Mono, Outfit } from "next/font/google";
import { ClientRoot } from "@/components/ClientRoot";
import { BGPattern } from "@/components/ui/bg-pattern";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Карта повітряних тривог — Україна",
  description:
    "Інтерактивна карта повітряних тривог по регіонах України в режимі реального часу.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      className={`${outfit.variable} ${jetbrainsMono.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <BGPattern pattern="grid" mask="fade-edges" fill="rgba(255,255,255,0.03)" size={24} />
        <ClientRoot>{children}</ClientRoot>
      </body>
    </html>
  );
}
