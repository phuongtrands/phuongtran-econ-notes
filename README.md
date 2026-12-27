# Phuong Tran Econ Notes — CMS song ngữ

Phiên bản quản trị học thuật dùng **Pages CMS (gói Free)** và GitHub. Giao diện navy và nút VI/EN của trang web trước được giữ lại. Các nội dung được chuyển sang từng tệp riêng để quản trị (7 bài viết, 48 thuật ngữ, 60 nguồn tài liệu tại thời điểm bàn giao).

## Thiết lập một lần (không phải sửa mã để đăng bài)

### A. Khi chưa có website công khai: GitHub Pages miễn phí

1. Đăng nhập hoặc tạo tài khoản tại https://github.com/. Tạo kho mã nguồn **phuongtran-econ-notes**, đặt **Public** nếu sử dụng GitHub Pages miễn phí. Dùng nhánh `main`. Lưu ý kho công khai có thể được đọc bởi bất kỳ ai.
2. Giải nén bộ mã nguồn. Đưa nội dung thư mục này (trừ `dist/`, thư mục chứa bản xem trước được tạo sẵn) lên kho GitHub, giữ nguyên cấu trúc thư mục, gồm `.github/workflows/pages.yml`, `.pages.yml`, `content/`, `scripts/`, `src/`, `uploads/`, `package.json`, `netlify.toml`. Có thể dùng GitHub Desktop (https://desktop.github.com/) hoặc Git nếu sử dụng máy tính. Không tải cả tệp ZIP lên như một tệp duy nhất.
3. Mở kho mã nguồn trên GitHub, vào **Settings → Pages → Build and deployment → Source → GitHub Actions**. Trong **Actions**, chạy workflow **Publish academic website** (nếu chưa chạy sau khi bật Pages). Workflow đã được đóng gói sẵn, tự xây dựng và kiểm tra nội dung rồi xuất bản các tệp trong `dist/` sau mỗi lần lưu thay đổi trên nhánh `main`. Sau khi thành công, địa chỉ dự kiến là `https://TEN-TAI-KHOAN.github.io/phuongtran-econ-notes/` (thay TEN-TAI-KHOAN bằng tên thật của tài khoản GitHub).
4. Từ website, bấm **Quản trị nội dung** ở cuối trang, hoặc vào trực tiếp https://app.pagescms.org/. Đăng nhập bằng GitHub, cài đặt/ủy quyền Pages CMS cho **chỉ kho phuongtran-econ-notes**. Chọn kho và nhánh `main`; cấu hình `.pages.yml` đã chuẩn bị sẵn. Chọn gói Free.

### B. Nếu đã có địa chỉ Netlify

Thay vì tạo thêm website mới, kết nối **dự án Netlify hiện có** với kho GitHub chứa bộ mã nguồn CMS. Giữ nguyên nhánh `main`, Build command `npm run build`, Publish directory `dist` (đã cấu hình tại `netlify.toml`). Sau khi triển khai thành công, Netlify có thể tự động triển khai khi Pages CMS lưu thay đổi lên GitHub; gói miễn phí có giới hạn tài nguyên. Không cần bấm Netlify Drop cho mỗi bài viết mới.

## Sử dụng hằng ngày

- **Bài viết / Articles**: chọn Thêm bài viết, nhập URL slug duy nhất không dấu (ví dụ `mental-accounting-household-finance`), tiêu đề và tóm tắt VI/EN, nội dung hai ngôn ngữ, lĩnh vực, trình độ, trích dẫn, ngày đăng tùy chọn, ảnh minh họa tùy chọn. Bật **Xuất bản / Published** khi đủ nội dung rồi bấm Save. Có thể sử dụng Markdown cơ bản: tiêu đề, đậm, nghiêng, danh sách, liên kết, trích dẫn và ảnh. Khi cần, liên kết bằng URL tuyệt đối; ảnh tải qua Media sẽ được phục vụ tương đối theo thư mục website.
- **Thuật ngữ / Glossary**: nhập thuật ngữ VI/EN, hai định nghĩa, hai ví dụ và chọn lĩnh vực. Bật Xuất bản rồi lưu.
- **Tài liệu / Resources**: thêm tiêu đề gốc, tác giả, loại nguồn, lĩnh vực, trình độ, mô tả VI/EN và URL/DOI hợp lệ. Mục Behavioral Development Economics là bộ lọc lĩnh vực trong thư viện, không phải mục điều hướng riêng.
- **Bản nháp**: tắt Xuất bản để không đưa vào bản website được xây dựng. Bản nháp vẫn lưu trong Git; nếu kho công khai, dữ liệu nguồn và lịch sử Git cũng công khai. Không đặt nội dung riêng tư, dữ liệu chưa công bố hoặc bí mật trong kho công khai. Chọn kho GitHub riêng tư và giải pháp hosting tương thích nếu cần riêng tư nguồn; kiểm tra mọi giới hạn gói miễn phí.
- **Hủy xuất bản:** tắt Xuất bản và lưu; sau khi triển khai lại, mục không còn trên website. Bạn có thể khôi phục lịch sử chỉnh sửa qua GitHub. Không coi việc hủy xuất bản hoặc xóa tệp là xóa vĩnh viễn lịch sử Git.

Khi nhấn Save, Pages CMS ghi thay đổi vào GitHub. Đợi workflow/Netlify triển khai xong rồi tải lại website. Bản mới chỉ công khai sau khi triển khai thành công. Nếu hai ngôn ngữ hoặc đường dẫn của mục bật Xuất bản chưa hợp lệ, quá trình xây dựng báo lỗi rõ ràng và không triển khai bản hỏng.

## Chạy trên máy tính (tùy chọn)

Đã có sẵn bản xem trước trong thư mục `dist/`. Nếu muốn xây dựng lại sau khi sửa tệp trên máy tính, cần Node.js 20 trở lên; không có thư viện phụ thuộc cần cài. Trong thư mục dự án chạy:

```
npm run build
npm test
```

Nếu máy chỉ có Node.js mà không có npm, dùng `node scripts/build.cjs` và `node scripts/test.cjs` tương đương.

Mở `dist/index.html` để xem trang web offline, `dist/admin/index.html` để xem hướng dẫn truy cập CMS. `dist/` được tạo lại từ nội dung; không chỉnh sửa trực tiếp tệp xuất bản nếu muốn lần triển khai kế tiếp giữ thay đổi. Tất cả nội dung đang xuất bản được nhúng vào HTML, nên cả trình duyệt offline và hosting tĩnh đều đọc được.

## Thư mục

- `content/articles/`: mỗi bài là một JSON.
- `content/glossary/`: mỗi thuật ngữ là một JSON.
- `content/resources/`: mỗi nguồn là một JSON.
- `uploads/`: ảnh tải từ CMS.
- `.pages.yml`: biểu mẫu quản trị Pages CMS.
- `src/`: giao diện Việt–Anh và trang dẫn vào CMS.
- `scripts/build.cjs`: kiểm tra và tạo website.
- `.github/workflows/pages.yml`: triển khai tự động GitHub Pages.
- `netlify.toml`: cấu hình triển khai Netlify nếu sử dụng.

Nguồn hướng dẫn chính thức:
- https://pagescms.org/docs/quick-start/
- https://pagescms.org/pricing/
- https://pagescms.org/docs/publishing/github-pages/
- https://pagescms.org/docs/publishing/netlify/
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Chưa có tài khoản hoặc kết nối GitHub nào được tạo thay cho bạn. Gói này không yêu cầu lưu mật khẩu, API key hoặc token GitHub vào mã nguồn. Quyền chỉnh sửa do dịch vụ quản lý tài khoản xác thực.
