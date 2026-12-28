# Bài 4. Khi AI đi tìm, nó có tới được trang của mình không?

[← Bài 3](bai-3-ai-lam-aeo.md) | [Mục lục](AEO-tong-hop.md) | [Bài 5 →](bai-5-query-fan-out.md)

## Mở bài

Năm 2023, nhiều công ty chặn bot đọc trang web (*crawler*) của OpenAI vì lý do pháp lý. Sau đó, nhiều nơi quên mất lệnh chặn này.

Vấn đề là nếu chặn mọi bot thì chặn luôn cả bot đi lấy trang web cho ChatGPT trả lời. Khi đó, bài viết hay đến đâu AI cũng không đọc được.

Bài này giúp bạn hiểu AI lấy câu trả lời từ đâu, và làm sao để nó vào được trang của mình.

## 1. Parametric memory và retrieval

**Parametric memory** là trí nhớ của AI, gồm những gì AI đã học lúc huấn luyện (*training*). Khi trả lời, nó dùng lại những gì đã nhớ, không tra cứu gì.

**Retrieval** là lúc AI lên web đọc trang thật rồi mới trả lời. Nó lấy về được trang nào thì chỉ dùng được trang đó.

Cứ hình dung như đi thi: một bên làm bài bằng những gì đã thuộc, một bên được mở sách. Phần đã thuộc thì bạn gần như không thay đổi được. Phần mở sách thì bạn tác động được.

## 2. Chuyện đổi tên của Optro

Optro trước đây tên là AuditBoard. Sau khi đổi tên, AI vẫn trả lời bằng tên AuditBoard. Lý do là tên cũ gắn với gần mười năm authority, còn tên mới chưa có trong dữ liệu huấn luyện của AI nào.

Viết bài hay hơn cũng không xóa được tên cũ khỏi parametric memory. **Tên mới chỉ có thể đến với AI qua retrieval.**

Thế là Ron ở Optro xây một agent, cho chạy qua toàn bộ kho bài viết. Một tuần sửa xong 31 bài. Việc này trước kia mất vài tuần tới vài tháng, vì mỗi mảng một người viết, phải chờ nhau. Sau đợt đó, citation share, tức là tỷ lệ AI dùng trang của họ làm nguồn, trong nhóm câu hỏi về quản trị, rủi ro và tuân thủ tăng 70%.

Tuy nhiên, không phải bài nào cũng có kết quả ngay. Loạt bài về rủi ro doanh nghiệp có citation chỉ sau hai ngày. Những bài khác đăng cùng cách thì một tháng sau vẫn chưa có.

## 3. Retrieval có xảy ra thường xuyên không?

Theo Profound, khoảng **18%** cuộc trò chuyện trên ChatGPT có ít nhất một lần tìm web (tính trên người dùng Mỹ nói tiếng Anh, trong ba tháng). Tức là phần lớn thời gian AI trả lời bằng parametric memory.

Tuy vậy, những **câu hỏi mở đầu**, lúc người mua mới bắt đầu tìm hiểu, lại kích hoạt retrieval nhiều hơn hẳn.

## 4. Ba bot của OpenAI

**GPTBot** đi gom bài về để huấn luyện AI. Chặn nó thì bài của bạn không bị đem đi huấn luyện, còn chuyện xuất hiện trong câu trả lời thì vẫn bình thường.

**OAI-SearchBot** xây chỉ mục tìm kiếm (*search index*) để ChatGPT tìm kiếm. Muốn có citation thì **phải cho phép bot này**.

**ChatGPT-User** mở một trang cụ thể khi người dùng hoặc một tác vụ yêu cầu.

Việc cần làm ngay: nhờ người quản lý web mở file `robots.txt`, xem có lệnh chặn nào sót lại từ 2023 không. Chỉ chặn GPTBot thì không sao. **Chặn tất cả mới gây hại.**

## 5. Vào được rồi vẫn có thể bị loại

Cho bot vào mới là qua cổng. Bên trong còn ba cửa nữa.

**Cửa 1: AI không tìm đúng câu khách hỏi (*query fan-out*).** Nó tự nghĩ ra vài câu khác để tìm, trung bình khoảng 1,4 đến 2 lượt mỗi lần hỏi. Trang của bạn phải khớp với những câu đó. Bài 5 sẽ giải thích kỹ phần này.

**Cửa 2: AI không mở hết kết quả (*result selection*).** Lúc chọn, nó mới chỉ thấy URL, tiêu đề (*title*) và đoạn mô tả ngắn (*snippet*). Cả chục trang na ná nhau, tiêu đề của bạn không rõ thì nó bỏ qua.

**Cửa 3: AI không đọc cả trang (*passage selection*).** Nó chỉ lấy một khúc. Khúc đó phải đọc riêng vẫn hiểu.

Tóm lại, đừng hỏi "AI có biết mình không?". Hãy hỏi **"khi AI đi tìm, nó có tới được trang của mình không?"**
