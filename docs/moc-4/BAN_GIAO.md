# Mốc 4 · Nội dung và hình ảnh

Bản production local ở cổng 3100 có 5 bài mẫu và 3 hướng dẫn đã được Nam duyệt. [Trang chủ](http://127.0.0.1:3100/) · [Danh sách](http://127.0.0.1:3100/bai-phat-bieu) · [Đám cưới](http://127.0.0.1:3100/dip/dam-cuoi) · [Thư viện video](http://127.0.0.1:3100/video) · [Sitemap](http://127.0.0.1:3100/sitemap.xml).

Tám bài có trạng thái `published` trong repo và ngày đăng local 16/12/2026. Ảnh đã duyệt nằm trong `public/images/`, với alt trong frontmatter tương ứng. [Danh mục ảnh](anh.json).

## Nội dung đã duyệt

Tính thời lượng bằng số tiếng tách theo khoảng trắng trong `speechText`, chia cho 135 tiếng/phút với khoảng ngắt đã tính vào nhịp giả định. Năm bài mẫu hiện ghi **ước tính** vì chưa có số đo được cung cấp. Các phút mục tiêu là số nguyên dùng để lọc.

| Nội dung trong bản xem trước | Dịp | Vai trò | Mục tiêu | Ước tính | Phê duyệt |
|---|---|---|---:|---:|---|
| [Người chủ trì mở đầu cuộc họp định kỳ](http://127.0.0.1:3100/bai-phat-bieu/nguoi-chu-tri) | Cuộc họp | `nguoi-chu-tri` | 6 phút | 748 tiếng · 5:32 | Đã duyệt |
| [Chủ tiệc phát biểu tại buổi tiệc tri ân](http://127.0.0.1:3100/bai-phat-bieu/chu-tiec-tri-an) | Buổi tiệc | `chu-tiec` | 3 phút | 380 tiếng · 2:49 | Đã duyệt |
| [Đại diện nhà trai](http://127.0.0.1:3100/bai-phat-bieu/dai-dien-nha-trai) | Đám cưới | `dai-dien-nha-trai` · Nổi bật | 2 phút | 266 tiếng · 1:58 | Đã duyệt |
| [Đại diện nhà gái](http://127.0.0.1:3100/bai-phat-bieu/dai-dien-nha-gai) | Đám cưới | `dai-dien-nha-gai` | 3 phút | 413 tiếng · 3:04 | Đã duyệt |
| [Cô dâu chú rể cảm ơn trong lễ cưới](http://127.0.0.1:3100/bai-phat-bieu/co-dau-chu-re) | Đám cưới | `co-dau-chu-re` | 2 phút | 270 tiếng · 2:00 | Đã duyệt |
| [Cách mở và kết một cuộc họp](http://127.0.0.1:3100/huong-dan/mo-va-ket-cuoc-hop) | Cuộc họp | Hướng dẫn | — | — | Đã duyệt |
| [Cách nâng ly và nói lời cảm ơn](http://127.0.0.1:3100/huong-dan/nang-ly-va-cam-on) | Buổi tiệc | Hướng dẫn | — | — | Đã duyệt |
| [Chuẩn bị lời phát biểu trong lễ cưới](http://127.0.0.1:3100/huong-dan/chuan-bi-phat-bieu-le-cuoi) | Đám cưới | Hướng dẫn | — | — | Đã duyệt |

## Hình ảnh

Nguồn và điều kiện chung áp dụng cho từng dòng. Cả 11 ảnh do công cụ OpenAI ImageGen tích hợp tạo cho dự án theo phạm vi Nam cho phép. Theo điều khoản, giữa OpenAI và người dùng, quyền đối với đầu ra thuộc về người dùng trong phạm vi pháp luật cho phép. Quyền của bên thứ ba vẫn áp dụng. Dòng ghi nguồn “Ảnh minh họa tạo bằng AI · OpenAI ImageGen”. [Điều khoản OpenAI](https://openai.com/policies/terms-of-use/#content).

Ảnh mẫu Đại diện nhà trai dùng bố cục của ảnh Jay jay Redelinghuys được cấp phép trên Pexels. Bốn ảnh cưới mới dùng mẫu AI đã duyệt để tham chiếu ánh sáng và không gian. [Hồ sơ ảnh mẫu](README.md) · [Ảnh gốc tham chiếu](https://www.pexels.com/photo/man-talking-to-microphone-on-wedding-8063149/) · [Giấy phép Pexels](https://www.pexels.com/license/).

| Vị trí | WebP | Alt | Tham chiếu | Duyệt ảnh |
|---|---|---|---|---|
| Ảnh đầu trang | [hero-ai.webp](../../public/images/hero-ai.webp) · 1920 × 1080 | Một phụ nữ Việt cầm micro phát biểu trước người nghe trong hội trường. | Tạo theo mô tả dịp | Đã duyệt |
| Thẻ dịp Cuộc họp | [dip-cuoc-hop-ai.webp](../../public/images/dip-cuoc-hop-ai.webp) · 1280 × 720 | Các đồng nghiệp trao đổi quanh bàn họp có sổ ghi chép. | Tạo theo mô tả dịp | Đã duyệt |
| Thẻ dịp Buổi tiệc | [dip-buoi-tiec-ai.webp](../../public/images/dip-buoi-tiec-ai.webp) · 1280 × 720 | Khách trò chuyện quanh bàn tiệc tri ân dưới ánh đèn ấm. | Tạo theo mô tả dịp | Đã duyệt |
| Thẻ dịp Đám cưới | [dip-dam-cuoi-ai.webp](../../public/images/dip-dam-cuoi-ai.webp) · 1280 × 720 | Người thân hai gia đình chào nhau dưới rạp cưới ở làng quê miền Bắc. | Ảnh AI Đại diện nhà trai đã duyệt, phong cách | Đã duyệt |
| Bài người chủ trì | [nguoi-chu-tri-ai.webp](../../public/images/nguoi-chu-tri-ai.webp) · 1280 × 720 | Người chủ trì mặc sơ mi xanh phát biểu trước đồng nghiệp quanh bàn họp. | Tạo theo mô tả dịp | Đã duyệt |
| Bài chủ tiệc | [chu-tiec-ai.webp](../../public/images/chu-tiec-ai.webp) · 1280 × 720 | Chủ tiệc cầm micro phát biểu bên bàn tiệc tri ân. | Tạo theo mô tả dịp | Đã duyệt |
| Bài đại diện nhà trai | [dai-dien-nha-trai-ai.webp](../../public/images/dai-dien-nha-trai-ai.webp) · 1280 × 720 | Ảnh AI minh họa bố chú rể cầm micro phát biểu dưới rạp cưới ở làng quê miền Bắc. | Pexels 8063149 · Jay jay Redelinghuys, bố cục | Đã duyệt |
| Bài đại diện nhà gái | [dai-dien-nha-gai-ai.webp](../../public/images/dai-dien-nha-gai-ai.webp) · 1280 × 720 | Mẹ cô dâu mặc áo dài đỏ sẫm cầm micro trước khách dự lễ cưới. | Ảnh AI Đại diện nhà trai đã duyệt, phong cách | Đã duyệt |
| Bài cô dâu chú rể | [co-dau-chu-re-ai.webp](../../public/images/co-dau-chu-re-ai.webp) · 1280 × 720 | Cô dâu áo dài trắng cầm micro, chú rể đứng bên cạnh dưới rạp cưới. | Ảnh AI Đại diện nhà trai đã duyệt, phong cách | Đã duyệt |
| Banner Đám cưới | [banner-dam-cuoi-ai.webp](../../public/images/banner-dam-cuoi-ai.webp) · 1920 × 480 | Khách ngồi dùng tiệc dưới rạp cưới dựng trong sân nhà. | Ảnh AI Đại diện nhà trai đã duyệt, phong cách | Đã duyệt |
| Banner Video | [banner-video-ai.webp](../../public/images/banner-video-ai.webp) · 1920 × 480 | Máy quay và micro đặt cạnh nhau trên mặt bàn gỗ. | Tạo theo mô tả dịp | Đã duyệt |

<details>
<summary>Prompt của 10 ảnh mới</summary>

**Ảnh đầu trang**

One distinct photorealistic editorial image for a Vietnamese speech library. A confident Vietnamese woman in her early forties in a deep green blouse speaking warmly into a handheld microphone to a small seated Vietnamese community audience in a bright, understated hall, subject at the right, calm space at the left, warm cream and dark green. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays.

**Thẻ dịp Cuộc họp**

One distinct photorealistic editorial image for a Vietnamese speech library. A small Vietnamese team in a bright, ordinary meeting room, eye-level wide shot of several people gathered around a rectangular table with notebooks. One participant is listening and another indicates a note, no microphone. Oak, soft greens and natural daylight. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays.

**Thẻ dịp Buổi tiệc**

One distinct photorealistic editorial image for a Vietnamese speech library. Vietnamese colleagues take part in a modest evening appreciation dinner, candid scene of a few guests turning toward one another around a table with flowers and clear glasses, soft amber lighting. No microphone, avoid luxury ballroom or wedding decor. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays.

**Thẻ dịp Đám cưới**

One distinct photorealistic editorial image for a Vietnamese speech library. Wide editorial photograph of two Vietnamese families welcoming one another under a village wedding canopy in northern Vietnam, two older relatives exchange a warm greeting, guests at tables in the background, subtle red details, cream draping and a courtyard with brick wall. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays. Use the attached approved sample only as a reference for daylight, rural northern Vietnamese wedding atmosphere, subdued red accents and candid photographic treatment. Depict a new scene and new people.

**Bài người chủ trì**

One distinct photorealistic editorial image for a Vietnamese speech library. A Vietnamese man in a light blue shirt chairing a small routine office meeting, speaking to seated colleagues at a meeting table, one notebook open, no microphone. Natural white daylight and calm professional tone. Medium wide, his full head well away from edges. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays.

**Bài chủ tiệc**

One distinct photorealistic editorial image for a Vietnamese speech library. Vietnamese woman in her forties, host of a modest staff appreciation dinner, standing with a handheld microphone beside a dining table, looking toward seated guests, amber lighting and warm neutral linens. Medium wide and relaxed. Place full head and microphone in the center region with ample margin. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays.

**Bài đại diện nhà gái**

One distinct photorealistic editorial image for a Vietnamese speech library. A Vietnamese mother of the bride in a muted burgundy áo dài speaks into a single handheld microphone at a village wedding under cream canvas in northern Vietnam, relatives seated behind, soft warm daylight. Frame medium wide, full head and microphone in the center region with ample margin. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays. Use the attached approved sample only as a reference for daylight, rural northern Vietnamese wedding atmosphere, subdued red accents and candid photographic treatment. Depict a new scene and new people.

**Bài cô dâu chú rể**

One distinct photorealistic editorial image for a Vietnamese speech library. A Vietnamese bride in ivory áo dài and groom in a dark suit stand side by side thanking seated guests under a cream wedding canopy in a rural northern Vietnamese courtyard. Bride holds a single handheld microphone, groom looks at her. Medium wide with both heads and microphone well inside center region. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays. Use the attached approved sample only as a reference for daylight, rural northern Vietnamese wedding atmosphere, subdued red accents and candid photographic treatment. Depict a new scene and new people.

**Banner Đám cưới**

One distinct photorealistic editorial image for a Vietnamese speech library. Wide distant view across a rural northern Vietnamese wedding courtyard under cream canopy, seated families on right, flowers and soft fabric on the left to support a heading. No main speaker and no microphone. Design for a 4:1 panorama by keeping complete heads and key details inside the central third of the image height. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays. Use the attached approved sample only as a reference for daylight, rural northern Vietnamese wedding atmosphere, subdued red accents and candid photographic treatment. Depict a new scene and new people.

**Banner Video**

One distinct photorealistic editorial image for a Vietnamese speech library. Wide still life of a video camera and a handheld microphone on a small wooden table, both placed together on the right, diffuse cream background and subtle dark green. Empty calm space on left. No humans, no screens with text. Design for a 4:1 panorama and fit both items entirely inside the central third of the image height. Deliver a wide landscape frame. Keep key subjects and hands anatomically natural, documentary lighting, no text, signs, logos, watermarks, or overlays.

</details>

## Kết quả kiểm tra

| Nhóm | Kết quả |
|---|---|
| C01 | Đạt trên nội dung Mốc 4. Đối chiếu 5 bài đúng dịp, vai trò và phút mục tiêu. Đại diện nhà trai là bài nổi bật duy nhất. Ba hướng dẫn dẫn đúng bài, sitemap bản sao có 14 URL. Repo giữ 9 nội dung ở `draft`. |
| C02 | Đạt trên Chrome 158.0.8127.108 ở 390 và 1440 px. Cả 11 ảnh tải được, đúng tỷ lệ, tên và alt. Đầu của các nhân vật phát biểu và phần micro cần thấy nằm trong khung ở 390 px. |
| D01–D06 | Đạt trên dữ liệu thử biệt lập. Lượt đầu bị ngắt kết nối khi Playwright đọc yêu cầu tải trước. Lượt chạy lại đã xử lý `ECONNRESET` và đợi các yêu cầu đang đọc. Bản sau khi rút bài kiểm 13 URL, 289 phản hồi và 13 tệp JavaScript. |
| U01–U03 | Đạt trên dữ liệu thử ở 320, 390, 768 và 1440 px. Kiểm bố cục, tăng chữ 150%, Tab, Enter, Escape, đi qua ba dịp và quay lại. Kiểm thêm trang chủ, danh sách, ba dịp, bài mẫu và Video trong bản Mốc 4 ở bốn kích thước, không tràn ngang. |
| Kiểm mã và build | `npm.cmd run content:check`, `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test` (17/17) và `npm.cmd run build` đạt. Repo có 9 nháp, 0 công khai và 0 lỗi chặn. Bản sao xem trước kiểm nội dung và build đạt với 8 bài. |
| Production local sau duyệt | Build lại từ repo đạt với 8 bài `published`, 1 video `draft` và 0 lỗi chặn. Chrome ở 390 và 1440 px mở 14 trang, kiểm đúng 11 ảnh và alt. Sitemap có đúng 14 URL ở cổng 3100. Trang biên tập và URL video nháp trả 404. |

## Ảnh chụp từ bản xem trước

| Màn hình | 390 px | 1440 px |
|---|---|---|
| Khung của cả 11 ảnh, theo thứ tự bảng trên | [Xem ảnh](kiem-anh/390-11-anh.webp) | [Xem ảnh](kiem-anh/1440-11-anh.webp) |
| Trang chủ | [Xem ảnh](kiem-anh/390-trang-chu.png) | [Xem ảnh](kiem-anh/1440-trang-chu.png) |
| Danh mục | [Xem ảnh](kiem-anh/390-danh-sach.png) | [Xem ảnh](kiem-anh/1440-danh-sach.png) |
| Đám cưới | [Xem ảnh](kiem-anh/390-dam-cuoi.png) | [Xem ảnh](kiem-anh/1440-dam-cuoi.png) |
| Bài Đại diện nhà trai | [Xem ảnh](kiem-anh/390-bai-mau.png) | [Xem ảnh](kiem-anh/1440-bai-mau.png) |
| Thư viện Video | [Xem ảnh](kiem-anh/390-video.png) | [Xem ảnh](kiem-anh/1440-video.png) |

## Phần còn chờ

Theo xác nhận của Nam, cả năm bài ghi thời lượng ước tính theo số tiếng. Kiểm tra hiển thị dùng trình duyệt mô phỏng, chưa kiểm trên điện thoại thật. Bản Video vẫn trống vì clip có sẵn ở dạng nháp và chưa có ID YouTube, thời lượng cùng ngày đăng.
