# CS329Z — Quần đảo Kiến thức (Engineering AI Agents)

Ứng dụng học và luyện tập kỹ thuật xây dựng **AI Agents** biên soạn trọn bộ từ giáo trình **Stanford CS329Z: Engineering AI Agents (Fall 2026)**.

## Dùng ngay (Online & Điện thoại)

- **Mở trực tiếp trên trình duyệt (điện thoại / máy tính):** https://minhtuyenforwork.github.io/cs329z-ai-agents-islands/
  - Có thể bấm **Chia sẻ / Thêm vào Màn hình chính (Add to Home Screen)** trên iOS Safari hoặc Android Chrome để dùng như ứng dụng độc lập.
  - Tiến độ học, câu cần ôn, đánh dấu và ghi chú được lưu tự động ngay trên máy bằng `localStorage`.
- **Tải bản 1 tệp HTML chạy hoàn toàn không cần mạng (`cs329z-offline.html`):** xem mục [Releases](https://github.com/minhtuyenforwork/cs329z-ai-agents-islands/releases) để tải thẳng 1 tệp duy nhất, chép sang điện thoại hoặc máy tính là mở ngay.

## Nội dung bên trong

- **7 vùng kiến thức, 19 bài giảng chuyên sâu (1-1 trọn 19 buổi CS329Z):** hơn 51.500 chữ tiếng Việt rõ ràng, mỗi bài đều có ví dụ thực thi / trace minh họa và bảng đối chiếu kiến trúc.
- **152 hòn đảo kiến thức (28 bộ quiz trắc nghiệm):** mỗi câu hỏi có phản hồi chi tiết từng phương án sai và một hòn đảo kiến thức đứng độc lập, dễ hiểu không nhồi nhét.
- **Đồ thị kiến thức 225 liên kết:** trực quan hóa quan hệ nền tảng, so sánh và vấn đề-giải pháp giữa toàn bộ 152 khái niệm.
- **Luyện tập liên tục kiểu Tsumego Pro:** luyện ngẫu nhiên, luyện theo chủ đề, lọc câu chưa nắm / làm sai, ôn tập có chủ đích và phím tắt (`1`-`4`, `Enter`, `→`, `R`).
- **7 Notebook Python (`.ipynb`):** chạy hoàn toàn bằng thư viện chuẩn Python 3, không cần API key.

## Chạy cục bộ trên máy (Node.js + SQLite)

Yêu cầu Node.js `>= 22.14` (khuyến nghị Node 24 có sẵn `node:sqlite`):

```bash
npm install
npm run seed
npm run dev
```

Mở `http://localhost:5173`.

### Tự đóng gói 1 tệp offline HTML trên máy

```bash
npm run build:offline
```

Tệp kết quả nằm tại `dist-offline/cs329z-offline.html`.

### Kiểm thử tự động

```bash
npm test
```
