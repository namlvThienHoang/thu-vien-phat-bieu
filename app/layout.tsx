import type { Metadata } from "next";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Thư viện phát biểu", template: "%s · Thư viện phát biểu" },
  description: "Chọn dịp, đọc bài phát biểu mẫu và chuẩn bị lời của riêng bạn.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="vi"><body><a className="skip" href="#main">Đến nội dung chính</a><Header />{children}
    <footer><div className="shell flex flex-wrap items-center justify-between gap-3"><strong>Thư viện phát biểu</strong><span>Bản nội bộ · Dữ liệu minh họa</span></div></footer>
  </body></html>;
}
