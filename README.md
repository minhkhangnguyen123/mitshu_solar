# Mitshu Solar

Website giới thiệu đèn năng lượng mặt trời, viết bằng HTML, CSS và JavaScript thuần. Có 9 trang nội dung và 5 mẫu đèn.

[Website chính thức](https://mitshusolar.pages.dev/)

## Chỉnh sửa

- Trang chủ nằm trong `index.html`. Danh mục nằm trong `san-pham.html`.
- Khi đổi giá, cập nhật cả trang chủ, danh mục và tệp HTML của sản phẩm tương ứng.
- Giao diện dùng `style.css`. Menu, bộ lọc và trình chiếu dùng `app.js`.
- Các liên kết mạng xã hội, hotline và chân trang nằm trong từng tệp HTML.
- Khi thêm hoặc xóa trang, cập nhật `sitemap-pages.xml`. Giữ tệp xác minh HTML của Google ở thư mục gốc.

## Chạy thử và triển khai

Đặt `index.html` ở thư mục gốc của kho. Không cần bước biên dịch. Nếu máy có Node.js và npm, mở terminal ở thư mục gốc và chạy lệnh sau để xem thử với Wrangler.

```sh
npx wrangler pages dev .
```

Mở địa chỉ cục bộ do Wrangler hiển thị. Website dùng đường dẫn từ gốc và URL không có đuôi .html trên Cloudflare Pages. Nếu triển khai dưới thư mục con như /mitshusolar/ trên GitHub Pages, cần điều chỉnh đường dẫn và cách phục vụ URL.

Tệp `_redirects` chuyển đường dẫn dự án cũ về trang chủ. Nếu đổi tên miền, cập nhật các URL trong HTML, sitemap và robots.txt. Không đưa mật khẩu, tệp .env hoặc khóa API vào kho.
