# Module 6, bài 4. Đọc kết quả và tách dữ liệu theo nhóm

> Tài liệu tự học, biên soạn độc lập. An Lương, Đại Lộ và mọi số liệu là giả định.
> Khóa học tham khảo: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization

## 1. Mục tiêu học tập

- Diễn giải kết quả của cả bộ câu hỏi.
- Quyết định khi nào cần tách dữ liệu.

## 2. Đọc kết quả của cả bộ

Kết quả tháng đầu của An Lương, mỗi câu chạy 30 lần:

| Nhóm | Kết quả |
|---|---|
| Khám phá | Xuất hiện trong 15% câu trả lời có nhắc thương hiệu |
| Xác thực | AI trả lời đúng "có" trong 90% câu trả lời |
| Độ chính xác | 40% câu trả lời nêu bảng giá cũ |
| Cạnh tranh | Thắng khi hỏi về chấm công, thua khi hỏi về giá |
| Nhận thức thị trường | AI nêu giá, giao diện và hỗ trợ, không nêu khả năng xử lý ca |

Từ bảng trên, có thể rút ra ba điều:

- AI biết năng lực của An Lương nhưng ít giới thiệu. Đây là vấn đề về niềm tin (trust problem), cần bằng chứng từ bên ngoài.
- Bảng giá cũ có thể góp phần khiến An Lương thua khi so sánh về giá. Đây là giả thuyết cần kiểm tra.
- Người mua không được nhắc về khả năng xử lý ca. An Lương nên có bài hướng dẫn chọn phần mềm cho nhà máy.

**Thứ tự hành động**

1. Tìm và cập nhật các trang đang ghi giá cũ.
2. Mời khách hàng là nhà máy viết đánh giá trung thực.
3. Viết bài hướng dẫn về tiêu chí chọn phần mềm.

Việc sửa giá được làm trước vì chi phí thấp và thông tin đang sai.

## 3. Tách dữ liệu theo nhóm

Điểm hiển thị (Visibility Score) chung là số trung bình của nhiều nhóm người hỏi. AI có thể trả lời khác nhau tùy vào vai trò, khu vực hoặc ngôn ngữ của người hỏi. Vì vậy, một điểm chung ổn định vẫn có thể che một nhóm có kết quả rất thấp.

Tách dữ liệu là xem riêng từng nhóm. Điều cần chú ý là chênh lệch giữa nhóm đó và mức chung trên cùng bộ câu hỏi, không phải điểm riêng của nhóm. Điểm 30% có thể là thấp nếu mức chung là 60%, nhưng là bình thường nếu mức chung cũng là 30%. Chẳng hạn, mức chung của An Lương là 40%, còn nhóm giám đốc nhà máy chỉ có 12%. Chênh lệch 28 điểm cho thấy nội dung hiện tại chưa phục vụ nhóm này.

Trước khi hành động, cần xem số câu hỏi của nhóm. Khi một nhóm chỉ có vài câu hỏi, một câu trả lời thay đổi cũng làm điểm dao động mạnh. Kết quả như vậy chỉ nên xem là gợi ý, và cần thêm câu hỏi để kiểm tra.

Cũng không nên tách mọi thứ. Mỗi lần tách làm báo cáo dài hơn và số câu hỏi trong từng nhóm ít đi. Trước khi tách, hãy tự hỏi: "Nếu nhóm này thấp hơn, ta sẽ làm gì khác?" Với vai trò (persona), hành động có thể là viết nội dung riêng. Với khu vực (region), có thể là làm trang địa phương hoặc tìm đối tác tại chỗ. Với ngôn ngữ (language), có thể là viết nội dung theo cách người dùng ngôn ngữ đó tìm kiếm. Nếu không có hành động nào, chưa cần tách.

## 4. Câu hỏi ôn tập

1. Bộ câu hỏi có 20 câu khám phá và không có loại nào khác. Doanh nghiệp sẽ không biết được điều gì?
2. Điểm hiển thị tăng từ 20% lên 35% sau khi thêm 10 câu có tên thương hiệu. Hãy nhận xét.

<details>
<summary>Gợi ý trả lời</summary>

1. Doanh nghiệp không biết AI có hiểu đúng năng lực không, thông tin có chính xác không, AI chọn ai khi so sánh và AI dùng tiêu chí nào.
2. Mức tăng có thể đến từ các câu mới, vì câu có tên thương hiệu dễ nhắc đến thương hiệu. Cần so sánh trên bộ câu hỏi cũ.

</details>
