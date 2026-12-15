# Thư viện phát biểu · Kế hoạch triển khai với Codex

**Bản đề xuất 1.0 · 14/12/2026 · Chủ dự án Lê Văn Nam**

Mục tiêu đầu tiên là giúp một người sắp phát biểu chọn đúng dịp, tìm được lời phù hợp với vai trò và thời gian, rồi sao chép để chỉnh lại trên điện thoại. Nam có thể bảo trì website bằng cách giao từng việc cho Codex trong cùng một repository.

**Trạng thái ban đầu** — Chưa triển khai. Các con số dưới đây là mục tiêu nghiệm thu. Tài liệu này tổng hợp lộ trình 7 mốc của B, cách tích hợp MDX của A và quy trình vận hành đề xuất cho một người quản lý.

**Tra cứu nhanh** — Mục 1–3 mô tả sản phẩm và kiến trúc. Mục 4–5 dành cho biên tập. Mục 6–7 dành cho các phiên Codex. Mục 8 là bộ kiểm thử. Mục 9 dùng khi vận hành.

## 1. Cách bắt đầu và phạm vi

Nếu dùng gói tài liệu, giải nén ở một thư mục bên cạnh dự án mới. Mở Codex tại `D:\2026\projects\thu-vien-phat-bieu` hoặc thư mục mới thực tế, đính kèm thư mục tài liệu hoặc cho biết đường dẫn, rồi dùng prompt Mốc 1. Nếu chỉ dùng văn bản tổng hợp, đính kèm tệp này. Đính kèm thêm hai mockup khi muốn đối chiếu chính xác. Codex có thể dựng khung giao diện trước nếu thiếu ảnh.

| Mốc | Kết quả để Nam duyệt | Điều chưa cần làm |
|---|---|---|
| 1 | Đi từ trang chủ tới lời mẫu trên desktop và điện thoại | Viết toàn bộ bài, tích hợp MDX |
| 2 | Tạo, xem và rút một bài về nháp an toàn | Làm CMS hoặc trình sửa trực tuyến |
| 3 | Chia sẻ được URL lọc, sao chép đúng lời mẫu | Tạo bài giả để làm đầy trang |
| 4 | Đọc và duyệt 3 hướng dẫn, 5 bài mẫu, 11 ảnh | Chờ video thật |
| 5 | Thư viện trống hoạt động và luồng video được kiểm thử | Tự tìm clip thay thế |
| 6 | Chạy được bản production local từ đúng commit sạch | Mở tài khoản hosting |
| 7 | Kiểm tra bản ứng viên trên Vercel Preview khi đủ điều kiện | Tự động phát hành website chính thức |

**Bản đầu** gồm trang chủ, danh sách theo dịp, màn hình đọc và thư viện video. Hướng dẫn dùng biến thể của trang đọc. Khách truy cập miễn phí. Ba dịp đầu là Cuộc họp, Buổi tiệc và Đám cưới. Chưa xây tài khoản, học phí, thanh toán, lưu tiến độ, hệ thống khóa học, quản trị từ xa, cơ sở dữ liệu hay API riêng.

**Phân công** — Nam quyết định nội dung, cảm nhận giao diện, quyền dùng ảnh và clip, đích triển khai và thời điểm phát hành. Codex thực hiện phần kỹ thuật, biên soạn theo yêu cầu, chạy kiểm tra, báo bằng chứng và cập nhật tài liệu. Khi có quyền phù hợp, Codex thực hiện cả Git và triển khai. Đăng nhập, xác minh tài khoản và duyệt phát hành vẫn thuộc quyền kiểm soát của Nam.

## 2. Kiến trúc và cấu trúc dự án

| Hạng mục | Quyết định đề xuất |
|---|---|
| Nền tảng | Windows, PowerShell, Node.js 24.x, npm. Ưu tiên Next.js 16.x ổn định còn được hỗ trợ. Kiểm tra tương thích lúc khởi tạo, ghi phiên bản thực và giữ `package-lock.json`. |
| Giao diện | App Router, TypeScript strict, Tailwind CSS. Server Components cho nội dung. Giới hạn JavaScript phía khách ở tương tác cần thiết. |
| Nội dung | MDX cục bộ đáng tin cậy. `@next/mdx` đồng phiên bản với Next.js, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`, `remark-frontmatter`, `gray-matter` và Zod. |
| Dựng trang | Dùng `next build` mặc định. Dựng trước trang chủ và các bài đã xuất bản khi có thể. Danh sách và video đọc `await searchParams` trên máy chủ. |
| Hình ảnh | WebP tối ưu trong Git, hiển thị bằng `next/image` với kích thước và `sizes` phù hợp. MDX lưu đường dẫn và mô tả. |
| Video | YouTube giữ tệp video. MDX lưu ID, poster và mô tả. Trình phát dùng chung chỉ tải theo yêu cầu. |
| Kiểm thử | ESLint, TypeScript, Vitest, Playwright, Lighthouse. Khởi đầu với Chromium, ghi riêng kết quả kiểm trên thiết bị thật. |
| Vận hành | Git local trước, đề xuất remote riêng tư khi được duyệt. Kiểm thử production trên máy trước khi dùng Vercel. |

### Cấu trúc mục tiêu

```text
app/
  layout.tsx  page.tsx  globals.css  sitemap.ts  robots.ts  not-found.tsx
  bai-phat-bieu/page.tsx
  bai-phat-bieu/[slug]/page.tsx
  dip/[occasion]/page.tsx
  huong-dan/[slug]/page.tsx
  video/page.tsx
  bien-tap/                    # danh sách và xem nháp trong dev
components/
  layout/  ui/  speech/  video/
content/
  site/                        # giới thiệu, hero, dịp, banner
  bai-phat-bieu/  huong-dan/  video/
lib/content/                   # schema, danh mục vai trò, lọc và tra cứu
generated/                     # chỉ mục sinh lại, bỏ qua trong Git
public/images/                 # chỉ ảnh được phép công khai
scripts/                       # lập chỉ mục, kiểm tra, thống kê
tests/fixtures/  tests/unit/  tests/e2e/
docs/
mdx-components.tsx
next.config.mjs
AGENTS.md  README.md
```

### Dòng dữ liệu

1. Biên soạn mỗi bài trong một tệp MDX. `gray-matter` đọc YAML, Zod phân loại và kiểm tra. `remark-frontmatter` giúp phần YAML không hiện trong thân bài. Chỉ biên dịch MDX do chủ dự án kiểm soát.
2. Trước dev và build, sinh danh mục phía máy chủ cùng danh sách import tường minh cho nội dung hợp lệ. Chỉ mục danh sách giữ các trường cần cho thẻ, lọc và sắp xếp. Khi đọc chi tiết mới dùng thân bài. Tránh quét lại thư mục theo từng yêu cầu.
3. Trong dev, theo dõi thêm, sửa, đổi tên và xóa tệp. Ghi chỉ mục nguyên tử, bỏ qua thư mục sinh ra để tránh vòng lặp. Đọc nháp qua luồng local riêng. Nếu MDX nháp lỗi, hiển thị chẩn đoán hoặc văn bản thuần để sửa.
4. Trước build công khai, xóa dữ liệu sinh tạm của lần dev trong thư mục do script quản lý và sinh lại từ đầu. Chỉ đưa bản ghi `published` vào chỉ mục công khai, trang, metadata và sitemap. Không import nháp qua glob rộng. Dùng cùng quy tắc cho Preview.
5. Giữ `/bien-tap` chỉ đọc trong dev trên localhost. Bản production trả 404 kể cả khi chạy trên máy Nam. Không đặt nội dung riêng tư trong `public/`. Nháp trong Git vẫn có thể được người có quyền đọc kho xem, vì vậy giữ tư liệu nhạy cảm ngoài kho và ngoài gói triển khai.

## 6. Quy trình dự án cho một người vận hành

### Cách duy trì ngữ cảnh qua nhiều phiên

| Tệp | Khi nào dùng |
|---|---|
| `AGENTS.md` | Quy ước làm việc, phạm vi và cách báo kết quả. |
| `docs/PROJECT_PLAN.md` | Mục tiêu, quyết định và bảy mốc. Chỉ sửa khi có thay đổi phạm vi. |
| `docs/PROJECT_STATUS.md` | Ghi trạng thái thực, kết quả kiểm, mốc đang chờ và phụ thuộc. |
| `docs/NEXT_ACTION.md` | Một công việc kế tiếp, điều kiện đầu vào và điểm dừng. |
| `docs/DESIGN_SYSTEM.md` | Bố cục, route, trạng thái giao diện và hành vi người dùng. |
| `docs/DATA_CONTRACT.md` | Trường dữ liệu, quy tắc nhập, tham chiếu và ví dụ nháp. |
| `docs/CONTENT_GUIDELINES.md` | Văn phong, ảnh và danh sách nội dung. |
| `docs/TEST_PLAN.md` | Mã ca, cách chạy và tiêu chí kiểm. |
| `docs/OPERATIONS.md` | Biên tập, phát hành, khôi phục và bảo trì. |
| `README.md` | Codex tạo ở Mốc 1, chỉ ghi những lệnh thực sự chạy được. |

Khi bắt đầu phiên, đọc quy ước, trạng thái và bước tiếp theo, sau đó chỉ mở tài liệu thuộc phạm vi công việc. Kiểm tra thay đổi Git và đối chiếu với mã hiện có. Quyết định mới của Nam được cập nhật vào đúng tài liệu để các phiên sau không phải dựa vào lịch sử chat.

### Quy tắc bàn giao

- Tách công việc thành từng thay đổi nhỏ có thể hoàn tác. Giữ nguyên tệp ngoài phạm vi, không dọn thay đổi của người dùng. Nếu được giao quyền tạo commit local thì chốt theo mốc hoặc nhóm bài. Không tự đẩy nhánh hay tạo dịch vụ.
- Trạng thái dùng `Chưa bắt đầu`, `Đang làm`, `Chờ duyệt`, `Đã duyệt` hoặc `Bị chặn`. Mỗi ca kiểm dùng `Đạt`, `Lỗi`, `Chưa chạy` hoặc `Không áp dụng`, kèm bằng chứng. Tách kiểm mô phỏng và thiết bị thật.
- Cuối phiên ghi thay đổi, URL kiểm, câu lệnh và kết quả, ảnh chụp khi liên quan, việc còn thiếu, một bước tiếp theo. Ghi hash sau khi có commit. Không giả định người dùng đã duyệt vì test xanh.
- Nếu thiếu clip, ảnh hay quyền triển khai, hoàn tất phần độc lập. Chỉ để chờ đúng hạng mục bị ảnh hưởng. Khi sửa lỗi, thêm ca chống tái phát rồi chạy lại nhóm kiểm liên quan.

### Nhịp làm việc đề xuất

Mỗi mốc có một lần duyệt kết quả. Mốc 4 nên chia thành phiên viết mẫu, phiên viết các bài còn lại và phiên tối ưu ảnh để dễ nhận xét. Đây là cách chia công việc trong mốc, không tạo thêm thủ tục phê duyệt. Với sửa nhỏ sau phát hành, chỉ chạy lại phần liên quan và kiểm tra bản build trước khi đưa lên Preview.

## 7. Bảy mốc và prompt triển khai

Các khối dưới đây là mẫu để Nam gửi khi muốn bắt đầu từng mốc. Việc lưu tài liệu trong dự án chưa cấp quyền thực thi. Mỗi phiên đối chiếu trạng thái thực tế với đầu vào. Khi có thay đổi phạm vi, cập nhật kế hoạch trước khi làm tiếp.

### Mốc 1 · Duyệt trải nghiệm bằng prototype

**Đầu vào** — Thư mục dự án mới và tài liệu này. Ưu tiên hai mockup “Hai giao diện Thư viện phát biểu” và “Thư viện phát biểu: Bài mẫu và video” nếu được cung cấp.

**Bàn giao** — Dự án chạy local, bộ thành phần dùng chung, dữ liệu minh họa tách biệt, README, lockfile, 4 màn hình × 2 kích thước và URL có thể mở lại.

**Nam duyệt** — Mở trang chủ, chọn Đám cưới, đọc và sao chép bài Đại diện nhà trai, quay lại và mở Video. Kiểm cách đọc trên điện thoại, kiểu chữ và độ nổi bật của nút chính.

```text
Tôi duyệt triển khai riêng Mốc 1 của Thư viện phát biểu trong thư mục dự án mới đang mở. Đọc tài liệu kế hoạch kèm theo. Kiểm tra đúng đường dẫn, Git, Node và npm. Không dùng lại mã WordPress. Tôi cho phép khởi tạo Git local nếu chưa có, tạo tệp dự án và cài gói cần thiết cho Mốc 1.

Nếu dự án đã chứa bộ tài liệu, bảo toàn chúng. Khi công cụ khởi tạo yêu cầu thư mục trống, dùng thư mục tạm cùng cấp và chỉ chuyển tệp cần thiết, không lồng repository hoặc ghi đè tệp đang có. Nếu dùng một bản kế hoạch tổng hợp, tách tài liệu theo mục 6. Giữ README đúng với lệnh đã chạy.

Dựng Next.js App Router, TypeScript strict, Tailwind và 4 kiểu màn hình theo mục 3. Dùng mockup nếu có, ghi rõ phần chưa đối chiếu. Dùng dữ liệu minh họa có nhãn nội bộ, ảnh đã duyệt hoặc khung đúng tỷ lệ. Làm được luồng chọn dịp, mở bài, sao chép và xem Video trống. Chưa tích hợp MDX, chưa tạo bộ ảnh thật.

Chạy lint, typecheck, build. Kiểm tra bản chạy local tại 390 px và 1440 px, chụp 4 màn hình ở mỗi cỡ. Báo URL và cổng thật, kết quả, các tệp chính, điểm cần tôi duyệt. Cập nhật trạng thái và dừng ở Mốc 1. Chưa commit, push hay deploy.
```

### Mốc 2 · MDX và luồng biên tập

**Đầu vào** — Bố cục Mốc 1 đã duyệt. Dùng một bài mẫu, một hướng dẫn và một video nháp. Có thể dùng dữ liệu thử biệt lập khi chưa duyệt nội dung thật.

**Bàn giao** — Schema, chỉ mục, trang đọc, trang biên tập local, kiểm tra media, sitemap, script và kiểm thử dữ liệu.

**Nam duyệt** — Tạo nháp thiếu trường, xem lỗi, bổ sung nội dung, chuyển sang xuất bản trên máy, đổi thumbnail và rút về nháp. Kiểm tra lại sau khi khởi động lại dev và build.

```text
Triển khai Mốc 2 trên prototype đã duyệt. Đọc AGENTS, trạng thái, bước kế tiếp, phần kiến trúc và hợp đồng dữ liệu. Tích hợp @next/mdx, remark-frontmatter, gray-matter và Zod. Tạo mdx-components.tsx, chỉ mục server với import tường minh, cập nhật khi thêm, sửa, đổi tên hoặc xóa tệp. Tách chỉ mục dev và public. Không dùng song song một quy trình biên dịch MDX khác nếu chưa có nhu cầu cụ thể.

Tạo content:status, content:check, content:generate và tích hợp vào dev/build. Chuyển giao diện từ prototype sang dữ liệu dùng chung. Tạo /bien-tap chỉ đọc trên local dev. Chạy kiểm thử D01–D06, xác minh draft không lộ sau chuỗi dev → build → start, kể cả khi nháp lỗi. Báo URL, lỗi theo tệp và trường, danh sách bài trước và sau, lệnh đã chạy. Cập nhật tài liệu và dừng duyệt Mốc 2.
```

### Mốc 3 · Nghiệp vụ đọc, lọc và chia sẻ

**Đầu vào** — Hợp đồng dữ liệu đã duyệt. Các ca thử dùng dữ liệu riêng, không thêm bài giả vào danh mục công khai.

**Bàn giao** — Danh sách, chuyên mục, chi tiết, hướng dẫn, metadata và kiểm thử tự động. URL mẫu `/dip/dam-cuoi?role=dai-dien-nha-gai&duration=medium`.

**Nam duyệt** — Mở đường dẫn đã lọc, tải lại, chuyển trang, quay lại, kiểm đúng vai trò và sao chép ra trình soạn thảo.

```text
Triển khai Mốc 3 theo DESIGN_SYSTEM, DATA_CONTRACT và TEST_PLAN. Hoàn thiện form GET, chuẩn hóa URL, lọc AND, sắp xếp ổn định, 12 bài/trang, bài nổi bật, hai trạng thái rỗng và nhóm hướng dẫn. Làm mục lục, 4 phần bài mẫu, sao chép nguyên speechText và fallback thủ công. Hoàn thiện metadata, canonical và sitemap theo phạm vi đã chốt.

Tạo dữ liệu thử riêng cho 13 bài cùng khớp, các biên 2/3/5/6 phút, bài cùng ngày, nháp và kết quả rỗng. Dùng Vitest và Playwright. Chạy nhóm F, R, U và hồi quy D. Báo bằng chứng 12+1, URL, clipboard khi cho phép và từ chối, kiểm bàn phím, kết quả lint, typecheck và build. Không nhập fixture vào gói phát hành. Dừng duyệt Mốc 3.
```

### Mốc 4 · Nội dung và hình ảnh

**Đầu vào** — Luồng đọc đã duyệt, nguồn ảnh hoặc phạm vi tạo ảnh Nam cho phép. Dùng bộ danh mục ở mục 5.

**Bàn giao** — 8 bài, 11 ảnh chính, bảng slug, vai trò, phút mục tiêu, cách đo, trạng thái, nguồn ảnh và các mục cần bổ sung.

**Nam duyệt** — Đúng cách xưng hô, bối cảnh và vai trò. Lời mẫu tự nhiên khi nói, không lẫn chỉ dẫn. Ảnh không cắt mặt hoặc micro trên điện thoại.

```text
Triển khai Mốc 4 theo hướng dẫn biên tập. Ưu tiên hoàn thiện bài Đại diện nhà trai 2 phút và một phương án ảnh có quyền sử dụng để duyệt giọng văn và phong cách. Nếu chưa duyệt mẫu, lưu nháp và báo điểm cần duyệt trước khi nhân rộng. Khi đã duyệt, hoàn thiện tổng cộng 3 hướng dẫn, 5 bài mẫu và 11 ảnh. Tận dụng bài đúng chuẩn từ Mốc 2, tránh trùng slug.

Chỉ tạo ảnh AI trong phạm vi tôi cho phép. Tối ưu WebP, ghi đường dẫn và alt vào MDX. Ghi rõ thời lượng ước tính và kết quả đọc thử nếu có. Giữ nội dung chưa duyệt ở draft. Sau khi nội dung được duyệt, chuẩn bị published trên bản local và kiểm tra số lượng. Chạy nhóm C, D, U, kiểm nội dung và build. Bàn giao bảng đối chiếu, ảnh chụp và danh sách còn thiếu. Dừng ở Mốc 4.
```

### Mốc 5 · Thư viện video

**Đầu vào** — Có thể chưa có clip thật. Khi có clip, dùng đúng URL hoặc ID Nam cung cấp, xác nhận quyền nhúng và liên kết với bài phù hợp.

**Bàn giao** — Component dùng chung, bốn bộ lọc, thông báo rỗng, poster, xử lý lỗi và bằng chứng tải theo thao tác.

**Nam duyệt** — Nhánh không clip đủ cho bản đầu. Nhánh có clip thật được nghiệm thu riêng khi có nguồn. Không coi mô phỏng là bằng chứng phát YouTube thật.

```text
Triển khai Mốc 5. Dùng một danh mục video published và một component cho /video cùng chi tiết bài. Không tải YouTube hoặc iframe trước khi bấm phát. Hỗ trợ lọc theo dịp, poster cục bộ, nút Thử lại, Mở trên YouTube và xử lý lỗi nhúng. Giữ đọc và sao chép hoạt động.

Nếu chưa có clip, giữ thư viện trống, kiểm cả bốn bộ lọc và dùng fixture tách riêng cho các nhánh có video và lỗi. Nếu có clip được cung cấp, xác minh phát, tua, âm lượng, toàn màn hình và phụ đề khi có. Chạy V01–V04, kiểm network, rút video về nháp rồi khôi phục trên dữ liệu thử. Báo riêng đã kiểm thật, mô phỏng và chờ clip. Dừng duyệt Mốc 5.
```

### Mốc 6 · Nghiệm thu production trên máy

**Đầu vào** — Một commit ứng viên chứa toàn bộ mã, MDX và ảnh cần thiết. Nếu chưa có quyền tạo commit, kiểm phần độc lập trước và ghi rõ ca checkout còn thiếu.

**Bàn giao** — Hash, môi trường, lệnh tái lập, báo cáo từng ca, URL local, số liệu hiệu năng và danh sách vấn đề. Lưu bằng chứng ngoài checkout đang đo.

**Nam duyệt** — Chạy từ máy sạch không cần tệp cục bộ bí mật, không có lỗi chặn, đối chiếu nội dung, clip và giao diện. Có thể dừng dự án tại đây để tiếp tục dùng local.

```text
Triển khai Mốc 6. Kiểm Git và xác định commit ứng viên được phép dùng. Không tự gộp thay đổi ngoài phạm vi. Dựng checkout độc lập đúng hash. Chạy quy trình PowerShell và ma trận trong TEST_PLAN. Xác minh không cần generated/, node_modules hoặc ảnh chưa theo dõi từ máy chính. Kiểm thử production qua HTTP, URL trực tiếp, metadata, sitemap, ảnh, 404 nháp và không có dữ liệu thử.

Đo các trang đại diện, ghi rõ thiết bị thật hay giả lập, phiên bản công cụ, lỗi và ca còn chờ. Nếu phải sửa mã, tạo ứng viên mới khi được phép và kiểm lại đúng hash. Bàn giao kết quả local và đề xuất sẵn sàng hay chưa. Chưa kết nối Vercel, push hoặc deploy. Dừng duyệt Mốc 6.
```

### Mốc 7 · Vercel Preview có kiểm soát

**Đầu vào** — Nam đã duyệt Mốc 6, chỉ định tài khoản, dự án và phạm vi quyền. Ghi nhận deployment hiện có trước khi kết nối Git hay phát lệnh deploy.

**Điều kiện quan trọng** — Theo [quy tắc lần triển khai đầu của Vercel](https://vercel.com/docs/deployments/environments#first-deployment), khi dự án chưa có deployment nào, lần đầu là Production kể cả khi chỉ định Preview. Với dự án mới, có thể giữ bản local hoặc xin duyệt riêng một trang tạm tối giản, không chứa nội dung thư viện, làm lần Production đầu. Sau đó mới Preview bản ứng viên. Cũng có thể dùng dự án dành riêng cho website đã có deployment. Không thử trên dự án khác của Nam.

**Bàn giao** — Đúng môi trường Preview, URL, commit, tình trạng truy cập và báo cáo kiểm lại. Nếu chưa đủ điều kiện thì ghi “Chờ thiết lập Vercel” và nêu rõ phần đã kiểm local.

```text
Thực hiện Mốc 7 cho commit tôi đã duyệt. Xác nhận đúng tài khoản, dự án, lịch sử deployment, quyền truy cập và khả năng tự deploy khi push. Nếu chưa có deployment, dừng trước thao tác có thể tạo Production, trình bày phương án thiết lập riêng. Quyền làm Preview không bao gồm quyền tạo Production.

Khi đủ điều kiện và đã được phép, triển khai duy nhất Preview từ checkout sạch đúng hash. Kiểm cấu hình Node, build, tên miền, noindex, quyền truy cập và published-only. Chạy lại các luồng chính trên điện thoại, lọc, sao chép, video, ảnh, sitemap, nháp và /bien-tap. Báo URL, môi trường thực, đối chiếu hash và các ca còn chờ. Không tự đẩy nhánh, gán domain chính hay promote Production. Dừng ở Preview.
```
