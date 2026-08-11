import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "/doctor-docs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Doctor Docs",
  description: "A modern care coordination platform for patients and providers.",
  manifest: `${basePath}/manifest.webmanifest`,
  applicationName: "Doctor Docs",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Doctor Docs",
  },
  icons: [
    { rel: "icon", url: `${basePath}/icon-192.png` },
    { rel: "apple-touch-icon", url: `${basePath}/icon-192.png` },
  ],
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#e5e7eb] text-slate-800">
        <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-[#f3f4f6] shadow-[0_0_0_1px_rgba(15,23,42,0.04),0_24px_80px_rgba(15,23,42,0.08)]">
          <ServiceWorkerRegistration />
          {children}
        </div>
      </body>
    </html>
  );
}
