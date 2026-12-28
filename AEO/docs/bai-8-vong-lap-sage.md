# Bài 8. SAGE: làm AEO theo chu trình liên tục, đừng làm một lần rồi thôi

[← Bài 7](bai-7-moi-ai-noi-mot-kieu.md) | [Mục lục](AEO-tong-hop.md) | [Bài 9 →](bai-9-biet-minh-la-ai.md)

## Mở bài

Tháng trước làm cách này hiệu quả, tháng này có khi không còn. AI cập nhật liên tục, câu trả lời cũng đổi theo.

Cho nên AEO không giống danh sách việc nhà, làm hết là xong. Nó là một **vòng lặp**, làm hết một vòng lại quay về đầu. Vòng đó có bốn bước, gọi tắt là **SAGE**.

## 1. Setup: chuẩn bị

**Việc cần làm:** quyết định mình theo dõi những prompt nào, và vì sao.

**Xong bước này bạn có:** một điểm xuất phát rõ ràng, đủ tin để dựa vào.

**Tự hỏi:** chỉ vào từng câu trong danh sách, mình có nói được vì sao nó nằm ở đây không? Không nói được thì sau này số liệu ra sao cũng khó mà tin.

## 2. Analyze: tìm chỗ hổng

**Việc cần làm:** xem mình đang hơn ở đâu, thua ở đâu.

**Xong bước này bạn có:** một danh sách **ngắn** những chỗ hổng (*gap*), xếp theo mức quan trọng, chỗ nào cũng kèm lý do.

**Tự hỏi:** mình có giải thích được vì sao lại hổng ở đó không?

## 3. Generate: lấp chỗ hổng

**Việc cần làm:** viết bài mới, sửa bài cũ để lấp những chỗ vừa tìm ra.

**Xong bước này bạn có:** nội dung đã đăng, và những câu trả lời của AI đã đổi khác nhờ nội dung đó.

**Tự hỏi:** mình có chỉ ra được cụ thể câu trả lời nào của AI đã thay đổi không?

## 4. Engineer: để máy làm việc lặp lại

**Việc cần làm:** việc gì cứ lặp đi lặp lại thì tự động hóa, để người dành sức cho việc phải suy xét.

**Xong bước này bạn có:** một hệ thống càng chạy càng trơn tru.

**Tự hỏi:** so với vòng trước, team có đỡ tốn thời gian cho việc lặp lại không?

Đừng thấy chữ "Engineer" mà nghĩ phải là dân kỹ thuật. Ý ở đây là xây một hệ thống ngày càng tốt hơn. Tự động hóa giúp con người có thời gian cho việc cần suy xét, chứ không thay thế con người ở những việc đó.

Xong bốn bước thì **quay lại bước một**.

## 5. Chuyện của Plaid

Team organic growth của Plaid có đúng hai người. Lúc bắt đầu, họ hoàn toàn không biết ChatGPT, Perplexity hay Claude đang nói gì về mình.

**Setup và Analyze:** họ dùng công cụ Answer Engine Insights để xem AI đang nói gì, lấy đó làm mốc so sánh (*baseline*).

**Engineer:** họ xây các agent để giảm việc thủ công:

- *Content Optimizer Agent*: soát và viết lại trang để có citation,
- *FAQ Generator Agent*: tìm những câu người mua hay hỏi AI để viết sẵn câu trả lời,
- các *health report agent*: làm báo cáo về visibility, citation và đối thủ.

Một dự án hơn 300 prompt, vốn mất khoảng hai tuần, nay chưa tới hai giờ. Lượng khách từ AI (*LLM referral traffic*) vào plaid.com tăng hơn 300%, số chuyển đổi (*conversion*) từ nguồn này tăng 210%.
