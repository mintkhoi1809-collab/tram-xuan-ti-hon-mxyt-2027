# Trạm Xuân Tí Hon — Interactive Vietnamese Lunar New Year Web App (MXYT 2027)

Website tương tác chủ đề **Tết cổ truyền Việt Nam – Xuân Sum Vầy** kết hợp hệ thống quản lý kế hoạch dự án gian hàng trò chơi thiếu nhi dưới 12 tuổi (**Ban Hội chợ – Chiến dịch Mùa Xuân Yêu Thương 2027**).

## Tính năng nổi bật

- **Hệ thống Animation Tết tương tác 100% (Mobile Touch & Desktop):**
  - Màn chào đón *“Chúc Mừng Năm Mới – Xuân Sum Vầy”* với đèn lồng, chim én & pháo hoa.
  - **Cây Mai Vàng** đung đưa theo gió, chạm từng bông hoa để rung hoa, bung cánh & nhận lời chúc.
  - **4 Bao Lì Xì đỏ vàng** lơ lửng, chạm mở lì xì tung đồng xu vàng & nhận lời chúc ngẫu nhiên.
  - **Gia đình Việt Nam sum họp ngày Tết**: Ông Bà ngồi trung tâm, con cháu khoanh tay cúi chào chúc Tết, nhận lì xì & tim bay.
  - **Bánh Chưng lá dong & Bánh Dày** (chạm mở bánh xem nhân + sự tích Lang Liêu).
  - **Dưa Hấu khắc chữ Phúc – Tài** (chạm bổ đôi bật hạt dưa & nhận câu chúc tài lộc).
  - **5 Biểu tượng văn hóa Tết** (Đèn lồng đỏ, Dây pháo Tết, Mâm ngũ quả, Khay bánh mứt, Câu đối đỏ).
  - **Nhạc nền ngũ cung mùa xuân** tổng hợp bằng Web Audio API (100% miễn bản quyền, bật/tắt tùy ý).
  - **Hỗ trợ giảm chuyển động** (`prefers-reduced-motion` + nút chuyển thủ công).
- **Trọn bộ 8 trang Quản lý Dự án Gian hàng:** Tổng quan + Sơ đồ 6m×4m tương tác, Ý tưởng & 4 Trò chơi (CRUD), Kế hoạch 7 giai đoạn (Checkbox + pháo hoa), Nhân sự (12 chiến sĩ Ban Hội chợ), Ngân sách 2 phương án (Tiêu chuẩn 3.729.000đ vs Tiết kiệm 1.971.000đ + Biểu đồ Donut/Bar), Dụng cụ đồng bộ, Rủi ro & An toàn trẻ < 12 tuổi, Tổng kết.
- **Xuất & Chia sẻ:** Xuất Excel (`.xls`), In / PDF, Chia sẻ link HTTPS nhúng dữ liệu (`#data=...`) & Sao lưu JSON.

## Chạy phát triển cục bộ

```bash
npm install
npm run dev
```

## Build sản phẩm

```bash
npm run build
```

Thư mục xuất bản chuẩn cho Netlify: `dist/` (đã cấu hình sẵn trong `netlify.toml` và `public/_redirects`).

## Triển khai lên Netlify (Lấy link HTTPS công khai)

### Cách 1: Kết nối GitHub → Netlify (Khuyên dùng – Tự động deploy khi cập nhật)
1. Đẩy thư mục dự án `tram-xuan-ti-hon` lên một repository mới trên GitHub.
2. Đăng nhập [https://app.netlify.com](https://app.netlify.com) → chọn **Add new site** → **Import an existing project** → chọn **GitHub**.
3. Chọn repository vừa tạo. Netlify tự nhận cấu hình từ `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Nhấn **Deploy site**. Sau 30–60 giây, bạn nhận ngay link HTTPS dạng `https://<ten-site>.netlify.app`.

### Cách 2: Kéo thả nhanh không cần GitHub (Netlify Drop)
1. Chạy `npm run build` để sinh thư mục `dist/`.
2. Truy cập [https://app.netlify.com/drop](https://app.netlify.com/drop) và kéo thả trực tiếp thư mục `dist/` vào trình duyệt để nhận link HTTPS công khai ngay lập tức.
