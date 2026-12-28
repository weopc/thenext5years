# Bài 7. Vì sao mỗi AI trả lời một khác?

[← Bài 6](bai-6-duoc-nhac-va-duoc-trich.md) | [Mục lục](AEO-tong-hop.md) | [Bài 8 →](bai-8-vong-lap-sage.md)

## Mở bài

Mở báo cáo ra, ChatGPT một số, Gemini một số, không khớp nhau. Nhiều người nghĩ chắc công cụ nào đó bị lỗi.

Thực ra không phải lỗi. **Chỗ lệch đó chính là phần đáng đọc nhất trong báo cáo.**

Thử hỏi Google "giày chạy nào tốt nhất" mà xem:

- **Gemini** đưa Asics Novablast 5 lên đầu.
- **AI Mode** mở màn bằng Asics Gel Kayano 31, rồi tới Brooks Glycerin 22.
- **AI Overview** lại bắt đầu với Nike Vomero 18.

Cùng một nhà Google mà ba câu trả lời. Chỉ có Novablast là xuất hiện ở cả ba.

## 1. Vì mỗi AI đọc một nguồn

Với mỗi chủ đề, mỗi AI có một danh sách trang quen thuộc để lấy thông tin. Danh sách đó gọi là **citation supply chain**.

Hai AI có thể đọc hai danh sách khác hẳn nhau. Chẳng hạn theo Profound, website của các công ty chiếm 69% citation của Gemini, còn ở ChatGPT chỉ 47%.

Đọc khác nhau thì nói khác nhau, chứ không phải AI đang phân vân. Mức trùng nhau giữa hai model khác nhau thấp hơn 35% so với mức một model trùng với chính nó. Mà nguồn (*source*) thì mình tác động được.

## 2. Khi các AI nói giống nhau (*agreement*)

Nhiều nguồn khác nhau mà cùng đi tới một kết luận thì **con số đó tin được**.

Nhưng đừng coi là thắng ba trận. Đó là ba danh sách nguồn tình cờ trùng nhau, cái nào cũng có thể đổi bất cứ lúc nào. Nhìn số tổng thì không biết bên nào vừa tụt.

**Nên làm:** giữ cho chắc những trang đã giúp mình có kết quả đó.

## 3. Khi các AI nói khác nhau (*disagreement*)

AI nào cho mình điểm thấp là vì **nó đang đọc những trang không có mình**.

**Nên làm:** xem đó là những trang nào. Đó chính là danh sách việc cần làm của bạn.

## 4. Visibility score và visibility rank

**Visibility score** là điểm của mình: trong những câu trả lời có nhắc đến một thương hiệu nào đó, bao nhiêu phần trăm có tên mình.

**Visibility rank** là hạng của mình: so với đối thủ thì đứng thứ mấy.

Giống hồi đi học vậy. Score là điểm bài thi, rank là hạng trong lớp.

**Hạng cao mà điểm thấp là sao?** Giống như cả lớp cùng điểm thấp, bạn nhỉnh hơn một chút nên đứng đầu. Trong AEO, điều đó nghĩa là **chưa ai thật sự chiếm được chủ đề này**. Nếu các AI lại còn nói khác nhau nữa thì cuộc đua vẫn đang mở.

## 5. Chuyện của Statsig

Statsig làm nền tảng thử nghiệm và phân tích sản phẩm, có khách là Notion, OpenAI, Figma. SEO của họ đang ổn. Rồi Skye, người phụ trách marketing, thấy ngày càng nhiều người bảo biết tới Statsig qua ChatGPT.

Skye tự thực hiện toàn bộ:

1. Chưa tới hai giờ đã theo dõi xong mọi câu hỏi quan trọng.
2. Viết bài cho từng mảng nhỏ của phân tích sản phẩm, cùng bài so sánh với các đối thủ lâu năm.
3. Đẩy mạnh những chủ đề Reddit **mà AI vốn đã dùng làm citation**.

Visibility score tăng từ 24,2% lên 46,5%, gần gấp đôi, chưa đầy một tuần.

## 6. Đừng phụ thuộc vào mẹo riêng cho từng model (*model-specific tactics*)

Mẹo nào dựa vào đặc điểm riêng của một model thì khi model đó cập nhật sẽ hết tác dụng, mà model thì luôn cập nhật. Hiểu đặc điểm từng nền tảng thì dùng được lâu hơn.

**ChatGPT chưa lọc nội dung kém chất lượng tốt như Google.** Google mất nhiều năm mới học được cách hạ thấp các trang rác và bài tổng hợp mang tính quảng cáo. ChatGPT thì chưa, nên loại bài đó vẫn có thể lọt vào câu trả lời. Biết vậy để **theo dõi citation của nó**, chứ không phải để làm theo.

**Google thì tự mâu thuẫn với chính mình.** AI Overviews, AI Mode và Gemini thường trả lời khác nhau cho cùng một câu.

Tóm lại, đừng coi mỗi AI là một nhóm khán giả phải chinh phục riêng. Hãy coi chúng là **những ý kiến khác nhau về cùng một câu hỏi**.
