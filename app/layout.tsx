import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lawnlink Civil Laboratories (Pvt) Ltd | Engineering Testing Zimbabwe",
  description:
    "Professional civil engineering testing and laboratory services in Zimbabwe. Specialising in soils testing, site investigation, aggregate analysis, and concrete testing. Based in Harare.",
  keywords: [
    "civil laboratory Zimbabwe",
    "geotechnical testing Harare",
    "concrete cube testing",
    "DCP testing Zimbabwe",
    "field density testing",
    "site investigation",
    "aggregate testing",
    "Lawnlink Civil Laboratories",
  ],
  authors: [{ name: "Lawnlink Civil Laboratories (Pvt) Ltd" }],
  openGraph: {
    title: "Lawnlink Civil Laboratories (Pvt) Ltd",
    description: "Accurate. Reliable. Certified Testing Solutions in Zimbabwe.",
    type: "website",
    locale: "en_ZW",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-charcoal-900 text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
