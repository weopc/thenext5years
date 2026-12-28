# Bài 3. Làm AEO thì cần những ai?

[← Bài 2](bai-2-uy-tin-va-do-phu-hop.md) | [Mục lục](AEO-tong-hop.md) | [Bài 4 →](bai-4-retrieval.md)

## Mở bài

Nhiều công ty nghe đến AEO là giao luôn cho team SEO. Nghe hợp lý, nhưng làm một thời gian thì gặp bế tắc. Bài này giải thích vì sao, và cách phân công cho hiệu quả.

## 1. Chuyện của MongoDB

MongoDB là nền tảng dữ liệu dành cho lập trình viên. Một hôm họ ngồi xem AI đang nói gì về sản phẩm của mình.

Lập trình viên hỏi cách cài Atlas, AI chỉ tới bước đăng ký tài khoản rồi thôi. Hỏi cách debug, AI trích tài liệu đã lỗi thời để trả lời.

Lỗi không nằm ở thứ hạng tìm kiếm. **AI trả lời sai vì tài liệu nó đọc đã sai sẵn.** Trong khi đó, tài liệu lại không do SEO viết.

Họ xử lý như sau:

- Soạn một bộ câu hỏi kèm đáp án chuẩn (*Q&A dataset*), đem so với câu trả lời của AI. Chỗ nào lệch thì báo team content sửa tận gốc.
- Làm một agent báo cáo tình hình AEO cho bốn team: builder relations, SEO, PR và community.
- Làm một agent nữa chuyên gợi ý schema markup, nhờ đó thời gian cập nhật mỗi đợt phát hành giảm gần 30%.

Kết quả: visibility tăng 50%, citation tăng 5 lần, độ chính xác (*accuracy*) trên 90%. Để ý là trong bốn team đó, **hai team không thuộc marketing**.

## 2. AEO là việc của cả công ty

AI hiểu về bạn qua mọi thứ: sản phẩm, lời khách hàng, bài marketing, báo chí, cộng đồng. Bạn không ra lệnh được cho AI phải nói gì, nhưng tác động được vào những thứ nó đọc.

Mỗi công ty chia team một kiểu, nên đừng hỏi "team nào làm AEO?". Hãy hỏi **"AI đang đọc những chỗ nào, và ai đang giữ chỗ đó?"** Những chỗ AI đọc như vậy gọi là **surface**.

### Những chỗ trên web của mình

**Nội dung chính (*core content*):** trang chủ, trang sản phẩm, bảng giá, trang so sánh, blog. Thường do product marketing và content giữ. Đây là chỗ dễ sửa nhất.

**Nội dung kỹ thuật và hỗ trợ (*technical and support content*):** tài liệu API, hướng dẫn tích hợp, trung tâm trợ giúp, case study. Thường do product, customer success hoặc product marketing giữ. Chỗ này hay bị bỏ quên, trong khi AI lại rất hay trích, vì ở đây có chi tiết cụ thể. MongoDB gặp vấn đề ở chính phần này.

### Những chỗ bên ngoài

Ở ngoài thì mình khó can thiệp hơn, nhưng AI lại rất coi trọng.

**Bên thứ ba nói về mình (*third-party endorsements*):** trang đánh giá, trang đối tác, bài so sánh. Thường thuộc về partnerships, brand hoặc demand gen, nhưng thực tế thường không có ai quản lý.

**Báo chí và cộng đồng (*earned and community signal*):** báo, Reddit, báo cáo của giới phân tích. Thường do PR, community hoặc brand phụ trách.

Điểm thuận lợi là các team này không cần học thêm kỹ năng mới. Họ chỉ cần một **bản brief ghi rõ phải sửa cái gì**.

## 3. Một vai trò mới: marketing engineer

Đây mới là chỗ phần lớn công ty phải bổ sung người, vì team search xưa nay không có kỹ năng này.

Marketing engineer không ngồi chạy từng chiến dịch. Họ **dựng hệ thống để chiến dịch tự chạy**. Thứ họ bàn giao cho team thường là một agent.

Như ở MongoDB, không ai cập nhật bằng tay nhanh hơn trước. Họ làm ra thứ làm thay việc đó.

Vì sao cần? Vì mỗi lần có nền tảng mới, việc chỉ có thêm chứ không bớt. AI search lại chồng thêm một lớp nữa. Nếu chỉ làm thủ công thì không theo kịp.

## 4. Ai điều phối?

Team SEO thấy được lỗi kỹ thuật, nhưng phần lớn nội dung AI đọc lại nằm trong tay team khác. SEO không có quyền đặt ưu tiên công việc cho các team đó.

Nên chia thế này:

- **SEO làm nhạc trưởng.** Viết brief, chỉ rõ từng team cần sửa gì, thêm gì, nhờ bên ngoài việc gì.
- **CMO hoặc head of growth hậu thuẫn.** Bảo đảm brief được thực hiện.

Không có lãnh đạo hậu thuẫn, mỗi team sẽ ưu tiên mục tiêu quý của mình và AEO dễ bị gác lại.

## 5. Hai team chịu ảnh hưởng trực tiếp

**Chăm sóc khách hàng (*customer support*).** AI hướng dẫn sai, khách làm hỏng, rồi khách gọi ai? Gọi support. Gỡ một chỗ AI nói sai mất rất nhiều công.

**Sales.** Khách đã nhờ AI so sánh trước khi gặp bạn. Ngay từ cuộc trao đổi đầu tiên, sales đã phải dựa vào, hoặc phản biện lại, điều AI đã nói.

## 6. Nếu chưa có người

Sắp xếp lại team và tuyển người có khi mất vài tháng tới vài quý, mà AI thì đang trả lời khách từng ngày. Trong lúc chờ, bạn có thể thuê agency làm cùng để sớm có kết quả.
