# Duyệt mẫu Đại diện nhà trai

Nam đã duyệt lời và ảnh mẫu. [Mở bài trên production local](http://127.0.0.1:3100/bai-phat-bieu/dai-dien-nha-trai) · [Bàn giao Mốc 4](BAN_GIAO.md) · [Tệp MDX](../../content/bai-phat-bieu/dai-dien-nha-trai.mdx)

## Lời phát biểu

Nam đã duyệt lời mẫu ngày 16/12/2026. Bài ở trạng thái `published` trên bản local.

Chỉ tính `speechText` từ lời chào đến hết câu cảm ơn. Tách theo khoảng trắng được 266 tiếng trong 7 đoạn. Với nhịp giả định 135 tiếng/phút kể cả lúc ngắt, thời lượng ước tính là 266 × 60 / 135 ≈ 118 giây. Chưa có kết quả đọc bấm giờ.

## Ảnh AI đã duyệt

![Ảnh AI minh họa bố chú rể cầm micro phát biểu dưới rạp cưới ở làng quê miền Bắc.](../../public/images/dai-dien-nha-trai-ai.webp)

- OpenAI ImageGen tích hợp tạo một ảnh minh họa mới ngày 16/12/2026, theo phạm vi Nam đã cho phép. Dòng ghi nguồn đề xuất là “Ảnh minh họa tạo bằng AI · OpenAI ImageGen”.
- WebP 1280 × 720, dung lượng 61.218 byte (59,8 KiB). Bản duyệt ban đầu dùng khung ngang có cắt nhẹ phần tóc trên cùng và dây micro. [Ảnh chụp trước khi đổi bố cục](390-dai-dien-nha-trai-ai.png).
- Ảnh của Jay jay Redelinghuys dùng làm tham chiếu vị trí người nói và micro. [Ảnh tham chiếu trên Pexels](https://www.pexels.com/photo/man-talking-to-microphone-on-wedding-8063149/) · [Giấy phép Pexels](https://www.pexels.com/license/).

<details>
<summary>Prompt đã dùng</summary>

Create a single new photorealistic editorial photograph, landscape 16:9, for a Vietnamese speech library. In a contemporary rural northern Vietnamese wedding banquet under a cream marquee in a village home courtyard, a fictional Vietnamese father of the groom in his late 50s, dark charcoal suit and light shirt, stands addressing both families with warmth and a natural expression. A few seated adult wedding guests at subtly blurred round tables, subdued red wedding accents, a glimpse of a brick courtyard and village greenery, soft warm daylight. Use the attached Pexels image only as a composition reference: speaker on the right third, handheld microphone close to his mouth, and quieter space on the left for page copy. Use a new face, clothing, setting and scene. Frame in medium shot with natural proportions, one handheld microphone with a clearly connected handle and natural grip. Very important for the website: the crown of the head, full face and complete microphone must all fall within the central 44 percent of image height so they remain in frame when a 16:9 image is center-cropped to a 4:1 banner. Keep his head near x=72%, around y=40%, and microphone near x=80%, y=55%. Keep generous margin at the right. This is an authentic-looking, understated family occasion. No signage, readable text, logos, watermark, added typography, or studio poses.

</details>

## Hồ sơ ảnh tham chiếu Pexels

![Người đàn ông mặc vest màu be cầm micro phát biểu trước khách dự tiệc cưới.](phat-bieu-tiec-cuoi-8063149.webp)

- Nguồn [Man Talking to Microphone on Wedding](https://www.pexels.com/photo/man-talking-to-microphone-on-wedding-8063149/) của Jay jay Redelinghuys, ảnh số 8063149 trên Pexels. Đối chiếu lại ngày 16/12/2026. Bản WebP 1280 × 720, 52.702 byte, cắt từ bản JPEG 1920 × 1282. Giữ khoảng trống bên trái cho tiêu đề.
- [Giấy phép Pexels](https://www.pexels.com/license/) cho phép dùng miễn phí và chỉnh sửa, không bắt buộc ghi công. Dòng đề xuất “Ảnh © Jay jay Redelinghuys / Pexels · Cắt khung và chuyển WebP”.
- Không bán ảnh nguyên bản, phân phối lại trên kho ảnh hay dùng làm nhãn hiệu. Tránh mô tả gây tổn hại hoặc ngụ ý người trong ảnh bảo chứng cho trang. [Điều khoản Pexels](https://www.pexels.com/terms-of-service/) lưu ý quyền của người xuất hiện trong ảnh. Chưa có văn bản đồng ý riêng của người được chụp. Cần xem lại nếu dùng trong quảng cáo.
- Ảnh thể hiện hành động phát biểu ở tiệc cưới. Nguồn không xác nhận quan hệ của người nói với chú rể hoặc bối cảnh Việt Nam. [Ảnh chụp 390 px trước khi chuyển sang ảnh AI](390-dai-dien-nha-trai.png).

## Xem lại trên local

Chạy `npm.cmd run preview:moc4` để dựng bản sao có ảnh và đủ danh mục. Alt và vị trí gắn ảnh được lưu trong [danh mục ảnh](anh.json).
