"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AudioLines } from "lucide-react";

const links = [["/", "Trang chủ"], ["/bai-phat-bieu", "Bài mẫu"], ["/video", "Video"]] as const;

export function Header() {
  const path = usePathname();
  return <header className="site-header">
    <div className="shell header-inner">
      <div className="brand-group"><Link href="/" className="brand"><span className="brand-icon"><AudioLines aria-hidden /></span>Thư viện phát biểu</Link><span className="prototype-label">Bản nội bộ</span></div>
      <nav aria-label="Điều hướng chính">{links.map(([href, label]) => {
        const active = path === href || (href === "/bai-phat-bieu" &&
          (path.startsWith("/dip/") || path.startsWith("/huong-dan/") || path.startsWith(href + "/")));
        return <Link key={href} href={href} aria-current={active ? (path === href ? "page" : "location") : undefined}>{label}</Link>;
      })}</nav>
    </div>
  </header>;
}
