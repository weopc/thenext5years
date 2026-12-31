# Module 8, bài 1. Giúp AI truy cập và hiểu website

> Tài liệu độc lập về chủ đề On-Page AEO, viết từ kiến thức chung. Đây không phải bản soạn lại các bài của Profound. An Lương và số liệu là giả định.
> Module gốc để tham khảo: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization

## 1. Tín hiệu trên website là gì

Khi trả lời một câu hỏi, AI phải chọn trong rất nhiều trang. Tín hiệu (signal) là những gì trên trang giúp AI nhận ra trang nói về điều gì, thông tin có rõ không và có đáng dùng không. Tối ưu trên website (on-page AEO) là làm cho các tín hiệu đó rõ hơn.

Công việc này bắt đầu từ kỹ thuật. Nếu bot không mở được trang, mọi cải thiện về nội dung đều không có tác dụng. Vì vậy, khi một trang quan trọng không được trích dẫn (citation), hãy loại trừ lỗi kỹ thuật trước khi viết lại bài.

## 2. Bot có được phép vào không

Tệp robots.txt cho biết bot nào được truy cập phần nào của website. Lỗi thường gặp là chặn nhầm. Một quy tắc được thêm từ lúc thử nghiệm có thể còn sót lại sau khi website ra mắt.

Cần phân biệt mục đích của từng bot. OpenAI dùng GPTBot cho việc huấn luyện và OAI-SearchBot cho tìm kiếm trong ChatGPT. Doanh nghiệp không muốn nội dung được dùng để huấn luyện vẫn có thể cho phép bot tìm kiếm. Nếu chặn tất cả mà không phân biệt, doanh nghiệp có thể tự loại mình khỏi câu trả lời của AI.

Robots.txt không phải nơi duy nhất cần xem. Tường lửa hoặc dịch vụ chống bot cũng có thể chặn truy cập dù robots.txt cho phép. Nhật ký máy chủ (server log) cho biết bot thật sự nhận được trang hay nhận lỗi.

## 3. Bot nhìn thấy gì khi vào trang

Trình duyệt của người dùng chạy JavaScript rồi mới hiện đủ nội dung. Một số bot chỉ đọc HTML ban đầu. Khi đó, bảng giá do JavaScript tải về sẽ không tồn tại đối với bot.

Có thể kiểm tra bằng cách xem mã nguồn trang (view source) và tìm một câu quan trọng. Nếu câu đó không có trong mã nguồn, nên chuyển sang tạo HTML từ máy chủ (server-side rendering) hoặc tạo trang tĩnh. Không nên dùng công cụ Inspect để kiểm tra, vì công cụ này hiển thị trang sau khi JavaScript đã chạy.

## 4. Bot tìm thấy trang bằng cách nào

Trang quan trọng cần có liên kết từ những trang khác trong website. Liên kết nội bộ (internal link) vừa giúp bot tìm đến trang, vừa cho biết trang đó liên quan đến chủ đề nào. Chữ trên liên kết nên mô tả đích đến. "Cách tính lương ca đêm" cho nhiều thông tin hơn "xem thêm".

Sitemap giúp công cụ tìm kiếm biết danh sách trang và ngày cập nhật. Ngày này chỉ nên đổi khi nội dung thật sự thay đổi. Nếu mọi trang đều ghi ngày hôm nay, thông tin này mất giá trị.

## 5. Vai trò của schema

Dữ liệu có cấu trúc (schema markup) mô tả trang bằng định dạng máy đọc được. Nó cho biết trang là bài viết, sản phẩm hay tổ chức, cùng các chi tiết như tác giả và giá.

Schema giúp giảm nhầm lẫn, nhưng không làm nội dung yếu trở nên đáng tin. Google cũng cho biết không cần schema đặc biệt để xuất hiện trong tính năng AI của họ. Vì vậy, hãy xem schema là phần hoàn thiện, không phải bước đầu tiên. Nội dung trong schema phải khớp với nội dung người đọc nhìn thấy.

## 6. Câu hỏi ôn tập

1. Robots.txt cho phép bot, nhưng nhật ký máy chủ ghi lỗi 403. Nguyên nhân có thể là gì?
2. Vì sao nên dùng view source thay vì Inspect để kiểm tra?
3. Một trang có nội dung mơ hồ nhưng schema đầy đủ. Nên sửa phần nào trước?

<details>
<summary>Gợi ý trả lời</summary>

1. Tường lửa hoặc dịch vụ chống bot đang chặn truy cập.
2. View source cho thấy HTML ban đầu, gần với những gì bot không chạy JavaScript nhận được.
3. Sửa nội dung. Schema chỉ mô tả lại những gì trang đã có.

</details>
