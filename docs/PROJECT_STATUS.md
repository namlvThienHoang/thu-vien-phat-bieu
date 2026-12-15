# Trạng thái Thư viện phát biểu

Nam đã duyệt prototype Mốc 1. Mã, tài liệu bàn giao và tám ảnh chụp được ghi nhận trong commit local `Hoàn thành Mốc 1 Thư viện phát biểu` trên nhánh `main`. Xem [cách mở lại bản local](../README.md#chạy-trên-windows).

| Mốc | Trạng thái | Bằng chứng |
|---|---|---|
| 1 | Đã duyệt | Nam duyệt ngày 15/12/2026. [Tám ảnh toàn trang](../README.md#kiểm-luồng-và-xem-ảnh). |
| 2 | Chưa bắt đầu | — |
| 3 | Chưa bắt đầu | — |
| 4 | Chưa bắt đầu | — |
| 5 | Chưa bắt đầu | — |
| 6 | Chưa bắt đầu | — |
| 7 | Chưa bắt đầu | — |

## Nhật ký phiên

Ghi ngày, phạm vi, nhánh và hash nếu có, URL, lệnh kiểm, mã ca, kết quả thực, phần chưa chạy, hạn chế và quyết định của Nam. Tách lịch sử phát hành khỏi báo cáo thử nghiệm.

- 2026-12-15 · Kiểm tra Git tại thư mục dự án. Nhánh `main` chưa có commit. `git status --short --branch` liệt kê `AGENTS.md`, `BAT-DAU.md` và `docs/` là chưa được Git theo dõi. Phiên này chỉ kiểm tra Git và cập nhật tài liệu theo dõi.

- 2026-12-15 · Nam yêu cầu tạo commit đầu tiên trên nhánh `main` cho `AGENTS.md`, `BAT-DAU.md` và `docs/`. Đã kiểm tra phạm vi 10 tệp bằng `git ls-files`.

### 2026-12-15 · Bàn giao Mốc 1

- Xác nhận gốc Git `D:\2026\projects\thu-vien-phat-bieu`, Git 2.54.0.windows.1. Đầu phiên nhánh `main` sạch tại `c5740c4`. Bộ tài liệu đã có đúng chỗ. Mã Next.js được dựng mới ngay tại gốc. Phiên Mốc 1 chưa commit, push hay deploy.
- Node 24.19.0, npm 11.17.0. Đã cài gói và tạo lockfile. Next.js 16.5.1 App Router, TypeScript strict, Tailwind 4.3.5. Có ba dịp, một lời mẫu nội bộ và thư viện Video trống. Phông Noto Serif và Be Vietnam Pro được phục vụ từ máy local.
- Dùng khung đồ họa CSS tỷ lệ 16:9 cho ảnh chính và thẻ, 4:1 cho banner chuyên mục và Video. Chưa có mockup hoặc ảnh đã duyệt trong bộ tài liệu để đối chiếu. Chưa tích hợp MDX, tạo bộ ảnh thật hoặc đưa bài vào danh mục xuất bản.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` đều đạt, mã thoát 0. Lint lượt cuối không có cảnh báo. Đã chạy `npm.cmd start -- --hostname 127.0.0.1 --port 3100`.
- `node scripts/check-prototype.mjs` đạt trên Playwright 1.66.0 và Chrome 158.0.8127.108. Kiểm trên bản build local với bốn viewport. Lượt cuối không ghi nhận lỗi console, lỗi JavaScript hoặc yêu cầu ra ngoài origin. Đã sửa lỗi Quay lại sau khi chọn dịp và vị trí gạch dưới menu desktop.

| Ca trong phạm vi Mốc 1 | Kết quả | Bằng chứng |
|---|---|---|
| U01 | Đạt | Mở bốn màn hình ở 390, 1440, 320 và 768 px, kiểm chiều rộng tài liệu. [Tám ảnh 390 và 1440 px](../README.md#kiểm-luồng-và-xem-ảnh). |
| U03 | Đạt | Chọn từng dịp, Quay lại, mở bài Đại diện nhà trai, dùng breadcrumb và mở Video qua menu. |
| R03 | Đạt | Clipboard có đúng nội dung và dòng trắng sau khi chuẩn hóa CRLF của Windows. Khi từ chối quyền, giao diện hiện hướng dẫn chọn tay. |
| V01 | Đạt | Cả bốn lựa chọn đều hiện trạng thái trống, đường dẫn về đúng phạm vi, không có iframe hay trình phát. |

Chưa chạy trên điện thoại thật, chưa thử phát clip thật hoặc đo thời gian đọc bài. Hai phút là mục tiêu.

### 2026-12-15 · Nam duyệt và chốt Mốc 1

Nam duyệt Mốc 1 và yêu cầu tạo commit local gồm prototype, cấu hình, lockfile, script kiểm tra, README, tám ảnh và hai tệp theo dõi. Kết quả kiểm của prototype nằm trong phần bàn giao ở trên. Mốc 2 đang chờ yêu cầu triển khai riêng.
