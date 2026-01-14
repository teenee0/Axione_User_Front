import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SnowfallProvider } from "@/contexts/SnowfallContext";
import { TooManyRequestsProvider } from "@/contexts/TooManyRequestsContext";
import ThemeBody from "@/components/layout/ThemeBody";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VendorVillage Marketplace",
  description: "Маркетплейс для уникальных товаров и местных продавцов",
  icons: {
    icon: [
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/logo.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: [
      { url: '/logo.svg', type: 'image/svg+xml' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeBody />
        <ThemeProvider>
          <SnowfallProvider>
            <TooManyRequestsProvider>
              {children}
            </TooManyRequestsProvider>
          </SnowfallProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
