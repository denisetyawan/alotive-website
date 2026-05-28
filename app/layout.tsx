import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alotive — AI Operational Infrastructure",
  description:
    "Alotive designs and deploys the AI systems modern operations run on — eliminating manual drag and converting capability into measurable ROI.",
  // ⚠️ Replace with your real production domain before launch — this is used to
  // resolve absolute URLs for Open Graph / social-share previews.
  metadataBase: new URL("https://alotive.id"),
  openGraph: {
    title: "Alotive — AI Operational Infrastructure",
    description:
      "AI operational infrastructure for growing businesses. Communication, workflows, intelligence, knowledge, and engineering — built as systems.",
    type: "website",
    siteName: "Alotive",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
