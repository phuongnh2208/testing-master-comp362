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
    ],
    "tables": [
      {
        "title": "Testing, Debugging, QA và QC",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Testing – Kiểm thử",
            "Đánh giá chất lượng, phát hiện lỗi, giảm rủi ro.",
            "Phát hiện, đánh giá"
          ],
          [
            "Debugging – Gỡ lỗi",
            "Tìm nguyên nhân, phân tích và sửa khiếm khuyết.",
            "Tìm nguyên nhân, sửa"
          ],
          [
            "QA – Quality Assurance",
            "Định hướng quy trình, cố gắng phòng ngừa lỗi.",
            "Quy trình, phòng ngừa"
          ],
          [
            "QC – Quality Control",
            "Định hướng sản phẩm, kiểm tra chất lượng đầu ra; testing thuộc QC.",
            "Sản phẩm, phát hiện"
          ]
        ],
        "tip": "Nếu đề hỏi phát hiện vấn đề → Testing; tìm nguyên nhân và sửa → Debugging; phòng ngừa qua quy trình → QA."
      },
      {
        "title": "Error – Defect – Failure – Root cause",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Error (Mistake)",
            "Sai sót của con người khi hiểu, thiết kế hoặc viết mã.",
            "Con người làm sai"
          ],
          [
            "Defect / Fault (Bug)",
            "Khiếm khuyết trong sản phẩm công việc.",
            "Mã/tài liệu sai"
          ],
          [
            "Failure",
            "Hành vi thực tế của hệ thống không đúng khi chạy.",
            "Kết quả thực tế sai"
          ],
          [
            "Root cause",
            "Nguyên nhân gốc dẫn đến vấn đề.",
            "Vì sao lỗi xuất hiện?"
          ]
        ],
        "tip": "Sai sót của con người có thể tạo defect; khi thực thi defect có thể gây failure."
      },
      {
        "title": "Verification – Validation",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Verification (Xác minh)",
            "Đối chiếu với yêu cầu đã quy định.",
            "Đúng đặc tả?"
          ],
          [
            "Validation (Xác nhận)",
            "Đánh giá đáp ứng nhu cầu và mục đích sử dụng.",
            "Đúng nhu cầu thực tế?"
          ]
        ],
        "tip": "Verification = làm sản phẩm đúng đặc tả; Validation = làm đúng sản phẩm người dùng cần."
      },
      {
        "title": "Bảy nguyên lý kiểm thử – nhận diện tình huống",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Testing shows presence of defects",
            "Có thể chứng minh sự tồn tại lỗi, không chứng minh không còn lỗi.",
            "Không chứng minh hết lỗi"
          ],
          [
            "Exhaustive testing is impossible",
            "Không thể kiểm tra mọi đầu vào, đường đi và tình huống.",
            "Vô hạn tổ hợp"
          ],
          [
            "Early testing",
            "Phát hiện sớm để giảm chi phí sửa và làm lại.",
            "Bắt đầu từ yêu cầu"
          ],
          [
            "Defect clustering",
            "Một số ít thành phần chứa nhiều khiếm khuyết.",
            "Lỗi tập trung"
          ],
          [
            "Pesticide paradox",
            "Lặp mãi bộ test không đổi thì ít phát hiện lỗi mới.",
            "Bộ test cũ"
          ],
          [
            "Context-dependent testing",
            "Cách kiểm thử phụ thuộc mục đích, loại hệ thống và rủi ro.",
            "Khác bối cảnh"
          ],
          [
            "Absence-of-errors fallacy",
            "Không lỗi nhưng không đáp ứng nhu cầu vẫn thất bại.",
            "Đúng đặc tả, không hữu ích"
          ]
        ],
        "tip": "Chọn nguyên lý khớp dấu hiệu trong câu, không chọn theo từ 'lỗi' chung chung."
      },
      {
        "title": "Phân biệt sản phẩm kiểm thử (Testware)",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Test basis",
            "Tài liệu/căn cứ để xây dựng kiểm thử.",
            "Yêu cầu, thiết kế"
          ],
          [
            "Test object",
            "Sản phẩm hoặc thành phần được kiểm thử.",
            "Kiểm cái gì?"
          ],
          [
            "Test objective",
            "Mục tiêu cần đạt khi kiểm thử.",
            "Vì sao kiểm?"
          ],
          [
            "Test condition",
            "Khía cạnh có thể kiểm chứng, được xác định từ basis.",
            "Điều gì cần kiểm?"
          ],
          [
            "Test case",
            "Điều kiện, đầu vào, hành động và kết quả mong đợi.",
            "Một ca kiểm thử"
          ],
          [
            "Test suite",
            "Tập hợp nhiều test case.",
            "Bộ ca"
          ],
          [
            "Test procedure",
            "Thứ tự và cách thực hiện các ca kiểm thử.",
            "Chuỗi thực hiện"
          ],
          [
            "Test oracle",
            "Căn cứ xác định kết quả mong đợi/đúng.",
            "Biết đúng nhờ đâu?"
          ],
          [
            "Testware",
            "Sản phẩm công việc dùng hỗ trợ kiểm thử.",
            "Toàn bộ tài liệu, dữ liệu, ca…"
          ]
        ],
        "tip": "Basis là nguồn đầu vào; condition là điều cần kiểm; case là cách kiểm cụ thể; oracle xác định kết quả đúng."
      },
      {
        "title": "Hoạt động kiểm thử và đầu ra",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Test planning",
            "Xác định mục tiêu, phạm vi, cách tiếp cận, nguồn lực.",
            "Kế hoạch"
          ],
          [
            "Monitoring / Control",
            "Theo dõi thực tế và điều chỉnh theo kế hoạch.",
            "Báo tiến độ, điều chỉnh"
          ],
          [
            "Test analysis",
            "Phân tích test basis để xác định test condition.",
            "Điều kiện kiểm thử"
          ],
          [
            "Test design",
            "Thiết kế test case và dữ liệu cần thiết.",
            "Ca kiểm thử"
          ],
          [
            "Test implementation",
            "Chuẩn bị môi trường, dữ liệu, bộ ca và thứ tự chạy.",
            "Test procedure, lịch chạy"
          ],
          [
            "Test execution",
            "Thực thi, so sánh kết quả, ghi log và báo cáo lỗi.",
            "Chạy ca, ghi kết quả"
          ],
          [
            "Test completion",
            "Tổng kết kết quả, lưu testware và bài học.",
            "Báo cáo cuối"
          ]
        ],
        "tip": "Analysis trả lời kiểm gì; design trả lời kiểm như thế nào; implementation chuẩn bị chạy; execution thực sự chạy."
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
    ],
    "tables": [
      {
        "title": "Bốn cấp độ kiểm thử",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Component / Unit",
            "Kiểm tra đơn vị riêng lẻ như hàm, lớp, module.",
            "Đơn vị độc lập"
          ],
          [
            "Integration",
            "Kiểm tra giao tiếp và giao diện giữa thành phần hoặc hệ thống.",
            "Tương tác, API"
          ],
          [
            "System",
            "Kiểm tra hệ thống hoàn chỉnh theo yêu cầu.",
            "Toàn hệ thống"
          ],
          [
            "Acceptance",
            "Đánh giá mức đáp ứng nhu cầu kinh doanh và sự sẵn sàng sử dụng.",
            "Khách hàng, người dùng"
          ]
        ],
        "tip": "Hàm độc lập → Component; tương tác thành phần → Integration; toàn hệ thống → System; người dùng/nghiệp vụ → Acceptance."
      },
      {
        "title": "Các hình thức Acceptance Testing",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "User Acceptance (UAT)",
            "Người dùng dự kiến hoặc đại diện kiểm chứng nhu cầu nghiệp vụ.",
            "Quy trình kinh doanh"
          ],
          [
            "Operational Acceptance (OAT)",
            "Quản trị viên, vận hành đánh giá khả năng triển khai, sao lưu, khôi phục.",
            "Vận hành, backup, restore"
          ],
          [
            "Contractual / Regulatory Acceptance",
            "Đánh giá tuân thủ hợp đồng hoặc quy định.",
            "Điều khoản, luật"
          ],
          [
            "Alpha",
            "Thử tại môi trường do tổ chức phát triển kiểm soát, thường bởi người ngoài nhóm phát triển.",
            "Môi trường của nhà phát triển"
          ],
          [
            "Beta",
            "Người dùng thử trong môi trường thực tế của họ.",
            "Môi trường người dùng"
          ]
        ],
        "tip": "Vận hành hỏi sao lưu/khôi phục; alpha và beta khác nhau chủ yếu ở môi trường thử."
      },
      {
        "title": "Functional và Non-functional testing",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Functional",
            "Kiểm chức năng có làm đúng yêu cầu nghiệp vụ không.",
            "Tính năng, tính toán"
          ],
          [
            "Performance",
            "Tốc độ, thời gian phản hồi, thông lượng và tải.",
            "Nhanh, tải"
          ],
          [
            "Reliability",
            "Khả năng hoạt động ổn định, chịu lỗi và phục hồi.",
            "Ổn định, khôi phục"
          ],
          [
            "Usability",
            "Mức dễ sử dụng và học cách sử dụng.",
            "Dễ dùng"
          ],
          [
            "Security",
            "Bảo vệ tài sản, dữ liệu và kiểm soát truy cập.",
            "Phân quyền, bảo mật"
          ],
          [
            "Compatibility",
            "Khả năng tương thích với nền tảng hoặc hệ thống khác.",
            "Trình duyệt, nền tảng"
          ]
        ],
        "tip": "Làm đúng nghiệp vụ là chức năng; chất lượng cách thực hiện là phi chức năng."
      },
      {
        "title": "Confirmation – Regression – Maintenance testing",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Confirmation (Re-testing)",
            "Chạy lại kiểm thử thất bại trước đó để xác nhận bản sửa.",
            "Lỗi cũ đã hết?"
          ],
          [
            "Regression",
            "Kiểm thử để phát hiện hệ quả ngoài ý muốn của thay đổi.",
            "Vùng khác bị ảnh hưởng?"
          ],
          [
            "Maintenance testing",
            "Kiểm thử hệ thống đang vận hành khi sửa, chuyển đổi hoặc ngừng sử dụng.",
            "Sản phẩm đang dùng, thay đổi"
          ]
        ],
        "tip": "Sau sửa lỗi, confirmation kiểm đúng lỗi cũ; regression tìm tác dụng phụ ở nơi khác."
      },
      {
        "title": "Mô hình phát triển và cách tiếp cận test-first",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Sequential (Waterfall)",
            "Các giai đoạn lần lượt theo trình tự.",
            "Tuần tự"
          ],
          [
            "V-model",
            "Hoạt động kiểm thử tương ứng với hoạt động phát triển; chuẩn bị kiểm thử sớm.",
            "Hai nhánh tương ứng"
          ],
          [
            "Iterative / Incremental",
            "Các vòng lặp cải tiến và/hoặc cung cấp thêm phần sản phẩm.",
            "Lặp, tăng trưởng"
          ],
          [
            "TDD",
            "Viết test thất bại, viết mã đủ đạt, refactor.",
            "Red – Green – Refactor"
          ],
          [
            "ATDD",
            "Nghiệp vụ, dev và tester thống nhất ví dụ chấp nhận trước mã.",
            "Acceptance trước"
          ],
          [
            "BDD",
            "Mô tả hành vi mong đợi bằng ví dụ có ngôn ngữ chung.",
            "Given – When – Then"
          ]
        ],
        "tip": "TDD dùng unit test trước mã; ATDD thống nhất tiêu chí chấp nhận; BDD mô tả hành vi."
      },
      {
        "title": "Top-down – Bottom-up – Stub – Driver",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Top-down",
            "Tích hợp từ cấp cao xuống cấp thấp; thường dùng stub cho phần thấp chưa có.",
            "Từ trên xuống, Stub"
          ],
          [
            "Bottom-up",
            "Tích hợp từ cấp thấp lên cấp cao; thường dùng driver thay phần gọi phía trên.",
            "Từ dưới lên, Driver"
          ],
          [
            "Stub",
            "Giả lập thành phần được gọi, trả kết quả cho thành phần đang kiểm.",
            "Callee, được gọi"
          ],
          [
            "Driver",
            "Gọi thành phần đang kiểm và truyền đầu vào.",
            "Caller, gọi"
          ]
        ],
        "tip": "Stub thay thành phần được gọi; driver thay thành phần thực hiện lời gọi."
      },
      {
        "title": "Các dạng thay đổi trong bảo trì",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Modification",
            "Vá lỗi, cải tiến, nâng cấp thành phần/COTS.",
            "Sửa, nâng cấp"
          ],
          [
            "Migration",
            "Chuyển hệ điều hành, nền tảng hoặc dữ liệu.",
            "Chuyển đổi"
          ],
          [
            "Retirement",
            "Ngừng hệ thống, kiểm lưu trữ và khả năng truy xuất dữ liệu.",
            "Ngừng sử dụng"
          ],
          [
            "Impact analysis",
            "Xác định phần có thể bị ảnh hưởng bởi thay đổi trước khi chọn phạm vi test.",
            "Vùng ảnh hưởng"
          ]
        ],
        "tip": "Modification sửa/nâng cấp; Migration chuyển môi trường; Retirement ngừng sử dụng; Impact analysis khoanh vùng ảnh hưởng."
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
      },
      {
        "title": "Static – Dynamic – Review – Static analysis",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Static testing",
            "Đánh giá sản phẩm công việc không thực thi chương trình.",
            "Không chạy"
          ],
          [
            "Dynamic testing",
            "Thực thi phần mềm, quan sát hành vi và kết quả.",
            "Chạy chương trình"
          ],
          [
            "Review",
            "Người xem xét tài liệu/mã để phát hiện vấn đề.",
            "Đánh giá thủ công"
          ],
          [
            "Static analysis",
            "Phân tích cấu trúc mã hoặc sản phẩm công việc bằng công cụ.",
            "Mã chết, biến chưa gán"
          ]
        ],
        "tip": "Không chạy chương trình → Static; chạy → Dynamic; người xem xét → Review; công cụ phân tích mã → Static analysis."
      },
      {
        "title": "Kỹ thuật Review – cách chọn theo dấu hiệu",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Ad-hoc",
            "Đánh giá tự do dựa kinh nghiệm, ít hướng dẫn.",
            "Tự do"
          ],
          [
            "Checklist-based",
            "Đánh giá dựa danh sách câu hỏi/vấn đề cần xem.",
            "Danh sách"
          ],
          [
            "Scenario-based",
            "Đi theo một kịch bản hoặc tình huống cụ thể.",
            "Kịch bản"
          ],
          [
            "Role-based",
            "Đánh giá từ trách nhiệm/vai trò được chỉ định.",
            "Vai trò"
          ],
          [
            "Perspective-based",
            "Đọc sản phẩm theo góc nhìn và nhu cầu của một bên liên quan, có thể tạo sản phẩm dẫn xuất.",
            "Góc nhìn cụ thể"
          ]
        ],
        "tip": "Checklist dùng danh sách; scenario đi theo kịch bản; role nhìn theo vai trò; perspective đặt mình vào góc nhìn cụ thể."
      },
      {
        "title": "Các bước trong quy trình Review",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Planning",
            "Xác định mục tiêu, phạm vi, loại review và nguồn lực.",
            "Lập kế hoạch"
          ],
          [
            "Initiate review",
            "Phân phối sản phẩm, giải thích mục tiêu và cung cấp tài liệu.",
            "Chuẩn bị, phân phối"
          ],
          [
            "Individual review",
            "Từng reviewer xem xét và ghi vấn đề.",
            "Đọc riêng"
          ],
          [
            "Issue communication & analysis",
            "Trao đổi, phân tích và quyết định cách xử lý phát hiện.",
            "Thảo luận, phân tích"
          ],
          [
            "Fixing & reporting",
            "Sửa khiếm khuyết, ghi kết quả, xác định tình trạng review.",
            "Sửa, tổng kết"
          ]
        ],
        "tip": "Individual review là tự đọc; issue communication là chia sẻ và phân tích; fixing là sửa và báo cáo."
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
    ],
    "tables": [
      {
        "title": "Hộp đen – Hộp trắng – Dựa trên kinh nghiệm",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Black-box",
            "Thiết kế từ đặc tả/hành vi bên ngoài.",
            "Đặc tả, đầu vào/đầu ra"
          ],
          [
            "White-box",
            "Thiết kế từ cấu trúc, logic hoặc luồng điều khiển bên trong.",
            "Mã, câu lệnh, nhánh"
          ],
          [
            "Experience-based",
            "Dựa kinh nghiệm, hiểu biết và trực giác người kiểm thử.",
            "Lỗi từng gặp"
          ]
        ],
        "tip": "Không cần mã → Black-box; cấu trúc mã → White-box; kiến thức và lỗi từng gặp → Experience-based."
      },
      {
        "title": "Phân biệt kỹ thuật hộp đen",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Equivalence Partitioning (EP)",
            "Chia miền hợp lệ/không hợp lệ, chọn đại diện mỗi lớp.",
            "Lớp tương đương"
          ],
          [
            "Boundary Value Analysis (BVA)",
            "Chọn giá trị ở biên và lân cận ranh giới.",
            "Min, max, sát biên"
          ],
          [
            "Decision Table",
            "Mỗi quy tắc khả thi kết hợp điều kiện và hành động.",
            "Tổ hợp quy tắc"
          ],
          [
            "State Transition",
            "Kiểm trạng thái, sự kiện, chuyển tiếp hợp lệ/không hợp lệ.",
            "Lịch sử, trạng thái trước"
          ],
          [
            "Use Case",
            "Kiểm luồng nghiệp vụ chính, thay thế và ngoại lệ.",
            "Tương tác người dùng–hệ thống"
          ]
        ],
        "tip": "EP chọn đại diện lớp; BVA chọn sát biên; decision table kết hợp điều kiện; state transition phụ thuộc trạng thái; use case theo luồng nghiệp vụ."
      },
      {
        "title": "BVA hai giá trị – ba giá trị và nhiều biến",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "2-value BVA",
            "Với miền nguyên hợp lệ [a,b], kiểm a−1, a, b, b+1 (loại trùng).",
            "Mỗi biên 2 giá trị"
          ],
          [
            "3-value BVA",
            "Kiểm a−1, a, a+1, b−1, b, b+1 (loại trùng).",
            "Mỗi biên 3 giá trị"
          ],
          [
            "Normal BVA (n biến)",
            "Mỗi lần thay một biến, với 5 giá trị gồm nominal; tổng 4n+1.",
            "4n+1"
          ],
          [
            "Robust BVA (n biến)",
            "Thêm giá trị ngay ngoài miền hợp lệ; mỗi lần thay một biến.",
            "6n+1"
          ],
          [
            "Worst-case BVA",
            "Lấy mọi tổ hợp 5 giá trị mỗi biến.",
            "5^n"
          ],
          [
            "Robust worst-case",
            "Lấy mọi tổ hợp 7 giá trị mỗi biến.",
            "7^n"
          ]
        ],
        "tip": "Các công thức nhiều biến theo giả thiết BVA cổ điển; không dùng thay thế cách đếm 2-value/3-value trên từng biên."
      },
      {
        "title": "Statement – Decision – Condition – Path coverage",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Statement coverage",
            "Câu lệnh khác nhau đã thực thi / tổng câu lệnh thực thi được × 100%.",
            "Số câu lệnh"
          ],
          [
            "Decision coverage",
            "Kết quả quyết định đã thực thi / tổng kết quả quyết định × 100%.",
            "True/False của quyết định"
          ],
          [
            "Condition coverage",
            "Mỗi điều kiện nguyên tử nhận true và false; tỷ lệ kết quả điều kiện đã đạt.",
            "Điều kiện con"
          ],
          [
            "Path coverage",
            "Các đường đi đã thực thi / tập đường đi xác định.",
            "Đường đi hoàn chỉnh"
          ]
        ],
        "tip": "100% decision thường kéo theo statement với cấu trúc khả thi thông thường; ngược lại không đảm bảo. Phủ điều kiện không đồng nghĩa phủ mọi tổ hợp."
      },
      {
        "title": "Error guessing – Exploratory – Checklist",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Error Guessing",
            "Dự đoán lỗi dựa vào lỗi hay gặp, kinh nghiệm.",
            "Đoán lỗi"
          ],
          [
            "Exploratory Testing",
            "Học, thiết kế và chạy test trong cùng quá trình; có thể theo charter.",
            "Khám phá đồng thời"
          ],
          [
            "Checklist-based Testing",
            "Thực hiện kiểm thử theo danh sách điểm cần kiểm.",
            "Danh sách"
          ]
        ],
        "tip": "Khám phá = học, thiết kế và thực thi đồng thời; không phải kiểm thử ngẫu nhiên vô mục đích."
      },
      {
        "title": "Các kỹ thuật kiểm thử cấu trúc khác",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Loop testing",
            "Kiểm 0, 1, nhiều lần lặp và giá trị biên theo đặc tả.",
            "Số lần lặp"
          ],
          [
            "Data-flow testing",
            "Kiểm luồng định nghĩa và sử dụng biến.",
            "Chưa khởi tạo, dùng sai biến"
          ]
        ],
        "tip": "Loop kiểm số lần lặp; data-flow kiểm điểm định nghĩa và sử dụng biến."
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
      },
      {
        "title": "Test strategy – Test approach – Test plan và tài liệu",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Test strategy",
            "Định hướng, nguyên tắc kiểm thử tổng thể của tổ chức.",
            "Chiến lược"
          ],
          [
            "Test approach",
            "Cách tiếp cận kiểm thử được chọn cho dự án.",
            "Áp dụng cụ thể"
          ],
          [
            "Test plan",
            "Mục tiêu, phạm vi, lịch, nguồn lực, tiêu chí và rủi ro.",
            "Kế hoạch thực hiện"
          ],
          [
            "Test design specification",
            "Xác định thiết kế và các ca kiểm thử cấp cao.",
            "Thiết kế ca"
          ],
          [
            "Test procedure specification",
            "Mô tả trình tự thực hiện kiểm thử.",
            "Thứ tự chạy"
          ]
        ],
        "tip": "Strategy là định hướng cấp tổ chức; approach là áp dụng cho dự án; plan là kế hoạch triển khai."
      },
      {
        "title": "Entry – Exit, Monitoring – Control",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Entry criteria",
            "Điều kiện phải đáp ứng để bắt đầu hoạt động kiểm thử.",
            "Build, môi trường sẵn sàng"
          ],
          [
            "Exit criteria",
            "Điều kiện kết thúc hoạt động kiểm thử.",
            "Đạt coverage, lỗi còn lại"
          ],
          [
            "Test monitoring",
            "Thu thập chỉ số, so sánh thực tế với kế hoạch.",
            "Theo dõi"
          ],
          [
            "Test control",
            "Hành động điều chỉnh phạm vi, lịch hoặc nguồn lực.",
            "Điều chỉnh"
          ]
        ],
        "tip": "Entry trước bắt đầu; Exit trước kết thúc; Monitoring phát hiện sai lệch; Control tác động để điều chỉnh."
      },
      {
        "title": "Progress report – Summary report và chỉ số",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Progress report",
            "Tình hình đang thực hiện, ca chạy/đạt/sai, vấn đề cản trở.",
            "Trong quá trình"
          ],
          [
            "Summary report",
            "Kết quả cuối đợt, exit criteria, sai lệch, rủi ro và bài học.",
            "Kết thúc"
          ],
          [
            "Tỷ lệ thực thi",
            "Số ca đã chạy / tổng ca kế hoạch × 100%.",
            "Đã chạy / kế hoạch"
          ],
          [
            "Tỷ lệ pass",
            "Số ca đạt / số ca đã chạy × 100%.",
            "Đạt / đã chạy"
          ],
          [
            "Tỷ lệ fail",
            "Số ca thất bại / số ca đã chạy × 100%.",
            "Fail / đã chạy"
          ]
        ],
        "tip": "Tỷ lệ thực thi lấy tổng kế hoạch làm mẫu số; pass/fail lấy số ca đã thực thi làm mẫu số."
      },
      {
        "title": "Product risk – Project risk – Residual risk",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Product risk",
            "Nguy cơ ảnh hưởng chất lượng sản phẩm, như mất dữ liệu, tính tiền sai.",
            "Chất lượng sản phẩm"
          ],
          [
            "Project risk",
            "Nguy cơ ảnh hưởng tiến độ, chi phí, nguồn lực dự án.",
            "Trễ, thiếu người/công cụ"
          ],
          [
            "Risk level",
            "Đánh giá dựa trên xác suất xảy ra và mức tác động.",
            "Likelihood × Impact (nếu đề dùng tích)"
          ],
          [
            "Residual risk",
            "Rủi ro còn lại sau biện pháp giảm thiểu.",
            "Rủi ro chưa hết"
          ],
          [
            "Risk-based testing",
            "Ưu tiên phạm vi, mức độ và nỗ lực test dựa trên rủi ro sản phẩm.",
            "Rủi ro cao kiểm trước"
          ]
        ],
        "tip": "Lỗi làm giảm chất lượng sản phẩm → product; thiếu người, thời gian hay công cụ → project."
      },
      {
        "title": "Ước lượng nỗ lực theo dữ liệu và chuyên gia",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Metrics-based",
            "Dựa số liệu lịch sử và dự án tương tự.",
            "Dữ liệu, chỉ số"
          ],
          [
            "Expert-based",
            "Dựa ý kiến chuyên gia, đồng thuận như Wideband Delphi, Planning Poker.",
            "Chuyên gia, bỏ phiếu"
          ],
          [
            "Three-point / PERT",
            "Ước lượng từ lạc quan O, khả dĩ M, bi quan P; nếu đề dùng PERT: E=(O+4M+P)/6.",
            "Ba điểm O, M, P"
          ]
        ],
        "tip": "Theo lý thuyết, Planning Poker là ước lượng chuyên gia; quiz CST từng chọn nhóm 1,5,6, nên xem ghi chú đáp án gốc."
      },
      {
        "title": "Phân biệt chiến lược kiểm thử",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Analytical",
            "Dựa phân tích rủi ro hoặc yêu cầu.",
            "Risk, requirements"
          ],
          [
            "Methodical",
            "Dựa tập điều kiện, checklist hoặc phân loại chuẩn.",
            "Checklist"
          ],
          [
            "Directed / Consultative",
            "Dựa chỉ dẫn hoặc tư vấn chuyên gia/bên liên quan.",
            "Chuyên gia định hướng"
          ],
          [
            "Reactive",
            "Phản ứng theo hệ thống và kết quả test; có thể dùng khám phá.",
            "Phản ứng, exploratory"
          ],
          [
            "Regression-averse",
            "Tập trung tránh lỗi hồi quy, duy trì bộ ca phù hợp.",
            "Tránh hồi quy"
          ],
          [
            "Process-compliant",
            "Tuân thủ quy trình hoặc chuẩn được xác định.",
            "Chuẩn, quy trình"
          ]
        ],
        "tip": "Từ khóa trong câu là cách dùng để chọn ca: risk → analytical, checklist → methodical, expert → consultative."
      },
      {
        "title": "Severity – Priority – Configuration management",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Severity",
            "Mức độ nghiêm trọng/ảnh hưởng của khiếm khuyết.",
            "Ảnh hưởng"
          ],
          [
            "Priority",
            "Mức ưu tiên và tính cấp bách khi xử lý.",
            "Sửa trước hay sau"
          ],
          [
            "Defect management",
            "Ghi, phân loại, phân công, sửa, xác nhận, đóng hoặc mở lại.",
            "Vòng đời lỗi"
          ],
          [
            "Configuration management",
            "Nhận dạng, kiểm soát phiên bản sản phẩm và testware.",
            "Phiên bản, tái lập"
          ]
        ],
        "tip": "Severity phản ánh tác động; priority phản ánh mức cần sửa sớm. Lỗi nặng không luôn có priority cao nhất."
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
    ],
    "tables": [
      {
        "title": "Công cụ quản lý – thiết kế – thực thi",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Test management tool",
            "Quản lý kế hoạch, độ truy vết, test case và kết quả.",
            "Kế hoạch, traceability"
          ],
          [
            "Test design tool",
            "Hỗ trợ tạo ca kiểm thử và dữ liệu.",
            "Sinh ca, dữ liệu"
          ],
          [
            "Test execution tool",
            "Thực hiện ca tự động và ghi kết quả, ví dụ Selenium.",
            "Chạy script"
          ],
          [
            "Requirement management tool",
            "Quản lý yêu cầu, thay đổi và liên kết với ca kiểm thử.",
            "Yêu cầu, truy vết"
          ],
          [
            "Defect management tool",
            "Ghi, phân loại, theo dõi trạng thái và vòng đời lỗi.",
            "Issue, defect"
          ]
        ],
        "tip": "Quản lý là theo dõi, thiết kế là sinh ca, thực thi là chạy và ghi kết quả."
      },
      {
        "title": "Static analysis – Review – Coverage – Dynamic analysis",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Static analysis tool",
            "Phân tích mã không chạy chương trình.",
            "Code smell, mã chết"
          ],
          [
            "Review tool",
            "Hỗ trợ nhận xét, trao đổi và theo dõi phát hiện review.",
            "Nhận xét tài liệu"
          ],
          [
            "Coverage tool",
            "Đo mức câu lệnh, nhánh hoặc cấu trúc đã được kiểm thử.",
            "Độ bao phủ"
          ],
          [
            "Dynamic analysis tool",
            "Quan sát chương trình lúc chạy, tìm vấn đề bộ nhớ/tài nguyên.",
            "Memory leak, runtime"
          ]
        ],
        "tip": "Theo lý thuyết, coverage đo khi chạy là công cụ hỗ trợ động; câu CST cụ thể từng chọn kèm coverage trong nhóm hỗ trợ tĩnh."
      },
      {
        "title": "Performance – Monitoring – CI – Configuration tool",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Performance testing tool",
            "Sinh tải, đo phản hồi/thông lượng; ví dụ LoadRunner.",
            "Load, response time"
          ],
          [
            "Monitoring tool",
            "Theo dõi dịch vụ và cảnh báo chỉ số vận hành.",
            "CPU, cảnh báo"
          ],
          [
            "Continuous Integration (CI)",
            "Tích hợp mã, build và chạy test khi có thay đổi.",
            "Pipeline, build"
          ],
          [
            "Configuration management tool",
            "Kiểm soát phiên bản mã, sản phẩm, testware.",
            "Version, truy xuất build"
          ]
        ],
        "tip": "Performance mô phỏng tải; Monitoring theo dõi chỉ số liên tục; CI tự động build/test; Configuration quản lý phiên bản."
      },
      {
        "title": "Unit framework – Test harness – Stub – Driver",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Unit test framework",
            "Cấu trúc viết, chạy và xác nhận ca kiểm thử đơn vị.",
            "Assertion, PHPUnit/JUnit"
          ],
          [
            "Test harness",
            "Môi trường và thành phần hỗ trợ chạy kiểm thử.",
            "Driver, stub, tiện ích"
          ],
          [
            "Stub",
            "Thay thành phần mà đơn vị đang kiểm gọi.",
            "Được gọi"
          ],
          [
            "Driver",
            "Thay thành phần gọi đơn vị đang kiểm.",
            "Gọi"
          ]
        ],
        "tip": "Framework cung cấp cấu trúc ca và assertion; harness chuẩn bị cơ chế hỗ trợ chạy, có thể gồm stub/driver."
      },
      {
        "title": "Data-driven – Keyword-driven",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Data-driven",
            "Cùng script chạy với nhiều dòng dữ liệu bên ngoài.",
            "Excel/CSV, nhiều dữ liệu"
          ],
          [
            "Keyword-driven",
            "Từ khóa biểu diễn hành động kiểm thử, ánh xạ tới hàm.",
            "Login, Click, Verify"
          ]
        ],
        "tip": "Data-driven thay dữ liệu, giữ logic script; Keyword-driven mô tả thao tác bằng từ khóa ánh xạ tới hàm."
      },
      {
        "title": "TDD – BDD – ATDD – MBT",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "TDD",
            "Viết test trước, viết mã để pass rồi refactor.",
            "Red – Green – Refactor"
          ],
          [
            "BDD",
            "Mô tả hành vi mong đợi bằng ví dụ có ngôn ngữ chung.",
            "Given – When – Then"
          ],
          [
            "ATDD",
            "Thống nhất ví dụ chấp nhận giữa nghiệp vụ, dev, tester trước mã.",
            "Acceptance trước"
          ],
          [
            "MBT",
            "Sinh test case từ mô hình hành vi/hệ thống.",
            "Model → test case"
          ]
        ],
        "tip": "MBT sinh ca từ mô hình; TDD viết test trước mã; BDD hành vi; ATDD tiêu chí chấp nhận."
      },
      {
        "title": "Chọn công cụ – Pilot – Triển khai và rủi ro",
        "headers": [
          "Khái niệm",
          "Phân biệt / ý cần nhớ",
          "Từ khóa chọn đáp án"
        ],
        "rows": [
          [
            "Tool selection",
            "Xét nhu cầu, tương thích, chi phí, kỹ năng, hỗ trợ.",
            "Chọn phù hợp"
          ],
          [
            "Pilot",
            "Thử nghiệm phạm vi nhỏ để đánh giá cách dùng, bảo trì và hiệu quả.",
            "Thử nhỏ"
          ],
          [
            "Rollout",
            "Đào tạo, triển khai dần, hỗ trợ và lấy phản hồi.",
            "Mở rộng có kiểm soát"
          ],
          [
            "Benefit",
            "Lặp lại, nhất quán, tiết kiệm việc lặp và số liệu khách quan.",
            "Hiệu quả công việc lặp"
          ],
          [
            "Risk",
            "Chi phí học/bảo trì, kỳ vọng phi thực tế, script lỗi thời, phụ thuộc công cụ.",
            "Không tự bảo đảm chất lượng"
          ]
        ],
        "tip": "Pilot là thử nhỏ trước nhân rộng; tự động hóa không loại bỏ kiểm thử thủ công hay nhu cầu bảo trì."
      }
    ]
  }
};
