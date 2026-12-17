import "./globals.css";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";

// Bundled so builds never depend on Google Fonts being reachable.
// One family for everything, headings included.
const outfit = localFont({
  src: "../fonts/Outfit.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-outfit",
});

export const metadata = {
  metadataBase: new URL("https://akrynixlabs.com"),
  title: {
    default: "Akrynix Labs",
    template: "%s · Akrynix Labs",
  },
  description:
    "Akrynix Labs is a technology and systems engineering lab designing secure, reliable digital systems across web and cloud, with AI used responsibly.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "logo.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Akrynix Labs",
    description: "A technology and systems engineering lab building secure, reliable systems and responsible AI.",
    type: "website"
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={outfit.variable}
    >
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
