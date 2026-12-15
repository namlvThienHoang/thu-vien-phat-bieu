# 8. Kiểm thử và nghiệm thu

Dùng bảng này làm danh sách ca. Mỗi lượt chạy ghi mã ca, ngày, hash hoặc tình trạng thư mục làm việc, môi trường, kết quả, đường dẫn bằng chứng và việc còn thiếu. Không ghi “Đạt” khi chưa chạy.

| Mã | Thao tác | Kết quả mong đợi |
|---|---|---|
| U01 | Mở 4 màn hình ở 390 và 1440 px, kiểm thêm 320 và 768 px | Không tràn ngang, đúng cột, menu và breadcrumb dùng được, dấu tiếng Việt không bị cắt |
| U02 | Dùng Tab, Enter, Escape, tăng chữ và chọn văn bản | Focus rõ, đóng menu được, thứ tự hợp lý, nội dung vẫn đọc được |
| U03 | Đi từ trang chủ qua ba dịp, vào bài và trở lại | Không có liên kết chết, menu đúng vị trí, neo không bị che |
| D01 | Thêm nháp thiếu trường, nháp lỗi cú pháp, đổi tên và xóa | Có chẩn đoán theo tệp, chỉ mục dev cập nhật, nháp lỗi không phá build bài hợp lệ |
| D02 | Dùng slug trùng, sai tên, ngày sai, vai trò sai, số phút 0, -1, 2.5 hoặc chuỗi | Bài published sai bị chặn, thông báo nêu trường và cách sửa |
| D03 | Dùng ảnh sai hoa/thường, sai đường dẫn, bỏ cover | Sai tệp bị chặn cả trên Windows, thiếu cover dùng ảnh dịp và alt tương ứng |
| D04 | Hai bài nổi bật, liên kết hỏng, video thiếu ID hoặc sai giây | Kiểm tra xuất bản thất bại, sửa xong chạy lại đạt |
| D05 | Đặt chuỗi nhận diện riêng vào nháp, chạy dev rồi build và start | Không thấy chuỗi ở HTML, dữ liệu trả về trình duyệt, JS công khai, metadata hay sitemap. URL nháp và /bien-tap trả 404 |
| D06 | Chuyển nháp thành published rồi rút lại và build | Danh sách, trang chủ, vai trò, chi tiết và liên kết cập nhật đồng bộ, không sót chỉ mục cũ |
| F01 | Lọc 2, 3, 5 và 6 phút | Thuộc short, medium, medium và long theo thứ tự |
| F02 | Lọc vai trò và thời lượng trong một dịp | Kết quả thỏa cả hai, không rò vai trò của dịp khác hay bài nháp |
| F03 | Cho 13 bài cùng khớp với ngày trùng nhau | Trang 1 có 12, trang 2 có 1. Đúng thứ tự, không mất hoặc trùng |
| F04 | Tải lại, mở tab mới, Quay lại, đổi lọc ở trang 2 | Phân trang giữ lọc, thay điều kiện về trang 1, trạng thái khớp URL |
| F05 | Truyền page=0, page=999, query lặp hoặc lạ | Về 1 hoặc trang cuối theo quy tắc, URL sạch, không lặp chuyển hướng |
| F06 | So sánh dịp trống với tổ hợp không khớp | Hai thông báo khác nhau, có thể xóa lọc, hướng dẫn vẫn hiện |
| R01 | Bỏ nổi bật, rút hết bài, thử ngày trùng | Chọn bài mới nhất theo thứ tự ổn định hoặc ẩn khối |
| R02 | Đọc bài, bấm mục lục, mở hướng dẫn và liên kết liên quan | Đủ bốn mục, cuộn đúng, chỉ dẫn tới bài công khai |
| R03 | Sao chép tiếng Việt nhiều đoạn và mô phỏng từ chối | Nội dung đúng speechText, giữ dòng trắng, không kèm UI. Lỗi cho chọn tay |
| C01 | Đếm bài sau khi bỏ fixture | 3 hướng dẫn, 5 bài, đúng dịp và vai trò, 1 nổi bật, đủ trạng thái đọc thử |
| C02 | Kiểm 11 ảnh cơ sở ở hai kích thước | Đủ ảnh, đường dẫn, nguồn, alt, crop, tỷ lệ và chất lượng. Poster tính riêng |
| V01 | Không clip, lần lượt chọn Tất cả và ba dịp | Thông báo đúng, quay về đúng danh sách, không có nút phát giả |
| V02 | Dùng video độc lập và clip liên kết, xem network | Cùng ID và poster ở hai nơi. Không yêu cầu YouTube trước cú bấm |
| V03 | Mô phỏng chặn nhúng, lỗi mạng và rút clip | Có thử lại, mở ngoài, đọc bình thường, rút clip thì cả hai nơi ẩn |
| V04 | Phát clip thật trên desktop và điện thoại | Phát, tua, chỉnh âm lượng theo thiết bị, toàn màn hình, phụ đề nếu có. Chưa có clip thì ghi chờ |
| B01 | Cài và build từ checkout sạch | Đúng hash, khóa phụ thuộc được giữ, không cần file máy chính |
| B02 | Mở URL sâu trực tiếp trên production local | HTML đúng lọc, ảnh tải được, 404 đúng, sitemap sạch, không lỗi console ảnh hưởng sử dụng |
| B03 | Đo trang chủ, chuyên mục, bài mẫu và Video | Có báo cáo theo trang, thiết lập đo và danh sách việc tối ưu |
| P01 | Đối chiếu môi trường, commit, quyền và URL Preview | Đúng ứng viên, không lộ nháp, không thay đổi website chính thức |
| P02 | Kiểm Preview từ điện thoại và phiên chưa đăng nhập | Quyền đúng dự kiến. Chạy lại các luồng chính trong phiên có quyền, ghi riêng lỗi và thiết bị |

### Quy trình kiểm tra từ checkout sạch

Bộ lệnh dưới đây là yêu cầu cho các script sẽ tạo. Chạy trong PowerShell tại repository, sau khi xác nhận HEAD là ứng viên đã duyệt. Trong PowerShell, chạy từng lệnh và dừng nếu có lỗi. Khối dưới kiểm tra mã thoát từng bước trước khi chạy máy chủ. Không dùng thư mục bất kỳ đã có dữ liệu làm đích.

```powershell
$sha = git rev-parse --verify HEAD
if ($LASTEXITCODE -ne 0) { throw "Chưa có commit ứng viên" }
$verify = Join-Path $env:TEMP ("tvpb-" + [guid]::NewGuid().ToString("N"))
git worktree add --detach $verify $sha
if ($LASTEXITCODE -ne 0) { throw "Không tạo được checkout sạch" }
Set-Location -LiteralPath $verify -ErrorAction Stop
git rev-parse HEAD
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy git rev-parse HEAD" }
if ((git rev-parse HEAD) -ne $sha) { throw "Sai commit" }
node --version
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy node --version" }
npm.cmd --version
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd --version" }
npm.cmd ci
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd ci" }
npm.cmd run content:status
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd run content:status" }
npm.cmd run content:check
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd run content:check" }
npm.cmd run content:generate
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd run content:generate" }
npm.cmd run lint
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd run lint" }
npm.cmd run typecheck
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd run typecheck" }
npm.cmd test
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd test" }
npx.cmd playwright install chromium
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npx.cmd playwright install chromium" }
npm.cmd run test:e2e
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd run test:e2e" }
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw "Lỗi khi chạy npm.cmd run build" }
npm.cmd start -- --hostname 127.0.0.1 --port 3100
```

Quy ước `test:e2e` tự quản lý máy chủ thử nghiệm trên cổng riêng với dữ liệu cách ly. Lệnh `build` sau đó sinh lại chỉ mục production từ nội dung thật. Kiểm tra trước xem cổng 3100 có trống, nếu bận chọn cổng khác và báo URL thực. Chờ HTTP sẵn sàng rồi kiểm `/`, `/bai-phat-bieu`, ba dịp, chi tiết, hướng dẫn, `/video`, `/sitemap.xml`, `/bien-tap` và URL nháp. Sau khi dừng máy chủ, kiểm `git status --short`, lưu báo cáo bên ngoài, chỉ dọn worktree tạm do phiên này tạo và không còn thay đổi cần giữ.

### Mức chất lượng đề xuất

- Đo Lighthouse ba lần mỗi trang trên cùng cấu hình mobile ở bản production, ghi trung vị, phiên bản Chrome, cấu hình mạng và CPU. Mục tiêu Performance ≥ 90, Accessibility, Best Practices và SEO mỗi mục ≥ 95. Đánh giá SEO trên môi trường cho phép lập chỉ mục, không hạ bảo vệ Preview để lấy điểm.
- Mục tiêu ban đầu LCP ≤ 2,5 giây và CLS ≤ 0,1. Phân biệt số đo phòng thử với trải nghiệm người dùng thật sau phát hành. Kiểm tra trực tiếp bàn phím và thiết bị khi có thể.
- Chặn phát hành nếu build hỏng, lộ nháp, sai lời sao chép, lọc sai, mất bài, chưa đủ quyền ảnh hoặc sai môi trường. Ghi riêng điểm hiệu năng chưa đạt, nguyên nhân và phương án xử lý. Clip thật chưa có không chặn bản thư viện trống.
