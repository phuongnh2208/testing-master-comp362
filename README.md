# Testing Master — COMP362

Website ôn tập kiểm thử phần mềm gồm 6 chương, 515 câu hỏi (155 quiz CST đã lọc trùng, 300 câu thuật ngữ từ 150 thuật ngữ, 60 câu bổ sung từ giáo trình). Ôn hỗn hợp theo chương và thi thử tổng hợp 60 câu trong 60 phút, đúng tỷ lệ nguồn 70/20/10. Hai chế độ riêng theo từng chương: chỉ quiz cô giao (nhóm A, 155 câu) hoặc chỉ thuật ngữ (nhóm B, 300 câu), cho phép luyện một phần hoặc toàn bộ câu hỏi của nguồn đã chọn. Lịch sử lưu riêng trên trình duyệt, không cần tài khoản. Ngân hàng CST được đối chiếu qua 26 lần làm quiz, gồm 26/20/24/34/30/21 câu theo chương 1–6. Đáp án theo phản hồi CST; mã và thứ tự lựa chọn của 120 câu cũ được giữ để tương thích lịch sử. Một số lỗi gõ được chuẩn hóa. Số câu được xác minh qua thực nghiệm, không phải truy vấn trực tiếp cơ sở dữ liệu CST.

Đề 30 câu chương 2 không đủ 21 câu quiz gốc nên chỉ có 10 hoặc 20 câu; các đề cũ tỷ lệ 60/30/10 vẫn đọc và làm lại được.

Trang kết quả hiển thị toàn bộ số câu theo thứ tự đề, phân biệt đúng (xanh), sai (đỏ), bỏ trống (xám). Bảng số câu nằm cạnh phần nội dung (trên màn hình nhỏ nằm phía trên). Bấm vào một số câu để hiển thị đúng câu đó ngay trong trang kết quả, không chuyển trang; có nút câu trước/sau.

## Chạy và kiểm thử
- Mở `dist/index.html` hoặc chạy static server từ `dist`.
- Chạy `node test.cjs` để kiểm tra tạo đề, chấm điểm, làm lại, hết giờ và lưu trữ.

## Đồng bộ tài khoản Google (nhánh tính năng)
Xem [CLOUD_SETUP.md](CLOUD_SETUP.md) để cấu hình Supabase, Google OAuth và Netlify. Bản chưa cấu hình vẫn dùng localStorage; đăng nhập cloud chỉ được hiển thị khi build nhận cấu hình hợp lệ. Kiểm thử: `npm test`.
