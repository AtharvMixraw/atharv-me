import type { Metadata } from "next";
import { JetBrains_Mono, Lexend, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Atharv Mishra // Devfolio",
  description: "Cyber-neo-minimalist developer portfolio for Atharv Mishra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${lexend.variable} ${jetbrains.variable}`}>
        {children}
      </body>
    </html>
  );
}
