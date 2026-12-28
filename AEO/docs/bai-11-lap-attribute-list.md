# Bài 11. Biến pattern thành attribute list

[← Bài 10](bai-10-tim-diem-chung.md) | [Mục lục](AEO-tong-hop.md) | [Bài 12 →](bai-12-chon-attribute-uu-tien.md)

## Mở bài

Sau Bài 10, bạn đã có một số pattern. Ví dụ: "Khách hàng lo lắng về giai đoạn làm quen với sản phẩm (*onboarding*)."

Đây là một pattern thật, nhưng chưa dùng được ngay. Người viết nhận câu này sẽ không biết phải viết gì. Bạn cũng chưa thể đặt thành một prompt để theo dõi, hay dựa vào đó để kiểm tra câu trả lời của AI.

Nhiều team dừng lại ở đúng chỗ này. Bài 11 hướng dẫn bước tiếp theo: biến pattern thành attribute list.

## 1. Pattern khác attribute ở đâu?

**Giải thích.**

- **Pattern** cho biết cần **tìm hiểu ở đâu**.
- **Attribute** cho biết cần **viết gì**, **theo dõi gì**, và **dựa vào đâu để kiểm tra** câu trả lời của AI.

Một dòng trong attribute list đạt yêu cầu khi bạn viết được một prompt từ dòng đó, và nhận ra được thế nào là một câu trả lời tốt.

**Ví dụ.** Đây là một phần attribute list của Profound, thuộc nhóm product category:

- GEO Tool
- AEO Tool
- AI Visibility Tool
- Answer Engine Optimization Tool
- AI Search Optimization Tool

Không dòng nào mơ hồ. Dòng nào cũng có thể chuyển thành prompt ngay, chẳng hạn "AEO tool nào tốt nhất?".

Mỗi dòng có một số prompt riêng và được theo dõi bằng bốn chỉ số:

| Chỉ số | Cho biết |
|---|---|
| **Visibility rank** | Mình đứng thứ mấy so với đối thủ |
| **Visibility score** | Bao nhiêu phần trăm câu trả lời có tên mình |
| **Share of voice** | Mình chiếm bao nhiêu phần trong tổng số lần các thương hiệu được nhắc |
| **Average position** | Trung bình tên mình đứng ở vị trí thứ mấy trong câu trả lời |

## 2. Bảy nhóm attribute để bắt đầu

Để không phải nghĩ từ đầu, bạn có thể đi lần lượt qua bảy nhóm sau.

### Nhóm 1: Loại sản phẩm (*product category*)

**Giải thích.** Đây là cách người mua gọi loại sản phẩm của bạn. Thường có nhiều cách gọi, và cách khách gọi có thể khác cách công ty gọi. AI cần thấy cả hai thì mới xếp bạn vào đúng loại.

**Ví dụ.** Khách tìm "CRM cho agency", trong khi công ty tự gọi là "nền tảng quản lý khách hàng" (*client management platform*). Cả hai đều đúng, nên cả hai cần có trong danh sách.

### Nhóm 2: Ngành (*industry and vertical*)

**Giải thích.** Mỗi ngành có cách nói và mối quan tâm riêng, kể cả khi dùng cùng một sản phẩm.

**Ví dụ.** Một phần mềm xếp lịch bán cho cả bệnh viện và ngân hàng:

- Bệnh viện nói về luồng bệnh nhân và bố trí nhân sự.
- Ngân hàng nói về việc bố trí đủ người ở các chi nhánh và tuân thủ quy định.

### Nhóm 3: Vấn đề của khách (*pain points*)

**Giải thích.** Đây là vấn đề khiến khách phải đi tìm giải pháp. Hãy ghi đúng lời phàn nàn cụ thể mà khách sẽ gõ, không ghi câu quảng cáo chung chung.

**Ví dụ.**

- Chưa đạt: "Chúng tôi giúp nâng cao hiệu quả."
- Đạt: "Team chúng tôi không theo dõi được pipeline vì nằm rải rác ở ba công cụ."
- Đạt, với phần mềm quản lý dự án: "Chúng tôi hay bỏ sót việc khi bàn giao giữa thiết kế và kỹ thuật."

### Nhóm 4: Cách sử dụng (*use cases*)

**Giải thích.** Đây là cách khách thực sự dùng sản phẩm. Nó có thể khác với những gì công ty đang quảng bá.

**Ví dụ.** Một team mua công cụ khảo sát để lấy ý kiến khách hàng, rồi nhận ra công cụ này còn dùng để sàng lọc ứng viên được. Đó là thêm một use case để làm nội dung.

### Nhóm 5: Khả năng kết nối (*integrations*)

**Giải thích.** Đây là những hệ thống mà sản phẩm của bạn kết nối được. Với nhiều người mua, đây là yêu cầu bắt buộc, quyết định bạn có được vào danh sách rút gọn (*shortlist*) hay không.

**Ví dụ.** Khi chọn công cụ mới, team sales có thể hỏi trước tiên: "Có kết nối được với CRM và nền tảng email của chúng tôi không?"

### Nhóm 6: Tính năng (*features*)

**Giải thích.** Chỉ ghi những tính năng làm bạn **khác** với một sản phẩm thông thường cùng loại.

**Ví dụ.** Ứng dụng ghi chú thông thường chỉ lưu văn bản. Ứng dụng nổi bật hơn thì tự ghi lại nội dung cuộc họp và rút ra những việc cần làm. Phần khác biệt đó mới là attribute.

### Nhóm 7: Người quyết định mua (*buyer persona*)

**Giải thích.** Cùng một sản phẩm, nhưng mỗi người mua hỏi một câu khác nhau, tùy vào vai trò của họ.

**Ví dụ.** Cùng quan tâm đến AEO:

- **SEO manager** hỏi: "Làm thế nào để có citation trong câu trả lời của AI?"
- **Founder** hỏi: "Đầu tư vào AI visibility có đáng thời gian không?"

## 3. Khi bảy nhóm chưa đủ

**Giải thích.** Bảy nhóm trên là điểm bắt đầu, không phải điểm kết thúc. Công ty bạn có thể cần thêm một nhóm riêng mà không danh sách chung nào có.

**Ví dụ.** ShipBob cung cấp dịch vụ kho và giao hàng cho thương mại điện tử. Họ theo dõi thêm nhóm **vị trí kho hàng** (*fulfillment center location*), vì khách hàng hỏi thẳng về điều này. ShipBob biết được nhờ lắng nghe người mua, đúng với việc tìm hiểu ở Bài 10.

## 4. Cập nhật danh sách thường xuyên

Bản đầu tiên không cần hoàn hảo. Chỉ cần đủ cụ thể để từ **bất kỳ dòng nào** cũng viết được một prompt.

Sau đó, hãy coi đây là một tài liệu luôn được cập nhật (*living document*). Định vị có thể thay đổi, đối thủ mới xuất hiện, và một pattern sáu tháng trước còn nhỏ có thể trở thành điều khách quan tâm nhất hôm nay.

- **Định kỳ:** xem lại mỗi quý một lần.
- **Khi có thay đổi lớn:** xem lại ngay khi đổi thương hiệu, ra mắt sản phẩm hoặc nhắm tới nhóm khách mới.
