# Bài 1. Kiểm định AEO

> Tài liệu tự học, biên soạn độc lập. Công ty An Lương và số liệu của công ty này là giả định.
> Bài học gốc: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization/modules/your-first-aeo-audit/lessons/what-an-aeo-audit-produces-and-what-it-doesn-t

## 1. Mục tiêu học tập

Sau bài học, người học có thể:

- Trình bày khái niệm và bốn phương diện của kiểm định AEO (AEO audit).
- Tính điểm hiển thị (Visibility Score) và phân biệt chỉ số này với thứ hạng hiển thị (Visibility Rank).
- Đề xuất hướng cải thiện dựa trên hai chỉ số.

## 2. Cơ sở lý thuyết

### 2.1. Khái niệm

Kiểm định AEO đối chiếu điều doanh nghiệp muốn được biết đến với điều các công cụ trả lời (answer engine) đang nói. Kết quả cho biết thương hiệu mạnh ở đâu, vắng mặt ở đâu và có thể phát triển ở đâu.

### 2.2. Bốn phương diện

Kiểm định AEO xem xét bốn phương diện, vì mỗi phương diện chỉ cho biết một phần của vấn đề.

Phương diện đầu tiên là mức độ hiển thị (visibility), tức là AI có nhắc đến thương hiệu hay không. Đây là điều kiện ban đầu. Nếu AI không nhắc đến, người mua hỏi AI sẽ không biết thương hiệu tồn tại.

Tuy nhiên, được nhắc đến chưa chắc đã có lợi. AI có thể nhắc tên kèm lời chê, nên cần xem thêm sắc thái (sentiment). Một lời chê đơn lẻ chưa đáng lo. Lời chê lặp lại ở nhiều câu trả lời sẽ ảnh hưởng đến quyết định của người mua.

Phương diện thứ ba là độ chính xác (accuracy). AI có thể khen thương hiệu nhưng đưa sai giá hoặc sai tính năng. Người mua tin vào thông tin đó và thất vọng khi biết sự thật.

Phương diện cuối cùng là nguồn trích dẫn (citation source). Ba phương diện trên cho biết AI nói gì. Nguồn trích dẫn giúp tìm ra AI dựa vào đâu để nói như vậy. Khi phát hiện AI nói sai giá, doanh nghiệp cần xem nguồn để biết phải sửa ở trang nào.

### 2.3. Công thức

> Điểm hiển thị (Visibility Score) = Số câu có nhắc thương hiệu ÷ Số câu có nhắc ít nhất một thương hiệu × 100%

Điểm dễ nhầm nằm ở mẫu số. Mẫu số không phải là tổng số câu trả lời, mà chỉ gồm những câu có nhắc tên thương hiệu nào đó.

Lý do là không phải câu trả lời nào cũng giới thiệu sản phẩm. Có lúc AI chỉ hướng dẫn cách làm. Ở những câu đó, không thương hiệu nào có cơ hội xuất hiện, nên việc bạn vắng mặt không phải là thua kém. Nếu vẫn tính những câu này, điểm sẽ thấp hơn thực tế.

Chẳng hạn, trong 10 câu trả lời có 2 câu chỉ hướng dẫn cách tính lương. Còn lại 8 câu có nhắc thương hiệu, và An Lương xuất hiện trong 4 câu. Điểm hiển thị là 4 ÷ 8 = 50%.

### 2.4. Đọc điểm cùng thứ hạng

Điểm hiển thị cho biết thương hiệu xuất hiện thường xuyên đến đâu. Thứ hạng hiển thị (Visibility Rank) cho biết thương hiệu đứng ở đâu so với đối thủ (competitor). Có thể hình dung điểm giống điểm thi, còn thứ hạng giống vị trí trong lớp. Điểm thấp vẫn có thể đứng đầu nếu cả lớp làm bài kém, và điểm cao vẫn có thể đứng cuối nếu các bạn khác làm tốt hơn.

Khi cả điểm và thứ hạng đều cao, thương hiệu đang có lợi thế. Việc cần làm là giữ nội dung và nguồn trích dẫn (citation) đang có hiệu quả.

Khi thứ hạng cao nhưng điểm thấp, thương hiệu đứng đầu chỉ vì mọi đối thủ cũng ít được nhắc đến. Vị trí này chưa vững, vì một đối thủ đầu tư nghiêm túc có thể vượt lên. Doanh nghiệp nên bổ sung nội dung và trích dẫn khi khoảng cách còn nhỏ.

Khi điểm cao nhưng thứ hạng thấp, AI đã biết đến thương hiệu nhưng nhắc đối thủ thường xuyên hơn. Vấn đề không còn là để AI biết mình, mà là có thêm bằng chứng để AI ưu tiên mình.

Khi cả hai đều thấp, thương hiệu gần như vắng mặt. Trước khi đầu tư, cần xác định chủ đề đó có quan trọng với khách hàng mục tiêu không. Không phải khoảng trống nào cũng đáng lấp đầy.

## 3. Ví dụ minh họa

### 3.1. Tính điểm hiển thị của An Lương

An Lương cung cấp phần mềm tính lương. Công ty thu thập 200 câu trả lời. Có 160 câu nhắc ít nhất một thương hiệu, trong đó 48 câu nhắc An Lương.

Điểm hiển thị là 48 ÷ 160 = 30%. Phép tính 48 ÷ 200 = 24% là sai, vì mẫu số gồm cả 40 câu không nhắc thương hiệu nào.

### 3.2. Kết quả của một công ty phần mềm

Khóa học nêu trường hợp một công ty phần mềm đạt hạng 1 với điểm 90,3% cho một câu hỏi về công cụ quản lý công việc trên ChatGPT.

Công ty có lợi thế rõ rệt ở câu hỏi này. Tuy vậy, số liệu chỉ thuộc về một câu hỏi trên một nền tảng (platform). Cần kiểm tra thêm các nền tảng và cách hỏi khác trước khi kết luận.

### 3.3. Trường hợp MyCase

MyCase cung cấp phần mềm quản lý cho công ty luật. Theo khóa học, công ty bắt đầu bằng việc cấu trúc lại một trang để AI dễ trích xuất thông tin. Điểm hiển thị tăng từ dưới 70% lên trên 85%.

Trường hợp này cho thấy cách trình bày ảnh hưởng đến khả năng được AI sử dụng. Khóa học không nêu nhóm đối chứng, nên chưa thể quy toàn bộ mức tăng cho một thay đổi.

Ví dụ về cách viết lại:

- Trước: "Giải pháp toàn diện cho mọi nhu cầu."
- Sau: "Phần mềm quản lý hồ sơ và thanh toán cho công ty luật dưới 20 người."

Câu thứ hai nêu rõ loại sản phẩm, chức năng và đối tượng.

## 4. Quy trình thực hiện

1. Xem mức hiển thị, sắc thái và độ chính xác của từng câu hỏi.
2. So sánh các nền tảng. Với nền tảng có kết quả thấp, xem nguồn mà nền tảng đó trích dẫn.
3. Lập danh sách 20 thương hiệu có thứ hạng cao nhất.
4. Nhóm câu hỏi theo chủ đề, rồi xem điểm và thứ hạng trên từng nền tảng.
5. Thử nhiều cách gọi tên ngành, ví dụ "phần mềm tính lương" và "phần mềm C&B". Ghi lại cách gọi làm điểm giảm.

## 5. Giới hạn của kiểm định

- Kiểm định chỉ ra vị trí của vấn đề. Muốn biết nguyên nhân, cần đọc câu trả lời và xem nguồn trích dẫn.
- Kiểm định không tự xác định thứ tự ưu tiên công việc.
- Câu trả lời của AI thay đổi theo thời gian, nên cần kiểm định định kỳ.

## 6. Sai lầm thường gặp

- Chỉ xem điểm tổng mà bỏ qua thứ hạng.
- Dùng kết quả của một nền tảng để kết luận cho mọi nền tảng.
- Chỉ kiểm tra một cách gọi tên ngành.
- Bỏ qua sắc thái và độ chính xác khi điểm hiển thị cao.

## 7. Tóm tắt

- Kiểm định AEO gồm bốn phương diện: hiển thị, sắc thái, trích dẫn và độ chính xác.
- Điểm và thứ hạng phải được đọc cùng nhau.
- Số trung bình cần được tách theo câu hỏi và nền tảng.

## 8. Câu hỏi ôn tập

1. Nêu bốn phương diện của kiểm định AEO.
2. Có 120 câu trả lời, 80 câu nhắc thương hiệu, 20 câu nhắc công ty bạn. Tính điểm hiển thị.
3. An Lương đạt điểm 9% và hạng 1 ở chủ đề "lương đa quốc gia". Hãy diễn giải và đề xuất hướng xử lý.
4. An Lương đạt 70% trên nền tảng A và 10% trên nền tảng B. Bước kiểm tra tiếp theo là gì?

<details>
<summary>Gợi ý trả lời</summary>

1. Hiển thị, sắc thái, trích dẫn, độ chính xác.
2. 20 ÷ 80 = 25%.
3. An Lương dẫn đầu nhưng cả ngành ít xuất hiện. Công ty nên tăng trích dẫn và giữ nội dung nhất quán.
4. Xem nguồn mà nền tảng B trích dẫn và kiểm tra An Lương có trong các nguồn đó không.

</details>
