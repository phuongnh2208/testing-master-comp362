# Testing Master — COMP362

Website ôn tập kiểm thử phần mềm gồm 6 chương, 515 câu hỏi (155 quiz CST đã lọc trùng, 300 câu thuật ngữ từ 150 thuật ngữ, 60 câu bổ sung từ giáo trình). Ôn hỗn hợp theo chương và thi thử tổng hợp 60 câu trong 60 phút, đúng tỷ lệ nguồn 70/20/10. Hai chế độ riêng theo từng chương: chỉ quiz cô giao (nhóm A, 155 câu) hoặc chỉ thuật ngữ (nhóm B, 300 câu), cho phép luyện một phần hoặc toàn bộ câu hỏi của nguồn đã chọn. Lịch sử lưu riêng trên trình duyệt, không cần tài khoản. Ngân hàng CST được đối chiếu qua 26 lần làm quiz, gồm 26/20/24/34/30/21 câu theo chương 1–6. Đáp án theo phản hồi CST; mã và thứ tự lựa chọn của 120 câu cũ được giữ để tương thích lịch sử. Một số lỗi gõ được chuẩn hóa. Số câu được xác minh qua thực nghiệm, không phải truy vấn trực tiếp cơ sở dữ liệu CST.

Đề 30 câu chương 2 không đủ 21 câu quiz gốc nên chỉ có 10 hoặc 20 câu; các đề cũ tỷ lệ 60/30/10 vẫn đọc và làm lại được.

Trang kết quả hiển thị toàn bộ số câu theo thứ tự đề, phân biệt đúng (xanh), sai (đỏ), bỏ trống (xám). Bảng số câu nằm cạnh phần nội dung (trên màn hình nhỏ nằm phía trên). Bấm vào một số câu để hiển thị đúng câu đó ngay trong trang kết quả, không chuyển trang; có nút câu trước/sau.

## Chạy và kiểm thử
- Mở `dist/index.html` hoặc chạy static server từ `dist`.
- Chạy `node test.cjs` để kiểm tra tạo đề, chấm điểm, làm lại, hết giờ và lưu trữ.

## Đồng bộ tài khoản Google (nhánh tính năng)
Xem [CLOUD_SETUP.md](CLOUD_SETUP.md) để cấu hình Supabase, Google OAuth và Netlify. Bản chưa cấu hình vẫn dùng localStorage; đăng nhập cloud chỉ được hiển thị khi build nhận cấu hình hợp lệ. Kiểm thử: `npm test`.

## Luyện câu dự đoán (nhóm D)
60 câu tự biên soạn (10 câu/chương), chọn lọc sau khi đối chiếu nội dung trọng tâm của 155 câu quiz CST thuộc nhóm A. Câu hỏi gồm nhận biết, tình huống, so sánh và tính toán; mỗi câu có đáp án, giải thích và nhãn điểm kiến thức. Các câu là dự đoán để mở rộng ôn tập, không phải đề của giảng viên hay xác suất xuất hiện đã được kiểm chứng.

Chế độ Luyện câu dự đoán cho phép chọn 5 hoặc tất cả 10 câu trong chương; lưu điểm, tiến độ, câu sai, đánh dấu và lịch sử như các chế độ khác. Nhóm D không tham gia đề hỗn hợp 70/20/10 và thi thử 60 câu. Giữ nguyên toàn bộ 515 câu gốc và ID; ngân hàng tổng là 575 câu.

## Note trọng tâm
88 nhóm kiến thức trong 6 chương, trình bày dạng từ khóa → ý cần nhớ, có tìm kiếm trong chương và nút chuyển sang luyện quiz/câu dự đoán. Các trường hợp đáp án CST có cách hiểu khác lý thuyết được đánh dấu riêng.

## Thi thử chỉ quiz + thuật ngữ
Trong Thi thử tổng hợp, chọn đề 60 câu/60 phút chỉ gồm 42 câu quiz cô giao (A) và 18 câu thuật ngữ (B), không có giáo trình (C) hay dự đoán (D). Đề hỗn hợp gốc 70/20/10 vẫn giữ nguyên. Hai chế độ lưu lịch sử, làm lại đề, tạo đề mới và thống kê độc lập theo loại đề; cùng dùng hệ thống đồng bộ hiện tại.
