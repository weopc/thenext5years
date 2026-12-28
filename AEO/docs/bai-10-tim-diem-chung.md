# Bài 10. Tìm pattern trong lời khách hàng

[← Bài 9](bai-9-biet-minh-la-ai.md) | [Mục lục](AEO-tong-hop.md) | [Bài 11 →](bai-11-lap-attribute-list.md)

## Mở bài

Bài 9 nói rằng cần có **attribute list**, tức là danh sách những điều bạn muốn được biết đến. Câu hỏi tiếp theo là: lấy những điều đó từ đâu?

Câu trả lời là **từ chính lời nói của khách hàng**. Nhưng ở đây có một cái bẫy. Một bài đánh giá thật gay gắt hay một cuộc tranh luận sôi nổi trên diễn đàn rất dễ gây chú ý, trong khi chưa chắc phần lớn khách hàng nghĩ như vậy.

Bài này hướng dẫn hai việc: tìm nguyên liệu cho attribute list ở đâu, và phân biệt điều nhiều người cùng nghĩ với ý kiến riêng của một người.

## 1. Vì sao keyword không còn đủ?

**Giải thích.** Trước đây, muốn biết khách cần gì, người làm marketing dựa vào nghiên cứu từ khóa (*keyword research*). Keyword thường ngắn, hợp với công cụ tìm kiếm. Còn khi hỏi AI, khách viết cả câu, kèm nhiều điều kiện cụ thể (*qualifier*).

**Ví dụ.** Cùng một người mua, cùng một nhu cầu tìm phần mềm quản lý chi phí:

- **Keyword:** "Phần mềm quản lý chi phí tốt nhất"
- **Prompt:** "Phần mềm quản lý chi phí nào tốt nhất cho startup 10 người, đồng bộ được với công cụ kế toán của chúng tôi?"

Câu thứ hai cho biết thêm ba điều: quy mô team, nhu cầu tích hợp và giai đoạn của công ty. Keyword làm mất cả ba, mà đó lại chính là những điều quyết định AI sẽ nêu tên thương hiệu nào.

Nghiên cứu từ khóa vẫn có ích, nhưng chỉ là một phần. Phần còn lại đến từ những cuộc trò chuyện thật của người mua.

## 2. Pattern và theme là gì?

**Giải thích.** Có hai khái niệm cần phân biệt:

- **Pattern:** một ý mà người mua nhắc đi nhắc lại, bằng lời của chính họ.
- **Theme:** một pattern lặp lại ở **nhiều nguồn**, và đã được cân nhắc theo số lượng.

Các theme chính là thứ tạo nên attribute list:

> **Outside sources + Inside sources** → **Patterns** → **Themes** → **Attribute list**

**Ví dụ.** Có ba người nói về cùng một chuyện:

1. Một người viết đánh giá: "Team chúng tôi mất ba tuần mới dùng được."
2. Một khách hàng tiềm năng tự hỏi nhân viên sales: "Cài đặt mất bao lâu?"
3. Một người trên Reddit phàn nàn về đúng chuyện đó.

Nếu chỉ có người đầu tiên thì đó là một ý kiến. Nhưng ba người này không quen biết nhau mà cùng nói về **thời gian cài đặt** (*setup time*). Đó là một pattern đáng ghi lại.

## 3. Outside sources

Outside sources là nguồn bên ngoài công ty, tức là những nơi mọi người đang nói về ngành của bạn.

### Trang đánh giá (*review sites*)

**Giải thích.** G2, Capterra, TrustRadius chứa rất nhiều lời của người mua, và AI cũng thường xuyên dùng các trang này làm citation. Khi đọc, hãy ghi lại **đúng câu chữ của khách** (*exact phrasing*), đừng chỉ nhìn số sao. Số sao cho biết khách khen hay chê. Câu chữ cho biết cụ thể là chuyện gì, và cũng là những từ mà AI sẽ học theo.

**Ví dụ.** Hai lời chê sau đều là đánh giá tiêu cực:

- "Khâu làm quen ban đầu rắc rối." (*Clunky onboarding*)
- "Team chúng tôi mất ba tuần mới dùng được." (*Took our team three weeks to get running*)

Chỉ câu thứ hai cho biết cần sửa điều gì. Đó cũng là câu mà AI dễ lấy để đưa vào câu trả lời.

### Diễn đàn và cộng đồng (*forums and niche communities*)

Đặc biệt là Reddit. Ở đây khách nói về cùng những chuyện đó nhưng thẳng thắn hơn, không trau chuốt.

### Prompt volume

Prompt volume cho biết một câu hỏi được nhiều người hỏi đến mức nào. Nhờ đó bạn thấy mọi người đang hỏi AI điều gì về ngành của mình. Cần lưu ý: con số này cho biết **người ta hỏi gì**, không cho biết **attribute nào quan trọng**.

### Cách AI giới thiệu đối thủ (*competitor positioning*)

Xem AI mô tả đối thủ ra sao, bạn sẽ biết thị trường đang cho rằng điều gì đáng đem ra so sánh.

## 4. Inside sources

Inside sources là nguồn bên trong công ty. Công ty bạn vốn đã có sẵn lời của khách hàng. Có bốn nơi để tìm:

| Nguồn | Cho biết điều gì |
|---|---|
| **Cuộc gọi bán hàng** (*sales calls*) | Khách băn khoăn điều gì trước khi mua, và tự nhắc đến đối thủ nào |
| **Yêu cầu hỗ trợ** (*support tickets*) | Khách bị rối ở đúng chỗ nào. Đó thường cũng là chỗ AI trả lời sai |
| **Dữ liệu sử dụng** (*product usage data*) | Khách thực sự trả tiền để dùng vào việc gì |
| **Nghiên cứu đã có** (*formal research*) | Những hiểu biết đã thu thập sẵn, như phỏng vấn lý do khách mua hoặc không mua (*win-loss interviews*) |

Với cuộc gọi bán hàng, tên đối thủ do **khách tự nói ra** có giá trị hơn tên do nội bộ công ty liệt kê.

## 5. Nên ưu tiên nguồn nào?

**Giải thích.** Điều này phụ thuộc vào hai yếu tố: công ty bạn đã có chỗ đứng đến đâu, và trên mạng có bao nhiêu thông tin về bạn. Dữ liệu do chính công ty thu thập gọi là **first-party data**. Dữ liệu ai cũng xem được gọi là **public data**.

| Loại công ty | Đặc điểm | Nên dựa vào |
|---|---|---|
| **B2B mới** | Ít khách, trên mạng gần như chưa có thông tin | Gần như hoàn toàn là first-party data: cuộc gọi bán hàng, phỏng vấn win-loss, đánh giá của khách, yêu cầu hỗ trợ |
| **Thương hiệu tiêu dùng mới** | Nhiều khách, thông tin trên mạng đang tăng | Kết hợp first-party data với dữ liệu chung của cả ngành: Reddit, trang đánh giá, prompt volume |
| **B2B lâu năm** | Dữ liệu nội bộ dày, thông tin trên mạng vừa phải | First-party data vẫn là chính, rồi đối chiếu với G2, báo cáo phân tích và các trang đánh giá |
| **Thương hiệu tiêu dùng lâu năm** | Thông tin trên mạng rất nhiều nhưng cũng nhiễu | Chủ yếu là public data: trang đánh giá, Reddit, mạng xã hội, prompt volume, báo chí. First-party data giúp hiểu sâu hơn |

Với thương hiệu tiêu dùng mới, có thể chưa ai nói về bạn, nhưng mọi người vẫn đang nói về ngành của bạn. Vì vậy dữ liệu chung của ngành rất đáng xem.

## 6. Phân biệt pattern thật với ý kiến gây chú ý

Một đánh giá xấu hay một cuộc gọi thất bại đáng để tìm hiểu, nhưng chưa nên ưu tiên cho đến khi bạn gặp lại điều đó ở nơi khác. Hãy kiểm tra theo ba bước.

### Bước 1: Xem nó xuất hiện ở đâu

**Giải thích.** Càng nhiều nguồn độc lập cùng nói đến một điều thì điều đó càng đáng tin.

**Ví dụ.**

| Xuất hiện ở | Đánh giá |
|---|---|
| Chỉ trong các bài đánh giá | Có thể chỉ là một khách hàng lên tiếng nhiều |
| Bài đánh giá và cuộc gọi bán hàng | Đáng xem xét thêm |
| Bài đánh giá, cuộc gọi bán hàng, và được tự nhắc đến trong cộng đồng | Đủ mạnh để xây thành một attribute |

Trường hợp cuối đáng tin vì đã được ba nhóm người không quen biết nhau xác nhận.

### Bước 2: Cân nhắc theo số lượng (*volume*)

**Giải thích.** Có những điều bạn cảm thấy rất lớn, nhưng nhìn vào dữ liệu lại nhỏ. Vì vậy cần đếm.

**Ví dụ.**

- Xuất hiện trong 40% đánh giá tiêu cực và một phần ba số cuộc gọi bán hàng: **đáng ghi lại**.
- Chỉ một người nhắc đến một lần: **chưa đáng**, dù họ nói gay gắt đến đâu.

### Bước 3: Hỏi ý kiến các team

Trước khi chốt danh sách, hãy đưa cho product marketing, sales và support xem. Ý kiến của họ không thay thế được dữ liệu, nhưng có thể giúp bạn nhận ra một xu hướng đã bỏ sót.

Tóm lại, pattern đáng tin nhất là pattern xuất hiện độc lập ở **cả ba nơi**: nghiên cứu từ khóa, outside sources và inside sources. Những điều còn lại cần được xem xét thêm trước khi đưa vào attribute list.
