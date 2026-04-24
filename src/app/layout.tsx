import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "نظام أفق للجدولة الذكية | OFOQ Smart Scheduling System",
  description: "منصة رقمية ذكية تعتمد على الذكاء الاصطناعي لتحسين حجز المواعيد الطبية، تقليل وقت الانتظار ومنع التكدس داخل المستشفيات",
  keywords: ["جدولة ذكية", "حجز مواعيد", "ذكاء اصطناعي", "صحة رقمية", "مواعيد طبية", "OFOQ"],
  authors: [{ name: "فريق أفق" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "نظام أفق للجدولة الذكية",
    description: "وداعاً لانتظار المستشفيات… مرحباً بالذكاء",
    type: "website",
    locale: "ar_SA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${tajawal.variable} font-sans antialiased bg-background text-foreground`}
        style={{ fontFamily: "'Tajawal', sans-serif" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
