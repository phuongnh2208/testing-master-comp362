# Testing Master — COMP362

Website ôn tập kiểm thử phần mềm gồm 6 chương, 480 câu hỏi (120 quiz gốc, 300 câu thuật ngữ từ 150 thuật ngữ, 60 câu bổ sung từ giáo trình). Ôn theo chương và thi thử tổng hợp 60 câu trong 60 phút, đúng tỷ lệ nguồn 60/30/10. Lịch sử lưu riêng trên trình duyệt, không cần tài khoản. Hai dòng câu dẫn C5 Q15 và C6 Q17 được khôi phục từ ảnh bị cắt; đáp án quiz gốc được giữ, ghi chú khi có sự chưa rõ ràng.

## Chạy và kiểm thử
- Mở `dist/index.html` hoặc chạy static server từ `dist`.
- Chạy `node test.cjs` để kiểm tra tạo đề, chấm điểm, làm lại, hết giờ và lưu trữ.

## Deploy ngoài ChatGPT
- Netlify: kết nối repository, chọn nhánh mặc định, publish directory `dist`; không cần build command.
- Vercel: import repository, chọn Other, output directory `dist`; không cần build command.
- Không cần backend hay khóa API. Repo có thể private, website có thể public.
- Lịch sử không tự đồng bộ giữa thiết bị hoặc tên miền khác nhau; dùng xuất/nhập dữ liệu.
