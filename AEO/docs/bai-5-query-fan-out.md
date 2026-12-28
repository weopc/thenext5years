# Bài 5. Khách hỏi một câu, AI đi tìm nhiều câu

[← Bài 4](bai-4-retrieval.md) | [Mục lục](AEO-tong-hop.md) | [Bài 6 →](bai-6-duoc-nhac-va-duoc-trich.md)

## Mở bài

Thấy AI trả lời một câu mà không có tên mình, ai cũng nghĩ ngay: "Viết một bài thật hay cho câu đó là được."

Với SEO, cách nghĩ này hợp lý. Nhưng với AI thì chưa đúng, vì **AI không tìm đúng câu đó**. Nó tự đặt ra vài câu khác để tìm, rồi chỉ lấy về một đoạn, không lấy cả trang.

## 1. Query fan-out là gì?

Khách đưa ra một prompt, AI tách ra thành vài lượt tìm kiếm ngầm rồi mới trả lời. Việc tách đó gọi là **query fan-out**.

Ví dụ có người hỏi:

> *"Tôi đang tập cho giải marathon đầu tiên. Giày chạy nam nào tốt nhất, và thử ở đâu tại Brooklyn?"*

Một câu mà hỏi tới ba chuyện. Trên mạng không có trang nào mang đúng tiêu đề ấy. AI sẽ tách ra:

- giày chạy tốt nhất để tập marathon
- cửa hàng giày chạy bộ ở Brooklyn
- cách chọn giày marathon cho người mới

Mỗi câu được tìm riêng, rồi AI tổng hợp lại thành câu trả lời.

Như vậy, bạn không cạnh tranh ở câu khách gõ. Bạn cạnh tranh ở **những câu AI tự nghĩ ra thay cho khách**.

## 2. Đừng cố đoán trúng từng chữ

Theo Profound, mỗi câu hỏi sinh ra chừng hai lượt tìm ngầm. Riêng trên ChatGPT, **91%** các lượt tìm đó không câu nào giống câu nào.

Nghĩa là không có một cụm từ cố định để mà nhắm. Thứ không đổi là **chủ đề** nằm bên dưới. Hãy làm cho chắc cả chủ đề.

## 3. Ba bước AI làm sau lưng bạn

### Bước 1: Mở rộng câu hỏi (*expansion*)

AI không chỉ nói lại câu hỏi theo cách khác. Nó đoán cả điều khách **chưa nói ra**, gọi là **latent intent**.

Người hỏi mua giày marathon thì gần như chắc chắn cũng lo chuyện bao lâu giày mới êm chân, chạy có dễ chấn thương không. Họ không nói, nhưng AI vẫn tính vào.

### Bước 2: Chọn nơi tìm cho từng lượt (*routing*)

- Tìm giáo án tập luyện thì cần bài dài, có bảng.
- Tìm danh sách công cụ thì cần trang sản phẩm.
- Tìm cách làm thì cần video.

Nhiều bài hay bị loại ở bước này. AI đang cần cái bảng mà bạn chỉ có bài blog thì coi như không có mặt.

### Bước 3: Chọn lọc (*selection*)

AI gom về nhiều hơn mức nó cần, nên phần lớn bị bỏ. Đoạn nào **tách ra khỏi trang mà vẫn hiểu được** thì dễ được giữ lại. Đặc điểm này gọi là **extractability**.

Cùng một lịch tập, để trong bảng có tiêu đề rõ ràng thì AI lấy ngay. Nằm lẫn trong một đoạn văn dài thì khó lấy, AI có thể tìm trang khác.

## 4. Chuyện của ActiveCampaign

ActiveCampaign làm phần mềm marketing tự động. Họ kết nối với WhatsApp rất tốt mà hỏi AI thì gần như không thấy tên. Hồi tháng 12, cả nhóm câu hỏi về kết nối kênh, họ có 43,2% visibility, đứng thứ tư.

Họ không viết một bài cho một keyword. Họ **lập ra cả một cụm chủ đề** (*topic cluster*): SMS, WhatsApp, từng tính năng một, và cả cách gọi chung như "phần mềm marketing WhatsApp". Rồi làm cho đủ: 7 bài mới, hơn chục trang cũ được sửa lại, có hướng dẫn, trang so sánh, case study và FAQ.

Trang của họ trông rất dễ lấy: tiêu đề rõ, có bảng, chia phần gọn gàng, cuối trang có hỏi đáp.

Tháng 4 họ lên hạng nhất. Tháng 5 visibility đạt 63,5%. Riêng câu "phần mềm marketing WhatsApp" đi từ gần như số không hồi tháng 1 lên 61%.

Điều đáng chú ý là họ chỉ viết mới 7 bài. Họ thành công vì **chọn một cụm rồi làm cho đầy đủ**, chứ không phải vì viết cho nhiều.
