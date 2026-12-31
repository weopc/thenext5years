# Bài 2. Phân tích dữ liệu trích dẫn

> Tài liệu tự học, biên soạn độc lập. Công ty An Lương và số liệu của công ty này là giả định.
> Bài học gốc: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization/modules/your-first-aeo-audit/lessons/reading-aeo-citation-data

## 1. Mục tiêu học tập

Sau bài học, người học có thể:

- Giải thích vai trò của trích dẫn (citation) trong câu trả lời của AI.
- Đọc tỷ trọng trích dẫn (citation share) đúng phạm vi và đúng cấp đo.
- Chọn một hành động cụ thể từ dữ liệu trích dẫn.

## 2. Cơ sở lý thuyết

### 2.1. Vai trò của trích dẫn

Một kế toán hỏi AI: "Phần mềm tính lương nào tốt cho nhà máy?" AI trả lời: "Bạn có thể xem Đại Lộ và An Lương." Dưới câu trả lời có hai liên kết: một bài đánh giá trên trang X và một bài trên báo Y.

Câu trả lời này có hai phần cần phân biệt:

- **Được nhắc đến (mention).** Tên An Lương xuất hiện trong câu trả lời. Điểm hiển thị (Visibility Score) đo phần này.
- **Trích dẫn (citation).** Trang X và báo Y là nguồn mà AI dẫn ra. Dữ liệu trích dẫn đo phần này.

Trong ví dụ, An Lương được nhắc đến nhưng website của An Lương không được trích dẫn. AI đang giới thiệu An Lương qua lời của trang khác. Nếu trang X viết sai về An Lương, AI có thể lặp lại lỗi đó.

Điểm hiển thị cho biết kết quả. Trích dẫn cho biết nơi cần tác động. Nếu AI thường dẫn trang X, An Lương nên kiểm tra thông tin của mình trên trang X trước.

**Tỷ trọng trích dẫn (citation share)** là phần trích dẫn thuộc về một nguồn. Giả sử AI đưa ra tổng cộng 200 trích dẫn:

| Nguồn | Số trích dẫn | Tỷ trọng | Thứ hạng |
|---|---|---|---|
| Trang X | 60 | 30% | 1 |
| Báo Y | 40 | 20% | 2 |
| Website Đại Lộ | 24 | 12% | 3 |
| Website An Lương | 10 | 5% | 4 |
| Các nguồn nhỏ khác | 66 | 33% | Không xếp hạng |

Tỷ trọng của An Lương là 10 ÷ 200 = 5%.

**Thứ hạng trích dẫn (citation rank)** là vị trí khi xếp các nguồn theo tỷ trọng. Hạng 1 được trích dẫn nhiều nhất, nên số càng nhỏ càng tốt.

Bảng này cho thấy AI dựa nhiều nhất vào trang X và báo Y. An Lương nên xem hai nguồn này viết gì về mình, rồi mới cải thiện website.

### 2.2. Nguyên tắc về phạm vi

Trước khi đọc tỷ trọng trích dẫn, cần biết số liệu đến từ loại câu hỏi nào. Lý do là câu hỏi ảnh hưởng đến nguồn mà AI tìm.

Khi câu hỏi có tên thương hiệu (branded prompt), AI đã biết phải tìm thông tin về ai. Website của thương hiệu đó thường là nguồn liên quan nhất, nên dễ được trích dẫn. Tỷ trọng cao trong trường hợp này là điều dễ hiểu. Nó chưa chứng minh rằng thương hiệu có ảnh hưởng trong ngành.

Khi câu hỏi không có tên thương hiệu (discovery prompt), AI phải tự chọn nguồn để trả lời. Nguồn được chọn cho biết AI đang dựa vào ai khi nói về ngành đó. Đây cũng là tình huống của người mua chưa biết đến doanh nghiệp.

Vì vậy, nên đọc hai loại riêng. Nếu gộp chung, phần có tên thương hiệu sẽ kéo con số lên và che mất vị thế thật. Ví dụ, một website có thể chiếm 50% ở loại thứ nhất nhưng chỉ 5% ở loại thứ hai. Con số 5% mới cho biết khả năng tiếp cận khách hàng mới.

### 2.3. Nguyên tắc về cấp đo

Trích dẫn có thể được đếm theo hai cách. Cách thứ nhất đếm cho từng trang (page), tức là một địa chỉ cụ thể. Cách thứ hai cộng mọi trang trong cùng một website, gọi là cấp tên miền (domain).

Hai cách trả lời hai câu hỏi khác nhau. Cấp tên miền cho biết AI dùng cả website đó nhiều đến đâu. Cấp trang cho biết nội dung cụ thể nào đang được dùng. Khi muốn so sánh vị thế với đối thủ (competitor), hãy xem cấp tên miền. Khi muốn biết cần học hỏi hoặc sửa bài nào, hãy xem cấp trang.

Một website thường có nhiều trang được trích dẫn, nên con số cấp tên miền bằng hoặc lớn hơn con số của từng trang. Nếu lấy một trang của mình so với cả website của đối thủ, mình sẽ luôn có vẻ yếu hơn thực tế. Vì vậy, khi ghi số liệu, luôn ghi kèm cấp đo.

### 2.4. Nguyên tắc so sánh với toàn ngành

Tỷ trọng trích dẫn không có mức chuẩn chung cho mọi ngành. Có ngành mà AI dựa vào vài nguồn lớn. Có ngành mà trích dẫn chia nhỏ cho rất nhiều nguồn. Cùng một con số sẽ có ý nghĩa khác nhau trong hai trường hợp.

Do đó, câu hỏi đúng không phải là "5% có cao không?" mà là "nguồn đứng đầu có bao nhiêu?". Nếu nguồn đứng đầu có 6%, doanh nghiệp đang ở gần vị trí đầu. Nếu nguồn đứng đầu có 45%, khoảng cách còn rất lớn.

Cách đọc này cũng gợi ý hướng hành động. Khi chưa nguồn nào áp đảo, doanh nghiệp có thể đầu tư vào nội dung của mình. Khi đã có một nguồn chi phối, việc có mặt trên chính nguồn đó thường thực tế hơn việc cố vượt qua nó.

## 3. Ví dụ minh họa

### 3.1. Trường hợp Air

Air cung cấp nền tảng quản lý công việc sáng tạo hình ảnh. Theo khóa học, trong nhóm cạnh tranh của Air, không tên miền nào chiếm quá 4% tổng số trích dẫn.

Số liệu này cho thấy chưa có nguồn nào chi phối ngành, nên doanh nghiệp mới vẫn có cơ hội. Khóa học không nêu nền tảng (platform), thời gian và cấp đo của con số 4%. Vì vậy, không nên dùng con số này làm chuẩn cho ngành khác.

### 3.2. Phân tích hoàn chỉnh cho An Lương

Dữ liệu từ các câu hỏi khám phá:

| Loại nguồn | Tỷ trọng |
|---|---|
| Trang đánh giá | 38% |
| Bài tổng hợp phần mềm | 27% |
| Website của các hãng | 20% |
| Diễn đàn và video | 15% |

Trang đánh giá và bài tổng hợp chiếm 65%. Tiếp theo, An Lương so sánh sự hiện diện với đối thủ:

| Nguồn | An Lương | Đối thủ A | Đối thủ B |
|---|---|---|---|
| Trang đánh giá X | Không | Có | Có |
| Bài tổng hợp của báo Y | Không | Có | Có |
| Diễn đàn nhân sự Z | Có | Không | Có |

**Kết luận.** AI dựa nhiều vào trang đánh giá, nhưng An Lương chưa có mặt ở đó.

**Hành động.** An Lương lập hồ sơ trên trang X và mời khách hàng thật viết đánh giá trung thực.

## 4. Quy trình thực hiện

1. Lọc các câu hỏi khám phá trên nhiều nền tảng.
2. Xác định loại nguồn chiếm tỷ trọng lớn.
3. Xem trang nào của doanh nghiệp được trích dẫn và cho nội dung gì.
4. So sánh với hai hoặc ba đối thủ lớn nhất để tìm nguồn còn thiếu.
5. Viết kết luận trong một câu.
6. Chọn một hành động. Doanh nghiệp có thể xuất hiện ở nguồn mà đối thủ đã có, hoặc cải thiện một trang của mình.

## 5. Sai lầm thường gặp

- Kết luận dựa trên câu hỏi có tên thương hiệu.
- So sánh số liệu cấp trang với số liệu cấp tên miền.
- Đánh giá một tỷ trọng mà không xem nguồn dẫn đầu.
- Lập danh sách dài nhưng không chọn việc cần làm trước.

## 6. Tóm tắt

- Trích dẫn cho biết doanh nghiệp cần xuất hiện ở đâu.
- Cần đọc đúng phạm vi, đúng cấp đo và so sánh với toàn ngành.
- Mỗi lần phân tích kết thúc bằng một kết luận và một hành động.

## 7. Câu hỏi ôn tập

1. Vì sao nên ưu tiên câu hỏi khám phá?
2. Doanh nghiệp có tỷ trọng 5%. Nguồn dẫn đầu có 6% ở ngành A và 45% ở ngành B. So sánh vị thế ở hai ngành.
3. Một báo cáo ghi: "Trang của ta có 2%, đối thủ có 18%." Cần xác minh điều gì trước?
4. Bộ câu hỏi (prompt set) có 20 câu, trong đó 14 câu chứa tên thương hiệu. Tỷ trọng của doanh nghiệp là 60%. Hãy nhận xét.

<details>
<summary>Gợi ý trả lời</summary>

1. Câu hỏi có tên thương hiệu làm tăng tỷ trọng của chính thương hiệu đó.
2. Ở ngành A, doanh nghiệp gần vị trí dẫn đầu. Ở ngành B, doanh nghiệp còn cách xa.
3. Hai số liệu có cùng cấp đo và cùng bộ câu hỏi không.
4. Có 70% câu hỏi chứa tên thương hiệu, nên con số 60% có thể cao hơn thực tế. Cần tính lại trên 6 câu khám phá và bổ sung câu hỏi vì mẫu này nhỏ.

</details>
