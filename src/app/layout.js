import { yekan } from "@/core/utils/fonts";
import Header from "@/components/templates/layout/Header";
import Footer from "@/components/templates/layout/Footer";
import GoftinoWidget from "@/components/atoms/GoftinoWidget";

import "./globals.css";

export const metadata = {
  title:
    "برتینا بزرگ‌ترین ارائه دهنده خدمات هاستینگ و دامنه و کلیک گوگل در ایران",
  description:
    "برتینا ارائه دهنده‌ی هاست وردپرس، سرور مجازی، گواهی ssl، تبلیغ در گوگل (Ads)، میزبانی ایمیل ، خرید دامنه (دامین) و هاست ویندوزی و لینوکسی است.",
  icons: {
    icon: "/icons/favicon.ico",
    shortcut: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/icons/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${yekan.className}`}>
        <Header />
        {children}
        <Footer />
        <GoftinoWidget />
      </body>
    </html>
  );
}
