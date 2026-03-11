import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DAPODIK - SMKN 1 Palopo | Layanan Data Pendidikan",
  description: "Layanan Data Pokok Pendidikan (Dapodik) untuk Guru dan Tenaga Kependidikan SMKN 1 Palopo. Input KGB, Profil Dapodik, Rekap Siswa, dan Mutasi Siswa.",
  keywords: ["Dapodik", "SMKN 1 Palopo", "Data Pendidikan", "Guru", "Tendik", "KGB", "Siswa"],
  authors: [{ name: "Zulfitrah Sudir" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "DAPODIK - SMKN 1 Palopo",
    description: "Layanan Data Pokok Pendidikan untuk Guru dan Tendik",
    type: "website",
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
      </body>
    </html>
  );
}
