# 4. Hợp đồng dữ liệu

### Trường và quy tắc

| Loại | Bắt buộc khi xuất bản | Tùy chọn |
|---|---|---|
| Chung cho ba loại | `title`, `slug`, `status`, `occasion`, `publishedAt` | `updatedAt` |
| Bài mẫu | `summary`, `role`, `durationMinutes`, `outline[]`, `speechText`, `tips[]`, thân MDX là lời dẫn | `featured` mặc định false, `cover`, `videoSlug` |
| Hướng dẫn | `summary`, thân MDX có nội dung | `cover`, `relatedSpeechSlugs[]` |
| Video | `youtubeId` và `durationSeconds` | `description`, `poster`, thân MDX là bản chép lời |
| Giao diện | `content/site/home.mdx` có hero, `content/site/video.mdx` có banner, tệp từng dịp có mã, tên, mô tả, ảnh mặc định | Banner riêng theo dịp |

- Dùng `cuoc-hop`, `buoi-tiec`, `dam-cuoi` làm khóa dịp chung. Vai trò lưu mã ổn định và tra nhãn từ một danh mục. Kiểm tra vai trò hợp lệ theo dịp.
- Slug viết thường không dấu, phân cách bằng dấu gạch ngang, khớp tên tệp và duy nhất trong từng loại. Khi đổi đường dẫn đã phát hành, bổ sung chuyển hướng và cập nhật tham chiếu.
- Ngày là chuỗi `YYYY-MM-DD` có dấu nháy, kiểm lịch thực theo giờ Việt Nam. Bản đầu chưa hẹn giờ, yêu cầu giữ bài ngày tương lai ở nháp. Khi sửa, giữ ngày đăng cũ và cập nhật `updatedAt`.
- Số phút và số giây là số nguyên dương thực sự. Cấm chuỗi số, giá trị rỗng, âm và thập phân. Dàn ý và gợi ý có ít nhất một dòng hữu ích mỗi phần.
- Ảnh dùng đối tượng `{src, alt}`. Đường dẫn nội bộ bắt đầu bằng `/images/`, kiểm tra từng thành phần đúng hoa/thường cả trên Windows. Nếu bỏ trường ảnh thì dùng ảnh mặc định của dịp. Nếu đã khai báo nhưng sai tệp thì chặn xuất bản. Chỉ cho phép alt trống với ảnh trang trí.
- `videoSlug` trỏ tới một bản ghi video, có thể dùng ở nhiều bài cùng dịp. Video độc lập vẫn xuất hiện trong thư viện. Kiểm tra cấu trúc ID, việc phát được phải thử riêng. Không lặp ID trong bài mẫu.
- Mọi tham chiếu tới bản ghi đã xóa hoặc gõ sai đều làm kiểm tra xuất bản thất bại. Nếu bản ghi còn tồn tại nhưng ở nháp, cảnh báo và ẩn liên kết trên toàn site. Xóa bản ghi thì sửa tham chiếu trong cùng thay đổi.
- `draft` cho phép thiếu nội dung. Tối thiểu có slug và trạng thái để nhận dạng. Tệp thiếu trạng thái hoặc YAML hỏng phải bị cách ly, hiện tên tệp và lỗi. Không âm thầm làm biến mất bài đang công khai. Đối chiếu danh sách URL trước và sau khi sửa, phân biệt việc rút bài có chủ đích với mất dữ liệu do lỗi.

### Ví dụ có thể dùng để tạo nháp

`content/bai-phat-bieu/dai-dien-nha-trai.mdx`

```mdx
---
title: Lời phát biểu đại diện nhà trai trong lễ cưới
slug: dai-dien-nha-trai
status: draft
occasion: dam-cuoi
role: dai-dien-nha-trai
durationMinutes: 2
summary: Lời cảm ơn hai họ và lời chúc dành cho đôi trẻ.
featured: true
outline:
  - Chào quan viên hai họ và khách mời
  - Cảm ơn gia đình nhà gái
  - Chúc phúc cho hai con
speechText: |-
  Kính thưa các cụ, các ông, các bà và toàn thể quan viên hai họ!

  Hôm nay, thay mặt gia đình nhà trai, tôi xin cảm ơn gia đình nhà gái
  đã đón tiếp chúng tôi rất chu đáo.
tips:
  - Thay cách xưng hô theo vai vế của người đại diện.
  - Thêm tên hai con trước lời chúc.
---

Dùng trong phần phát biểu của đại diện nhà trai tại lễ cưới.
```

Đây là một đoạn minh họa. Hoàn chỉnh lời mẫu, kiểm thời lượng, thêm ngày và gắn ảnh trước khi duyệt xuất bản. Không sao chép lại phần lời mẫu vào thân MDX.

`content/huong-dan/chuan-bi-phat-bieu-le-cuoi.mdx`

```mdx
---
title: Cách chuẩn bị lời phát biểu trong lễ cưới
slug: chuan-bi-phat-bieu-le-cuoi
status: draft
occasion: dam-cuoi
summary: Chọn lời chào, sắp xếp ý và tập nói trước buổi lễ.
relatedSpeechSlugs:
  - dai-dien-nha-trai
---

## Chọn cách xưng hô

Hãy hỏi người dẫn chương trình xem ai phát biểu ngay trước bạn.
```

`content/video/dai-dien-nha-trai-minh-hoa.mdx`

```mdx
---
title: Cách ngắt nhịp khi chào hai họ
slug: dai-dien-nha-trai-minh-hoa
status: draft
occasion: dam-cuoi
description: Minh họa khoảng nghỉ sau lời chào.
---
```

Khi nhận clip, thêm ID, thời lượng giây, ngày, poster nếu có và trạng thái xuất bản. Đặt `videoSlug: dai-dien-nha-trai-minh-hoa` trong bài liên quan. Kiểm tra hai nơi sau khi build lại.
