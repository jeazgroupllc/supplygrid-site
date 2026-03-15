import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SupplyGrid — The B2B Operating System for Trade Distributors",
  description:
    "Net terms, AR ledger, tariff surcharges, factory orders, fitment search, quote builder, and catalog PDFs — all in one Shopify app built for the distributor-to-trades workflow.",
  openGraph: {
    title: "SupplyGrid — The B2B Operating System for Trade Distributors",
    description:
      "Net terms, AR ledger, tariff surcharges, factory orders, fitment search, quote builder, and catalog PDFs — all in one Shopify app.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
