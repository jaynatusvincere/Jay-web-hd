import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HD GENERATE JAY - Image Enhancement Tool",
  description: "Tingkatkan kualitas gambar menggunakan teknologi Remini. Cocok untuk membuat gambar blur menjadi lebih tajam dan realistis.",
  keywords: ["HD GENERATE JAY", "AI", "Image Enhancement", "Remini", "HD", "Image Quality", "Blur to Clear"],
  authors: [{ name: "Jay Generator Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "HD GENERATE JAY - Image Enhancement",
    description: "Enhance image quality using AI technology. Perfect for making blurry images sharper and more realistic.",
    url: "https://chat.z.ai",
    siteName: "HD GENERATE JAY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HD GENERATE JAY - Image Enhancement",
    description: "Enhance image quality using AI technology. Perfect for making blurry images sharper and more realistic.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <SonnerToaster />
      </body>
    </html>
  );
}
