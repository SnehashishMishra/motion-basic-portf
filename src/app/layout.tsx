import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { toast, Toaster } from "sonner";

import "./globals.css";

import { ViewTransitions } from "next-view-transitions";

import Navbar from "@/components/navbar";
import Footer from "@/components/navbar/footer";

const inter = Inter({ weight: ["400", "500", "600", "700", "800", "900"] });

export const metadata: Metadata = {
  title: "Portfolio website template for developers",
  description:
    "A perfects portfolio website template that showcases your skills, minimal and smooth microinteractions, perfect for devlopers and designers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        className={` ${inter.className} relative bg-neutral-100 antialiased dark:bg-neutral-700`}
      >
        <body className="flex min-h-full flex-col [--pattern-fg:var(--color-neutral-950)]/5">
          <Toaster position="top-center" />
          <Navbar />
          {children}
          <Footer />
        </body>
      </html>
    </ViewTransitions>
  );
}
