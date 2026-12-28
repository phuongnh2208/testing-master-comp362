window.STUDY_NOTES={
  "1": {
    "title": "Nền tảng kiểm thử",
    "rows": [
      {
        "cue": "Kiểm thử & gỡ lỗi",
        "answer": "Testing → phát hiện khiếm khuyết, đánh giá chất lượng, giảm rủi ro, cung cấp thông tin; Debugging → tìm nguyên nhân và sửa lỗi.",
        "caution": false,
        "points": [
          "Testing → phát hiện khiếm khuyết, đánh giá chất lượng, giảm rủi ro, cung cấp thông tin",
          "Debugging → tìm nguyên nhân và sửa lỗi."
        ]
      },
      {
        "cue": "Error – Defect – Failure",
        "answer": "Error: sai sót con người → Defect/Fault: khiếm khuyết trong sản phẩm → Failure: hành vi thực tế sai khi chạy. Root cause = nguyên nhân gốc.",
        "caution": false,
        "points": [
          "Error: sai sót con người",
          "Defect/Fault: khiếm khuyết trong sản phẩm",
          "Failure: hành vi thực tế sai khi chạy.",
          "Root cause = nguyên nhân gốc."
        ]
      },
      {
        "cue": "Verification – Validation",
        "answer": "Verification: làm đúng đặc tả? Validation: có đúng nhu cầu/mục đích sử dụng không? Test object = thứ được kiểm thử; test objective = mục tiêu.",
        "caution": false,
        "points": [
          "Verification: làm đúng đặc tả?",
          "Validation: có đúng nhu cầu/mục đích sử dụng không?",
          "Test object = thứ được kiểm thử",
          "test objective = mục tiêu."
        ]
      },
      {
        "cue": "QA – QC",
        "answer": "QA chú trọng quy trình, phòng ngừa; QC kiểm soát sản phẩm. Kiểm thử thuộc QC, không đồng nghĩa QA.",
        "caution": false,
        "points": [
          "QA: chú trọng quy trình, phòng ngừa.",
          "QC: kiểm soát sản phẩm.",
          "Kiểm thử thuộc QC, không đồng nghĩa QA."
        ]
      },
      {
        "cue": "Bảy nguyên lý",
        "answer": "1. Kiểm thử cho thấy có lỗi, không chứng minh hết lỗi. 2. Không thể kiểm thử toàn diện. 3. Kiểm thử sớm. 4. Lỗi tập trung thành cụm. 5. Nghịch lý thuốc trừ sâu. 6. Phụ thuộc ngữ cảnh. 7. Sai lầm không có lỗi.",
        "caution": false,
        "points": [
          "Kiểm thử cho thấy có lỗi, không chứng minh hết lỗi.",
          "Không thể kiểm thử toàn diện.",
          "Kiểm thử sớm.",
          "Lỗi tập trung thành cụm.",
          "Nghịch lý thuốc trừ sâu.",
          "Phụ thuộc ngữ cảnh.",
          "Sai lầm không có lỗi."
        ],
        "ordered": true
      },
      {
        "cue": "Nhận diện nguyên lý",
        "answer": "Đầu vào vô hạn → không toàn diện; ít mô-đun nhiều lỗi → cụm lỗi; chạy mãi bộ ca cũ ít lỗi mới → thuốc trừ sâu; hệ thống đúng đặc tả nhưng không hữu ích → sai lầm không có lỗi.",
        "caution": false,
        "points": [
          "Đầu vào vô hạn → không toàn diện",
          "ít mô-đun nhiều lỗi → cụm lỗi",
          "chạy mãi bộ ca cũ ít lỗi mới → thuốc trừ sâu",
          "hệ thống đúng đặc tả nhưng không hữu ích → sai lầm không có lỗi."
        ]
      },
      {
        "cue": "Quy trình kiểm thử",
        "answer": "Lập kế hoạch → giám sát/kiểm soát xuyên suốt → phân tích → thiết kế → triển khai → thực thi → hoàn tất.",
        "caution": false,
        "points": [
          "Lập kế hoạch → giám sát/kiểm soát xuyên suốt",
          "Phân tích → thiết kế → triển khai → thực thi → hoàn tất."
        ]
      },
      {
        "cue": "Đầu ra từng hoạt động",
        "answer": "Phân tích → điều kiện kiểm thử; thiết kế → test case/dữ liệu; triển khai → test procedure, lịch chạy; thực thi → log, báo cáo lỗi; giám sát → báo cáo tiến độ; hoàn tất → tổng kết, bài học.",
        "caution": false,
        "points": [
          "Phân tích → điều kiện kiểm thử",
          "thiết kế → test case/dữ liệu",
          "triển khai → test procedure, lịch chạy",
          "thực thi → log, báo cáo lỗi",
          "giám sát → báo cáo tiến độ",
          "hoàn tất → tổng kết, bài học."
        ]
      },
      {
        "cue": "Test basis – Test condition",
        "answer": "Test basis = tài liệu làm cơ sở (yêu cầu, thiết kế...); test condition = điều cần kiểm thử; test case = điều kiện, đầu vào, kết quả mong đợi; oracle = căn cứ xác định kết quả đúng.",
        "caution": false,
        "points": [
          "Test basis = tài liệu làm cơ sở (yêu cầu, thiết kế...)",
          "test condition = điều cần kiểm thử",
          "test case = điều kiện, đầu vào, kết quả mong đợi",
          "oracle = căn cứ xác định kết quả đúng."
        ]
      },
      {
        "cue": "Test case – Bộ ca – Quy trình",
        "answer": "Test suite = tập hợp test case; test procedure = trình tự thực hiện; testware = tất cả sản phẩm hỗ trợ kiểm thử. Ca logic dùng điều kiện/lớp dữ liệu, ca cụ thể dùng giá trị thực.",
        "caution": false,
        "points": [
          "Test suite = tập hợp test case",
          "Test procedure = trình tự thực hiện",
          "Testware = tất cả sản phẩm hỗ trợ kiểm thử.",
          "Ca logic: dùng điều kiện/lớp dữ liệu.",
          "Ca cụ thể: dùng giá trị thực."
        ]
      },
      {
        "cue": "Truy vết (Traceability)",
        "answer": "Liên kết yêu cầu ↔ điều kiện ↔ test case ↔ kết quả/lỗi → đánh giá độ bao phủ, báo tiến độ, phân tích tác động thay đổi.",
        "caution": false,
        "points": [
          "Liên kết yêu cầu ↔ điều kiện ↔ test case ↔ kết quả/lỗi → đánh giá độ bao phủ, báo tiến độ, phân tích tác động thay đổi."
        ]
      },
      {
        "cue": "Báo cáo lỗi",
        "answer": "Mô tả, bước tái hiện, dữ liệu, mong đợi vs thực tế, phiên bản/môi trường, bằng chứng; phân loại, ưu tiên, theo dõi trạng thái.",
        "caution": false,
        "points": [
          "Mô tả, bước tái hiện, dữ liệu.",
          "Mong đợi vs thực tế, phiên bản/môi trường, bằng chứng.",
          "Phân loại, ưu tiên, theo dõi trạng thái."
        ]
      },
      {
        "cue": "Kiểm thử xác nhận – Hồi quy",
        "answer": "Confirmation: chạy lại vùng đã sửa để xác nhận hết lỗi; Regression: kiểm tra vùng không đổi có bị ảnh hưởng bởi thay đổi không.",
        "caution": false,
        "points": [
          "Confirmation: chạy lại vùng đã sửa để xác nhận hết lỗi",
          "Regression: kiểm tra vùng không đổi có bị ảnh hưởng bởi thay đổi không."
        ]
      },
      {
        "cue": "Tâm lý kiểm thử",
        "answer": "Trình bày kết quả trung lập, dựa trên sự kiện; không đổ lỗi cá nhân. Tự động hóa thích hợp việc lặp lại.",
        "caution": false,
        "points": [
          "Trình bày kết quả trung lập, dựa trên sự kiện",
          "không đổ lỗi cá nhân.",
          "Tự động hóa thích hợp việc lặp lại."
        ]
      },
      {
        "cue": "Mẹo theo quiz",
        "answer": "Ở câu hỏi “có bao nhiêu tiêu chí test case tốt?”, đáp án quiz: 4. Câu “mục tiêu chính” quiz chọn phát hiện và sửa lỗi trước phát hành; về lý thuyết kiểm thử phát hiện, gỡ lỗi mới sửa.",
        "caution": true,
        "points": [
          "Ở câu hỏi “có bao nhiêu tiêu chí test case tốt?”, đáp án quiz: 4.",
          "Câu “mục tiêu chính” quiz chọn phát hiện và sửa lỗi trước phát hành",
          "về lý thuyết kiểm thử phát hiện, gỡ lỗi mới sửa."
        ]
      }
    ]
  },
  "2": {
    "title": "Vòng đời phát triển",
    "rows": [
      {
        "cue": "Bốn cấp độ kiểm thử",
        "answer": "Thành phần/đơn vị → tích hợp → hệ thống → chấp nhận. Nhớ theo phạm vi từ nhỏ đến toàn sản phẩm và nghiệp vụ.",
        "caution": false,
        "points": [
          "Thành phần/đơn vị → tích hợp → hệ thống → chấp nhận.",
          "Nhớ theo phạm vi từ nhỏ đến toàn sản phẩm và nghiệp vụ."
        ]
      },
      {
        "cue": "Thành phần (Component)",
        "answer": "Kiểm thử riêng hàm/lớp/mô-đun, thường do lập trình viên; căn cứ thiết kế thành phần/mã; xác định riêng hành vi của mô-đun.",
        "caution": false,
        "points": [
          "Kiểm thử riêng hàm/lớp/mô-đun, thường do lập trình viên",
          "căn cứ thiết kế thành phần/mã",
          "xác định riêng hành vi của mô-đun."
        ]
      },
      {
        "cue": "Tích hợp (Integration)",
        "answer": "Kiểm tra giao diện, giao tiếp, tương tác giữa các thành phần/hệ thống. Có thể tích hợp từng phần để cô lập lỗi.",
        "caution": false,
        "points": [
          "Kiểm tra giao diện, giao tiếp, tương tác giữa các thành phần/hệ thống.",
          "Có thể tích hợp từng phần để cô lập lỗi."
        ]
      },
      {
        "cue": "Hệ thống (System)",
        "answer": "Kiểm tra hệ thống hoàn chỉnh theo yêu cầu chức năng và phi chức năng. Thường sau tích hợp, không chỉ kiểm tra từng hàm.",
        "caution": false,
        "points": [
          "Kiểm tra hệ thống hoàn chỉnh theo yêu cầu chức năng và phi chức năng.",
          "Thường sau tích hợp, không chỉ kiểm tra từng hàm."
        ]
      },
      {
        "cue": "Chấp nhận (Acceptance)",
        "answer": "Khách hàng/người dùng đại diện; xác nhận nhu cầu kinh doanh, sẵn sàng triển khai. Vận hành → quản trị hệ thống, sao lưu/khôi phục; hợp đồng → điều khoản hợp đồng; quy định → tuân thủ.",
        "caution": false,
        "points": [
          "Khách hàng/người dùng đại diện; xác nhận nhu cầu kinh doanh, sẵn sàng triển khai.",
          "Vận hành → quản trị hệ thống, sao lưu/khôi phục",
          "Hợp đồng → điều khoản hợp đồng",
          "Quy định → tuân thủ."
        ]
      },
      {
        "cue": "Alpha – Beta",
        "answer": "Alpha: môi trường do nhà phát triển kiểm soát; Beta: khách hàng/người dùng thử ở môi trường của họ.",
        "caution": false,
        "points": [
          "Alpha: môi trường do nhà phát triển kiểm soát",
          "Beta: khách hàng/người dùng thử ở môi trường của họ."
        ]
      },
      {
        "cue": "Chức năng – Phi chức năng",
        "answer": "Functional: hệ thống làm gì (đúng nghiệp vụ, tính toán). Non-functional: làm tốt thế nào (hiệu năng, độ tin cậy, bảo mật, khả dụng, tương thích).",
        "caution": false,
        "points": [
          "Functional: hệ thống làm gì (đúng nghiệp vụ, tính toán).",
          "Non-functional: làm tốt thế nào (hiệu năng, độ tin cậy, bảo mật, khả dụng, tương thích)."
        ]
      },
      {
        "cue": "Các thuộc tính phi chức năng",
        "answer": "Performance → tải/tốc độ; reliability → ổn định/khôi phục; usability → dễ sử dụng; security → bảo vệ dữ liệu; compatibility → trình duyệt/nền tảng.",
        "caution": false,
        "points": [
          "Performance → tải/tốc độ",
          "reliability → ổn định/khôi phục",
          "usability → dễ sử dụng",
          "security → bảo vệ dữ liệu",
          "compatibility → trình duyệt/nền tảng."
        ]
      },
      {
        "cue": "Mô hình tuần tự – Lặp/tăng trưởng",
        "answer": "Tuần tự: giai đoạn lần lượt; lặp/tăng trưởng: cung cấp phần sản phẩm sử dụng được thường xuyên. Mô hình V: thiết kế kiểm thử song song hoạt động phát triển tương ứng.",
        "caution": false,
        "points": [
          "Tuần tự: giai đoạn lần lượt",
          "lặp/tăng trưởng: cung cấp phần sản phẩm sử dụng được thường xuyên.",
          "Mô hình V: thiết kế kiểm thử song song hoạt động phát triển tương ứng."
        ]
      },
      {
        "cue": "Test-first, TDD, ATDD",
        "answer": "TDD: viết test thất bại → mã đủ pass → refactor. ATDD: nghiệp vụ, dev, tester thống nhất ví dụ chấp nhận trước viết mã. BDD: mô tả hành vi dạng Given–When–Then.",
        "caution": false,
        "points": [
          "TDD: viết test thất bại → mã đủ pass → refactor.",
          "ATDD: nghiệp vụ, dev, tester thống nhất ví dụ chấp nhận trước viết mã.",
          "BDD: mô tả hành vi dạng Given–When–Then."
        ]
      },
      {
        "cue": "Tích hợp Top-down – Bottom-up",
        "answer": "Top-down: cấp cao xuống cấp thấp cần stub thay thành phần được gọi; Bottom-up: cấp thấp lên cấp cao cần driver thay thành phần gọi.",
        "caution": false,
        "points": [
          "Top-down: cấp cao xuống cấp thấp cần stub thay thành phần được gọi",
          "Bottom-up: cấp thấp lên cấp cao cần driver thay thành phần gọi."
        ]
      },
      {
        "cue": "Xác nhận – Hồi quy",
        "answer": "Sửa lỗi → confirmation; tìm tác động ngoài vùng đổi → regression. Bản sửa khẩn cấp: xác nhận vùng thay đổi + hồi quy theo rủi ro, không bỏ kiểm thử.",
        "caution": false,
        "points": [
          "Sửa lỗi → confirmation",
          "tìm tác động ngoài vùng đổi → regression.",
          "Bản sửa khẩn cấp: xác nhận vùng thay đổi + hồi quy theo rủi ro, không bỏ kiểm thử."
        ]
      },
      {
        "cue": "Bảo trì & phân tích tác động",
        "answer": "Modification: vá lỗi/nâng cấp COTS; Migration: chuyển nền tảng/hệ điều hành/chuyển dữ liệu; Retirement: lưu trữ, khôi phục/truy xuất dữ liệu. Impact analysis xác định vùng bị ảnh hưởng.",
        "caution": false,
        "points": [
          "Modification: vá lỗi/nâng cấp COTS",
          "Migration: chuyển nền tảng/hệ điều hành/chuyển dữ liệu",
          "Retirement: lưu trữ, khôi phục/truy xuất dữ liệu.",
          "Impact analysis xác định vùng bị ảnh hưởng."
        ]
      },
      {
        "cue": "Nhận diện nhanh",
        "answer": "“Khách hàng/người dùng cuối” → Acceptance; “quản trị hệ thống” → OAT; “thành phần phối hợp” → Integration; “toàn hệ thống” → System; “chưa thay đổi nhưng ảnh hưởng” → Regression.",
        "caution": true,
        "points": [
          "“Khách hàng/người dùng cuối” → Acceptance",
          "“quản trị hệ thống” → OAT",
          "“thành phần phối hợp” → Integration",
          "“toàn hệ thống” → System",
          "“chưa thay đổi nhưng ảnh hưởng” → Regression."
        ]
      }
    ]
  },
  "3": {
    "title": "Kiểm thử tĩnh",
    "rows": [
      {
        "cue": "Tĩnh – Động",
        "answer": "Static: KHÔNG chạy chương trình, review tài liệu/mã hoặc phân tích tĩnh; Dynamic: chạy phần mềm, đối chiếu kết quả thực tế. Tĩnh có thể phát hiện defect trực tiếp.",
        "caution": false,
        "points": [
          "Static: KHÔNG chạy chương trình, review tài liệu/mã hoặc phân tích tĩnh",
          "Dynamic: chạy phần mềm, đối chiếu kết quả thực tế.",
          "Tĩnh có thể phát hiện defect trực tiếp."
        ]
      },
      {
        "cue": "Lợi ích và thời điểm",
        "answer": "Bắt đầu từ yêu cầu; phát hiện khiếm khuyết sớm, sửa ít tốn kém hơn, tìm lỗi/mâu thuẫn mà chạy chương trình có thể bỏ sót.",
        "caution": false,
        "points": [
          "Bắt đầu từ yêu cầu",
          "phát hiện khiếm khuyết sớm, sửa ít tốn kém hơn, tìm lỗi/mâu thuẫn mà chạy chương trình có thể bỏ sót."
        ]
      },
      {
        "cue": "Đối tượng review",
        "answer": "Yêu cầu, user story, thiết kế, test plan, test case, mã nguồn. “Ý định người dùng” chưa được thể hiện thành sản phẩm công việc không thể review trực tiếp.",
        "caution": false,
        "points": [
          "Yêu cầu, user story, thiết kế, test plan, test case, mã nguồn.",
          "“Ý định người dùng” chưa được thể hiện thành sản phẩm công việc không thể review trực tiếp."
        ]
      },
      {
        "cue": "Quy trình review",
        "answer": "Planning → initiate review (phân phối, giải thích) → individual review → issue communication & analysis → fixing & reporting. Họp review có thể diễn ra để phân tích các phát hiện.",
        "caution": false,
        "points": [
          "Planning → initiate review (phân phối, giải thích)",
          "Individual review → issue communication & analysis → fixing & reporting.",
          "Họp review có thể diễn ra để phân tích các phát hiện."
        ]
      },
      {
        "cue": "Vai trò Review leader – Moderator",
        "answer": "Review leader: tổ chức tổng thể, lựa chọn thành viên; Moderator/facilitator: điều hành cuộc họp, hòa giải. Management: bố trí nguồn lực và quyết định tổ chức review.",
        "caution": false,
        "points": [
          "Review leader: tổ chức tổng thể, lựa chọn thành viên",
          "Moderator/facilitator: điều hành cuộc họp, hòa giải.",
          "Management: bố trí nguồn lực và quyết định tổ chức review."
        ]
      },
      {
        "cue": "Vai trò Author – Reviewer – Scribe",
        "answer": "Author: tạo và sửa sản phẩm; Reviewer: phát hiện/phân tích vấn đề bằng kiến thức; Scribe/recorder: ghi phát hiện, điểm mở, quyết định.",
        "caution": false,
        "points": [
          "Author: tạo và sửa sản phẩm",
          "Reviewer: phát hiện/phân tích vấn đề bằng kiến thức",
          "Scribe/recorder: ghi phát hiện, điểm mở, quyết định."
        ]
      },
      {
        "cue": "Informal – Walkthrough",
        "answer": "Informal: ít quy trình/tài liệu, buddy check hoặc pair review. Walkthrough: thường do tác giả dẫn dắt, mục tiêu chia sẻ hiểu biết, tìm vấn đề.",
        "caution": false,
        "points": [
          "Informal: ít quy trình/tài liệu, buddy check hoặc pair review.",
          "Walkthrough: thường do tác giả dẫn dắt, mục tiêu chia sẻ hiểu biết, tìm vấn đề."
        ]
      },
      {
        "cue": "Technical review – Inspection",
        "answer": "Technical review: đồng nghiệp/chuyên gia kỹ thuật đánh giá. Inspection: chính thức nhất, moderator được đào tạo, checklist, tiêu chí đầu vào/đầu ra, kết quả tài liệu hóa.",
        "caution": false,
        "points": [
          "Technical review: đồng nghiệp/chuyên gia kỹ thuật đánh giá.",
          "Inspection: chính thức nhất, moderator được đào tạo, checklist, tiêu chí đầu vào/đầu ra, kết quả tài liệu hóa."
        ]
      },
      {
        "cue": "Ad-hoc – Checklist",
        "answer": "Ad-hoc: tự do theo kinh nghiệm, không hướng dẫn cụ thể; Checklist-based: dùng danh sách vấn đề kiểm tra.",
        "caution": false,
        "points": [
          "Ad-hoc: tự do theo kinh nghiệm, không hướng dẫn cụ thể",
          "Checklist-based: dùng danh sách vấn đề kiểm tra."
        ]
      },
      {
        "cue": "Scenario – Role – Perspective",
        "answer": "Scenario-based: đi qua kịch bản; Role-based: theo vai trò bên liên quan; Perspective-based: đọc theo góc nhìn và nhu cầu cụ thể (người dùng, dev, tester).",
        "caution": false,
        "points": [
          "Scenario-based: đi qua kịch bản",
          "Role-based: theo vai trò bên liên quan",
          "Perspective-based: đọc theo góc nhìn và nhu cầu cụ thể (người dùng, dev, tester)."
        ]
      },
      {
        "cue": "Lỗi đặc trưng qua review",
        "answer": "Mâu thuẫn yêu cầu, thiếu yêu cầu, mơ hồ/không kiểm chứng được, thiết kế không nhất quán; phân tích tĩnh → mã chết, dùng biến chưa gán, độ phức tạp.",
        "caution": false,
        "points": [
          "Mâu thuẫn yêu cầu, thiếu yêu cầu, mơ hồ/không kiểm chứng được, thiết kế không nhất quán",
          "phân tích tĩnh → mã chết, dùng biến chưa gán, độ phức tạp."
        ]
      },
      {
        "cue": "Yếu tố thành công",
        "answer": "Mục tiêu rõ, tài liệu vừa sức, chọn đúng người, đào tạo, quản lý hỗ trợ, tác giả đón nhận phát hiện, không đánh giá cá nhân.",
        "caution": false,
        "points": [
          "Mục tiêu rõ, tài liệu vừa sức.",
          "Chọn đúng người, đào tạo, quản lý hỗ trợ.",
          "Tác giả đón nhận phát hiện, không đánh giá cá nhân."
        ]
      },
      {
        "cue": "Bẫy quiz",
        "answer": "Inspection cần cấu trúc và moderator đã đào tạo; technical review không nhất thiết như vậy. Với tình huống đặc tả đăng ký/đăng nhập có timeout, buffer và lưu dữ liệu thêm bản ghi, quiz chọn 1, 2, 4 (góc nhìn kỹ thuật của dev).",
        "caution": true,
        "points": [
          "Inspection cần cấu trúc và moderator đã đào tạo",
          "technical review không nhất thiết như vậy.",
          "Với tình huống đặc tả đăng ký/đăng nhập có timeout, buffer và lưu dữ liệu thêm bản ghi, quiz chọn 1, 2, 4 (góc nhìn kỹ thuật của dev)."
        ]
      }
    ],
    "tables": [
      {
        "title": "Phân biệt các vai trò trong Review",
        "headers": [
          "Vai trò",
          "Nhiệm vụ chính",
          "Từ khóa nhận diện"
        ],
        "rows": [
          [
            "Author – Tác giả",
            "Tạo sản phẩm công việc (tài liệu, mã nguồn) và sửa các khiếm khuyết được phát hiện.",
            "Tạo, sửa sản phẩm"
          ],
          [
            "Management – Quản lý",
            "Quyết định tổ chức review và bố trí nguồn lực cần thiết.",
            "Quyết định, cấp nguồn lực"
          ],
          [
            "Review Leader – Trưởng nhóm review",
            "Chịu trách nhiệm tổng thể cho review; tổ chức công việc, lựa chọn thành viên và sắp xếp thời gian.",
            "Tổ chức, chọn thành viên"
          ],
          [
            "Moderator / Facilitator – Điều phối viên",
            "Điều hành cuộc họp review, hòa giải bất đồng và đảm bảo cuộc họp hiệu quả.",
            "Điều hành cuộc họp, hòa giải"
          ],
          [
            "Reviewer – Người đánh giá",
            "Kiểm tra sản phẩm công việc, phát hiện và phân tích các khiếm khuyết.",
            "Đánh giá, tìm lỗi"
          ],
          [
            "Scribe / Recorder – Thư ký",
            "Ghi lại phát hiện, vấn đề còn mở và quyết định của cuộc họp.",
            "Ghi chép, biên bản"
          ]
        ],
        "tip": "Dễ nhầm: Review Leader tổ chức toàn bộ review; Moderator điều hành cuộc họp review. Author tạo và sửa sản phẩm, Reviewer phát hiện lỗi, Scribe ghi lại kết quả."
      },
      {
        "title": "Ai dẫn dắt từng loại Review?",
        "headers": [
          "Loại Review",
          "Người dẫn dắt",
          "Đặc điểm nhận diện"
        ],
        "rows": [
          [
            "Informal Review",
            "Không bắt buộc người điều hành riêng",
            "Ít thủ tục, có thể kiểm tra cùng đồng nghiệp."
          ],
          [
            "Walkthrough",
            "Author – Tác giả",
            "Tác giả trình bày, chia sẻ hiểu biết, thu nhận ý kiến."
          ],
          [
            "Technical Review",
            "Thường là Moderator",
            "Đồng nghiệp hoặc chuyên gia có năng lực kỹ thuật tham gia đánh giá."
          ],
          [
            "Inspection",
            "Moderator được đào tạo",
            "Chính thức nhất; có quy trình, tiêu chí đầu vào/đầu ra và kết quả được tài liệu hóa."
          ]
        ],
        "tip": "Quiz hay hỏi: Walkthrough → Author; Inspection → Moderator được đào tạo. Technical Review không nhất thiết yêu cầu điều phối viên đã qua đào tạo như Inspection."
      }
    ]
  },
  "4": {
    "title": "Kỹ thuật thiết kế ca kiểm thử",
    "rows": [
      {
        "cue": "Hộp đen – Hộp trắng – Kinh nghiệm",
        "answer": "Hộp đen dựa đặc tả/đầu vào-đầu ra; hộp trắng dựa cấu trúc mã; kinh nghiệm dựa kiến thức và lỗi thường gặp. Bổ sung nhau, không thay thế nhau.",
        "caution": false,
        "points": [
          "Hộp đen dựa đặc tả/đầu vào-đầu ra",
          "hộp trắng dựa cấu trúc mã",
          "kinh nghiệm dựa kiến thức và lỗi thường gặp.",
          "Bổ sung nhau, không thay thế nhau."
        ]
      },
      {
        "cue": "EP – Phân vùng tương đương",
        "answer": "Chia miền thành lớp hợp lệ và không hợp lệ; chọn ít nhất 1 đại diện mỗi lớp. Không đảm bảo phát hiện lỗi biên.",
        "caution": false,
        "points": [
          "Chia miền thành lớp hợp lệ và không hợp lệ",
          "chọn ít nhất 1 đại diện mỗi lớp.",
          "Không đảm bảo phát hiện lỗi biên."
        ]
      },
      {
        "cue": "BVA – Phân tích biên",
        "answer": "Kiểm tra sát ranh giới lớp. Với miền nguyên hợp lệ [a,b]: hai giá trị mỗi biên → a−1,a,b,b+1; ba giá trị mỗi biên → a−1,a,a+1,b−1,b,b+1 (loại trùng).",
        "caution": false,
        "points": [
          "Kiểm tra sát ranh giới lớp. Với miền nguyên hợp lệ [a,b]:",
          "Hai giá trị mỗi biên → a−1,a,b,b+1",
          "Ba giá trị mỗi biên → a−1,a,a+1,b−1,b,b+1 (loại trùng)."
        ]
      },
      {
        "cue": "BVA nhiều biến",
        "answer": "BVA thông thường theo giả thiết một biến đổi: 4n+1; robust: 6n+1; worst-case thông thường mọi tổ hợp: 5^n; robust worst-case: 7^n. Chỉ dùng đúng khi đề nêu mô hình tương ứng.",
        "caution": false,
        "points": [
          "BVA thông thường theo giả thiết một biến đổi: 4n+1",
          "robust: 6n+1",
          "worst-case thông thường mọi tổ hợp: 5^n",
          "robust worst-case: 7^n.",
          "Chỉ dùng đúng khi đề nêu mô hình tương ứng."
        ]
      },
      {
        "cue": "Bảng quyết định",
        "answer": "Nhiều điều kiện kết hợp → decision table. Mỗi cột quy tắc khả thi → một ca. n điều kiện Boolean độc lập, chưa rút gọn: 2^n cột.",
        "caution": false,
        "points": [
          "Nhiều điều kiện kết hợp → decision table.",
          "Mỗi cột quy tắc khả thi → một ca.",
          "n điều kiện Boolean độc lập, chưa rút gọn: 2^n cột."
        ]
      },
      {
        "cue": "Chuyển trạng thái",
        "answer": "Hành vi phụ thuộc trạng thái trước đó → state transition; kiểm thử trạng thái, chuyển tiếp hợp lệ/không hợp lệ, chuỗi chuyển tiếp. Coverage: số trạng thái/chuyển tiếp đã bao phủ trên tổng.",
        "caution": false,
        "points": [
          "Hành vi phụ thuộc trạng thái trước đó → state transition",
          "kiểm thử trạng thái, chuyển tiếp hợp lệ/không hợp lệ, chuỗi chuyển tiếp.",
          "Coverage: số trạng thái/chuyển tiếp đã bao phủ trên tổng."
        ]
      },
      {
        "cue": "Use case testing",
        "answer": "Luồng nghiệp vụ chính, luồng thay thế/ngoại lệ, tương tác người dùng–hệ thống; phù hợp kiểm thử chấp nhận.",
        "caution": false,
        "points": [
          "Luồng nghiệp vụ chính, luồng thay thế/ngoại lệ, tương tác người dùng–hệ thống",
          "phù hợp kiểm thử chấp nhận."
        ]
      },
      {
        "cue": "Phủ câu lệnh (Statement)",
        "answer": "Số câu lệnh thực thi khác nhau / tổng câu lệnh thực thi được ×100%. Ví dụ 18/24 = 75%.",
        "caution": false,
        "points": [
          "Số câu lệnh thực thi khác nhau / tổng câu lệnh thực thi được ×100%.",
          "Ví dụ 18/24 = 75%."
        ]
      },
      {
        "cue": "Phủ quyết định (Decision)",
        "answer": "Số kết quả quyết định đã chạy / tổng kết quả quyết định ×100%. Mỗi if nhị phân có hai kết quả true/false. Ví dụ 7/10 = 70%.",
        "caution": false,
        "points": [
          "Số kết quả quyết định đã chạy / tổng kết quả quyết định ×100%.",
          "Mỗi if nhị phân có hai kết quả true/false.",
          "Ví dụ 7/10 = 70%."
        ]
      },
      {
        "cue": "Quan hệ phủ quyết định – câu lệnh",
        "answer": "100% decision coverage ⇒ 100% statement coverage trong cấu trúc khả thi thông thường; chiều ngược lại không bảo đảm. 100% coverage không chứng minh hết lỗi.",
        "caution": false,
        "points": [
          "100% decision coverage ⇒ 100% statement coverage trong cấu trúc khả thi thông thường",
          "chiều ngược lại không bảo đảm. 100% coverage không chứng minh hết lỗi."
        ]
      },
      {
        "cue": "Phủ điều kiện – Đường đi",
        "answer": "Condition: mỗi điều kiện nguyên tử nhận true và false; Path: đường đi qua cấu trúc điều khiển; phủ điều kiện không đồng nghĩa phủ mọi tổ hợp hoặc đường đi.",
        "caution": false,
        "points": [
          "Condition: mỗi điều kiện nguyên tử nhận true và false",
          "Path: đường đi qua cấu trúc điều khiển",
          "phủ điều kiện không đồng nghĩa phủ mọi tổ hợp hoặc đường đi."
        ]
      },
      {
        "cue": "Vòng lặp – Luồng dữ liệu",
        "answer": "Vòng lặp: 0, 1, nhiều, cực đại và gần biên theo đặc tả. Data-flow: điểm định nghĩa và sử dụng biến, phát hiện dùng sai/chưa khởi tạo.",
        "caution": false,
        "points": [
          "Vòng lặp: 0, 1, nhiều, cực đại và gần biên theo đặc tả.",
          "Data-flow: điểm định nghĩa và sử dụng biến, phát hiện dùng sai/chưa khởi tạo."
        ]
      },
      {
        "cue": "Đoán lỗi – Khám phá – Checklist",
        "answer": "Error guessing: lỗi từng gặp/kinh nghiệm; Exploratory: học + thiết kế + chạy đồng thời; Checklist-based: thực hiện theo danh sách kiểm tra.",
        "caution": false,
        "points": [
          "Error guessing: lỗi từng gặp/kinh nghiệm",
          "Exploratory: học + thiết kế + chạy đồng thời",
          "Checklist-based: thực hiện theo danh sách kiểm tra."
        ]
      },
      {
        "cue": "Chọn kỹ thuật theo từ khóa",
        "answer": "Miền dữ liệu → EP; ranh giới → BVA; tổ hợp quy tắc → decision table; trạng thái → state transition; luồng nghiệp vụ → use case; mã/nhánh → white-box; trực giác → experience-based.",
        "caution": false,
        "points": [
          "Miền dữ liệu → EP",
          "ranh giới → BVA",
          "tổ hợp quy tắc → decision table",
          "trạng thái → state transition",
          "luồng nghiệp vụ → use case",
          "mã/nhánh → white-box",
          "trực giác → experience-based."
        ]
      },
      {
        "cue": "Bẫy quiz",
        "answer": "Câu “kiểm thử các chức năng hệ thống không nên thực hiện” CST chọn phi chức năng; lý thuyết kiểm thử hành vi bị cấm thường là kiểm thử chức năng âm (negative testing). Nếu đúng câu CST, nhớ đáp án đã lưu; không khái quát cho mọi đề.",
        "caution": true,
        "points": [
          "Câu “kiểm thử các chức năng hệ thống không nên thực hiện” CST chọn phi chức năng",
          "lý thuyết kiểm thử hành vi bị cấm thường là kiểm thử chức năng âm (negative testing).",
          "Nếu đúng câu CST, nhớ đáp án đã lưu",
          "không khái quát cho mọi đề."
        ]
      }
    ]
  },
  "5": {
    "title": "Quản lý kiểm thử",
    "rows": [
      {
        "cue": "Test manager – Tester",
        "answer": "Manager: lập kế hoạch, điều phối, kiểm soát, theo dõi và báo cáo chỉ số. Tester: phân tích/thiết kế/triển khai/thực thi, ghi và báo lỗi.",
        "caution": false,
        "points": [
          "Manager: lập kế hoạch, điều phối, kiểm soát, theo dõi và báo cáo chỉ số.",
          "Tester: phân tích/thiết kế/triển khai/thực thi, ghi và báo lỗi."
        ]
      },
      {
        "cue": "Test strategy – Test approach",
        "answer": "Strategy: định hướng cấp tổ chức; approach: áp dụng chiến lược vào dự án cụ thể. Test plan: mục tiêu, phạm vi, nguồn lực, lịch, tiêu chí, rủi ro.",
        "caution": false,
        "points": [
          "Strategy: định hướng cấp tổ chức",
          "approach: áp dụng chiến lược vào dự án cụ thể.",
          "Test plan: mục tiêu, phạm vi, nguồn lực, lịch, tiêu chí, rủi ro."
        ]
      },
      {
        "cue": "Kế hoạch – Thiết kế – Quy trình",
        "answer": "Test plan xác định phạm vi/cấp độ; test design specification xác định test case cấp cao; test procedure specification mô tả chuỗi hành động thực thi.",
        "caution": false,
        "points": [
          "Test plan xác định phạm vi/cấp độ",
          "test design specification xác định test case cấp cao",
          "test procedure specification mô tả chuỗi hành động thực thi."
        ]
      },
      {
        "cue": "Entry – Exit criteria",
        "answer": "Entry: điều kiện trước bắt đầu (build, môi trường, dữ liệu, smoke pass). Exit: điều kiện kết thúc (coverage, ca đạt, lỗi còn lại). Nghiệm thu ưu tiên yêu cầu, quy tắc nghiệp vụ, lỗi quan trọng với khách hàng.",
        "caution": false,
        "points": [
          "Entry: điều kiện trước bắt đầu (build, môi trường, dữ liệu, smoke pass).",
          "Exit: điều kiện kết thúc (coverage, ca đạt, lỗi còn lại).",
          "Nghiệm thu ưu tiên yêu cầu, quy tắc nghiệp vụ, lỗi quan trọng với khách hàng."
        ]
      },
      {
        "cue": "Giám sát – Kiểm soát",
        "answer": "Monitoring: thu thập và so sánh số liệu thực tế với kế hoạch. Control: hành động điều chỉnh phạm vi, thứ tự, nguồn lực, lịch dựa trên kết quả giám sát.",
        "caution": false,
        "points": [
          "Monitoring: thu thập và so sánh số liệu thực tế với kế hoạch.",
          "Control: hành động điều chỉnh phạm vi, thứ tự, nguồn lực, lịch dựa trên kết quả giám sát."
        ]
      },
      {
        "cue": "Báo cáo tiến độ – Tổng kết",
        "answer": "Progress report: đang thực hiện, ca chạy/đạt/sai, lỗi và cản trở. Summary report: kết quả tổng hợp cuối đợt, tiêu chí thoát, sai lệch, rủi ro còn lại và bài học.",
        "caution": false,
        "points": [
          "Progress report: đang thực hiện, ca chạy/đạt/sai, lỗi và cản trở.",
          "Summary report: kết quả tổng hợp cuối đợt, tiêu chí thoát, sai lệch, rủi ro còn lại và bài học."
        ]
      },
      {
        "cue": "Chỉ số cơ bản",
        "answer": "Tỷ lệ thực thi = số đã chạy / tổng kế hoạch; tỷ lệ pass = ca đạt / số đã chạy; tỷ lệ lỗi = ca fail / số đã chạy. Phân biệt mẫu số.",
        "caution": false,
        "points": [
          "Tỷ lệ thực thi = số đã chạy / tổng kế hoạch",
          "tỷ lệ pass = ca đạt / số đã chạy",
          "tỷ lệ lỗi = ca fail / số đã chạy.",
          "Phân biệt mẫu số."
        ]
      },
      {
        "cue": "Rủi ro sản phẩm – Dự án",
        "answer": "Product risk: chất lượng sản phẩm (thanh toán sai, mất dữ liệu). Project risk: ảnh hưởng tiến độ/nguồn lực/chi phí (người chủ chốt nghỉ, thiếu công cụ).",
        "caution": false,
        "points": [
          "Product risk: chất lượng sản phẩm (thanh toán sai, mất dữ liệu).",
          "Project risk: ảnh hưởng tiến độ/nguồn lực/chi phí (người chủ chốt nghỉ, thiếu công cụ)."
        ]
      },
      {
        "cue": "Mức rủi ro & risk-based testing",
        "answer": "Mức rủi ro dựa xác suất và tác động. Rủi ro sản phẩm cao → ưu tiên mức/nỗ lực kiểm thử; dự án → giảm thiểu/dự phòng. Residual risk = rủi ro còn lại.",
        "caution": false,
        "points": [
          "Mức rủi ro dựa xác suất và tác động.",
          "Rủi ro sản phẩm cao → ưu tiên mức/nỗ lực kiểm thử",
          "dự án → giảm thiểu/dự phòng.",
          "Residual risk = rủi ro còn lại."
        ]
      },
      {
        "cue": "Ước lượng nỗ lực",
        "answer": "Dựa dữ liệu/chỉ số: dự án tương tự, số liệu lịch sử; dựa chuyên gia: Wideband Delphi, planning poker. PERT nếu đề cho: E=(O+4M+P)/6.",
        "caution": false,
        "points": [
          "Dựa dữ liệu/chỉ số: dự án tương tự, số liệu lịch sử",
          "dựa chuyên gia: Wideband Delphi, planning poker.",
          "PERT nếu đề cho: E=(O+4M+P)/6."
        ]
      },
      {
        "cue": "Ưu tiên và độc lập",
        "answer": "Ưu tiên theo rủi ro, phụ thuộc ca, nguồn lực/môi trường; có thể chạy ca ưu tiên thấp trước nếu là điều kiện tiên quyết. Độc lập giảm thiên kiến nhưng dev có thể mất ý thức trách nhiệm.",
        "caution": false,
        "points": [
          "Ưu tiên theo rủi ro, phụ thuộc ca, nguồn lực/môi trường",
          "có thể chạy ca ưu tiên thấp trước nếu là điều kiện tiên quyết.",
          "Độc lập giảm thiên kiến nhưng dev có thể mất ý thức trách nhiệm."
        ]
      },
      {
        "cue": "Chiến lược kiểm thử",
        "answer": "Analytical: phân tích rủi ro/yêu cầu; methodical: checklist; directed/consultative: chuyên gia định hướng; reactive: phản ứng/khám phá; regression-averse: tránh hồi quy; process-compliant: tuân thủ quy trình.",
        "caution": false,
        "points": [
          "Analytical: phân tích rủi ro/yêu cầu",
          "methodical: checklist",
          "directed/consultative: chuyên gia định hướng",
          "reactive: phản ứng/khám phá",
          "regression-averse: tránh hồi quy",
          "process-compliant: tuân thủ quy trình."
        ]
      },
      {
        "cue": "Quản lý cấu hình",
        "answer": "Nhận dạng và kiểm soát phiên bản testware/sản phẩm; đảm bảo tái lập. Lỗi đã sửa lại xuất hiện có thể do kiểm soát cấu hình/bản build.",
        "caution": false,
        "points": [
          "Nhận dạng và kiểm soát phiên bản testware/sản phẩm",
          "đảm bảo tái lập.",
          "Lỗi đã sửa lại xuất hiện có thể do kiểm soát cấu hình/bản build."
        ]
      },
      {
        "cue": "Quản lý defect",
        "answer": "Ghi mới → phân tích/phân loại/ưu tiên → sửa → confirmation → đóng nếu đạt hoặc reopen nếu vẫn lỗi. Severity = mức ảnh hưởng; priority = mức cần sửa gấp.",
        "caution": false,
        "points": [
          "Ghi mới → phân tích/phân loại/ưu tiên → sửa → confirmation → đóng nếu đạt hoặc reopen nếu vẫn lỗi.",
          "Severity = mức ảnh hưởng",
          "Priority = mức cần sửa gấp."
        ]
      },
      {
        "cue": "Xử lý thay đổi",
        "answer": "Thiếu nguồn lực, yêu cầu/tiến độ đổi → đánh giá lại và cập nhật kế hoạch; lỗi nghiêm trọng cuối kỳ → báo ngay, đánh giá rủi ro phát hành với bên liên quan.",
        "caution": false,
        "points": [
          "Thiếu nguồn lực, yêu cầu/tiến độ đổi → đánh giá lại và cập nhật kế hoạch",
          "lỗi nghiêm trọng cuối kỳ → báo ngay, đánh giá rủi ro phát hành với bên liên quan."
        ]
      },
      {
        "cue": "Theo đáp án quiz cần nhớ",
        "answer": "CST hỏi ước lượng dựa chỉ số, chọn 1,5,6 (burndown, planning poker, dữ liệu dự án tương tự); lý thuyết planning poker thường là dựa chuyên gia. Câu “không nên nói gì” về tiêu chí thoát CST chọn phương án hỏi điều chỉnh tiêu chí; câu dẫn dễ gây hiểu nhầm, xem lại quiz gốc.",
        "caution": true,
        "points": [
          "CST hỏi ước lượng dựa chỉ số, chọn 1,5,6 (burndown, planning poker, dữ liệu dự án tương tự)",
          "lý thuyết planning poker thường là dựa chuyên gia.",
          "Câu “không nên nói gì” về tiêu chí thoát CST chọn phương án hỏi điều chỉnh tiêu chí",
          "câu dẫn dễ gây hiểu nhầm, xem lại quiz gốc."
        ]
      }
    ],
    "tables": [
      {
        "title": "Phân biệt các vai trò quản lý kiểm thử",
        "headers": [
          "Vai trò",
          "Nhiệm vụ chính",
          "Từ khóa nhận diện"
        ],
        "rows": [
          [
            "Test Manager – Quản lý kiểm thử",
            "Lập kế hoạch, quản lý nguồn lực, giám sát, kiểm soát và báo cáo toàn bộ quá trình kiểm thử.",
            "Kế hoạch, nguồn lực, giám sát, kiểm soát"
          ],
          [
            "Test Leader / Test Lead – Trưởng nhóm kiểm thử",
            "Dẫn dắt nhóm tester, phân công công việc và theo dõi tiến độ thực hiện hằng ngày.",
            "Dẫn dắt nhóm, phân công, theo dõi"
          ],
          [
            "Tester – Kiểm thử viên",
            "Phân tích yêu cầu, thiết kế/triển khai test case, thực thi, ghi nhận kết quả và báo cáo lỗi.",
            "Thiết kế test case, chạy test, báo lỗi"
          ],
          [
            "Developer – Lập trình viên",
            "Phát triển phần mềm, tìm nguyên nhân và sửa lỗi; có thể thực hiện kiểm thử thành phần.",
            "Viết mã, gỡ lỗi, sửa lỗi"
          ]
        ],
        "tip": "Test Manager quản lý quá trình kiểm thử; Test Lead dẫn dắt công việc của nhóm. Hai vai trò có thể kiêm nhiệm tùy tổ chức. Test Lead khác Review Leader và Moderator của chương 3."
      }
    ]
  },
  "6": {
    "title": "Công cụ hỗ trợ kiểm thử",
    "rows": [
      {
        "cue": "Quản lý – Thiết kế – Thực thi",
        "answer": "Management tool: kế hoạch, traceability, kết quả/lỗi; design tools: sinh ca/dữ liệu; execution tool: chạy tự động và ghi kết quả (Selenium).",
        "caution": false,
        "points": [
          "Management tool: kế hoạch, traceability, kết quả/lỗi",
          "design tools: sinh ca/dữ liệu",
          "execution tool: chạy tự động và ghi kết quả (Selenium)."
        ]
      },
      {
        "cue": "Phân tích tĩnh – Review",
        "answer": "Static analysis: mã chưa chạy (lỗi, chuẩn mã, độ phức tạp); review tool: hỗ trợ nhận xét, theo dõi phát hiện trên tài liệu/mã.",
        "caution": false,
        "points": [
          "Static analysis: mã chưa chạy (lỗi, chuẩn mã, độ phức tạp)",
          "review tool: hỗ trợ nhận xét, theo dõi phát hiện trên tài liệu/mã."
        ]
      },
      {
        "cue": "Coverage tool",
        "answer": "Đo phần mã/câu lệnh/nhánh đã được thực thi và tìm phần chưa kiểm thử; không tự chứng minh mã không lỗi.",
        "caution": false,
        "points": [
          "Đo phần mã/câu lệnh/nhánh đã được thực thi và tìm phần chưa kiểm thử",
          "không tự chứng minh mã không lỗi."
        ]
      },
      {
        "cue": "Performance tool",
        "answer": "Mô phỏng tải/nhiều người dùng, đo thời gian phản hồi và ổn định (LoadRunner). Xem chi phí, phần cứng, nền tảng, tương thích, dễ dùng.",
        "caution": false,
        "points": [
          "Mô phỏng tải/nhiều người dùng, đo thời gian phản hồi và ổn định (LoadRunner).",
          "Xem chi phí, phần cứng, nền tảng, tương thích, dễ dùng."
        ]
      },
      {
        "cue": "Dynamic analysis – Monitoring",
        "answer": "Dynamic analysis: quan sát khi chạy, rò rỉ bộ nhớ/tài nguyên; monitoring: chỉ số vận hành liên tục, cảnh báo CPU, tỷ lệ lỗi/dịch vụ.",
        "caution": false,
        "points": [
          "Dynamic analysis: quan sát khi chạy, rò rỉ bộ nhớ/tài nguyên",
          "monitoring: chỉ số vận hành liên tục, cảnh báo CPU, tỷ lệ lỗi/dịch vụ."
        ]
      },
      {
        "cue": "Unit framework – Test harness",
        "answer": "Framework đơn vị: cấu trúc ca, assertion, chạy tự động; test harness: driver, stub, tiện ích hỗ trợ thực thi và kết quả.",
        "caution": false,
        "points": [
          "Framework đơn vị: cấu trúc ca, assertion, chạy tự động",
          "test harness: driver, stub, tiện ích hỗ trợ thực thi và kết quả."
        ]
      },
      {
        "cue": "CI – Quản lý cấu hình",
        "answer": "Continuous integration: tích hợp, build, chạy test khi đẩy mã; configuration management: phiên bản sản phẩm/testware, truy xuất bản build.",
        "caution": false,
        "points": [
          "Continuous integration: tích hợp, build, chạy test khi đẩy mã",
          "configuration management: phiên bản sản phẩm/testware, truy xuất bản build."
        ]
      },
      {
        "cue": "Requirement – Defect tool",
        "answer": "Requirement tool: quản lý yêu cầu và truy vết thay đổi; defect tool: ghi, phân loại, ưu tiên, theo dõi vòng đời lỗi.",
        "caution": false,
        "points": [
          "Requirement tool: quản lý yêu cầu và truy vết thay đổi",
          "defect tool: ghi, phân loại, ưu tiên, theo dõi vòng đời lỗi."
        ]
      },
      {
        "cue": "Data-driven – Keyword-driven",
        "answer": "Data-driven: cùng script, nhiều bộ dữ liệu bên ngoài; keyword-driven: từ khóa mô tả thao tác, ánh xạ tới hàm thực thi, có thể kết hợp dữ liệu.",
        "caution": false,
        "points": [
          "Data-driven: cùng script, nhiều bộ dữ liệu bên ngoài",
          "keyword-driven: từ khóa mô tả thao tác, ánh xạ tới hàm thực thi, có thể kết hợp dữ liệu."
        ]
      },
      {
        "cue": "TDD – BDD – ATDD – MBT",
        "answer": "TDD: Red–Green–Refactor; BDD: hành vi Given–When–Then; ATDD: ví dụ chấp nhận trước viết mã; MBT: sinh ca từ mô hình.",
        "caution": false,
        "points": [
          "TDD: Red–Green–Refactor",
          "BDD: hành vi Given–When–Then",
          "ATDD: ví dụ chấp nhận trước viết mã",
          "MBT: sinh ca từ mô hình."
        ]
      },
      {
        "cue": "Lợi ích tự động hóa",
        "answer": "Lặp lại, nhất quán, tiết kiệm thời gian cho công việc lặp, thu thập số liệu khách quan. Không tự tăng chất lượng hay thay thế mọi kiểm thử thủ công.",
        "caution": false,
        "points": [
          "Lặp lại, nhất quán, tiết kiệm thời gian cho công việc lặp, thu thập số liệu khách quan.",
          "Không tự tăng chất lượng hay thay thế mọi kiểm thử thủ công."
        ]
      },
      {
        "cue": "Rủi ro tự động hóa",
        "answer": "Đánh giá thấp công sức học/cấu hình/bảo trì; kỳ vọng phi thực tế; phụ thuộc công cụ, kịch bản lỗi thời; duy trì script cùng thay đổi sản phẩm.",
        "caution": false,
        "points": [
          "Đánh giá thấp công sức học/cấu hình/bảo trì",
          "kỳ vọng phi thực tế",
          "phụ thuộc công cụ, kịch bản lỗi thời",
          "duy trì script cùng thay đổi sản phẩm."
        ]
      },
      {
        "cue": "Chọn và triển khai công cụ",
        "answer": "Phân tích nhu cầu, tương thích/chi phí, thử nghiệm nhỏ (pilot), lập kế hoạch, đào tạo, hướng dẫn, triển khai dần; thu phản hồi và đo sử dụng thực tế.",
        "caution": false,
        "points": [
          "Phân tích nhu cầu, tương thích/chi phí.",
          "Thử nghiệm nhỏ (pilot), lập kế hoạch.",
          "Đào tạo, hướng dẫn, triển khai dần.",
          "Thu phản hồi và đo sử dụng thực tế."
        ]
      },
      {
        "cue": "Mục đích pilot",
        "answer": "Kiểm tra cách dùng, tổ chức và bảo trì công cụ trong phạm vi nhỏ trước mở rộng, không triển khai đại trà ngay.",
        "caution": false,
        "points": [
          "Kiểm tra cách dùng, tổ chức và bảo trì công cụ trong phạm vi nhỏ trước mở rộng, không triển khai đại trà ngay."
        ]
      },
      {
        "cue": "Theo đáp án quiz cần nhớ",
        "answer": "Quiz hỏi công cụ hỗ trợ kiểm thử tĩnh chọn review + static analysis + coverage; về lý thuyết coverage đo khi chạy thuộc hỗ trợ động. Câu bắt đầu triển khai tự động hóa quiz chọn đào tạo đội ngũ.",
        "caution": true,
        "points": [
          "Quiz hỏi công cụ hỗ trợ kiểm thử tĩnh chọn review + static analysis + coverage",
          "về lý thuyết coverage đo khi chạy thuộc hỗ trợ động.",
          "Câu bắt đầu triển khai tự động hóa quiz chọn đào tạo đội ngũ."
        ]
      }
    ]
  }
};
