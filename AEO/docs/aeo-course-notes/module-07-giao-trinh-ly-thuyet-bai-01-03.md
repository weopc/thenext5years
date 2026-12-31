# Chương 7 (Phần 1). Cơ sở lý thuyết của kiểm định AEO

> Tài liệu tự học, biên soạn độc lập trên cơ sở các khái niệm của khóa học *Introduction to Answer Engine Optimization* (Profound University). Các ví dụ tính toán là giả định.
> Khóa học gốc: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization

## Mục tiêu học tập

Sau khi hoàn thành phần này, người học có khả năng:

1. Trình bày khái niệm và các thành phần của kiểm định AEO (AEO audit).
2. Tính toán và diễn giải các chỉ số hiển thị, trích dẫn (citation) và tỷ lệ thắng (win rate).
3. Phân biệt ba phương pháp phân tích: xác thực, cạnh tranh và nhận thức thị trường (market perception).
4. Đề xuất hướng cải thiện phù hợp với từng loại vấn đề.

---

## 7.1. Kiểm định AEO

### 7.1.1. Các thành phần

Một cuộc kiểm định đầy đủ xem xét bốn phương diện: **mức độ hiển thị (visibility)**, **sắc thái đánh giá (sentiment)**, **nguồn trích dẫn (citation source)** và **độ chính xác (accuracy)**. Bốn phương diện này bổ sung cho nhau: một thương hiệu có mức hiển thị cao vẫn có thể gặp bất lợi nếu thông tin được cung cấp sai lệch.

### 7.1.2. Các chỉ số

**Điểm hiển thị (Visibility Score):**

> Điểm hiển thị = (Số câu trả lời có đề cập thương hiệu ÷ Số câu trả lời có đề cập ít nhất một thương hiệu) × 100%

*Ví dụ.* Trong 200 câu trả lời, 160 câu có đề cập thương hiệu, trong đó 48 câu đề cập thương hiệu X. Điểm hiển thị của X là 48 ÷ 160 = 30%.

**Thứ hạng hiển thị (Visibility Rank)** là vị trí tương đối của thương hiệu so với đối thủ (competitor) khi sắp xếp theo điểm hiển thị.

### 7.1.3. Diễn giải kết hợp

| Thứ hạng | Điểm | Diễn giải | Định hướng |
|---|---|---|---|
| Cao | Cao | Lợi thế ổn định | Duy trì |
| Cao | Thấp | Dẫn đầu trong lĩnh vực có mức hiển thị chung thấp | Gia tăng trích dẫn, bảo đảm nội dung nhất quán |
| Thấp | Cao | Hiện diện tốt nhưng kém đối thủ | Củng cố uy tín |
| Thấp | Thấp | Khoảng trống | Đánh giá mức độ ưu tiên |

**Nguyên tắc 1.** Giá trị trung bình có thể che khuất sự khác biệt. Do đó, cần phân tích theo từng câu truy vấn và từng nền tảng (platform).

---

## 7.2. Phân tích dữ liệu trích dẫn

### 7.2.1. Vai trò

Mức độ hiển thị phản ánh *kết quả*, còn dữ liệu trích dẫn giúp nhận diện *nguồn thông tin* góp phần hình thành kết quả đó. Vì vậy, dữ liệu trích dẫn có giá trị trực tiếp trong việc xác định hành động.

### 7.2.2. Các chỉ số

- **Tỷ trọng trích dẫn (Citation share):** tỷ lệ trích dẫn mà một trang hoặc tên miền (domain) nhận được trên tổng số trích dẫn.
- **Thứ hạng trích dẫn (Citation rank):** vị trí khi sắp xếp theo tỷ trọng; giá trị càng nhỏ thì vị trí càng cao.

### 7.2.3. Các nguyên tắc phân tích

**Nguyên tắc 2 (Phạm vi).** Ưu tiên câu truy vấn khám phá (discovery prompt), vì câu hỏi chứa tên thương hiệu có xu hướng làm tăng tỷ trọng của chính thương hiệu đó.

**Nguyên tắc 3 (Đồng cấp).** Chỉ so sánh các số liệu cùng cấp đo: trang với trang, tên miền với tên miền.

**Nguyên tắc 4 (Tương quan).** Đánh giá tỷ trọng trong tương quan với toàn lĩnh vực, không đánh giá theo giá trị tuyệt đối.

*Minh họa.* Khóa học đề cập trường hợp công ty Air: trong nhóm cạnh tranh của họ, không tên miền nào chiếm quá 4% tổng số trích dẫn. Điều này cho thấy lĩnh vực chưa có nguồn chi phối, do đó cơ hội tham gia còn rộng mở.

---

## 7.3. Ba phương pháp phân tích chuyên sâu

**Luận điểm trung tâm.** Việc được đề cập không đồng nghĩa với việc được mô tả chính xác, được lựa chọn, hoặc được đánh giá theo tiêu chí phù hợp.

### 7.3.1. Phân tích xác thực (Validation)

*Mục đích:* xác định công cụ trả lời (answer engine) có nhận biết đúng năng lực của thương hiệu hay không.

| Loại vấn đề | Biểu hiện | Định hướng |
|---|---|---|
| Vấn đề về niềm tin (trust problem) | Nhận biết đúng năng lực nhưng không đề xuất thương hiệu | Bổ sung bằng chứng từ bên thứ ba |
| Vấn đề về nhận thức (comprehension problem) | Không nêu được thông tin cụ thể về năng lực | Hoàn thiện nội dung và tài liệu trên website |

### 7.3.2. Phân tích cạnh tranh (Competitor)

*Mục đích:* xác định thương hiệu nào được lựa chọn khi so sánh trực tiếp.

> Tỷ lệ thắng tổng thể = Số lần được chọn ÷ Tổng số câu trả lời
>
> Tỷ lệ thắng có điều kiện = Số lần được chọn ÷ Số câu trả lời có nêu lựa chọn cụ thể

*Ví dụ.* Trong 100 câu trả lời, 30 câu chọn X, 20 câu chọn Y và 50 câu không nêu lựa chọn. Tỷ lệ thắng tổng thể của X là 30%; tỷ lệ thắng có điều kiện là 30 ÷ 50 = 60%.

Khóa học khuyến nghị theo dõi chỉ số thứ hai, vì chỉ số này không bị ảnh hưởng bởi các câu trả lời trung lập. (Tên gọi "có điều kiện" do người biên soạn đặt.)

### 7.3.3. Phân tích nhận thức thị trường (Market perception)

*Mục đích:* xác định các tiêu chí mà công cụ trả lời khuyến nghị người mua sử dụng khi đánh giá một ngành hàng.

Nếu các tiêu chí này không bao gồm điểm khác biệt của thương hiệu, cần phát triển nội dung ở cấp độ ngành nhằm cung cấp cho người mua cơ sở đánh giá đầy đủ hơn.

---

## Tóm tắt

1. Kiểm định AEO gồm bốn phương diện: hiển thị, sắc thái, trích dẫn và độ chính xác.
2. Điểm và thứ hạng hiển thị cần được diễn giải đồng thời.
3. Dữ liệu trích dẫn cần được phân tích đúng phạm vi, đồng cấp và trong tương quan với toàn lĩnh vực.
4. Ba phương pháp chuyên sâu lần lượt trả lời: AI có hiểu đúng, có lựa chọn, và có áp dụng tiêu chí phù hợp hay không.

## Câu hỏi ôn tập

**Nhận biết**
1. Nêu bốn phương diện của một cuộc kiểm định AEO.
2. Phân biệt điểm hiển thị và thứ hạng hiển thị.

**Thông hiểu**

3. Giải thích vì sao cần ưu tiên câu truy vấn khám phá khi phân tích trích dẫn.
4. Phân biệt vấn đề về niềm tin và vấn đề về nhận thức.

**Vận dụng**

5. Trong 150 câu trả lời, 45 câu chọn X, 30 câu chọn Y, 75 câu trung lập. Tính hai loại tỷ lệ thắng của X.
6. Một thương hiệu có tỷ trọng trích dẫn 3% ở cấp trang, đối thủ có 15% ở cấp tên miền. Nhận xét tính hợp lệ của phép so sánh.

<details>
<summary>Gợi ý trả lời</summary>

1. Xem mục 7.1.1.
2. Điểm phản ánh tần suất xuất hiện; thứ hạng phản ánh vị trí tương đối so với đối thủ.
3. Câu hỏi chứa tên thương hiệu làm tăng tỷ trọng của chính thương hiệu, không phản ánh tình huống người mua chưa biết đến thương hiệu.
4. Niềm tin: AI hiểu đúng nhưng không đề xuất. Nhận thức: AI không nêu được thông tin cụ thể.
5. Tổng thể: 45 ÷ 150 = 30%. Có điều kiện: 45 ÷ 75 = 60%.
6. Không hợp lệ do khác cấp đo; cần quy về cùng cấp trước khi so sánh.

</details>
