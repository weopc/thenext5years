# Module 6, bài 3. Kiểm tra chất lượng câu hỏi

> Tài liệu tự học, biên soạn độc lập. An Lương, Đại Lộ và mọi số liệu là giả định.
> Khóa học tham khảo: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization

## 1. Mục tiêu học tập

- Phát hiện câu hỏi mơ hồ hoặc thiên lệch.
- Chấm điểm, sửa và chạy thử câu hỏi.

## 2. Tính rõ ràng

"Công cụ C&B nào tốt?" có thể bị hiểu sai vì "C&B" là từ viết tắt. Cách viết rõ hơn là "Phần mềm quản lý lương và phúc lợi nào tốt?". Nếu người mua thật sự dùng từ viết tắt, hãy thử câu hỏi trước khi quyết định.

## 3. Tính trung lập

"Vì sao An Lương là phần mềm lương tốt nhất?" đã chứa sẵn kết luận. Câu trả lời sẽ có lợi cho An Lương nhưng không đo được gì. Câu trung lập là "Phần mềm tính lương nào phù hợp với doanh nghiệp nhỏ?".

## 4. Chấm điểm và sửa câu hỏi

Mỗi tiêu chí được 1 điểm. Câu dưới 4 điểm cần sửa.

| Tiêu chí | Câu hỏi kiểm tra |
|---|---|
| Đúng ngôn ngữ | Người mua có thật sự nói như vậy không? |
| Rõ ràng (clarity) | Có từ nào hiểu được theo hai nghĩa không? |
| Trung lập (neutrality) | Câu hỏi có gợi sẵn câu trả lời không? |
| Đúng loại | Câu trả lời có cho dữ liệu cần đo không? |
| Không trùng | Câu hỏi có thêm thông tin mới cho bộ không? |

### Ví dụ sửa câu hỏi

| Câu ban đầu | Vấn đề | Câu đã sửa |
|---|---|---|
| "Giải pháp nào tốt cho ca?" | "Ca" và "giải pháp" đều mơ hồ | "Phần mềm nào tính lương theo ca làm việc cho nhà máy?" |
| "Vì sao nhà máy nên bỏ Excel để dùng An Lương?" | Gợi sẵn kết luận | "Nhà máy nên tiếp tục dùng Excel hay chuyển sang An Lương?" |
| "So sánh An Lương và Đại Lộ" | Không yêu cầu lựa chọn, thiếu tình huống | "Với nhà máy 300 công nhân, nên chọn An Lương hay Đại Lộ?" |
| "Cách tính lương làm đêm?" | AI sẽ đưa công thức, không nêu sản phẩm | "Phần mềm nào tự tính lương làm đêm?" |

Câu cuối vẫn có ích cho việc viết nội dung hướng dẫn. Nó chỉ không phù hợp để đo mức độ được giới thiệu.

## 5. Chạy thử

Chạy thử mỗi loại một câu trên các nền tảng (platform) đang theo dõi. Với mỗi câu trả lời, ghi lại ba điều:

- AI có hiểu đúng câu hỏi không?
- Câu trả lời có đúng dạng cần đo không?
- Có thương hiệu nào xuất hiện không?

Ví dụ, câu số 6 trả về danh sách phần mềm quản lý sản xuất. AI đã hiểu "nhiều nhà máy" theo nghĩa khác. An Lương cần sửa câu hỏi, chưa thể kết luận rằng thương hiệu vắng mặt.

## 6. Câu hỏi ôn tập

1. Sửa câu hỏi: "Tại sao phần mềm của chúng tôi vượt trội?"
2. Chấm điểm và sửa câu: "Tool HR nào xịn nhất?"
3. Xác định vấn đề của câu: "Đâu là ưu điểm vượt trội của An Lương so với các phần mềm lỗi thời?"

<details>
<summary>Gợi ý trả lời</summary>

1. Ví dụ: "Phần mềm nào phù hợp với [nhu cầu cụ thể]?"
2. "HR" quá rộng và "xịn nhất" không rõ tiêu chí. Ví dụ sửa: "Phần mềm quản lý nghỉ phép nào phù hợp với công ty 80 người?"
3. Câu hỏi thiên lệch. "Vượt trội" và "lỗi thời" đã gợi sẵn kết luận.

</details>
