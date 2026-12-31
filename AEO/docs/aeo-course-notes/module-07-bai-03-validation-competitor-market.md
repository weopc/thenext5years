# Bài 3. Phân tích xác thực, cạnh tranh và nhận thức thị trường

> Tài liệu tự học, biên soạn độc lập. Công ty Bắc Cầu, đối thủ Đại Lộ và số liệu của hai công ty là giả định.
> Bài học gốc: https://university.tryprofound.com/courses/introduction-to-answer-engine-optimization/modules/your-first-aeo-audit/lessons/validation-competitor-and-market-perception-reads

## 1. Mục tiêu học tập

Sau bài học, người học có thể:

- Phân biệt ba phương pháp phân tích và mục đích của từng phương pháp.
- Phân biệt vấn đề về niềm tin (trust problem) với vấn đề về nhận thức (comprehension problem).
- Tính và diễn giải hai loại tỷ lệ thắng (win rate).

## 2. Cơ sở lý thuyết

### 2.1. Luận điểm chính

Khi AI nhắc tên một thương hiệu, vẫn còn ba điều chưa rõ. AI có thể hiểu sai thương hiệu, có thể chọn đối thủ (competitor), hoặc có thể đánh giá theo tiêu chí không phù hợp. Mỗi phương pháp kiểm tra một điều.

### 2.2. Phân tích xác thực (validation)

Khi AI không giới thiệu một thương hiệu, có hai khả năng rất khác nhau. AI có thể không biết thương hiệu làm được việc đó. AI cũng có thể đã biết, nhưng chưa có đủ lý do để giới thiệu. Phân tích xác thực giúp phân biệt hai khả năng này bằng cách hỏi thẳng AI về năng lực cần kiểm tra.

Nếu AI trả lời mơ hồ hoặc nói không có thông tin, đó là vấn đề về nhận thức (comprehension problem). AI chưa hiểu năng lực của thương hiệu. Nguyên nhân thường là website mô tả quá chung chung. Hướng xử lý là viết rõ năng lực đó gồm những gì, hoạt động ra sao và dành cho ai.

Nếu AI trả lời đúng và đủ, nhưng vẫn không giới thiệu khi người mua hỏi, đó là vấn đề về niềm tin (trust problem). Viết thêm mô tả trên website sẽ ít tác dụng, vì AI đã hiểu rồi. Điều còn thiếu là xác nhận từ bên ngoài, như đánh giá của khách hàng, bài báo hoặc dự án thực tế.

Việc phân biệt này quan trọng vì hai vấn đề cần hai cách xử lý khác nhau. Nên bắt đầu kiểm tra từ năng lực có mức hiển thị (visibility) thấp, vì đó là nơi cần tìm nguyên nhân nhất.

### 2.3. Phân tích cạnh tranh (competitor read)

Phân tích cạnh tranh đặt thương hiệu cạnh một đối thủ và xem AI chọn ai. Kết quả được đo bằng tỷ lệ thắng (win rate). Có hai cách tính, và chúng có thể dẫn đến hai kết luận khác nhau.

> Tỷ lệ thắng trên mọi câu = Số câu chọn thương hiệu ÷ Tổng số câu
>
> Tỷ lệ thắng trên câu có lựa chọn = Số câu chọn thương hiệu ÷ Số câu AI chọn một bên

Hai cách khác nhau ở những câu trả lời trung lập, như "tùy nhu cầu của bạn". Cách thứ nhất vẫn tính các câu này, nên nhiều câu trung lập sẽ kéo tỷ lệ xuống dù thương hiệu không thua. Cách thứ hai chỉ xét những câu AI thật sự đưa ra lựa chọn, nên phản ánh rõ hơn ai đang được ưu tiên. Vì vậy, khóa học khuyến nghị theo dõi cách thứ hai.

Ví dụ, trong 10 câu trả lời, AI chọn Bắc Cầu 3 lần, chọn Đại Lộ 2 lần và trung lập 5 lần. Cách thứ nhất cho 30%, khiến Bắc Cầu có vẻ yếu. Cách thứ hai cho 3 ÷ 5 = 60%, cho thấy Bắc Cầu được chọn nhiều hơn.

Cũng cần xem riêng từng nền tảng (platform). Mỗi nền tảng có thể dùng nguồn khác nhau, nên thương hiệu có thể thắng ở nơi này và thua ở nơi khác. Số trung bình sẽ che mất điều đó.

### 2.4. Phân tích nhận thức thị trường (market perception)

Nhiều người mua hỏi AI cách chọn trước khi hỏi nên chọn ai. Khi đó, AI đưa ra một danh sách tiêu chí, và người mua dùng danh sách này để đánh giá mọi thương hiệu. Phân tích nhận thức thị trường tìm hiểu danh sách đó gồm những gì.

Nếu điểm mạnh của doanh nghiệp có trong danh sách, người mua sẽ tự tìm đến nó. Nếu không có, người mua có thể không bao giờ hỏi đến, dù doanh nghiệp làm rất tốt. Chẳng hạn, AI khuyên chọn đơn vị làm website theo giá, thiết kế và thời gian. Bắc Cầu mạnh về tích hợp ERP, nhưng khách hàng không biết đó là điều cần xét.

Trong trường hợp này, viết thêm về bản thân chưa giải quyết được vấn đề, vì khách hàng chưa hiểu tiêu chí đó có ý nghĩa gì. Doanh nghiệp cần nội dung giải thích cho cả ngành, chẳng hạn vì sao thiếu tích hợp ERP khiến nhân viên phải nhập đơn hàng hai lần. Khi tiêu chí được nhiều nguồn nhắc đến, AI có thêm cơ sở để đưa nó vào câu trả lời.

Vì câu hỏi loại này hỏi về tiêu chí, việc AI không nhắc tên doanh nghiệp là bình thường.

## 3. Ví dụ minh họa

Bắc Cầu làm website thương mại điện tử cho doanh nghiệp vừa. Công ty có ba năng lực chính: tích hợp ERP, chuyển đổi hệ thống không gián đoạn và hỗ trợ sau ra mắt. AI đã nhắc đến Bắc Cầu khi được hỏi về công ty làm website.

### 3.1. Phân tích xác thực

| Năng lực | AI hiểu đến đâu | AI có giới thiệu không | Kết luận |
|---|---|---|---|
| Tích hợp ERP | Nêu đúng các hệ thống hỗ trợ | Hiếm khi | Vấn đề về niềm tin |
| Chuyển đổi hệ thống | Không nêu được chi tiết | Không | Vấn đề về nhận thức |
| Hỗ trợ sau ra mắt | Nêu đúng | Thường xuyên | Đạt yêu cầu |

Với tích hợp ERP, Bắc Cầu cần đánh giá của khách hàng. Với chuyển đổi hệ thống, công ty cần mô tả các bước, thời gian chạy song song và cách quay lại phiên bản cũ.

Khóa học minh họa ý này bằng giày chạy địa hình. Độ bám của giày phải đi kèm thông tin về gai đế và loại cao su. Tương tự, mỗi năng lực của doanh nghiệp cần có bằng chứng cụ thể.

### 3.2. Phân tích cạnh tranh

Bắc Cầu so sánh với Đại Lộ trên 100 câu trả lời mỗi tháng:

| Kết quả | Tháng 1 | Tháng 2 |
|---|---|---|
| Chọn Bắc Cầu | 30 | 30 |
| Chọn Đại Lộ | 20 | 45 |
| Không chọn bên nào | 50 | 25 |
| Tỷ lệ thắng trên mọi câu | 30% | 30% |
| Tỷ lệ thắng trên câu có lựa chọn | 30 ÷ 50 = 60% | 30 ÷ 75 = 40% |

Tỷ lệ thứ nhất không đổi. Tỷ lệ thứ hai cho thấy Bắc Cầu đã mất lợi thế.

Bắc Cầu tiếp tục xem từng nền tảng. Tỷ lệ thắng là 65% trên nền tảng A, 60% trên B và 15% trên C. Công ty cần kiểm tra nguồn mà nền tảng C trích dẫn (citation).

Nếu AI chọn đối thủ vì giá, cần xác định nguyên nhân:

- Giá của doanh nghiệp cao hơn. Đây là vấn đề kinh doanh.
- AI dùng giá cũ. Doanh nghiệp cần cập nhật thông tin.
- Website không công bố giá. Doanh nghiệp nên nêu khoảng giá hoặc cách tính.

### 3.3. Phân tích nhận thức thị trường

AI khuyên người mua xét giá, danh mục dự án, thiết kế và thời gian hoàn thành. Danh sách này thiếu tích hợp ERP và chuyển đổi hệ thống, hai điểm khác biệt mà Bắc Cầu muốn nhấn mạnh.

Bắc Cầu có thể viết bài hướng dẫn chọn đơn vị làm website, trong đó giải thích vì sao tích hợp ERP ảnh hưởng đến tiến độ. Bài viết cần hữu ích cho cả người mua không chọn Bắc Cầu.

## 4. Quy trình thực hiện

1. Liệt kê năng lực chính và bằng chứng của từng năng lực.
2. Hỏi AI về từng năng lực, rồi phân loại vấn đề.
3. So sánh với từng đối thủ và tính tỷ lệ thắng trên câu có lựa chọn.
4. Tách kết quả theo nền tảng.
5. Hỏi AI về tiêu chí chọn mua và đối chiếu với điểm mạnh.
6. Chọn việc cần làm trước.

## 5. Sai lầm thường gặp

- Cho rằng được nhắc tên nghĩa là được hiểu đúng hoặc được chọn.
- Chỉ theo dõi tỷ lệ thắng trên mọi câu.
- Bỏ qua khác biệt giữa các nền tảng.
- Viết thêm nội dung trên website khi doanh nghiệp đang thiếu bằng chứng bên ngoài.

## 6. Tóm tắt

| Phương pháp | Câu hỏi | Hướng xử lý |
|---|---|---|
| Xác thực | AI có hiểu đúng không? | Bổ sung bằng chứng hoặc mô tả rõ hơn |
| Cạnh tranh | AI chọn ai? | Kiểm tra nguồn của nền tảng yếu |
| Nhận thức thị trường (market perception) | AI dùng tiêu chí nào? | Xây dựng nội dung về cả ngành |

## 7. Câu hỏi ôn tập

1. Phân biệt vấn đề về niềm tin và vấn đề về nhận thức.
2. Có 80 câu trả lời: 24 câu chọn doanh nghiệp, 16 câu chọn đối thủ, 40 câu không chọn. Tính hai tỷ lệ thắng.
3. AI khuyên chọn phần mềm theo giá và giao diện. Doanh nghiệp mạnh về bảo mật. Phương pháp nào phát hiện vấn đề này?
4. Chọn một sản phẩm bạn biết. Nêu một năng lực và hai bằng chứng, rồi kiểm tra hai công cụ AI có nêu được các bằng chứng đó không.

<details>
<summary>Gợi ý trả lời</summary>

1. Với vấn đề về niềm tin, AI hiểu đúng nhưng không giới thiệu. Với vấn đề về nhận thức, AI không nêu được chi tiết.
2. Trên mọi câu: 24 ÷ 80 = 30%. Trên câu có lựa chọn: 24 ÷ 40 = 60%.
3. Phân tích nhận thức thị trường. Doanh nghiệp nên có nội dung giải thích vai trò của bảo mật khi chọn phần mềm.
4. Nếu AI không nêu được bằng chứng, hãy kiểm tra website đã ghi rõ chưa.

</details>

## 8. Ghi chú

Bài gốc không nêu số mẫu tối thiểu cho tỷ lệ thắng. Bài gốc cũng không chỉ rõ hướng xử lý riêng cho từng loại vấn đề. Phần này dựa trên bài [Các loại câu hỏi và cách bổ sung ngữ cảnh](module-06-bai-02-loai-cau-hoi.md).
