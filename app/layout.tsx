import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcus Muasa | Senior Software Engineer",
  description:
    "Marcus Muasa is a Senior Software Engineer based in Kenya, building reliable fintech, commerce, banking and energy technology.",
  metadataBase: new URL("https://marcusmuasa.dev"),
  openGraph: {
    title: "Marcus Muasa | Senior Software Engineer",
    description: "Building dependable software for real-world impact.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}