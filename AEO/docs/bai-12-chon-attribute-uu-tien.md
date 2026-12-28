# Bài 12. Nên ưu tiên attribute nào trước?

[← Bài 11](bai-11-lap-attribute-list.md) | [Mục lục](AEO-tong-hop.md)

## Mở bài

Giả sử sau Bài 11, attribute list của bạn có 31 dòng. Bạn có nên làm cả 31 dòng cùng lúc không?

Không nên. Nếu làm hết, bạn sẽ có một kho prompt quá lớn mà không ai đủ thời gian quản lý. Bài này hướng dẫn cách rút danh sách xuống còn những attribute mà bạn thực sự làm được, bằng ba câu hỏi.

## 1. Ba câu hỏi để chọn

### Importance: attribute này có quan trọng không?

**Giải thích.** Tự hỏi: điều này có **ảnh hưởng đến quyết định mua** của khách không? Nếu có hay không có nó khách vẫn quyết định như cũ, hãy giảm mức ưu tiên.

**Ví dụ.** Một vấn đề được ba khách hàng nhắc thoáng qua không quan trọng bằng vấn đề xuất hiện trong mọi lần mất khách (*lost deal*).

### Distance: khoảng cách còn bao xa?

**Giải thích.** Tự hỏi: điều AI **đang nói** cách điều bạn **muốn AI nói** bao xa? Chỗ nào bạn đã mạnh thì cần ít công sức hơn. Hãy tập trung vào những khoảng cách lớn nhất, ở những attribute quan trọng nhất với người mua.

**Ví dụ.** Bạn muốn AI giới thiệu mình là giải pháp cho công ty tầm trung, nhưng AI đang gọi bạn là công cụ cho doanh nghiệp nhỏ. Đó là khoảng cách cần thu hẹp.

### Feasibility: có thay đổi được không?

**Giải thích.** Tự hỏi: với khả năng hiện tại, bạn có **thực sự thay đổi được** điều AI nói không? Khoảng cách lớn mà chưa có cách tác động thì chưa nên bắt đầu từ đó. Như vậy không có nghĩa là bỏ hẳn, chỉ là chưa làm trước.

**Ví dụ.** Nếu bạn có thể đăng nội dung và có thêm đánh giá từ khách để chứng minh điều mình muốn nói, thì attribute đó khả thi.

## 2. Sweet spot: nơi nên bắt đầu

**Giải thích.** Hãy hình dung ba vòng tròn, mỗi vòng là một câu hỏi. Phần cả ba vòng **cùng giao nhau** gọi là **sweet spot**. Đó là những attribute:

- quan trọng với người mua,
- còn khoảng cách cần thu hẹp,
- và bạn có cách khả thi để thu hẹp.

Đừng chọn attribute có điểm cao nhất ở một câu hỏi. Hãy chọn attribute **đạt cả ba**. Danh sách còn lại thường ngắn hơn nhiều so với ban đầu, và đó chính là mục đích.

**Ví dụ.** Áp dụng ba câu hỏi cho ba attribute:

| Attribute | Importance | Distance | Feasibility | Kết luận |
|---|---|---|---|---|
| "Dành cho team tài chính của công ty tầm trung" (*Built for mid-market finance teams*) | **Có.** Xuất hiện trong phần lớn các lần mất khách | **Có.** AI đang gọi bạn là công cụ cho doanh nghiệp nhỏ | **Có.** Có thể đăng nội dung và có thêm đánh giá | **Bắt đầu từ đây** |
| "Làm quen nhanh nhất trong ngành" (*Fastest onboarding in the category*) | **Có** | **Không.** AI đã nói điều này về bạn | Không cần xét | Giữ trong danh sách, không ưu tiên. Việc cần làm là giữ cho điều đó luôn đúng |
| "Thương hiệu lâu đời nhất" (*The most established brand*) | **Có** | **Có.** Khoảng cách rất lớn | **Không.** Đối thủ đã có mười năm được báo chí nhắc đến | Chưa thể thay đổi trong quý này |

## 3. Những attribute còn lại thì sao?

| Trường hợp | Cách xử lý |
|---|---|
| Không ảnh hưởng đến quyết định mua | Giảm ưu tiên |
| Quan trọng, nhưng AI đã nói đúng về bạn | Giữ nguyên. Đây là việc duy trì, không phải cơ hội mới |
| Khoảng cách lớn, nhưng chưa có cách tác động | Tạm để lại. Dành thời gian cho attribute khác trong danh sách mà bạn làm được |

## 4. Thông tin thực tế sai thì sửa ngay

**Giải thích.** Có một loại không cần qua ba câu hỏi trên: **thông tin thực tế** (*factual information*), như giá, chứng nhận tuân thủ và khả năng kết nối. Đây không phải chuyện định vị. AI chỉ có thể nói đúng hoặc nói sai.

Khi AI nói sai thông tin thực tế, bạn **sửa ngay**, không xếp hạng ưu tiên. Mỗi ngày để lỗi tồn tại là thêm một ngày người mua có thể quyết định dựa trên thông tin sai.

**Ví dụ.** AI báo sai giá sản phẩm của bạn. Bạn không cần cân nhắc xem lỗi này quan trọng hơn hay kém một vấn đề nào đó của khách. Việc cần làm là sửa.

Vì vậy, hãy giữ **hai danh sách riêng**:

| Danh sách | Gồm | Cách làm |
|---|---|---|
| **Định vị** (*positioning*) | Những điều muốn được biết đến | Chọn bằng ba câu hỏi, làm theo thứ tự ưu tiên |
| **Thông tin thực tế** (*factual information*) | Giá, chứng nhận, khả năng kết nối | Thấy sai là sửa ngay |

Nếu gộp chung, việc sửa lỗi sẽ luôn bị đẩy xuống sau những attribute trông hấp dẫn hơn.
