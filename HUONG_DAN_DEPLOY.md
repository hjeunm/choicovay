# Hướng dẫn xem Offline và đưa Landing Page lên Web miễn phí (0đ)

Thư mục `landing-page` là một website tĩnh thuần (`HTML + CSS + JS`), không cần cài Node.js, không cần máy chủ backend và chạy trực tiếp được cả khi chưa có Internet.

---

## 1. Xem thử Offline ngay trên máy tính

- Mở thẳng file `index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox) để kiểm tra giao diện và thử điền form đăng ký.
- Mặc định, form chạy ở chế độ `offline-demo`: dữ liệu bạn nhập chỉ lưu tạm trong trình duyệt (`localStorage`) và tạo sẵn mẫu tin nhắn để bạn bấm **"Sao chép tin nhắn đăng ký"** thử nghiệm.

---

## 2. Cấu hình trước khi đưa lên Web (chỉ sửa 1 file duy nhất)

Mở file `js/config.js` bằng Notepad hoặc VS Code:

1. **Mục "Người đồng hành cùng bạn" (`instructor`):** Sửa `name`, `role`, `paragraphs`, `details` và điền đường dẫn ảnh chân dung thật vào `photoUrl` (ví dụ `"assets/chan-dung.jpg"`) để hiển thị ảnh của bạn.
2. **Thông tin liên hệ (`contact`):** Điền link `facebookUrl`, `instagramUrl`, `zaloUrl`, `phoneDisplay` (và tùy chọn `messengerUrl`, `email`) của bạn để kích hoạt các nút liên hệ ở Mục 06 (*Người đồng hành cùng bạn*) và Mục 08 (*Cách đăng ký*). Trường nào để trống `""` sẽ tự giữ trạng thái chờ cập nhật ở Mục 06 và ẩn nút ở Mục 08.
2. **Tiến độ lớp (`classStatus`):** Khi có học viên đăng ký giữ suất, bạn có thể đổi `showProgress: true` và cập nhật `currentRegistered` (ví dụ `3` trên `6`) để hiển thị thanh tiến độ mở lớp ở đầu trang.
3. **Cách nhận đơn đăng ký miễn phí (`registration.mode`):**
   - **Cách A — Google Form (dễ nhất, không giới hạn lượt):** Tạo 1 Google Form miễn phí, đổi `mode: "google-form"` và dán link vào `googleFormUrl`.
   - **Cách B — Web3Forms (nhận thẳng về Email, miễn phí 250 lượt/tháng):** Lấy Access Key miễn phí tại `web3forms.com`, đổi `mode: "web3forms"` và dán key vào `web3formsAccessKey`.
   - **Cách C — Formspree (miễn phí 50 lượt/tháng):** Tạo form tại `formspree.io`, đổi `mode: "formspree"` và dán URL endpoint vào `formspreeEndpoint`.

---

## 3. Đưa lên Web với Hosting & Domain phụ miễn phí vĩnh viễn

Cả 3 nền tảng dưới đây đều **miễn phí 100%**, có sẵn **HTTPS (ổ khóa bảo mật)** và cấp sẵn tên miền phụ đẹp:

| Nền tảng | Tên miền miễn phí | Ưu điểm nổi bật | Phù hợp khi |
| :--- | :--- | :--- | :--- |
| **Cloudflare Pages** *(Khuyên dùng)* | `ten-du-an.pages.dev` | Băng thông không giới hạn, tốc độ tải tại Việt Nam rất nhanh, hỗ trợ kéo thả thư mục | Muốn nhanh, khỏe, không giới hạn băng thông |
| **GitHub Pages** | `ten-tai-khoan.github.io/ten-repo` | Cực kỳ ổn định, lưu lịch sử chỉnh sửa bằng Git, đã đặt sẵn `.nojekyll` | Đã quen dùng GitHub hoặc muốn lưu code lâu dài |
| **Netlify Drop** | `ten-du-an.netlify.app` | Kéo thả xong là có web ngay sau ~10 giây | Muốn có link chia sẻ nhanh nhất để test |

### Phương án 1: Cloudflare Pages (khuyến nghị)
1. Đăng ký tài khoản miễn phí tại `dash.cloudflare.com`.
2. Vào mục **Workers & Pages** → **Create** → **Pages** → **Direct Upload**.
3. Đặt tên dự án (ví dụ: `covay-nhapmon`) → tên miền của bạn sẽ là `https://covay-nhapmon.pages.dev`.
4. Kéo thả toàn bộ **nội dung bên trong thư mục `landing-page`** (gồm `index.html`, `css/`, `js/`, `assets/`, `.nojekyll`) vào khung upload và bấm **Deploy site**.

### Phương án 2: GitHub Pages
1. Tạo một repository mới trên GitHub (ví dụ `covay-nhapmon`, chế độ Public).
2. Tải lên toàn bộ các file trong thư mục `landing-page/` (đảm bảo `index.html` và `.nojekyll` nằm ở thư mục gốc của repository).
3. Vào **Settings** → **Pages** → mục **Build and deployment** chọn `Deploy from a branch` → chọn nhánh `main` và thư mục `/ (root)` → **Save**.
4. Sau 1–2 phút, trang sẽ chạy tại `https://<username>.github.io/covay-nhapmon/`.

### Phương án 3: Netlify Drop
1. Đăng nhập `app.netlify.com/drop`.
2. Kéo thả cả thư mục `landing-page` vào vùng thả trên màn hình.
3. Vào **Site configuration** → **Change site name** để đổi thành tên miền gọn đẹp (ví dụ `covay-nhapmon.netlify.app`).
