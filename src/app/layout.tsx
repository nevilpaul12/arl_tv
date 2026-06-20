import type { Metadata } from "next";
import { Chivo } from "next/font/google";
import "./globals.css";

// Primary brand typeface. Exposed as the CSS variable consumed by the
// Tailwind theme (`--font-sans`) so every component inherits Chivo.
const chivo = Chivo({
  variable: "--font-chivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "ARL TV — Televisions, redefined",
    template: "%s · ARL TV",
  },
  description:
    "Discover ARL's range of premium televisions. Stunning picture, smart features, built for every room.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${chivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
