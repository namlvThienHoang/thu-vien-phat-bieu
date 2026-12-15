# 3. Giao diện và hành vi

**Hướng thiết kế** — Tông kem `#FAF7F0`, xanh đậm `#153D35`, đỏ đất `#A74432` và chữ `#292F2C`. Tiêu đề Noto Serif, nội dung Be Vietnam Pro hoặc phông hệ thống hỗ trợ đầy đủ dấu tiếng Việt. Ưu tiên phông có quyền sử dụng, tải cục bộ. Ảnh người Việt trong bối cảnh đời thường, ánh sáng ấm. Khi có mockup đã duyệt, đối chiếu bố cục với ảnh và ghi rõ sai khác.

| Màn hình | Địa chỉ | Trải nghiệm cần đạt |
|---|---|---|
| Trang chủ | `/` | Menu Trang chủ · Bài mẫu · Video. Nút “Chọn dịp phát biểu” cuộn tới ba thẻ dịp. Thẻ nổi bật ban đầu là Đại diện nhà trai · 2 phút. |
| Danh sách | `/bai-phat-bieu` | Thẻ ảnh, tiêu đề, tóm tắt, vai trò, thời lượng. Bên dưới có hướng dẫn nhóm theo dịp. |
| Chuyên mục | `/dip/[occasion]` | Breadcrumb, ảnh, tên và mô tả dịp. Dùng lại danh sách và hiển thị hướng dẫn cùng dịp, độc lập với bộ lọc. |
| Bài mẫu | `/bai-phat-bieu/[slug]` | Banner, vai trò, số phút, mục lục và bốn phần. Nút sao chép ngay cạnh phần lời mẫu. Nút xem video khi có clip hợp lệ. |
| Hướng dẫn | `/huong-dan/[slug]` | Bài hướng dẫn thực hành có các đề mục rõ ràng và liên kết cuối bài tới bài mẫu đã xuất bản. |
| Video | `/video` và `/video?occasion=dam-cuoi` | Bốn lựa chọn gồm Tất cả và ba dịp. Thẻ có poster, tên, dịp, thời lượng và nút phát tại chỗ. |

**Đọc trên điện thoại** — Lưới 3/2/1 cột theo không gian. Thân bài rộng khoảng 65–75 ký tự trên desktop, co theo màn hình, cỡ chữ khởi điểm 18 px, giãn dòng khoảng 1,7. Mục lục bên cạnh trên desktop và ở đầu bài trên mobile. Kiểm menu, cỡ chữ lớn, focus, độ tương phản, neo không bị header che và khả năng chọn văn bản bằng cảm ứng.

**Nổi bật** — Tối đa một bài mẫu đã xuất bản có `featured: true`. Nếu thiếu thì dùng bài mới nhất, nếu không có bài thì ẩn khối. Nhiều bài nổi bật là lỗi dữ liệu.

**Lọc và phân trang** — Ví dụ `/dip/dam-cuoi?role=dai-dien-nha-trai&duration=short`.

- Form GET có nút Áp dụng. Vai trò lấy từ toàn bộ bài công khai trong phạm vi đang xem trước khi lọc. `short` là 1–2 phút, `medium` là 3–5 phút, `long` là từ 6 phút. Áp dụng đồng thời hai điều kiện. Bỏ tham số khi chọn Tất cả.
- Sắp xếp `publishedAt` giảm dần, slug tăng dần khi cùng ngày. Chia 12 bài/trang sau khi lọc. Phân trang giữ điều kiện, đổi lọc bỏ `page`. URL là nguồn trạng thái khi tải lại, mở tab mới và Quay lại.
- Bỏ giá trị lạ hoặc tham số lọc bị lặp, trang sai về 1, vượt giới hạn về trang cuối. Không có kết quả thì bỏ `page`. Dịp hoặc slug không tồn tại trả 404.
- Chưa có bài trong dịp thì hiện “Chưa có bài mẫu cho dịp này”. Lọc hết kết quả thì hiện “Không tìm thấy bài mẫu phù hợp” và nút “Xóa bộ lọc” về đúng danh sách hiện tại. Vẫn giữ hướng dẫn liên quan.

**Sao chép** — Bốn phần theo thứ tự Lời dẫn, Dàn ý, Lời phát biểu mẫu, Gợi ý cá nhân hóa. Hiển thị nguyên `speechText` với xuống dòng được giữ. Sao chép cùng chuỗi đó. Chỉ báo thành công khi thao tác hoàn tất, thông báo cho trình đọc màn hình. Nếu thiếu quyền hoặc trình duyệt từ chối, hướng dẫn chọn văn bản thủ công ngay cạnh nút.

**Video** — Nút “Xem video” cuộn đến `#video`. Chỉ khi bấm phát mới tải trình phát, không gọi YouTube để lấy poster khi mở trang. Lỗi mạng, quá thời gian hoặc cấm nhúng thì giữ tiêu đề, poster, nút Thử lại và Mở trên YouTube. Khi trống, hiển thị “Chưa có video minh họa” và liên kết về dịp đang chọn hoặc danh sách chung. Đọc và sao chép vẫn hoạt động.

**SEO** — Đặt ngôn ngữ tiếng Việt, tiêu đề và mô tả riêng, một H1, breadcrumb, liên kết thật và ảnh chia sẻ phù hợp. Dùng URL chuẩn cho bài và danh sách gốc. Đề xuất không lập chỉ mục tổ hợp bộ lọc. Giữ liên kết phân trang có thể truy cập. Sitemap chỉ gồm trang gốc, ba dịp và bài công khai, không thêm biến thể query. Chặn lập chỉ mục Preview, dùng tên miền thật khi phát hành. Không dùng noindex để bảo vệ nội dung riêng tư.
