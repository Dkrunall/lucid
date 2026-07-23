import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lucidhospitality.in"),
  title: "Lucid Nightlife & Entertainment | Building Culture. Driving Footfall.",
  description:
    "Lucid Nightlife & Entertainment is a premier hospitality growth agency in Mumbai. We specialize in artist programming, venue positioning, high-octane events, PR campaigns, and digital growth for bars, restaurants, and nightlife destinations.",
  keywords: [
    "Lucid Nightlife",
    "Lucid Entertainment",
    "Lucid Hospitality Mumbai",
    "Nightlife Agency Mumbai",
    "Hospitality Growth Partner",
    "DJ Booking Agency Mumbai",
    "Venue Marketing Mumbai",
    "Event IPs Mumbai",
    "Nitin Babli",
    "Aamer Shaikh",
  ],
  authors: [{ name: "Lucid Nightlife & Entertainment LLP" }],
  creator: "Lucid Nightlife & Entertainment",
  publisher: "Lucid Nightlife & Entertainment",
  icons: {
    icon: [
      { url: "/logo-white.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: ["/logo-white.png"],
    apple: [
      { url: "/logo-white.png" },
    ],
  },
  openGraph: {
    title: "Lucid Nightlife & Entertainment | Building Culture. Driving Footfall.",
    description:
      "Lucid acts as a complete hospitality growth partner for Mumbai's top bars, restaurants, and nightlife venues. Artist programming, experiential IPs, and revenue optimization.",
    url: "https://lucidhospitality.in",
    siteName: "Lucid Nightlife & Entertainment",
    images: [
      {
        url: "/hero-crowd.png",
        width: 1200,
        height: 630,
        alt: "Lucid Nightlife & Entertainment Event",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucid Nightlife & Entertainment | Building Culture. Driving Footfall.",
    description:
      "Lucid acts as a complete hospitality growth partner for Mumbai's top bars, restaurants, and nightlife venues.",
    images: ["/hero-crowd.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/logo-white.png" type="image/png" sizes="any" />
        <link rel="apple-touch-icon" href="/logo-white.png" />
      </head>
      <body className="antialiased bg-[#090A0F] text-[#F3F4F6] font-sans">
        {children}
      </body>
    </html>
  );
}
