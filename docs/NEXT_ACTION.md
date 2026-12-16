# Việc kế tiếp

**Mốc 5 — Đã duyệt cho bản đầu với thư viện video trống.** V01–V03 đạt theo phạm vi thử. **V04 — Chờ clip được phép nhúng.** [Kết quả V01–V04](PROJECT_STATUS.md#2026-12-16--mốc-5--chờ-duyệt) · [Network](moc-5/network.json).

## Mốc 6 · Nghiệm thu production trên máy

Chờ Nam giao triển khai. Dùng commit local Mốc 5 làm ứng viên để dựng checkout sạch đúng hash, cài từ lockfile và kiểm tra theo ma trận B01–B03. Kiểm URL sâu và bộ lọc qua HTTP, metadata, sitemap, ảnh, 404 cho nội dung nháp và dấu vết dữ liệu thử. Đo trang chủ, chuyên mục, bài mẫu và Video. Bàn giao môi trường, lệnh tái lập, kết quả từng ca, URL local, số liệu hiệu năng và các vấn đề còn lại. Lưu bằng chứng ngoài checkout đang đo. [Kế hoạch Mốc 6](PROJECT_PLAN.md#mốc-6--nghiệm-thu-production-trên-máy) · [Ma trận kiểm thử](TEST_PLAN.md).

## Kiểm lại Mốc 5

1. Mở [thư viện chính](http://127.0.0.1:3500/video). Thử Tất cả và ba dịp, rồi theo liên kết về danh sách bài. Bản ghi `ngat-nhip-loi-chao` vẫn là nháp chờ clip.
2. Mở [thư viện thử](http://127.0.0.1:3501/video) và [bài Đại diện nhà trai](http://127.0.0.1:3501/bai-phat-bieu/dai-dien-nha-trai). Bấm Xem video trong mục lục, đối chiếu poster và thời lượng 2:05. Mở Network, lọc `youtube`, tải lại trang rồi bấm Phát. ID thử không đại diện cho clip thật. Khi tự bấm Phát, trình duyệt sẽ gọi YouTube. Chỉ bài kiểm tự động mô phỏng phản hồi.
3. Để kiểm lỗi thủ công, chặn `*youtube.com/iframe_api*` trong DevTools trước khi tải lại trang rồi bấm Phát. Kiểm poster, Thử lại, Mở trên YouTube và sao chép lời mẫu. Bỏ chặn sau khi thử.

## Khởi động lại khi cần

Trong PowerShell ở gốc dự án, chạy bản chính khi cổng 3500 trống.

```powershell
$env:SITE_URL = "http://127.0.0.1:3500"
npm.cmd run build
npm.cmd start -- --hostname 127.0.0.1 --port 3500
```

Ở cửa sổ khác, chạy `npm.cmd run preview:moc5` khi cổng 3501 trống. Lệnh cài gói theo lockfile và sinh hai video thử trong bản sao ở thư mục tạm. Đợi dòng “Dữ liệu thử”. Dùng Ctrl+C để dừng.

Khi bản chính đang chạy, dùng `npm.cmd run test:video` để chạy lại V01–V03 bằng Chrome. Lệnh tạo bản sao riêng trên cổng tự chọn, kiểm cả rút và khôi phục clip. Phép thử sao chép sẽ ghi lời mẫu vào clipboard.

**V04 — Chờ clip được phép nhúng.** Khi Nam cung cấp URL hoặc ID cùng quyền nhúng, đối chiếu đúng bài rồi kiểm clip thật trên máy tính và điện thoại theo [kế hoạch](TEST_PLAN.md).
