# 9. Vận hành, phát hành và mở rộng

### Vòng đời một lần cập nhật

1. Bắt đầu từ phiên bản mới nhất đã xác minh. Kiểm thay đổi đang có. Tạo nhánh ngắn theo công việc nếu dùng Git, chẳng hạn `content/loi-cam-on-cha-me`.
2. Codex soạn nháp, kiểm nội dung và trả URL xem local. Nam duyệt lời văn, thời lượng và ảnh. Khi sửa bài cũ, giữ phiên bản đã phát hành hoạt động tới khi bản mới được duyệt.
3. Khi được duyệt, cập nhật ngày và trạng thái. Chạy kiểm tra, xem diff URL thêm, sửa, rút và ảnh liên quan. Chỉ commit đúng tệp thuộc công việc khi được phép.
4. Kiểm bản ứng viên, Preview nếu đã thiết lập, đối chiếu hash. Không đưa nhánh lên hệ thống có tự động triển khai khi chưa biết đích. Nếu thay đổi ứng viên, kiểm lại phiên bản mới.
5. Khi Nam duyệt phát hành riêng, ghi lại URL và deployment ổn định trước đó. Đối chiếu cấu hình Production, biến môi trường, domain, canonical và robots. Phát hành đúng mã đã duyệt, kiểm ngay trang chủ, bài vừa thay đổi, lọc, sao chép, video, ảnh, sitemap và trạng thái nháp. Ghi ngày, mã commit, deployment và kết quả vào nhật ký.
6. Nếu phát hiện lỗi nghiêm trọng, ngừng các đợt phát hành tiếp theo. Khi được phép, khôi phục deployment ổn định đã ghi nhận hoặc tạo commit hoàn tác thay đổi gây lỗi, kiểm lại và triển khai lại. Giữ nguyên lịch sử Git, đồng bộ mã với bản đã khôi phục. Nếu lộ nội dung riêng, kiểm cả ảnh công khai, deployment cũ và quyền truy cập trước khi kết luận đã xử lý.

### Prompt dùng trong công việc thường ngày

**Tiếp tục phiên trước**

```text
Đọc AGENTS.md, PROJECT_STATUS.md và NEXT_ACTION.md. Kiểm tra Git và đối chiếu mã thực tế. Tiếp tục phần đã được giao trong mốc hiện tại, đọc thêm đúng tài liệu cần dùng. Nếu đã đến điểm chờ tôi duyệt, tóm tắt kết quả và URL để tôi kiểm. Không suy đoán ca kiểm chưa chạy.
```

**Viết thêm bài**

```text
Soạn nháp bài [chủ đề] cho [vai trò] trong [dịp], mục tiêu [số phút]. Đọc DATA_CONTRACT và CONTENT_GUIDELINES. Kiểm tra trùng ý với bài đã có. Tạo MDX đúng mẫu, gợi ý thumbnail và liên kết hướng dẫn. Chạy content:status và content:check, báo URL local, thời lượng ước tính và các điểm cần tôi duyệt. Giữ draft.
```

**Sửa bài hoặc thay ảnh**

```text
Cập nhật bài [slug] theo yêu cầu [thay đổi]. Giữ slug, ngày xuất bản đầu và liên kết cũ. Nếu thay ảnh, kiểm quyền sử dụng, tối ưu WebP với tên mới, sửa alt và kiểm crop. Kiểm ảnh cũ còn được dùng ở đâu. Báo diff, URL xem thử và kiểm tra đã chạy. Chưa phát hành.
```

**Thêm video**

```text
Dùng URL YouTube [URL] cho bài [slug]. Kiểm ID, quyền nhúng, tiêu đề, thời lượng và poster nếu có. Tạo hoặc sửa đúng một bản ghi video, dùng videoSlug để liên kết. Kiểm bài và thư viện, network trước cú bấm, trường hợp lỗi và rút clip. Ghi rõ ca nào đã dùng clip thật. Trình bản local để duyệt.
```

**Rà soát bảo trì**

```text
Đối chiếu bản đang chạy với commit đã ghi nhận. Kiểm link hỏng, ảnh thiếu, bài nháp tồn, video lỗi, phụ thuộc cần cập nhật và thay đổi hiệu năng so với lần đo trước. Xếp theo tác động, tách lỗi có bằng chứng khỏi đề xuất. Chưa nâng phiên bản lớn hoặc deploy trong phiên rà soát.
```

**Chuẩn bị phát hành**

```text
Chuẩn bị ứng viên phát hành từ [commit]. Kiểm đúng môi trường, liệt kê URL thêm, thay đổi hoặc bị rút, chạy kiểm thử và build sạch. Báo URL Preview nếu đã được phép triển khai, kết quả đối chiếu hash, deployment ổn định có thể khôi phục và những việc còn thiếu. Dừng trước Production.
```

### Khi nào nên mở rộng

| Dấu hiệu thực tế | Việc ưu tiên | Cách kiểm hiệu quả |
|---|---|---|
| Nhiều người tìm nhưng không biết vai trò | Tìm kiếm tiếng Việt có và không dấu, gợi ý truy vấn | Thử danh sách câu hỏi thật, kiểm các trường hợp không ra bài |
| Viết bài lặp đi lặp lại | Chuẩn hóa quy trình viết thành hướng dẫn tự động cho Codex sau khi có bộ bài được duyệt | So sánh số lỗi dữ liệu và lượt sửa trước khi duyệt |
| Có nhiều video cho cùng một bài | Chuyển `videoSlug` sang danh sách có thứ tự, viết script chuyển dữ liệu | Kiểm số liên kết trước/sau và các URL cũ |
| Xuất hiện nhu cầu học theo chuỗi | Thêm lộ trình học MDX gồm các tham chiếu bài và video | Thử một lộ trình miễn phí, đo xem người học có tìm được bước tiếp |
| Build chậm hoặc repo ảnh quá lớn | Đo thời gian lập chỉ mục, kích thước ảnh và số trang. Tối ưu phần chiếm nhiều nhất | So sánh cùng bộ dữ liệu trước và sau thay đổi |
| Có người biên tập không sử dụng Git | Xem xét biểu mẫu ghi về MDX và quy trình duyệt nhánh | Thử thêm, sửa, xem và rút một bài mà vẫn giữ lịch sử |
| Cần lưu tiến độ, phân quyền hoặc thu phí | Lập kế hoạch riêng cho tài khoản, dữ liệu và giao dịch | Xác nhận nghiệp vụ trước khi lựa chọn backend |

Sau mỗi lô nội dung, kiểm lại đường dẫn, liên kết và dữ liệu. Hằng tháng nên rà soát các clip được phép nhúng, phụ thuộc, hiệu năng, dung lượng Git và chi phí hosting thực tế. Duy trì một bản sao Git riêng tư ngoài máy khi được duyệt. Giữ bản gốc ảnh, video và bằng chứng quyền sử dụng ở nơi sao lưu riêng. Thỉnh thoảng khôi phục thử từ bản sao để chắc chắn có thể dựng lại website.

### Tài liệu kỹ thuật dùng khi triển khai

- [Next.js · MDX và frontmatter](https://nextjs.org/docs/app/guides/mdx) và [tham số trang](https://nextjs.org/docs/app/api-reference/file-conventions/page).
- [YouTube · Sự kiện và xử lý lỗi của trình phát](https://developers.google.com/youtube/iframe_api_reference).
- [Vercel · Môi trường và lần triển khai đầu tiên](https://vercel.com/docs/deployments/environments), [quyền truy cập deployment](https://vercel.com/docs/deployment-protection).

Đối chiếu tài liệu theo phiên bản thực tế khi bắt đầu từng phần. Nhật ký chạy và kết quả nghiệm thu thuộc dự án, không điền sẵn từ bản kế hoạch.
