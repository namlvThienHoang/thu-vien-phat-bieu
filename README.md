# Thư viện phát biểu

Prototype nội bộ của Mốc 1. Tại [trang chủ local](http://127.0.0.1:3100), chọn **Chọn dịp phát biểu → Đám cưới → Phát biểu đại diện nhà trai**. Trong mục lục, chọn **Lời phát biểu mẫu**, bấm **Sao chép lời mẫu** rồi mở **Video** trên thanh điều hướng.

## Chạy trên Windows

Mở PowerShell tại `D:\2026\projects\thu-vien-phat-bieu`. Môi trường đã kiểm gồm Node 24.19.0, npm 11.17.0, Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3 và Tailwind CSS 4.3.5. Các lệnh sau đã chạy thành công trong thư mục này.

```powershell
npm.cmd install --no-fund --no-audit
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd start -- --hostname 127.0.0.1 --port 3100
```

Khi đã có bản build trong `.next/`, dùng riêng lệnh cuối để mở lại máy chủ trên cổng 3100. Giữ cửa sổ máy chủ mở khi xem. Nhấn Ctrl+C trong cửa sổ đó để dừng.

## Kiểm luồng và xem ảnh

Khi máy chủ đang chạy, mở PowerShell thứ hai trong thư mục dự án. Script dùng Google Chrome cài trên Windows, thử điều hướng, quyền clipboard, Video trống và tràn ngang ở bốn chiều rộng. Mỗi lần chạy sẽ cập nhật tám ảnh PNG toàn trang tại hai chiều rộng bàn giao.

```powershell
node scripts/check-prototype.mjs
```

| Màn hình | 390 × 844 | 1440 × 900 |
|---|---|---|
| Trang chủ | [390 px](docs/moc-1/390-trang-chu.png) | [1440 px](docs/moc-1/1440-trang-chu.png) |
| Chuyên mục Đám cưới | [390 px](docs/moc-1/390-dam-cuoi.png) | [1440 px](docs/moc-1/1440-dam-cuoi.png) |
| Bài Đại diện nhà trai | [390 px](docs/moc-1/390-bai-mau.png) | [1440 px](docs/moc-1/1440-bai-mau.png) |
| Video trống | [390 px](docs/moc-1/390-video.png) | [1440 px](docs/moc-1/1440-video.png) |

## Tệp chính

- `app/` chứa các route App Router, bố cục chung và CSS responsive.
- `components/library.tsx` chứa thẻ bài, khung thay ảnh, breadcrumb và bố cục danh sách. `components/copy-speech.tsx` xử lý clipboard và thông báo khi bị từ chối.
- `lib/prototype.ts` chứa ba dịp và một bài minh họa nội bộ. Hai phút là thời lượng mục tiêu cho bài hoàn chỉnh.
- `package.json`, `package-lock.json` và `tsconfig.json` ghi scripts, phiên bản phụ thuộc và chế độ strict.
- [Trạng thái dự án](docs/PROJECT_STATUS.md) và [việc kế tiếp](docs/NEXT_ACTION.md) ghi kết quả Mốc 1 và điểm chờ duyệt.
