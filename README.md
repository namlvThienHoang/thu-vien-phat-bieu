# Thư viện phát biểu

Thư viện dùng MDX cục bộ. Ba nội dung ban đầu ở trạng thái `draft`. Mở [Biên tập](http://127.0.0.1:3000/bien-tap) trên máy chạy dev để xem bản nháp. Danh sách, bài nổi bật, trang chi tiết công khai và sitemap lấy dữ liệu `published`.

## Xem thử Mốc 3

Từ thư mục dự án, chạy lệnh sau khi cần mở lại bản thử. Lệnh tạo bản sao tạm, cài gói theo lockfile, tạo dữ liệu thử và chạy bản build riêng trên máy. Chờ hai đường dẫn hiện trong PowerShell. Dùng Ctrl+C để dừng.

```powershell
npm.cmd run preview:moc3
```

- Mở [Đám cưới · Đại diện nhà gái · 3–5 phút](http://127.0.0.1:3200/dip/dam-cuoi?role=dai-dien-nha-gai&duration=medium). Có 12 bài ở trang đầu và 1 bài ở [trang sau](http://127.0.0.1:3200/dip/dam-cuoi?role=dai-dien-nha-gai&duration=medium&page=2). Tải lại, mở tab mới và thử nút Quay lại của trình duyệt.
- Ở trang 2, chọn thời lượng 1–2 phút rồi bấm **Áp dụng**. URL bỏ `page`, hiện thông báo không khớp và liên kết **Xóa bộ lọc**. So sánh với [Buổi tiệc](http://127.0.0.1:3200/dip/buoi-tiec), dịp chưa có bài mẫu. Cả hai trang đều có hướng dẫn.
- Mở [Lời chào hai họ trong lễ thành hôn](http://127.0.0.1:3200/bai-phat-bieu/thu-nha-gai-01). Chọn **Lời phát biểu mẫu**, bấm **Sao chép lời mẫu** và dán vào trình soạn thảo. Dữ liệu trong bản thử chỉ dùng để kiểm chức năng, thời lượng là giá trị thử.

Chạy `npm.cmd test` để kiểm bằng Vitest và `npm.cmd run test:e2e` để kiểm bằng Playwright trên Chrome. Lệnh thứ hai tự dựng bản thử trong thư mục tạm với cổng riêng, rồi dừng máy chủ và dọn thư mục. Chạy `npm.cmd run test:content` để kiểm hồi quy D01–D06.

## Chạy trên Windows

Mở PowerShell tại `D:\2026\projects\thu-vien-phat-bieu`. Môi trường đã kiểm gồm Node 24.19.0, npm 11.17.0, Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3 và Tailwind CSS 4.3.5. Các lệnh sau đã chạy thành công trong thư mục này.

```powershell
npm.cmd install --no-fund --no-audit
npm.cmd run content:status
npm.cmd run content:check
npm.cmd run content:generate
npm.cmd run dev -- --port 3000
```

Lệnh dev theo dõi `content/` và `public/images/`. Sau khi lưu tệp, tải lại trang để xem kết quả. Dừng dev bằng Ctrl+C trước khi dựng bản production local. Chạy từng lệnh sau, dừng nếu có lỗi.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd start -- --hostname 127.0.0.1 --port 3100
```

Khi đã có bản build trong `.next/`, dùng riêng lệnh cuối để mở lại máy chủ trên cổng 3100. Giữ cửa sổ máy chủ mở khi xem. Nhấn Ctrl+C trong cửa sổ đó để dừng.

## Tự thử biên tập trên máy

1. Mở [bài nháp Đại diện nhà trai](http://127.0.0.1:3000/bien-tap?xem=bai-phat-bieu/dai-dien-nha-trai). Chọn **Lời phát biểu mẫu** trong mục lục và thử sao chép. Hai phút là mục tiêu của bài hoàn chỉnh.
2. Trong [tệp MDX](content/bai-phat-bieu/dai-dien-nha-trai.mdx), tạm xóa dòng `durationMinutes: 2`. Lưu, tải lại [Biên tập](http://127.0.0.1:3000/bien-tap) để xem tên tệp, trường thiếu và nguồn. Thêm lại dòng đó. Video vẫn báo thiếu ngày, ID và thời lượng cho tới khi có clip.
3. Để thử xuất bản trên máy, đổi `status: draft` thành `status: published` trong bài mẫu. Kiểm ngày đăng có dấu nháy và không ở tương lai. Chạy `npm.cmd run content:check` ở cửa sổ thứ hai. Mở [Trang chủ](http://127.0.0.1:3000) → **Đám cưới** → **Phát biểu đại diện nhà trai**. Xem thêm [sitemap](http://127.0.0.1:3000/sitemap.xml). Đổi trạng thái của [hướng dẫn](content/huong-dan/chuan-bi-phat-bieu-le-cuoi.mdx) tương tự để thử liên kết đến bài.
4. Khi có ảnh được duyệt trong `public/images/`, thêm `cover: {src: /images/ten-anh.webp, alt: Mô tả ảnh}` với tên và mô tả thực. Đổi ảnh hoặc bỏ trường để trở về ảnh mặc định của dịp. Trong lúc chờ ảnh, các tệp dịp dùng khung đồ họa Mốc 1.
5. Đổi lại bài mẫu thành `draft`. Kiểm danh sách, bài nổi bật và liên kết ở hướng dẫn đã ẩn bài. Đưa hướng dẫn về `draft` nếu đã thử. Dừng dev, build rồi start để kiểm [URL bài](http://127.0.0.1:3100/bai-phat-bieu/dai-dien-nha-trai) và [Biên tập](http://127.0.0.1:3100/bien-tap) trả 404. Khởi động dev lại để xem nháp.

## Kiểm luồng và xem ảnh

Mốc 2 dùng Google Chrome và Playwright để kiểm D01–D06. Script tạo bản sao tạm, cài gói từ lockfile, dựng hai lần với dữ liệu thử và dọn bản sao khi kết thúc.

```powershell
npm.cmd run test:content
```

Các ảnh dưới đây ghi nhận prototype Mốc 1 tại commit `61c92b9`. Script `scripts/check-prototype.mjs` dành cho bộ dữ liệu ở commit đó.

| Màn hình | 390 × 844 | 1440 × 900 |
|---|---|---|
| Trang chủ | [390 px](docs/moc-1/390-trang-chu.png) | [1440 px](docs/moc-1/1440-trang-chu.png) |
| Chuyên mục Đám cưới | [390 px](docs/moc-1/390-dam-cuoi.png) | [1440 px](docs/moc-1/1440-dam-cuoi.png) |
| Bài Đại diện nhà trai | [390 px](docs/moc-1/390-bai-mau.png) | [1440 px](docs/moc-1/1440-bai-mau.png) |
| Video trống | [390 px](docs/moc-1/390-video.png) | [1440 px](docs/moc-1/1440-video.png) |

## Tệp chính

- `app/` chứa các route App Router, bố cục chung và CSS responsive.
- `components/library.tsx` chứa thẻ bài, khung thay ảnh, breadcrumb và bố cục danh sách. `components/copy-speech.tsx` xử lý clipboard và thông báo khi bị từ chối.
- `content/site/` lưu hero, banner và ba dịp. Các thư mục còn lại trong `content/` chứa bài mẫu, hướng dẫn, video theo [hợp đồng dữ liệu](docs/DATA_CONTRACT.md).
- `scripts/schema.mjs` kiểm trường và media. `scripts/catalog.mjs` kiểm tham chiếu. `scripts/content.mjs` sinh chỉ mục và danh sách import phía máy chủ trong `generated/`. `scripts/dev.mjs` theo dõi thay đổi. Chỉ sửa nguồn MDX.
- `content:status` liệt kê tệp và chênh lệch từ lần sinh thành công gần nhất. `content:check` báo lỗi xuất bản với mã thoát khác 0. `content:generate` sinh lại chỉ mục công khai. Dev sinh thêm chỉ mục nháp. Build thay chỉ mục dev bằng bản trống rồi dựng lại dữ liệu công khai. Sitemap dùng `SITE_URL` khi có, mặc định là `http://127.0.0.1:3100`.
- `package.json`, `package-lock.json` và `tsconfig.json` ghi scripts, phiên bản phụ thuộc và chế độ strict.
- [Trạng thái dự án](docs/PROJECT_STATUS.md) và [việc kế tiếp](docs/NEXT_ACTION.md) ghi kết quả kiểm và điểm chờ duyệt.
