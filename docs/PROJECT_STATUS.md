# Trạng thái Thư viện phát biểu

Nam đã duyệt Mốc 2. Bản bàn giao nằm trong commit local `Hoàn thành Mốc 2 Thư viện phát biểu` trên nhánh `main`. Xem [Biên tập trên dev](http://127.0.0.1:3000/bien-tap), [production local](http://127.0.0.1:3100) và [cách mở lại](../README.md#chạy-trên-windows).

| Mốc | Trạng thái | Bằng chứng |
|---|---|---|
| 1 | Đã duyệt | Nam duyệt ngày 15/12/2026. [Tám ảnh toàn trang](../README.md#kiểm-luồng-và-xem-ảnh). |
| 2 | Đã duyệt | Nam duyệt ngày 15/12/2026. D01–D06 đã đạt. [Cách tự thử](../README.md#tự-thử-biên-tập-trên-máy). |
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
