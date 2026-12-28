# Bài 6. "Mình đang hạng nhất!" Đã đủ để yên tâm chưa?

[← Bài 5](bai-5-query-fan-out.md) | [Mục lục](AEO-tong-hop.md) | [Bài 7 →](bai-7-moi-ai-noi-mot-kieu.md)

## Mở bài

Trong buổi họp, có người hỏi: "Tình hình AI search của mình thế nào?" Người khác đáp: "Mình đang hạng nhất!"

Cả phòng vui vẻ. Nhưng hỏi tiếp "nhờ làm gì mà được vậy?", hay "tuần sau có ba trang báo sửa bài, bỏ tên mình đi thì sao?", thì không ai trả lời được.

Bài này chỉ ra con số còn thiếu trong báo cáo đó.

## 1. Mention khác với citation

- **Mention:** tên thương hiệu của bạn xuất hiện trong câu trả lời.
- **Citation:** AI lấy trang của bạn làm nguồn cho câu trả lời.

Từ hai chuyện đó mới có ba con số để đo:

**Visibility** cho biết AI có **nhắc tên** mình không. Cách tính: trong những câu trả lời có nhắc đến một thương hiệu nào đó, bao nhiêu phần trăm có tên mình.

**Citation share** cho biết AI có **lấy trang của mình làm nguồn** không. Cách tính: trong tất cả các citation, bao nhiêu phần trăm là trang của mình.

**Citation rank** là thứ hạng của mình so với đối thủ về citation share.

Bạn hoàn toàn có thể có mention mà citation lại thuộc về trang của người khác. Lúc đó visibility đẹp thật, nhưng công không phải của mình.

## 2. Vì sao chỉ nhìn visibility thì dễ hiểu sai?

**Vì kết quả có thể đến từ bài của người khác.** Ba trang nào đó sửa bài, bỏ tên bạn ra, thế là visibility tụt, dù web của bạn không thay đổi gì.

**Vì nó chỉ đếm có hay không.** Trong một câu trả lời, có một mention hay năm mention đều tính như nhau.

**Vì nó như thủy triều.** Nước lên thì thuyền nào cũng lên. Con số tăng chưa chắc do mình giỏi.

Citation rank thì khác. Muốn lên hạng, bạn phải vượt được người khác, nên nó giúp bạn đánh giá đúng hơn.

Nói vậy không phải để bỏ visibility. Chỉ là **đừng xem nó một mình**.

## 3. Chuyện của Opus Clip

Opus Clip làm công cụ AI cắt video dài thành clip ngắn. Công ty mới hai tuổi, còn đối thủ có mặt trên thị trường hơn mười năm, đứng đầu Google đã lâu. Cạnh tranh theo cách cũ thì rất khó.

Họ tập trung vào citation. Xem đối thủ đang có citation ở những chủ đề nào, rồi viết và sửa bài đúng vào những chỗ đó. Kết quả theo dõi bằng số trung bình trượt 7 ngày (*seven-day rolling average*), làm đều suốt 30 ngày.

Visibility tăng từ khoảng 30% lên 45%, còn citation rank lên hạng nhất.

## 4. Làm thế nào để tăng citation share?

1. Xem chủ đề nào đối thủ có citation mà mình không có, rồi viết vào đó.
2. Viết sao cho từng phần đứng riêng vẫn hiểu (*extractable*). Đứng riêng được thì mới có citation riêng.
3. Có mặt ở những kênh mà AI hay đọc. Các kênh này thay đổi theo thời gian, nên phải để mắt và thử kênh mới.

## 5. Báo cáo sao cho đúng?

Thứ hạng trên Google vẫn cần. Trang mà chưa được index thì AI không dùng được. Nhưng đó mới là vé vào cửa, đứng đầu chưa chắc đã có citation.

Báo cáo nên sửa hai chỗ:

**Để visibility, citation share và citation rank cạnh nhau, đừng gộp thành một điểm trung bình.** Hạng nhất bên này, hạng nhì bên kia, chính chỗ lệch đó mới đáng nói. Gộp lại thì mất thông tin này.

**Tách riêng từng nền tảng.** Gộp chung thì chỗ tốt che chỗ dở. Tách xong nền tảng thì tách tiếp từng model bên trong. Riêng Google đã có nhiều model, và trong cùng một ngày, mỗi model có thể đánh giá thương hiệu của bạn một khác.

Vì vậy, thay cho câu "Mình đang hạng nhất", hãy báo cáo: **"Đây là citation share, đây là citation rank, và đây là khác biệt giữa các nền tảng."**
