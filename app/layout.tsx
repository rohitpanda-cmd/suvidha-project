import type { Metadata } from "next";
import "./globals.css";
const geistSans = { variable: "font-sans" };
const geistMono = { variable: "font-mono" };

export const metadata: Metadata = {
  title: "SUVIDHA Kiosk",
  description: "Smart Urban Digital Helpdesk Assistant - Citizen Services",
};

import KioskWrapper from "@/components/KioskWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <KioskWrapper>
          {children}
        </KioskWrapper>
      </body>
    </html>
  );
}
