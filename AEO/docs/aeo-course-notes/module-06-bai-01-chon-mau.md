# Module 6, bài 1. Chọn mẫu và tìm hiểu người mua

> Tài liệu tự học, biên soạn độc lập. An Lương, Đại Lộ và mọi số liệu là giả định.
> Khóa học tham khảo: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization

## Bài này dùng để làm gì?

Bạn muốn biết khi khách hàng hỏi AI, thương hiệu của mình có được nhắc đến không. Cách kiểm tra là đem những câu khách hay hỏi đi hỏi AI, rồi xem AI trả lời gì. Danh sách những câu đó gọi là **bộ câu hỏi**. Bài này hướng dẫn bước chuẩn bị: tìm hiểu người mua để biết nên hỏi AI những câu nào.

### Hỏi AI là để đo, chưa phải để tối ưu

Hỏi AI nhiều lần không làm AI nhắc đến bạn nhiều hơn. Việc này giống xét nghiệm khi đi khám: kết quả cho biết vấn đề ở đâu, còn chữa là việc làm sau đó.

Toàn bộ quy trình có năm bước:

| Bước | Việc cần làm | Ví dụ của An Lương, công ty bán phần mềm tính lương | Học ở |
|---|---|---|---|
| 1. Soạn câu hỏi | Chọn những câu khách có thể hỏi AI | "Phần mềm nào tính lương theo ca tốt cho nhà máy?" | Bài 13 đến 15 |
| 2. Hỏi AI | Hỏi ChatGPT, Gemini, Perplexity, mỗi câu nhiều lần vì AI có thể trả lời mỗi lần một khác | Hỏi mỗi câu 30 lần, bằng tay hoặc bằng công cụ | Bài 16 |
| 3. Đọc kết quả | Xem AI có nhắc mình không, nói có đúng không | AI ít nhắc An Lương và còn báo giá cũ | Bài 16 đến 19 |
| 4. Tối ưu | Sửa nguyên nhân tìm được | Cập nhật trang ghi giá cũ, mời khách hàng thật viết đánh giá | Bài 20 đến 25 |
| 5. Đo lại | Hỏi lại đúng bộ câu hỏi cũ và so sánh | Xem An Lương có được nhắc nhiều hơn không | Bài 26 đến 28 |

### Vì sao phải chọn câu hỏi kỹ?

Vì hỏi sai thì đo sai. Giả sử An Lương hỏi AI: "Nền tảng quản trị chi phí nhân sự nào tốt?" AI nhắc đến An Lương và cả công ty yên tâm. Nhưng khách hàng thật lại hỏi: "Phần mềm nào tính lương cho công nhân làm ca?" Ở câu này, AI không nhắc đến An Lương. Báo cáo trông rất đẹp, còn khách hàng vẫn không biết An Lương là ai.

## 1. Mục tiêu học tập

Sau bài học, bạn có thể:

- Giải thích bộ câu hỏi dùng để làm gì trong quy trình AEO.
- Chọn một nhóm câu hỏi đại diện cho nhiều kiểu người mua.
- Tìm được cách nói thật của người mua.
- Lập hồ sơ cho một năng lực của doanh nghiệp.

## 2. Nguyên tắc lấy mẫu

### Vì sao cần một mẫu?

Người mua có thể hỏi cùng một nhu cầu theo vô số cách, nên không thể đem tất cả đi hỏi AI. Thay vào đó, ta chọn một nhóm nhỏ đại diện cho họ. Nhóm nhỏ này gọi là **mẫu**. Cách làm giống khảo sát ý kiến: không cần hỏi cả thành phố, nhưng phải hỏi đủ các nhóm người khác nhau.

### Đa dạng quan trọng hơn số lượng

Hãy so sánh hai bộ câu hỏi:

| Bộ gồm các câu gần giống nhau | Bộ đa dạng |
|---|---|
| "Phần mềm tính lương nào tốt?" | "Phần mềm tính lương nào tốt cho nhà máy?" |
| "Phần mềm tính lương nào tốt nhất?" | "Phần mềm lương nào kết nối được với máy chấm công?" |
| "Nên dùng phần mềm tính lương nào?" | "Nhà máy nhỏ nên tiếp tục dùng Excel hay chuyển sang phần mềm?" |

Bộ bên trái có ba câu nhưng chỉ kiểm tra một tình huống. Bộ bên phải cũng có ba câu nhưng kiểm tra ba nhu cầu khác nhau, nên cho biết nhiều hơn. Nếu bộ bên trái có 100 câu thì vẫn chỉ đo một tình huống.

### Bao nhiêu câu là đủ?

Khóa học gợi ý khởi đầu với 10 đến 25 câu cho mỗi chủ đề. Đây là mức tham khảo, không phải quy tắc. Trước khi thêm một câu, hãy tự hỏi: "Câu này có cho biết điều gì mà các câu trước chưa cho biết không?" Nếu không, đừng thêm.

## 3. Thu thập ngôn ngữ của người mua

Câu hỏi tốt dùng từ ngữ của người mua, không dùng từ ngữ nội bộ của công ty.

An Lương gọi sản phẩm là "nền tảng quản trị chi phí nhân sự". Khách hàng lại nói "phần mềm tính lương cho công nhân làm ca". Bộ câu hỏi cần dùng cách nói thứ hai, vì đó là điều khách sẽ gõ vào ChatGPT.

Đừng ngồi đoán cách khách hàng nói. Hãy lấy từ những nơi họ đã nói thật:

| Nguồn | Thông tin cần lấy | Ví dụ |
|---|---|---|
| Bộ phận bán hàng | Câu khách hỏi trong buổi gặp đầu tiên | "Bên em có tính được ca đêm không?" |
| Bộ phận hỗ trợ | Vấn đề khách gặp nhiều nhất | "Lương làm đêm tháng này bị sai" |
| Google Search Console, công cụ cho biết khách tìm gì trên Google trước khi vào website | Truy vấn dài, có dạng câu hỏi | "phần mềm tính lương 3 ca cho nhà máy" |
| Diễn đàn và nhóm nghề nghiệp | Cách người mua mô tả vấn đề | "Công ty 300 công nhân, tính lương bằng Excel khổ quá" |

Khi gom được nhiều câu, hãy ghi nguyên văn trước, rồi mới viết lại thành câu hỏi. Ví dụ, câu cuối trong bảng có thể thành: "Phần mềm tính lương nào phù hợp với nhà máy 300 công nhân đang dùng Excel?"

## 4. Lập hồ sơ năng lực

Trước khi viết câu hỏi để đo AI, hãy ghi ra ai sẽ hỏi và họ đang gặp chuyện gì. Nếu bỏ qua bước này, bạn dễ viết câu hỏi theo cách nghĩ của công ty mình thay vì của người mua.

### Năng lực là gì?

Năng lực là một việc cụ thể mà sản phẩm làm được, và bạn muốn AI giới thiệu mình khi có người cần việc đó. An Lương có thể có nhiều năng lực, như tính lương theo ca, tính thuế hay quản lý nghỉ phép. Mỗi năng lực có người mua và đối thủ (competitor) khác nhau, nên cần một hồ sơ riêng.

### Năm dòng của hồ sơ

Dưới đây là hồ sơ của An Lương cho năng lực tính lương theo ca:

| Mục | Tự hỏi | An Lương ghi |
|---|---|---|
| Năng lực | Muốn được giới thiệu về việc gì? | Tính lương theo ca |
| Người mua | Ai đi tìm và quyết định? | Kế toán trưởng, giám đốc nhà máy |
| Tình huống | Họ đang gặp khó khăn gì? | Đang dùng Excel, hay sai lương làm đêm |
| Bằng chứng | Có gì chứng minh mình làm được? | Kết nối máy chấm công, có sẵn mẫu ca đêm |
| Đối thủ | Không chọn mình thì họ chọn gì? | Đại Lộ, Excel |

### Từ hồ sơ đến câu hỏi

Mỗi dòng gợi ra một câu hỏi để theo dõi:

| Mục | Câu hỏi viết được |
|---|---|
| Năng lực | "Phần mềm nào tính lương theo ca tốt cho nhà máy?" |
| Người mua | "Kế toán trưởng nên dùng phần mềm nào để giảm sai sót lương theo ca?" |
| Tình huống | "Phần mềm tính lương nào phù hợp với nhà máy đang dùng Excel?" |
| Bằng chứng | "An Lương có kết nối với máy chấm công không?" |
| Đối thủ | "Nhà máy nên chọn An Lương hay Đại Lộ để tính lương theo ca?" |

Bài tiếp theo dùng hồ sơ này để viết một bộ 15 câu.

### Vì sao Excel cũng là đối thủ?

Đối thủ là bất cứ thứ gì khiến khách không mua của bạn, không chỉ là công ty khác. Kế toán có thể nghĩ: "Excel hơi mất công nhưng đang dùng được, thôi dùng tiếp." Khi đó An Lương mất khách dù không thua công ty nào. Vì vậy, cần theo dõi thêm câu: "Nhà máy nhỏ nên tiếp tục dùng Excel hay chuyển sang An Lương?"

## 5. Tóm tắt

- Bộ câu hỏi dùng để đo xem AI nói gì về mình. Tối ưu là việc làm sau khi có kết quả.
- Không thể hỏi hết mọi câu, nên chọn một mẫu nhỏ nhưng đa dạng.
- Dùng cách nói của người mua, lấy từ những nơi họ đã nói thật.
- Lập hồ sơ cho từng năng lực, rồi dựa vào từng dòng để viết câu hỏi.

## 6. Câu hỏi ôn tập

1. Đồng nghiệp nói: "Mỗi ngày cứ hỏi ChatGPT về công ty mình thật nhiều là nó sẽ nhớ." Bạn trả lời thế nào?
2. Vì sao 100 câu gần giống nhau có thể kém hơn 15 câu đa dạng?
3. Công ty bạn gọi sản phẩm là "giải pháp tối ưu hành trình học tập". Khách hàng nói "app học tiếng Anh cho con". Bộ câu hỏi nên dùng cách nào?
4. Một phòng khám nha khoa muốn theo dõi năng lực "niềng răng cho người lớn". Hãy điền năm dòng của hồ sơ.

<details>
<summary>Gợi ý trả lời</summary>

1. Hỏi AI chỉ để đo. Muốn được nhắc nhiều hơn, cần sửa nội dung trên website và có thêm bằng chứng từ bên ngoài.
2. Các câu giống nhau chỉ đo một tình huống. Các câu đa dạng phản ánh nhiều người mua và nhu cầu.
3. Dùng "app học tiếng Anh cho con", vì đó là cách khách hàng sẽ hỏi AI.
4. Ví dụ: Năng lực là niềng răng cho người lớn. Người mua là người đi làm 25 đến 40 tuổi. Tình huống là ngại đeo mắc cài khi gặp khách hàng. Bằng chứng là có niềng trong suốt và ảnh trước, sau của khách đã đồng ý cho dùng. Đối thủ là phòng khám khác, hoặc việc tiếp tục trì hoãn.

</details>
