# Bài 4 đến bài 10. Thực hành chẩn đoán sau kiểm định AEO

> Tài liệu tự học, biên soạn độc lập và sắp xếp theo trình tự giải quyết vấn đề, không theo trình tự của khóa học. Công ty An Lương và mọi số liệu là giả định.
> Bài học gốc nằm trong module "Your First AEO Audit": https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization

## 1. Mục tiêu học tập

Sau phần này, người học có thể:

- Xác định một thay đổi của chỉ số có đáng tin cậy không.
- Tìm nguyên nhân theo nền tảng (platform), câu hỏi và nguồn trích dẫn (citation source).
- Xác định vì sao một trang web không được AI trích dẫn (citation).
- Xử lý nhận xét tiêu cực và thông tin sai.
- Lập danh sách ưu tiên từ kết quả kiểm định.

## 2. Tình huống

An Lương cung cấp phần mềm tính lương. Báo cáo tháng này ghi điểm hiển thị (Visibility Score) của chủ đề "tính lương cho doanh nghiệp nhỏ" là 40%, bằng tháng trước. Trưởng nhóm marketing kết luận không có gì thay đổi. Các phần sau kiểm tra kết luận đó.

## 3. Phần A. Xác định thay đổi (bài 6, 7 và 9)

### 3.1. Tách số liệu theo nền tảng

| Nền tảng | Tháng trước | Tháng này |
|---|---|---|
| A | 30% | 50% |
| B | 50% | 30% |
| Trung bình | 40% | 40% |

Số trung bình không đổi vì hai thay đổi triệt tiêu nhau. Trên thực tế, An Lương có một kết quả cần duy trì và một vấn đề cần xử lý.

Không cần tách mọi chủ đề. Việc tách có ích khi các nền tảng thay đổi khác nhau. Nếu chúng thay đổi cùng chiều, số trung bình là đủ.

### 3.2. Đọc điểm cùng thứ hạng

Giả sử điểm tăng từ 40% lên 48% nhưng thứ hạng giảm từ 2 xuống 4. An Lương xuất hiện nhiều hơn, còn đối thủ (competitor) tăng nhanh hơn. Nếu báo cáo chỉ có điểm, người đọc sẽ hiểu sai tình hình.

### 3.3. Phân biệt thay đổi thật với dao động ngẫu nhiên

AI có thể trả lời khác nhau cho cùng một câu hỏi. Vì vậy, một thay đổi nhỏ có thể chỉ là ngẫu nhiên. Khóa học dùng ngưỡng gần đúng là hai lần sai số chuẩn (standard error).

Ví dụ, một câu hỏi được chạy 30 lần mỗi tháng. Điểm tăng từ 40% lên 60%.

- Sai số chuẩn của mỗi tháng là √(0,4 × 0,6 ÷ 30) ≈ 8,9%.
- Sai số chuẩn của mức chênh lệch là 8,9% × √2 ≈ 12,6%.
- Hai lần sai số chuẩn là khoảng 25%.

Mức tăng 20 điểm phần trăm vẫn nhỏ hơn 25. An Lương cần thêm dữ liệu trước khi kết luận.

### 3.4. Đọc từng câu hỏi

Sau khi xác định thay đổi đáng chú ý, cần xem ba lớp thông tin:

1. Câu hỏi nào tăng hoặc giảm nhiều nhất.
2. Câu trả lời nhắc đến ai và dẫn nguồn nào.
3. AI đã tìm kiếm những cụm từ nào trước khi trả lời. Khóa học gọi lớp này là query fan-out.

Lớp thứ ba thường gợi ý câu hỏi mới. Nếu AI hay tìm "phần mềm lương có chữ ký số" mà An Lương chưa theo dõi chủ đề này, công ty nên bổ sung.

## 4. Phần B. Tìm nguồn ảnh hưởng (bài 8)

### 4.1. Hai chỉ số trích dẫn

- Độ phủ trích dẫn (citation coverage) là tỷ lệ câu trả lời có dẫn website của doanh nghiệp.
- Tỷ trọng trích dẫn (citation share) là phần của doanh nghiệp trên tổng số trích dẫn.

Ví dụ, 100 câu trả lời có tổng cộng 400 trích dẫn. Website An Lương xuất hiện trong 20 câu với 24 trích dẫn. Độ phủ là 20 ÷ 100 = 20%. Tỷ trọng là 24 ÷ 400 = 6%.

### 4.2. So sánh hiển thị với trích dẫn

| Hiển thị | Trích dẫn | Ý nghĩa | Việc cần làm |
|---|---|---|---|
| Cao | Thấp | Nguồn khác đang mô tả thương hiệu | Kiểm tra nội dung của các nguồn đó |
| Thấp | Cao | AI đọc website nhưng ít nhắc tên thương hiệu | Nêu rõ tên và sản phẩm trong nội dung |

Trường hợp thứ hai có thể xảy ra khi An Lương có bài "Cách tính thuế thu nhập cá nhân" được trích nhiều, nhưng bài không cho biết công ty cung cấp phần mềm.

## 5. Phần C. Kiểm tra website (bài 4)

Một trang cần đạt ba điều kiện theo thứ tự.

| Điều kiện | Câu hỏi | Dấu hiệu không đạt | Hướng xử lý |
|---|---|---|---|
| Truy cập được (fetchable) | AI có mở được trang không? | Bot hầu như không ghé trang | Kiểm tra robots.txt, liên kết nội bộ (internal links), tốc độ và lập chỉ mục (indexing) |
| Được lựa chọn (chosen) | AI có chọn trang này thay vì trang khác không? | Bot ghé nhiều nhưng không trích dẫn | Bổ sung nguồn, chiều sâu và mức độ phù hợp |
| Trích xuất được (extractable) | AI có lấy được thông tin cụ thể không? | AI chỉ nhắc chung chung | Dùng tiêu đề rõ, số liệu và câu trả lời trực tiếp |

Cần sửa điều kiện đầu tiên không đạt. Ví dụ, nhóm nội dung của An Lương viết lại trang bảng giá ba lần nhưng không có kết quả. Nguyên nhân là robots.txt chặn trang này. Nhóm cần sửa cấu hình trước khi sửa nội dung.

## 6. Phần D. Xử lý nhận xét và thông tin sai (bài 10)

### 6.1. Phân biệt hai loại vấn đề

- Sắc thái (sentiment) cho biết AI mô tả thương hiệu tích cực hay tiêu cực.
- Kiểm chứng (FactCheck) cho biết thông tin có khớp với dữ liệu tham chiếu (ground truth) của doanh nghiệp không.

"Giao diện An Lương khó dùng" là nhận xét. "An Lương không hỗ trợ chữ ký số" là thông tin có thể kiểm chứng.

### 6.2. Các bước xử lý

1. Xem vấn đề xuất hiện rộng hay chỉ ở một chủ đề hoặc nền tảng.
2. Tìm trang chứa thông tin đó.
3. Mở trang và xác nhận thông tin vẫn còn.
4. Kiểm tra dữ liệu tham chiếu của doanh nghiệp có còn đúng không.
5. Sửa trang của mình, hoặc liên hệ chủ trang bên ngoài.

Bước 4 dễ bị bỏ qua. Nếu An Lương vừa đổi giá mà chưa cập nhật dữ liệu tham chiếu, hệ thống có thể báo một thông tin đúng là sai.

## 7. Phần E. Lập danh sách ưu tiên (bài 5)

Kết quả kiểm định được chia thành ba nhóm: cơ hội (opportunities), phản đối (objections) và thế mạnh (strengths). Mỗi mục cần ghi nguồn dữ liệu.

| Nhóm | Phát hiện của An Lương | Dữ liệu | Ưu tiên |
|---|---|---|---|
| Cơ hội | Trang bảng giá bị chặn | Lượt ghé của bot | 1 |
| Phản đối | "Hỗ trợ chậm" xuất hiện trên nhiều nền tảng và đang tăng | Sắc thái | 2 |
| Cơ hội | Giảm 20 điểm trên nền tảng B | Hiển thị theo nền tảng | 3, sau khi có thêm dữ liệu |
| Thế mạnh | Được khen dễ triển khai | Hiển thị và sắc thái | Duy trì, áp dụng cho trang khác |

Một nhận xét tiêu cực đơn lẻ chưa phải là xu hướng. Nhận xét lặp lại ở nhiều câu hỏi và nền tảng cần được xử lý. Nếu khách hàng thực sự nhận hỗ trợ chậm, An Lương phải cải thiện dịch vụ trước khi cải thiện nội dung.

## 8. Sai lầm thường gặp

- Kết luận từ số trung bình.
- Coi mọi thay đổi nhỏ là xu hướng.
- Sửa nội dung khi trang đang gặp lỗi kỹ thuật.
- Liên hệ trang bên ngoài trước khi mở trang để kiểm tra.
- Bỏ qua nhóm thế mạnh.

## 9. Tóm tắt

Trình tự chẩn đoán gồm năm câu hỏi:

1. Thay đổi nằm ở nền tảng và câu hỏi nào?
2. Thay đổi có vượt dao động ngẫu nhiên (noise) không?
3. AI đang dựa vào nguồn nào?
4. Trang của doanh nghiệp không đạt điều kiện nào?
5. Việc nào cần làm trước?

## 10. Câu hỏi ôn tập

1. Điểm tăng nhưng thứ hạng giảm có ý nghĩa gì?
2. Có 50 câu trả lời với 200 trích dẫn. Website của bạn xuất hiện trong 15 câu với 18 trích dẫn. Tính độ phủ và tỷ trọng.
3. Bot ghé một trang 500 lần nhưng AI không trích dẫn trang đó. Trang không đạt điều kiện nào?
4. AI nói sản phẩm của bạn thiếu một tính năng mà sản phẩm đã có. Nêu các bước xử lý.
5. Chọn một website bạn quản lý. Kiểm tra robots.txt và một trang quan trọng theo ba điều kiện ở mục 5.

<details>
<summary>Gợi ý trả lời</summary>

1. Thương hiệu xuất hiện nhiều hơn, nhưng đối thủ tăng nhanh hơn.
2. Độ phủ là 15 ÷ 50 = 30%. Tỷ trọng là 18 ÷ 200 = 9%.
3. Điều kiện được lựa chọn. Bot đã truy cập được trang.
4. Tìm trang chứa thông tin, mở trang để xác nhận, kiểm tra dữ liệu tham chiếu, rồi sửa trang của mình hoặc liên hệ chủ trang.
5. Không có đáp án cố định. Hãy ghi lại điều kiện đầu tiên không đạt.

</details>
