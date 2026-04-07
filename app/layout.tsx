import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GrowPath - AI Indoor Growing Advisor",
  description:
    "AI-powered advisor for VPD, nutrients, lighting, and plant problem diagnosis for indoor growers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
