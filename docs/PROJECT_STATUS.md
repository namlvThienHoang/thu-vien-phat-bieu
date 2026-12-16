# Trạng thái Thư viện phát biểu

**Mốc 5 — Đã duyệt cho bản đầu với thư viện video trống.** V01–V03 đạt theo phạm vi thử. **V04 — Chờ clip được phép nhúng.** [Bằng chứng Network](moc-5/network.json).

| Mốc | Trạng thái | Bằng chứng |
|---|---|---|
| 1 | Đã duyệt | Nam duyệt ngày 15/12/2026. [Tám ảnh toàn trang](../README.md#kiểm-luồng-và-xem-ảnh). |
| 2 | Đã duyệt | Nam duyệt ngày 15/12/2026. D01–D06 đã đạt. [Cách tự thử](../README.md#tự-thử-biên-tập-trên-máy). |
| 3 | Đã duyệt | Nam duyệt ngày 15/12/2026. F01–F06, R01–R03, U01–U03 và hồi quy D01–D06 đã đạt. |
| 4 | Đã duyệt | Nam duyệt ngày 16/12/2026. [Bàn giao 8 bài và 11 ảnh](moc-4/BAN_GIAO.md). |
| 5 | Đã duyệt | Nam duyệt ngày 16/12/2026 cho bản đầu với thư viện trống. [Cách chạy lại](NEXT_ACTION.md) · [Bằng chứng Network](moc-5/network.json). |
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

### 2026-12-15 · Mốc 2 · MDX và luồng biên tập

- Thư mục `D:\2026\projects\thu-vien-phat-bieu` sạch đầu phiên tại `61c92b9fa392d89a4b98e009ff8e62a746d44c30`. Nam yêu cầu giữ thay đổi trong thư mục làm việc để duyệt. Node 24.19.0, npm 11.17.0, Next.js và @next/mdx 16.5.1, Zod 4.6.7.
- Đã chuyển bố cục, danh sách và trang đọc sang MDX. Chỉ mục công khai chỉ dùng published. Dev có danh sách chẩn đoán và xem nháp riêng. Dữ liệu đã kiểm được ghi nguyên tử theo tệp trong `generated/`, có danh sách import tường minh. Khi build, xóa các bản chụp cũ và làm trống chỉ mục dev. Next dev được cấu hình để tránh ghi thêm hướng dẫn vào AGENTS.md.
- Mốc 1 có một bài minh họa trong mã. Sau chuyển đổi có ba nháp và 0 bài xuất bản. Bài `dai-dien-nha-trai` và hướng dẫn `chuan-bi-phat-bieu-le-cuoi` xem được trên dev. Hướng dẫn cảnh báo ẩn liên kết tới nháp. `content/video/ngat-nhip-loi-chao.mdx` thiếu `publishedAt`, `youtubeId`, `durationSeconds`. Chưa có clip thật hoặc ảnh được duyệt. Thời lượng 2 phút là mục tiêu.
- Đã chạy `npm.cmd run content:status`, `npm.cmd run content:check`, `npm.cmd run content:generate`, `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` và `npm.cmd run test:content` thành công. Lần kiểm trình duyệt đầu bị gián đoạn khi Chrome giải phóng phản hồi. Script đã chuyển sang thu trước khi chuyển trang và chạy lại toàn bộ nhóm thành công.
- `npm.cmd run dev -- --port 3000` và `npm.cmd start -- --hostname 127.0.0.1 --port 3100`. Kiểm thực tế dev trả 200 cho danh sách, xem nháp và 404 khi Host ngoài localhost. Trên production, /bien-tap và đường dẫn ba nháp trả 404. Sitemap có sáu URL gồm trang chủ, danh sách, Video và ba dịp. Kiểm thêm xem nháp, mục lục và clipboard trên Chrome ở 390 và 1440 px. Chưa kiểm trên điện thoại thật.

#### Kết quả [bộ thử biệt lập](../tests/content.mjs)

Playwright 1.66.0, Chrome 158.0.8127.108 trên Windows. Script dùng thư mục tạm, cài từ lockfile, tạo dữ liệu riêng và dựng hai bản liên tiếp. Bản thử có nhật ký lệnh và kết quả trên stdout khi chạy lại.

| Ca | Kết quả | Bằng chứng |
|---|---|---|
| D01 | Đạt | Dev nhận thêm, đổi tên, sửa và xóa tệp. Hiện lỗi theo tệp cho thiếu summary, status, YAML hỏng và thẻ MDX chưa đóng. Nháp lỗi còn trong cả hai lần build, bài hợp lệ vẫn đọc được. |
| D02 | Đạt | Chặn trùng slug, sai tên, ký tự sai, ngày 30/02, ngày tương lai hoặc thiếu dấu nháy, sai vai trò và số phút 0, -1, 2.5, "2". |
| D03 | Đạt | Chặn sai hoa/thường cả thư mục và tệp, đường dẫn thiếu hoặc ra ngoài. Thử thay cover và bỏ cover, nhận đúng /images/Dip/Cuoi.webp cùng alt “Hai gia đình” của dữ liệu thử. |
| D04 | Đạt | Chặn hai bài nổi bật, đích liên kết thiếu, ID thiếu hoặc sai, số giây sai. Sau sửa kiểm lại đạt. Khi video về nháp, có cảnh báo và ẩn liên kết. |
| D05 | Đạt | Sau dev → build → start, quét 13 URL và 295 phản hồi Chrome, HTML, RSC, head, 13 tệp JS công khai và sitemap. Chuỗi nhận diện sinh riêng cho lần thử không xuất hiện. URL bài rút về nháp, nháp lỗi, /bien-tap và URL xem nháp trả 404. |
| D06 | Đạt | Ban đầu có bai-thu và hướng dẫn doc-thu. Xuất bản rieng-tu làm bài nổi bật, build có 2 bài mẫu và 1 hướng dẫn. Rút về nháp, khởi động lại dev và build còn bai-thu cùng doc-thu. Đối chiếu trang chủ, chuyên mục, danh sách, vai trò, chi tiết, liên kết và sitemap. |

### 2026-12-15 · Nam duyệt và chốt Mốc 2

- `npm.cmd run content:status` và `npm.cmd run content:check` xác nhận bài `dai-dien-nha-trai`, hướng dẫn `chuan-bi-phat-bieu-le-cuoi` và video `ngat-nhip-loi-chao` đều ở trạng thái `draft`. Có 0 nội dung công khai và 0 lỗi chặn. Video nháp vẫn thiếu ngày, ID và thời lượng.
- Đã rà soát phạm vi commit. Commit lưu mã kiểm thử D01–D06 để chạy lại. Dữ liệu do bài kiểm sinh trong thư mục tạm, bản build và chỉ mục sinh tự động nằm ngoài commit.

### 2026-12-15 · Mốc 3 · Đọc, lọc và chia sẻ

Đầu phiên thư mục làm việc sạch tại `bbd65508adb7258146c551a365b20a57576430b4`. Nam yêu cầu giữ thay đổi trong thư mục làm việc. Đã thêm bộ lọc GET trên danh sách và chuyên mục, chuẩn hóa URL, phân trang, nhóm hướng dẫn, liên kết đọc, metadata, canonical và sitemap. Chỉ mục dùng thứ tự ngày đăng giảm dần và slug tăng dần khi trùng ngày.

Đã chạy trên Windows với Node 24.19.0, npm 11.17.0, Vitest 4.1.12, Playwright 1.66.0 và Chrome 158.0.8127.108. `npm.cmd run preview:moc3` chạy ở cổng 3200. `npm.cmd run test:e2e` đã tự dựng bản thử thứ hai trên cổng 58994 và dọn sau kiểm. Cả hai dùng dữ liệu trong thư mục tạm gồm 15 bài mẫu, 2 hướng dẫn và 1 nháp.

| Nhóm | Kết quả | Bằng chứng |
|---|---|---|
| F01–F03 | Đạt | 2 phút thuộc short, 3 và 5 thuộc medium, 6 thuộc long. Lọc đồng thời theo dịp, vai trò và thời lượng. Với Đại diện nhà gái 3–5 phút, trang 1 có thu-nha-gai-01 đến 12 và trang 2 có 13. Có ngày trùng, đủ 13 slug khác nhau. |
| F04–F06 | Đạt | Giữ bộ lọc khi đổi trang, tải lại, mở tab mới và Quay lại. Đổi lọc ở trang 2 bỏ page. Kiểm page=0, 999, page lặp, giá trị và khóa lạ, thứ tự tham số, xóa lọc, dịp trống và lọc hết kết quả. Hướng dẫn vẫn hiện. |
| R01–R03 | Đạt | Ưu tiên bài nổi bật, dùng bài đầu chỉ mục khi thiếu và ẩn khối khi rỗng. Kiểm 4 neo mục lục, hướng dẫn và liên kết công khai. So clipboard với speechText gốc sau chuẩn hóa CRLF, giữ tiếng Việt và dòng trắng. Khi từ chối quyền, hiện chỉ dẫn và chọn được nguyên lời. |
| U01–U03 | Đạt | Chrome mô phỏng 320/390/768/1440 px trên trang chủ, chuyên mục, chi tiết và Video. Kiểm lưới 1/2/3 cột, tràn ngang, chữ 150% ở trang đọc, Tab, Enter, Escape trong danh sách chọn, ba dịp, breadcrumb và Quay lại. Rà thêm ảnh 390 và 1440 px. |
| D01–D06 | Đạt | Hai chuỗi dev → build → start với dữ liệu riêng. Sau khi rút bài, kiểm 13 URL, 291 phản hồi và 13 tệp JS. Nháp và trang biên tập trả 404, bài hợp lệ vẫn đọc được. |
| Metadata và sitemap | Đạt | Kiểm canonical trỏ về URL gốc, Open Graph, mô tả, noindex, 404 và 23 URL sitemap của bản thử. Bản chính có 6 URL, không có tổ hợp lọc. |

- [Vitest](../tests/listing.test.mjs) chạy bằng `npm.cmd test` đạt 17/17. [Playwright](../tests/reading.mjs) chạy qua `npm.cmd run test:e2e` và [hồi quy](../tests/content.mjs) qua `npm.cmd run test:content` đều đạt. Đã kiểm lại bản xem trước cổng 3200 bằng cùng kịch bản Playwright.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`, `npm.cmd run content:status` và `npm.cmd run content:check` đều đạt. Ba tệp nội dung của dự án vẫn là draft, 0 công khai và 0 lỗi chặn. Đối chiếu Git cho thấy `content/` khớp Mốc 2. Đã quét 13 tệp trong `.next/static`, 257 tệp trong `.next/server` và 3 tệp trong `generated/` của bản chính, không tìm thấy slug thử hay đường dẫn bộ dữ liệu thử.
- Đã kiểm đủ các ca F, R, U và D theo phạm vi Mốc 3. Chưa thử trên điện thoại thật. Khung đồ họa tiếp tục dùng trong lúc chờ ảnh được duyệt. Chưa đối chiếu ảnh chia sẻ thật hoặc clip thật.

### 2026-12-15 · Nam duyệt và chốt Mốc 3

- `npm.cmd run content:status` và `npm.cmd run content:check` xác nhận bài Đại diện nhà trai, hướng dẫn chuẩn bị phát biểu lễ cưới và video Ngắt nhịp trong lời chào hai gia đình đều ở trạng thái `draft`. Có 0 nội dung công khai và 0 lỗi chặn. `npm.cmd test` chạy lại đạt 17/17.
- Đã rà soát phạm vi commit. Các tệp dưới `content/` khớp Mốc 2. Commit ghi mã tạo dữ liệu thử trong `tests/` để chạy lại. Tệp MDX thử được sinh trong bản sao tạm, cùng bản build và chỉ mục tự động nằm ngoài commit. Mốc 4 đang chờ Nam giao triển khai.

### 2026-12-15 · Mốc 4 · Duyệt bài và ảnh đầu tiên

- Đầu phiên `main` sạch tại `1cc795d`. Giữ slug `dai-dien-nha-trai`, vai trò, ngày, cờ nổi bật và trạng thái `draft`. Dùng lời của bố chú rể, tách phần tập đọc và thay tên ra khỏi `speechText`. Ước tính 1 phút 58 giây cho 266 tiếng ở nhịp 135 tiếng/phút kể cả ngắt nghỉ. Chưa đọc bấm giờ.
- [Ảnh Jay jay Redelinghuys / Pexels](moc-4/README.md) có giấy phép sử dụng và chỉnh sửa. Chưa xác nhận bối cảnh Việt Nam hay người cầm micro là bố chú rể. Ảnh WebP 1280 × 720 chờ duyệt nằm trong tài liệu. Chỉ bản sao dev biệt lập có ảnh trong `public/images/` và `cover` kèm alt trong MDX. Không tạo ảnh AI.
- Đã chạy `npm.cmd run content:status` và `npm.cmd run content:check` trong dự án. Cả ba nội dung đều là nháp, 0 công khai, 0 lỗi chặn. Hướng dẫn ẩn liên kết tới bài nháp. Video nháp vẫn thiếu `publishedAt`, `youtubeId` và `durationSeconds`.
- Trong bản sao tạm, đã chạy `npm.cmd ci --offline --no-fund --no-audit`, `npm.cmd run content:check` đạt và `npm.cmd run dev -- --port 3000`. Playwright trên Chrome 158.0.8127.108 mô phỏng 390 × 844 px mở từ [danh sách biên tập](http://127.0.0.1:3000/bien-tap). Đã kiểm alt, không tràn ngang, xem ảnh chụp với mặt và micro trong khung 354 × 88,5 px. Clipboard khớp 7 đoạn trong `speechText` sau chuẩn hóa CRLF, không kèm chỉ dẫn.
- Chưa kiểm trên điện thoại thật. Chưa chạy nhóm C, D, U và build của toàn Mốc 4. Dừng để Nam duyệt mẫu, chưa thay đổi các bài còn lại, chưa commit, push hoặc deploy.

### 2026-12-16 · Kiểm lại bản duyệt mẫu

- Nhánh `main` tại `1cc795d` còn các thay đổi của phiên mẫu. Giữ nguyên lời nói và slug. So sánh hai tệp MDX cho thấy bản xem trước chỉ thêm `cover` với đường dẫn và alt. SHA-256 của WebP trong bản xem trước khớp tệp trong `docs/moc-4/`. Đã đối chiếu lại tác giả và [điều kiện sử dụng ảnh](moc-4/README.md).
- `npm.cmd run content:status` và `npm.cmd run content:check` xác nhận 3 nháp, 0 công khai và 0 lỗi chặn. Bản sao có ảnh cũng đạt `content:check`. Đã mở lại bằng `npm.cmd run dev -- --port 3000`. URL nháp qua `/bien-tap` trả 200, URL công khai của bài trả 404.
- Playwright với Chrome 158 mô phỏng 390 × 844 px. Đã chụp lại [toàn trang](moc-4/390-dai-dien-nha-trai.png) và kiểm tra mặt cùng micro nằm trọn khung. Sao chép khớp 7 đoạn, 266 tiếng. Lần thử từ chối đầu tiên quá hạn khi đổi quyền trong cùng ngữ cảnh. Sau khi xóa quyền đã cấp trong phiên thử và xác nhận `clipboard-write` là `denied`, hướng dẫn chọn tay hiện đúng, văn bản chọn được khớp `speechText`.
- Vẫn chờ Nam duyệt bài và ảnh mẫu. Thời lượng là ước tính, chưa đọc bấm giờ hoặc kiểm trên điện thoại thật. Chưa chạy C, D, U và build cho toàn Mốc 4.

### 2026-12-16 · Nam duyệt lời mẫu và cho phép tạo một ảnh AI

- Nam duyệt lời Đại diện nhà trai. Bài vẫn là `draft` trên nhánh `main` tại `1cc795d`. Lời đã duyệt khớp giữa tệp MDX và trang xem trước.
- Tạo một ảnh bằng OpenAI ImageGen tích hợp, minh họa bố chú rể phát biểu dưới rạp cưới thôn quê miền Bắc. Ảnh Pexels của Jay jay Redelinghuys được dùng làm tham chiếu vị trí người nói và micro. Bản WebP 1280 × 720 có dung lượng 61.218 byte. Hồ sơ ghi nguồn, prompt và alt. [Hồ sơ ảnh](moc-4/README.md).
- Bản xem trước biệt lập ở cổng 3000 dùng WebP và alt mới. `npm.cmd run content:check` đạt trong repo và bản sao với 3 nháp, 0 công khai, 0 lỗi chặn. Playwright với Chrome 158.0.8127.108 xác nhận trang biên tập mở bài qua cổng 3000, alt đúng, không tràn ngang ở 390 px và URL công khai trả 404.
- Trong khung 354 × 88,5 px, khuôn mặt và thân micro hiện rõ. Mép ảnh cắt nhẹ phần tóc trên cùng và dây micro. Kiểm trên trình duyệt mô phỏng. [Ảnh chụp toàn trang ở 390 px](moc-4/390-dai-dien-nha-trai-ai.png).

### 2026-12-16 · Bàn giao đủ danh mục Mốc 4

- Nam duyệt ảnh AI mẫu và cho phép tạo 10 ảnh còn lại. Tệp nguồn giữ 5 bài mẫu, 3 hướng dẫn và 1 video ở `draft`. Lời và ảnh Đại diện nhà trai đã duyệt. Khung ảnh bài mẫu dùng tỷ lệ 16:9 để giữ vùng đầu và micro. Ảnh chính gồm 1 ảnh đầu trang, 3 ảnh dịp, 5 ảnh bài mẫu và 2 banner, tổng 1.078.236 byte. Nguồn và quyền sử dụng áp dụng cho từng ảnh được ghi trong [bảng đối chiếu](moc-4/BAN_GIAO.md).
- `npm.cmd run preview:moc4` cài gói, kiểm nội dung và build bản sao tạm. Chỉ bản sao có 8 mục `published`, 11 WebP kèm alt trong `public/images/` và máy chủ cổng 3300 trên loopback. Video nháp chưa có clip. Lần dựng đầu phát hiện mất dấu nháy của ngày. Sau khi giữ kiểu dữ liệu của frontmatter qua `parseDocument`, bản sao kiểm nội dung và build đạt.
- `npm.cmd run test:content` đạt D01–D06 ở lượt chạy lại. Lượt đầu bị ngắt kết nối prefetch trong Playwright. `npm.cmd run test:e2e` đạt U01–U03 cùng các ca lọc và đọc trên dữ liệu thử. `npm.cmd run content:check`, `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test` (17/17) và `npm.cmd run build` đạt ở repo.
- C01 và C02 đạt trên bản Mốc 4 ở cổng 3300. Đã kiểm số bài, dịp, vai trò, bài nổi bật, liên kết hướng dẫn, 14 URL sitemap và alt của cả 11 ảnh. Đối chiếu khung ảnh ở 390 và 1440 px, kiểm thêm không tràn ngang ở 320 và 768 px. [11 khung ảnh ở 390 px](moc-4/kiem-anh/390-11-anh.webp) · [10 ảnh chụp màn hình](moc-4/BAN_GIAO.md#ảnh-chụp-từ-bản-xem-trước).
- Toàn bộ thời lượng là ước tính. Còn chờ đọc bấm giờ, kiểm trên điện thoại thật và Nam duyệt phần mới. Các thay đổi nằm trong thư mục làm việc để duyệt trước khi commit.

### 2026-12-16 · Nam duyệt và chốt Mốc 4

- Nam duyệt 3 hướng dẫn, 5 bài mẫu và 11 ảnh. Tám bài chuyển sang `published` ngày 16/12/2026 trên bản local. Năm lời mẫu giữ nguyên `speechText` và có nhãn “Thời lượng ước tính” trong lời dẫn theo xác nhận của Nam. Video `ngat-nhip-loi-chao` vẫn ở `draft`.
- Đã đưa đúng 11 WebP vào `public/images/` cùng đường dẫn và alt trong frontmatter. [Bảng đối chiếu và nguồn ảnh](moc-4/BAN_GIAO.md).
- `npm.cmd run content:check`, `npm.cmd run lint`, `npm.cmd run typecheck` và `npm.cmd run build` đạt. Chạy `npm.cmd start -- --hostname 127.0.0.1 --port 3100` với `SITE_URL=http://127.0.0.1:3100`. Playwright trên Chrome 158.0.8127.108 ở 390 và 1440 px xác nhận 14 trang trả 200, gồm 8 bài đã duyệt, 11 ảnh hiển thị đúng alt và tên. Đối chiếu đủ 14 URL sitemap đúng host. Thư viện video trống, `/bien-tap` và đường dẫn video nháp trả 404. [Production local](http://127.0.0.1:3100/bai-phat-bieu) · [Sitemap local](http://127.0.0.1:3100/sitemap.xml).
- Phạm vi bàn giao là commit local Mốc 4. Mốc 5 chờ yêu cầu triển khai riêng.

### 2026-12-16 · Mốc 5 — Chờ duyệt

Đầu phiên `main` sạch tại `b6320e1`. Thư viện và bài mẫu cùng đọc `catalog.videos` từ chỉ mục public. [VideoPlayer](../components/video-player.tsx) hiển thị dịp, thời lượng, tên và mô tả. [VideoControls](../components/video-controls.tsx) chỉ tải API YouTube và tạo iframe sau khi bấm Phát. Nút Xem video trong mục lục chỉ chuyển đến `#video`.

- Node 24.19.0, npm 11.17.0. `npm.cmd run content:check`, `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` đạt. Production local cổng 3500 có 5 bài mẫu và 3 hướng dẫn. Video `ngat-nhip-loi-chao` vẫn là `draft`, thiếu ngày xuất bản, ID và số giây. Không có lỗi chặn.
- `npm.cmd run preview:moc5` tạo bản sao biệt lập ở thư mục tạm. [Kịch bản Playwright](../tests/video.mjs) kiểm trên Chrome 158.0.8127.108 với khung nhìn 390 và 1440 px. Trình duyệt tạo yêu cầu, Playwright chặn và trả phản hồi giả lập. [Nhật ký Network ở 390 px](moc-5/network.json) ghi URL, loại yêu cầu và số iframe.
- `npm.cmd run test:video` chạy lại V01–V03 trên bản chính và bản sao cổng 62320, mã thoát 0. Lần trước Windows khóa thư mục khi dọn. Đã sửa để chờ tiến trình đóng và thử lại khi cần. Trong ca rút rồi khôi phục, số bản ghi công khai của bản thử lần lượt là 10, 9 và 10. Dùng sự kiện lỗi của [YouTube IFrame API](https://developers.google.com/youtube/iframe_api_reference#onError) để mô phỏng chặn nhúng.
- Không đổi `content/` hoặc `public/`. Quét `generated/public.ts`, `generated/entries`, `generated/published.json`, `.next/static` và `.next/server` ngoài bản đồ mã nguồn, không thấy ID hoặc slug thử hay slug video nháp. Thay đổi giữ tại thư mục làm việc, chưa commit, push hoặc deploy.

| Ca | Kết quả | Đối chiếu |
|---|---|---|
| V01 | Đạt trên production local | [Tất cả](moc-5/trong.jpg), Cuộc họp, Buổi tiệc và Đám cưới đều báo “Chưa có video minh họa”. Liên kết mở đúng danh sách chung hoặc đúng dịp. Không có nút phát, iframe hay yêu cầu ngoài trang. |
| V02 | Đạt với dữ liệu thử | [Thư viện thử](moc-5/thu-vien.jpg) có 2 / 1 / 0 / 1 video theo thứ tự lọc trên. Video độc lập 0:58 dùng ảnh Cuộc họp. Clip liên kết 2:05 cùng ID `TVPBtest501` và poster `/images/dai-dien-nha-trai-ai.webp` ở cả hai nơi. Trước Phát có 0 yêu cầu ngoài và 0 iframe. Sau Phát mỗi trang ghi 1 GET `/iframe_api`, 1 GET `/embed/TVPBtest501` trên www.youtube.com và 1 iframe. |
| V03 | Đạt với lỗi mô phỏng | [Chặn nhúng](moc-5/loi-nhung.jpg), mất mạng, chặn script và quá hạn tải 15 giây đều giữ tên, poster, Thử lại và Mở trên YouTube. Thử lại tạo iframe mới. Trang đọc vẫn sao chép đủ dấu và dòng trắng sau chuẩn hóa CRLF của Windows. Rút clip liên kết về draft ẩn thẻ, mục lục video và trình phát. Clip độc lập vẫn còn. Khôi phục published hiện lại ở cả hai nơi. |
| V04 | Chờ clip được phép nhúng | Kiểm phát, tua, âm lượng, toàn màn hình và phụ đề trên máy tính và điện thoại khi có clip được phép nhúng. |

### 2026-12-16 · Nam duyệt và chốt Mốc 5

- Nam duyệt bản đầu với thư viện video trống. `npm.cmd run content:check` và `npm.cmd run build` đạt. Chạy `npm.cmd start -- --hostname 127.0.0.1 --port 3502` với `SITE_URL=http://127.0.0.1:3502`. Đối chiếu chỉ mục và HTTP 200 đúng tiêu đề của 5 bài phát biểu, 3 hướng dẫn. [Thư viện trống ở cả bốn bộ lọc](http://127.0.0.1:3502/video) · [Sitemap 14 URL](http://127.0.0.1:3502/sitemap.xml).
- Video `ngat-nhip-loi-chao` giữ trạng thái `draft`. URL video nháp và `/bien-tap` trả HTTP 404. Quét 446 tệp trong `generated`, `.next/static` và `.next/server`, không tìm thấy ID hay slug dữ liệu thử hoặc slug video nháp. Mã tạo dữ liệu thử ở `tests/` sinh nội dung trong bản sao tạm.
- **V04 — Chờ clip được phép nhúng.** Phiên này chốt Mốc 5 bằng commit local. Mốc 6 chờ Nam giao nghiệm thu production từ checkout sạch.
