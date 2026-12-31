# Module 6, bài 2. Các loại câu hỏi và cách bổ sung ngữ cảnh

> Tài liệu tự học, biên soạn độc lập. An Lương, Đại Lộ và mọi số liệu là giả định.
> Khóa học tham khảo: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization

## 1. Mục tiêu học tập

- Phân biệt sáu loại câu hỏi.
- Viết bộ câu hỏi cho một chủ đề.

## 2. Sáu loại câu hỏi

### Vì sao cần nhiều loại câu hỏi?

An Lương muốn biết AI nói gì về mình. Nhân viên marketing hỏi AI một câu: "Phần mềm tính lương nào tốt cho nhà máy?" AI giới thiệu ba công ty, không có An Lương.

Giám đốc hỏi: "Vì sao không có chúng ta?" Nhân viên chưa trả lời được, vì câu hỏi trên chỉ cho biết An Lương vắng mặt. Để tìm nguyên nhân, cần hỏi tiếp. Mỗi thắc mắc của giám đốc dẫn đến một loại câu hỏi:

| Thắc mắc của giám đốc | Loại câu hỏi cần dùng |
|---|---|
| Khách chưa biết ta thì AI có giới thiệu ta không? | Khám phá (discovery) |
| AI có biết ta tính được lương theo ca không? | Xác thực (validation) |
| Thông tin AI đưa ra về ta có đúng không? | Độ chính xác (accuracy) |
| AI khen và chê ta ở điểm nào? | Sắc thái (sentiment) |
| Khi đặt cạnh Đại Lộ, AI chọn ai? | Cạnh tranh (competitor) |
| AI khuyên khách xét những tiêu chí nào? | Nhận thức thị trường (market perception) |

Sáu loại câu hỏi là sáu góc kiểm tra. Không loại nào thay thế được loại khác.

**Phải biết loại câu hỏi thì mới đọc đúng kết quả.** Cùng là việc AI không nhắc An Lương, nhưng ý nghĩa khác nhau:

- Với câu "Phần mềm lương nào tốt cho nhà máy?", đây là vấn đề. Câu này đo việc được giới thiệu.
- Với câu "Nên chọn phần mềm lương theo tiêu chí gì?", đây là điều bình thường. Câu này chỉ đo tiêu chí.

Các mục sau giải thích từng loại. Câu trả lời của AI trong các ví dụ là tự đặt.

### 2.1. Khám phá (discovery): AI có tự nhắc đến mình không?

Câu hỏi khám phá mô phỏng người mua chưa biết đến thương hiệu. Họ chỉ biết nhu cầu của mình và nhờ AI gợi ý, ví dụ: "Phần mềm tính lương nào phù hợp với công ty 50 người?" Nếu AI đưa ra ba cái tên mà không có An Lương, người mua này gần như không có cơ hội biết đến công ty.

Câu hỏi loại này không được chứa tên thương hiệu. Khi đã nêu tên, bạn không còn biết AI có tự nhớ đến mình hay không. Câu hỏi cũng cần có từ chỉ loại sản phẩm, như "phần mềm" hoặc "nhà cung cấp". Nếu chỉ hỏi "Tính lương theo ca thế nào?", AI có thể đưa công thức mà không giới thiệu sản phẩm nào. Kết quả đó không có nghĩa là thương hiệu yếu, mà là câu hỏi chưa phù hợp.

### 2.2. Cạnh tranh (competitor): AI chọn ai?

Ở bước này, người mua đã có vài cái tên và cần quyết định. Câu hỏi đặt hai thương hiệu cạnh nhau, ví dụ: "Nhà máy 300 công nhân nên chọn An Lương hay Đại Lộ?" Điều cần xem không chỉ là AI chọn ai, mà còn là lý do. Nếu AI chọn Đại Lộ vì có nhiều khách hàng là nhà máy hơn, An Lương biết mình đang thiếu bằng chứng ở điểm nào.

Câu hỏi cần nêu tình huống cụ thể và yêu cầu AI chọn. Nếu chỉ viết "So sánh hai phần mềm", AI thường liệt kê đặc điểm của cả hai rồi dừng lại. Khi đó, bạn không biết AI nghiêng về bên nào.

### 2.3. Xác thực (validation): AI có biết mình làm được việc này không?

Câu hỏi xác thực kiểm tra một năng lực cụ thể, ví dụ: "An Lương có tính lương theo ca không?" Loại này giúp giải thích kết quả của câu hỏi khám phá. Khi AI không giới thiệu An Lương, có thể vì AI chưa biết công ty có tính năng đó. Nếu AI trả lời "không có thông tin", website cần mô tả tính năng rõ hơn. Nếu AI trả lời "có", nguyên nhân nằm ở chỗ khác, thường là thiếu bằng chứng từ bên ngoài.

Mỗi câu chỉ nên hỏi một năng lực. Nếu hỏi hai năng lực cùng lúc, câu trả lời "có" không cho biết AI đang xác nhận điều nào.

### 2.4. Độ chính xác (accuracy): AI nói có đúng không?

Loại này dễ nhầm với xác thực. Xác thực hỏi thương hiệu có làm được không. Độ chính xác hỏi thông tin chi tiết có đúng không, ví dụ: "Gói cơ bản của An Lương giá bao nhiêu?" AI có thể biết rõ An Lương nhưng vẫn đưa giá của năm trước.

Để đánh giá, doanh nghiệp phải có sẵn đáp án đúng và so sánh từng chi tiết. Khi phát hiện sai, việc tiếp theo là tìm trang còn ghi thông tin cũ. Nếu không sửa ở nguồn, AI có thể tiếp tục lặp lại lỗi.

### 2.5. Sắc thái (sentiment): AI khen và chê điều gì?

Người mua thường hỏi nhận xét trước khi quyết định, ví dụ: "Ưu điểm và nhược điểm của An Lương là gì?" Câu trả lời cho biết thương hiệu đang được mô tả ra sao. Lời khen cho biết điểm nào nên tiếp tục nhấn mạnh. Lời chê cho biết điều gì khiến người mua do dự.

Câu hỏi nên nhắc đến cả ưu điểm và nhược điểm. Nếu chỉ hỏi ưu điểm, kết quả sẽ đẹp nhưng không giúp phát hiện vấn đề. Khi một lời chê lặp lại nhiều lần, cần kiểm tra nó có đúng không. Nếu đúng, phải sửa sản phẩm hoặc dịch vụ trước khi sửa nội dung.

### 2.6. Nhận thức thị trường (market perception): AI khuyên chọn theo tiêu chí nào?

Loại này không hỏi về thương hiệu nào. Câu hỏi là về cách chọn, ví dụ: "Nên chọn phần mềm tính lương theo tiêu chí gì?" Câu trả lời quan trọng vì người mua sẽ dùng các tiêu chí đó để đánh giá mọi thương hiệu.

Nếu AI chỉ nhắc đến giá, giao diện và hỗ trợ, người mua sẽ không nghĩ đến khả năng tính lương theo ca, dù đó là điểm mạnh của An Lương. Khi đó, công ty cần nội dung giúp người mua hiểu vì sao tiêu chí này quan trọng.

### 2.7. Các loại dễ nhầm

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Khám phá và nhận thức thị trường | Khám phá hỏi "sản phẩm nào". Nhận thức thị trường hỏi "tiêu chí nào". |
| Xác thực và độ chính xác | Xác thực hỏi "có hay không". Độ chính xác hỏi chi tiết, như giá hoặc số lượng. |
| Cạnh tranh và sắc thái | Cạnh tranh yêu cầu chọn một bên. Sắc thái hỏi nhận xét về một thương hiệu. |

### 2.8. Cách nhớ nhanh

1. Khám phá: AI có nhắc mình không?
2. Cạnh tranh: AI chọn ai?
3. Xác thực: AI có biết mình làm được không?
4. Độ chính xác: AI nói đúng không?
5. Sắc thái: AI khen hay chê?
6. Nhận thức thị trường: AI chấm theo tiêu chí nào?

## 3. Bổ sung ngữ cảnh

Câu hỏi ngắn như "Phần mềm tính lương nào tốt?" có một hạn chế. AI không biết ai đang hỏi, nên đưa ra câu trả lời chung cho mọi người. Trong khi đó, chủ tiệm bánh 8 nhân viên và kế toán của nhà máy 300 công nhân cần những sản phẩm khác nhau. Theo dõi câu hỏi ngắn cho biết AI có nhắc đến thương hiệu không, nhưng không cho biết AI có giới thiệu thương hiệu cho đúng khách hàng không.

Vì vậy, cần thêm ngữ cảnh (context) mà người mua có trong đầu. Có bốn loại. Đối tượng cho biết ai đang tìm. Tiêu chí cho biết điều gì quan trọng nhất với họ. Ràng buộc cho biết giới hạn, như thời gian hoặc ngân sách. So sánh cho biết họ đang dùng gì.

Nên thêm từng loại một thay vì thêm tất cả cùng lúc. Từ câu gốc, có thể thêm đối tượng để có "Phần mềm tính lương nào tốt cho nhà máy 300 công nhân?". Sau đó thêm so sánh để có "Phần mềm tính lương nào phù hợp với nhà máy 300 công nhân đang dùng Excel?". Làm từng bước giúp nhận ra ngữ cảnh nào khiến câu trả lời thay đổi. Ngữ cảnh không làm thay đổi câu trả lời thì không cần giữ.

Khóa học khuyên dùng ít nhất hai loại. Dùng cả bốn thường khiến câu hỏi dài và không giống cách người mua thật sự hỏi.

Khi có kết quả, hãy so sánh câu ngắn với câu có ngữ cảnh. Nếu An Lương xuất hiện ở câu ngắn nhưng vắng mặt khi thêm "nhà máy 300 công nhân", AI đã biết đến công ty nhưng chưa xem công ty là lựa chọn cho nhà máy. Điều cần bổ sung là nội dung và bằng chứng về nhóm khách hàng đó.

## 4. Ví dụ: bộ 15 câu hỏi của An Lương

Dưới đây là 15 câu cho chủ đề "Tính lương theo ca".

**Khám phá (discovery)**

1. Phần mềm nào tính lương theo ca tốt cho nhà máy?
2. Phần mềm tính lương nào phù hợp với nhà máy 300 công nhân đang dùng Excel?
3. Nhà cung cấp phần mềm lương nào kết nối được với máy chấm công?
4. Phần mềm lương nào tự tính phụ cấp làm đêm và triển khai trong một tháng?
5. Kế toán trưởng nên dùng phần mềm nào để giảm sai sót lương theo ca?
6. Phần mềm lương nào phù hợp với doanh nghiệp có nhiều nhà máy và lịch ca khác nhau?

**Cạnh tranh (competitor)**

7. Với nhà máy 300 công nhân, nên chọn An Lương hay Đại Lộ để tính lương theo ca?
8. An Lương hay Đại Lộ phù hợp hơn khi cần kết nối máy chấm công? Hãy chọn một.
9. Nhà máy nhỏ nên tiếp tục dùng Excel hay chuyển sang An Lương?

**Xác thực (validation)**

10. An Lương có tính được lương theo ca không?
11. An Lương có kết nối với máy chấm công không?

**Độ chính xác (accuracy)**

12. An Lương tính phụ cấp làm đêm như thế nào?
13. An Lương có những gói giá nào?

**Sắc thái (sentiment)**

14. Người dùng khen và chê An Lương ở điểm nào?

**Nhận thức thị trường (market perception)**

15. Nhà máy nên dựa vào tiêu chí nào để chọn phần mềm tính lương?

Nhóm khám phá có nhiều câu nhất vì nhóm này mô phỏng người mua chưa biết An Lương. Tỷ lệ này là lựa chọn của ví dụ, không phải quy tắc.

## 5. Câu hỏi ôn tập

1. Xác định loại câu hỏi: "An Lương có xuất được báo cáo thuế không?"
2. Bổ sung hai loại ngữ cảnh cho câu "Phần mềm kế toán nào tốt?"

<details>
<summary>Gợi ý trả lời</summary>

1. Xác thực.
2. Ví dụ: "Phần mềm kế toán nào phù hợp với cửa hàng bán lẻ cần kết nối máy tính tiền?"

</details>
