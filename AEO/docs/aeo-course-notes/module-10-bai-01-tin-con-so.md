# Module 10, bài 1. Khi nào nên tin một con số

> Tài liệu độc lập về chủ đề đọc hiểu dữ liệu AEO, viết từ kiến thức chung. Đây không phải bản soạn lại các bài của Profound. An Lương và số liệu là giả định.
> Khóa học để tham khảo: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization

## 1. Vì sao số liệu tự dao động

AI không trả lời giống hệt nhau ở mọi lần. Nếu hôm nay hỏi 30 lần và An Lương xuất hiện 12 lần, ngày mai có thể là 10 hoặc 14 lần dù không có gì thay đổi. Phần dao động này gọi là nhiễu (noise).

Nếu không tính đến nhiễu, nhóm sẽ ăn mừng khi điểm tăng ngẫu nhiên và lo lắng khi điểm giảm ngẫu nhiên. Nguy hiểm hơn, nhóm có thể gán kết quả đó cho một việc vừa làm.

## 2. Số lần hỏi ảnh hưởng thế nào

Càng hỏi nhiều lần, kết quả càng ổn định. Với điểm hiển thị (Visibility Score) khoảng 40%, 100 câu trả lời cho khoảng sai lệch gần 10 điểm phần trăm về mỗi phía. Với 400 câu trả lời, khoảng này còn gần 5 điểm. Muốn giảm sai lệch một nửa, cần số lần hỏi gấp bốn.

Đây chỉ là ước lượng, vì các câu trả lời không hoàn toàn độc lập với nhau. Nhưng nó đủ để rút ra một nguyên tắc: với 100 câu trả lời, mức tăng 3 điểm chưa nói lên điều gì.

## 3. Những dấu hiệu làm con số đáng tin hơn

Ngoài cỡ mẫu, hãy xem thay đổi có lặp lại không. Một mức tăng kéo dài ba kỳ đáng tin hơn một lần tăng vọt. Cũng nên xem thay đổi có xuất hiện ở nhiều câu hỏi không. Nếu cả chủ đề tăng chỉ nhờ một câu, đó là chuyện của câu hỏi ấy, chưa phải của chủ đề.

Cuối cùng, hãy tìm bằng chứng khác loại. Nếu điểm tăng cùng lúc với việc AI bắt đầu dẫn trang vừa cập nhật, lời giải thích trở nên hợp lý hơn.

## 4. Khi cách đo thay đổi

Con số có thể thay đổi vì thước đo thay đổi. Thêm câu hỏi dễ, bỏ một nền tảng (platform) hoặc đổi khoảng thời gian đều làm điểm khác đi. Trước khi so sánh hai kỳ, cần chắc rằng chúng dùng cùng bộ câu hỏi, cùng nền tảng và khoảng thời gian dài bằng nhau.

Khi buộc phải thay đổi cách đo, hãy ghi ngày thay đổi trên biểu đồ. Người đọc sau này sẽ không hiểu nhầm bước nhảy đó là kết quả thật.

## 5. Câu hỏi ôn tập

1. Điểm tăng từ 40% lên 43% dựa trên 100 câu trả lời. Có nên báo cáo là thành công không?
2. Muốn khoảng sai lệch giảm một nửa, cần tăng số câu trả lời lên bao nhiêu?
3. Nêu ba điều cần giống nhau khi so sánh hai kỳ.

<details>
<summary>Gợi ý trả lời</summary>

1. Chưa nên, vì mức tăng nhỏ hơn nhiều so với khoảng sai lệch.
2. Gấp bốn lần.
3. Bộ câu hỏi, nền tảng và độ dài khoảng thời gian.

</details>
