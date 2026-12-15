# Bắt đầu dự án mới

1. Giải nén gói này ra một thư mục cạnh dự án. Giữ thư mục dự án mới riêng với dự án WordPress cũ.
2. Mở Codex ở thư mục đích. Cho Codex đường dẫn đến thư mục đã giải nén hoặc đính kèm các tệp. Có thể thêm hai mockup đã duyệt.
3. Khi sẵn sàng, gửi prompt bên dưới. Sau khi khởi tạo, dùng các prompt Mốc 2–7 trong docs/PROJECT_PLAN.md. Công việc sau phát hành dùng docs/OPERATIONS.md.

## Prompt bắt đầu

```text
Sử dụng bộ tài liệu Thư viện phát biểu tôi cung cấp. Sao chép AGENTS.md và docs/ vào thư mục đích ở bước phù hợp, giữ nguyên tệp đã có nếu xung đột.
Tôi duyệt triển khai riêng Mốc 1 của Thư viện phát biểu trong thư mục dự án mới đang mở. Đọc tài liệu kế hoạch kèm theo. Kiểm tra đúng đường dẫn, Git, Node và npm. Không dùng lại mã WordPress. Tôi cho phép khởi tạo Git local nếu chưa có, tạo tệp dự án và cài gói cần thiết cho Mốc 1.

Nếu dự án đã chứa bộ tài liệu, bảo toàn chúng. Khi công cụ khởi tạo yêu cầu thư mục trống, dùng thư mục tạm cùng cấp và chỉ chuyển tệp cần thiết, không lồng repository hoặc ghi đè tệp đang có. Nếu dùng một bản kế hoạch tổng hợp, tách tài liệu theo mục 6. Giữ README đúng với lệnh đã chạy.

Dựng Next.js App Router, TypeScript strict, Tailwind và 4 kiểu màn hình theo mục 3. Dùng mockup nếu có, ghi rõ phần chưa đối chiếu. Dùng dữ liệu minh họa có nhãn nội bộ, ảnh đã duyệt hoặc khung đúng tỷ lệ. Làm được luồng chọn dịp, mở bài, sao chép và xem Video trống. Chưa tích hợp MDX, chưa tạo bộ ảnh thật.

Chạy lint, typecheck, build. Kiểm tra bản chạy local tại 390 px và 1440 px, chụp 4 màn hình ở mỗi cỡ. Báo URL và cổng thật, kết quả, các tệp chính, điểm cần tôi duyệt. Cập nhật trạng thái và dừng ở Mốc 1. Chưa commit, push hay deploy.
```
