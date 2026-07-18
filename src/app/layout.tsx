import type { Metadata } from "next";
import { Geist, IBM_Plex_Sans, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Narco Persona | Clinical Intelligence Platform",
  description: "A cloud-native Clinical Intelligence Platform for the next generation of hospitals. Precision, trust, and complete patient context, powered quietly behind the scenes.",
  keywords: ["Clinical Intelligence", "Healthcare SaaS", "Hospital Software", "Electronic Medical Records", "Clinical Decision Support"],
  authors: [{ name: "Narco Persona" }],
  openGraph: {
    title: "Narco Persona | Clinical Intelligence Platform",
    description: "Quietly powering precision clinical decisions with complete patient context.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} ${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0f1d] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
