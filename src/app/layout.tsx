import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pramoth B | Software Engineer & Full-Stack AI Developer",
  description:
    "Portfolio of Pramoth B — Computer Science undergraduate specializing in scalable web applications, RESTful backend architectures, AI integration, and C++ algorithmic problem-solving.",
  keywords: [
    "Pramoth B",
    "Software Engineer",
    "Full-Stack Developer",
    "FastAPI",
    "Next.js",
    "React",
    "Python",
    "C++ DSA",
    "AI Integration",
    "Backend Architecture",
  ],
  authors: [{ name: "Pramoth B" }],
  openGraph: {
    title: "Pramoth B | Software Engineer & Full-Stack AI Developer",
    description:
      "Full-Stack Software Engineering, Scalable Backend Systems, AI Integration, and Algorithmic Problem-Solving.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0B0F19] font-sans text-slate-100 antialiased selection:bg-[#3B82F6]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
