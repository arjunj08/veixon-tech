import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Veixon — Build what's next.",
  description:
    "Veixon designs and ships intelligent products that move businesses forward — from first idea to launch.",
  metadataBase: new URL("https://www.veixon.com"),
  openGraph: {
    title: "Veixon — Build what's next.",
    description:
      "Veixon designs and ships intelligent products that move businesses forward.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} h-full`}>
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
