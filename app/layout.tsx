import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aruna Isah — MarketView Growth Lead",
  description:
    "B2B Sales & Trade Marketing professional applying for MarketView Growth Lead. Experienced in agribusiness, distributor coordination, and commercial growth across Nigeria and Kenya.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}