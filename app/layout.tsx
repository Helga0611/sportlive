import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SportLive — Tỷ số, lịch thi đấu & tin tức bóng đá",
    template: "%s | SportLive",
  },
  description:
    "SportLive — nền tảng demo theo dõi tỷ số trực tiếp, lịch thi đấu, thống kê và tin tức thể thao. Dữ liệu minh hoạ.",
  keywords: ["bóng đá", "tỷ số trực tiếp", "lịch thi đấu", "tin tức thể thao"],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "SportLive",
    title: "SportLive — Tỷ số, lịch thi đấu & tin tức bóng đá",
    description:
      "Theo dõi tỷ số trực tiếp, lịch thi đấu, thống kê và tin tức thể thao.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="bg-art antialiased">{children}</body>
    </html>
  );
}
