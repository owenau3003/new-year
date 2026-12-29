# ✨ Thiệp 3D Chúc Mừng Năm Mới — Đón Năm Mới Thứ 8 Bên Nhau 💛

Một tấm thiệp web 3D tương tác mang phong cách **Soft Pastel Anime** (tông đêm sao vàng kem – mật ong ấm áp trên nền thảo nguyên ngắm sao), tối ưu mượt cho cả **điện thoại (màn hình dọc)** và **máy tính**.

🌐 **Xem trực tiếp trên web:** 👉 **[https://owenau3003.github.io/new-year/](https://owenau3003.github.io/new-year/)**

---

## 🎁 Cách xem & trải nghiệm thiệp

1. Mở link web bằng **Safari / Chrome** trên điện thoại (hoặc trình duyệt trên máy tính).
   > 💡 *Mẹo nhỏ:* Nếu nhận link qua Zalo/Messenger, bạn nên chọn **"Mở bằng trình duyệt ngoài"** (Chrome/Safari) và **bật âm thanh** để nghe nhạc và xem hiệu ứng mượt nhất nhé!
2. Bấm nút **"Chạm để mở món quà Năm Mới thứ 8 ♡"** để bắt đầu phát nhạc và mở màn pháo hoa.
3. Trải nghiệm lần lượt **4 màn tương tác**:
   - **Màn 1 – Khai màn pháo hoa:** Thưởng thức pháo hoa 3D phát sáng cùng dòng chữ *HAPPY NEW YEAR* (bạn có thể chạm vào bầu trời để bắn thêm pháo hoa).
   - **Màn 2 – Bức thư từ bầu trời:** Chạm vào phong bì bay lơ lửng để mở đọc lời chúc, cuộn xuống đọc hết thư rồi bấm **"Đã đọc xong"**.
   - **Màn 3 – Nắm tay ngắm sao:** Chạm vào vòng sáng **"Chạm vào tay anh ♡"** để chuyển cảnh đứng ngắm bầu trời sao trên thảo nguyên.
   - **Màn 4 – Cao trào 8 mùa Năm Mới:**
     - Từng quả pháo hoa sẽ lần lượt bung ra **8 khung ảnh Polaroid**.
     - **Chạm vào bất kỳ ảnh nào** để phóng to xem rõ, sau đó **vuốt ngang trái/phải** (hoặc bấm mũi tên `‹` `›`) để lướt liền mạch cả 8 ảnh.
     - Bấm **`💛 Pháo hoa trái tim`** để bắn thêm pháo hoa trái tim.
     - Bấm **`🏮 Thả điều ước`** để viết điều ước năm mới và thả đèn trời 3D bay lên trời sao.
     - Bấm **`✉ Đọc lại thư`** để mở lại bức thư bất cứ lúc nào.
4. Hai nút nhỏ ở góc trên màn hình:
   - **Góc trên trái (`↻`):** Xem lại thiệp từ đầu.
   - **Góc trên phải (`🔊`):** Bật / Tắt nhạc nền.

---

## 💻 Cách chạy nhanh trên máy tính (không cần cài phần mềm)

1. Nhấn nút màu xanh **`<> Code`** ở đầu trang GitHub này → chọn **`Download ZIP`**.
2. Giải nén file `.zip` vừa tải về thành một thư mục.
3. Mở thư mục đó lên và **nhấp đúp chuột vào file `index.html`** — thiệp sẽ tự mở ngay trên trình duyệt Chrome / Edge / Safari của bạn!

---

## ✏️ Cách tự đổi chữ, ảnh và nhạc (không cần biết code)

### 1. Thay ảnh & nhạc nền (chỉ cần chép đè đúng tên file)
Mở thư mục **`assets/`** và thay các file bằng ảnh/nhạc của bạn (giữ **y nguyên tên file**):

| Tên file trong `assets/` | Dùng để hiển thị |
| --- | --- |
| `music.mp3` | Nhạc nền phát lặp lại |
| `meadow-bg.png` | Ảnh nền bầu trời sao & thảo nguyên |
| `boy-hand.png` | Ảnh bạn nam đưa tay (nền trong suốt) |
| `couple-back.png` | Ảnh hai bạn nắm tay nhìn từ phía sau (nền trong suốt) |
| `couple-kiss.png` | Ảnh hai bạn hôn nhau ở Màn 4 (nền trong suốt) |
| `photo-1.jpg` → `photo-8.jpg` | 8 ảnh kỷ niệm trong khung Polaroid ở Màn 4 |
| `og-preview.jpg` *(tuỳ chọn)* | Ảnh thu nhỏ hiển thị khi gửi link qua Zalo / Messenger (khuyên dùng tỷ lệ `1200×630`) |

### 2. Sửa lời chúc, tiêu đề và chú thích 8 tấm ảnh
Toàn bộ chữ trên thiệp đều nằm gọn trong mục **`CONFIG`** ngay đầu file **`app.js`** (có ghi chú tiếng Việt rõ từng dòng):

- **Cách sửa trên máy tính:** Nhấp chuột phải vào file `app.js` → chọn **Open with → Notepad** → sửa chữ nằm giữa dấu nháy `'...'` hoặc `` `...` `` → bấm **`Ctrl + S`** để lưu.
- **Cách sửa trực tiếp trên GitHub:** Bấm vào file `app.js` trên trang này → bấm biểu tượng cây bút **`✏️` (Edit this file)** → sửa nội dung trong `CONFIG` → bấm **`Commit changes`** là web tự cập nhật sau 1–2 phút!

> 💡 *Mẹo:* Trong `CONFIG`, bạn có thể chỉnh thêm `act1DurationSec: 10` (số giây bắn pháo hoa Màn 1) để khớp đúng đoạn dạo đầu của bài nhạc nền bạn chọn.

---

## 🚀 Cách tự tạo 1 link web riêng miễn phí trên GitHub Pages

Nếu bạn muốn tự tạo đường link riêng để gửi cho người thương:

1. Đăng nhập tài khoản **GitHub** (miễn phí tại [github.com](https://github.com)).
2. Bấm nút **`Fork`** ở góc trên phải trang này (để sao chép toàn bộ dự án sang tài khoản của bạn).
3. Trong repo vừa tạo, vào tab **`Settings`** → ở cột bên trái chọn **`Pages`**:
   - Mục **Source**: chọn `Deploy from a branch`.
   - Mục **Branch**: chọn **`main`** và thư mục **`/ (root)`** → bấm **`Save`**.
4. Chờ khoảng **1–2 phút** rồi tải lại trang đó, GitHub sẽ hiện ra đường link web riêng dạng:
   `https://<tên-tài-khoản-của-bạn>.github.io/new-year/`

Gửi link đó cho người ấy và nhớ dặn bật loa nhé! 💛✨
