Case 1: Không khởi động

Vì sao hỏng: trở bảo vệ nằm nối tiếp trên đường nguồn. Phía sau chập thì dòng tăng vọt, trở nóng rồi đứt.

Cách đo:

Có pin, đo áp trước trở: khoảng 14V.
Đo sau trở: 0V. Vậy trở đứt.
Tháo pin, đo ohm từ sau trở xuống GND. Gần 0Ω là phía sau còn chập.

Sửa: tìm linh kiện chập (tụ, FET, IC), thay nó, rồi mới thay trở đúng trị số và đúng công suất. Cấp nguồn giới hạn 0,3A để thử. Không thấy chập thì tăng dần giới hạn dòng, vì máy tốt có thể cần hơn 0,3A mới khởi động được.

Dễ sai: nối tắt trở bằng dây. Mạch mất bảo vệ, lần sau cháy nặng hơn.

Case 2: Không sạc

Vì sao hỏng: FET sạc bình thường băm 19V xuống mức sạc. FET chập D–S thì 19V đi thẳng qua cuộn cảm vào pin, dòng quá lớn làm cuộn cảm cháy đứt.

Cách đo:

Đặt máy lên dock, đo ngõ vào: khoảng 19V. Không có thì lỗi ở dock hoặc lá tiếp xúc.
Đo ngõ ra: chỉ có khoảng 14V của pin, không tăng.
Tháo pin, đo D–S cả hai chiều: đều gần 0 là FET chập.
Đo thông mạch cuộn cảm: không kêu là đứt.

Sửa: thay FET và cuộn cảm cùng lúc, kiểm tra IC driver và diode hoặc FET còn lại của mạch sạc.

⚠️ Trước khi cắm pin: đọc nhãn pin, rồi đo ngõ ra không vượt mức sạc đầy của loại pin đó. 19V vào pin lithium có thể gây cháy.

Li-ion 4 cell (nhãn 14,4V hoặc 14,8V): tối đa 16,8V.
LiFePO4 4 cell (nhãn 12,8V): tối đa khoảng 14,6V.

Dễ sai: thấy ngõ ra 0V khi chưa cắm pin rồi kết luận mạch sạc hỏng. Một số IC sạc không xuất áp khi không có pin, cần tra datasheet của IC.

Case 3: Chổi cạnh quay liên tục

Vì sao hỏng: motor nối từ pin qua FET xuống GND. FET chập thì luôn có đường xuống GND, vi điều khiển không tắt được.

Cách đo: bật máy lúc chổi đáng lẽ phải dừng, đo áp chân G:

G = 0V mà chổi vẫn quay: FET chập.
G ở mức cao: FET có thể tốt, lỗi ở driver, vi điều khiển hoặc trở kéo xuống 10k.

Xác nhận lại khi tháo pin. FET N tốt thì D–S một chiều khoảng 0,4–0,6V (diode trong thân), chiều kia không thông. Chập thì hai chiều đều gần 0.

Sửa: thay FET, đo diode song song motor, gỡ tóc kẹt ở trục chổi. Bỏ qua hai chỗ này thì FET mới dễ cháy lại.

Case 4: LiDAR không chạy

Vì sao hỏng: LiDAR và cảm biến siêu âm dùng chung đường nguồn. Tụ lọc của cảm biến chập, nối thẳng nguồn xuống GND, nên cầu chì đứt và LiDAR mất điện theo.

Cách đo:

Đo áp hai đầu cầu chì: một bên có áp, một bên 0V là đứt.
Tháo pin, đo sau cầu chì xuống GND: kêu bíp là còn chập.
Rút từng jack (LiDAR, siêu âm...). Rút cái nào hết kêu thì chỗ chập ở nhánh đó.
Rút hết jack mà vẫn kêu: chỗ chập nằm trên bo chính.
Chỉ kêu một tiếng ngắn rồi tắt: có thể là tụ đang nạp, không phải chập. Chuyển sang thang ohm, số đứng yên gần 0Ω mới là chập.

Sửa: thay tụ chập trước, đo lại hết chập, rồi thay cầu chì cùng dòng định mức.

Dễ sai: thay luôn cụm LiDAR đắt tiền trong khi nó vẫn tốt.

Case 5: LiDAR quay nhưng bấm nút không chạy

Vì sao hỏng: LiDAR quay chỉ chứng minh nguồn của LiDAR còn tốt, chưa chứng minh nguồn motor bánh xe hay mạch nút tốt. Phải khoanh vùng trước khi đo.

Khoanh vùng: ra lệnh chạy từ app.

App chạy được, nút không chạy: nghi mạch nút, đo theo phần dưới.
App cũng không chạy: xem mã lỗi, kiểm tra cản trước, cảm biến chống rơi và motor bánh xe.
LiDAR chỉ bắt đầu quay sau khi bấm nút: có thể máy đã nhận lệnh, nút không hỏng. So với một máy tốt cùng model.

Khi lỗi ở mạch nút: tín hiệu nút không tới được vi điều khiển. Ví dụ nút kéo tín hiệu xuống GND, trở kéo lên 10k:

Jack tốt: bấm nút thì còn khoảng 0V, vi điều khiển hiểu là có bấm.
Jack oxy hóa thêm 10kΩ: bấm nút vẫn còn 1,65V, không rõ là 0 hay 1.

Cách đo: đo áp chân tín hiệu phía vi điều khiển khi bấm. Không về gần 0V thì đo tiếp phía nút. Hai bên khác nhau là lỗi ở jack hoặc dây.

Sửa: tháo pin, lau hai phía jack bằng cồn IPA, chờ khô. Chân đã đen hoặc rỗ thì thay jack. Tìm chỗ nước vào, thường gần hộp nước lau.

Case 6: Báo pin yếu dù pin tốt

Xem jack pin trước: chỉ có 2 dây thì máy thường đo pin qua mạch chia áp, làm theo phần dưới. Có thêm dây thì có thể là dây dữ liệu (SMBus/I2C) hoặc dây cảm biến nhiệt. Nếu là dây dữ liệu, máy có thể lấy mức pin từ chip trong pin, khi đó kiểm tra jack, dây và pin trước.

Vì sao hỏng: ở máy dùng mạch chia áp, vi điều khiển chỉ biết pin qua mạch này. Với trở 47k/10k, áp chân ADC = áp pin ÷ 5,7.

Tình trạng	Chân ADC	Máy hiểu là
Bình thường, 14,4V	2,53V	14,4V
Trở 47k tăng thành 60k	2,06V	11,7V, yếu
Trở 47k hoặc cầu chì nhánh đo đứt	0V	Cạn

Cách đo:

Đo pin khi máy đang chạy. Tụt mạnh là pin yếu thật, thay pin.
Pin tốt thì đo chân ADC, so với bảng trên.
Tháo pin, đo từng trở. Cao hơn trị số ghi là hỏng.

Sửa: thay trở đúng trị số, loại 1%. Trở và cầu chì đều tốt thì nghi tụ lọc ở chân ADC bị rò.

Case 7: Chổi chính không quay

Vì sao hỏng: tóc quấn làm chổi kẹt, motor quá dòng nên máy tự ngắt. Cũng có thể do cụm chổi lắp lệch, hộp số kẹt hoặc motor hỏng.

Cách đo:

Tắt máy, tháo chổi, gỡ tóc ở hai đầu trục.
Xoay chổi và trục hộp số bằng tay. Nặng hoặc khựng là lỗi cơ khí.
Quay nhẹ mà vẫn không chạy: đo áp ở jack motor lúc máy ra lệnh quay. Có áp mà motor đứng yên là hỏng motor. Không có áp là lỗi FET, driver hoặc dây.

Sửa: vệ sinh, lắp lại đúng khớp, rồi mới thay hộp số hoặc motor.

Dễ sai: thay motor khi chỉ có tóc kẹt trong ổ trục.

Case 8: Lỗi bánh xe hoặc chạy vòng tròn

Vì sao hỏng: một bánh kẹt, motor yếu, hoặc encoder (cảm biến đếm vòng quay) mất xung. Máy tưởng bánh không quay nên báo lỗi hoặc đi lệch.

Cách đo:

Gỡ rác ở hai bánh chính và bánh trước, quay tay so sánh hai bên.
Nếu hai cụm bánh cho phép, đo điện trở motor hai bên. Lệch nhiều là nghi motor.
Đo nguồn cấp cho encoder, rồi quay bánh chậm và đo chân tín hiệu. Áp phải đổi lên xuống, đứng yên là nghi encoder hoặc dây.

Sửa: vệ sinh, thay dây hoặc thay cả cụm bánh.

Dễ sai: thay motor trong khi motor vẫn quay, chỉ encoder mất tín hiệu.

Case 9: Hút yếu

Vì sao hỏng: thường do đường gió bị tắc hoặc hở: hộp bụi đầy, lọc bẩn, chổi quấn tóc, gioăng hở.

Cách kiểm tra:

Đổ hộp bụi, vệ sinh lọc, xem đường gió và gioăng.
Kiểm tra mức hút trong app.
Chạy thử thật ngắn khi tháo lọc. Hút mạnh lên rõ là lọc bị tắc.

Sửa: rửa lọc nếu loại đó rửa được, để khô hẳn, hoặc thay lọc. Vẫn yếu thì chuyển sang Case 10.

Dễ sai: lắp lọc còn ẩm. Hơi ẩm có thể vào quạt.

Case 10: Báo lỗi quạt hút

Vì sao hỏng: cánh quạt kẹt rác, ổ bi mòn, nước vào motor, hoặc hỏng mạch điều khiển.

Cách đo:

Khởi động lại máy. Hết lỗi thì theo dõi thêm.
Tháo pin, quay cánh quạt bằng tay. Phải trơn, không cạ, không rơ.
Đo nguồn ở jack quạt khi máy ra lệnh hút. Quạt BLDC thường có thêm dây điều khiển tốc độ và dây báo tốc độ, cần tra sơ đồ chân.

Sửa: có nguồn và có lệnh mà không quay thì thay quạt. Mất nguồn thì tìm lỗi trên bo.

Case 11: Báo lỗi cản trước

Vì sao hỏng: cản trước kẹt rác nên máy tưởng luôn đang va chạm. Cũng có thể công tắc hoặc cảm biến quang bên trong hỏng.

Cách đo:

Gõ nhẹ và ấn cản nhiều lần ở bên trái, giữa, bên phải. Cản phải tự bật lại.
Đo chân tín hiệu từng bên khi ấn và khi nhả. Áp không đổi là lỗi công tắc, cảm biến hoặc dây.

Sửa: lấy rác, chỉnh lò xo, thay công tắc hoặc cảm biến.

Case 12: Báo lỗi cảm biến chống rơi trên sàn phẳng

Vì sao hỏng: cảm biến phát hồng ngoại xuống sàn và đo tia phản xạ. Mặt kính bẩn thì mất phản xạ, máy tưởng đang ở mép cầu thang. Sàn hoặc thảm quá đen cũng có thể gây lỗi này.

Cách đo:

Lau mọi mắt cảm biến dưới đáy bằng khăn mềm khô.
Thử trên sàn sáng màu. Hết lỗi thì nguyên nhân là màu sàn.
Vẫn lỗi: đo áp ngõ ra từng cảm biến khi đặt sát và khi nhấc khỏi sàn. Mắt nào không đổi là mắt nghi hỏng.

Sửa: vệ sinh, kiểm tra jack, thay cảm biến hỏng.

⚠️ Không dán che cảm biến để hết báo lỗi. Máy có thể rơi cầu thang.

Case 13: Không về được dock

Vì sao hỏng: dock đặt sai chỗ, tín hiệu dẫn đường bị che, hoặc lá tiếp xúc bẩn.

Cách kiểm tra:

Chừa khoảng trống theo hướng dẫn của hãng. Ví dụ Roborock Q5 Max Plus: 0,5m mỗi bên, 1,5m phía trước.
Kiểm tra dock có điện, đặt trên sàn cứng và phẳng.
Lau cửa sổ hồng ngoại và lá tiếp xúc trên cả dock và máy.
Đặt máy lên dock bằng tay. Sạc được là lỗi dẫn đường. Không sạc thì chuyển sang Case 2.

Sửa: đổi vị trí dock, vệ sinh, rồi mới kiểm tra mắt thu phát hồng ngoại.

Case 14: LiDAR kẹt hoặc quay chậm

Vì sao hỏng: tóc và bụi quấn quanh trục, dây curoa mòn (ở loại dùng dây) hoặc motor LiDAR yếu. Khác Case 4: ở đây LiDAR vẫn có điện.

Cách đo:

Tắt máy, dùng tăm bông xoay nhẹ đầu LiDAR. Phải quay trơn.
Quay trơn mà vẫn lỗi: đo nguồn ở jack LiDAR. Mất nguồn thì xem Case 4.
Có nguồn: kiểm tra dây curoa, motor, rồi đến dây tín hiệu.

Sửa: gỡ tóc, thay dây curoa hoặc motor. Thay cả cụm LiDAR sau cùng.

⚠️ Không nhìn thẳng vào tia laser khi máy đang mở nắp.

Case 15: Lau nhà không ra nước

Vì sao hỏng: lỗ thoát bị cặn khoáng, đường ống có bọt khí, gioăng hở hoặc bơm hỏng.

Cách đo:

Kiểm tra bình nước, khăn lau và mức nước trong app.
Thông lỗ thoát bằng bàn chải nhỏ hoặc tăm.
Kiểm tra bọt khí và ống gập.
Đo áp ở jack bơm khi máy đang lau. Bơm có thể chạy theo nhịp nên áp lúc có lúc không. Có áp mà bơm không chạy là hỏng bơm.

Sửa: vệ sinh, thay gioăng, ống hoặc bơm. Tìm và lau khô nước rò trước khi cắm pin lại.

Case 16: Báo lỗi nhiệt độ pin

Vì sao hỏng: pin quá nóng hoặc quá lạnh thật, hoặc cảm biến nhiệt (NTC) đứt, chập.

Cách đo:

Để máy ở nhiệt độ phòng rồi thử lại.
Vẫn lỗi: tháo pin, đo điện trở chân NTC nếu pin có chân này. Nhiều NTC là loại 10kΩ ở 25°C, nhưng phải tra đúng loại. Vô cùng là đứt, gần 0Ω là chập.

Sửa: vệ sinh jack, thay dây hoặc thay pin.

⚠️ Pin phồng, rò, có mùi lạ hoặc nóng bất thường: ngừng dùng, không sạc lại. Không thay NTC bằng trở cố định vì máy sẽ mất bảo vệ nhiệt.

Case 17: Pin nhanh hết

Vì sao hỏng: cell pin già, dung lượng giảm và nội trở tăng. Chổi hoặc bánh kẹt cũng làm máy tốn điện hơn.

Cách đo:

Vệ sinh chổi và bánh trước.
Sạc đầy, đo áp pin lúc nghỉ và lúc hút mạnh. Tụt mạnh khi có tải là pin yếu.
Áp ổn định mà máy vẫn báo yếu: xem Case 6.

Sửa: thay pin đúng điện áp, đúng loại hóa học, đúng jack và có mạch bảo vệ.

Case 18: Không kết nối được Wi-Fi

Vì sao hỏng: nhiều máy chỉ dùng Wi-Fi 2,4GHz. Cũng có thể sai mật khẩu, sóng yếu, anten lỏng hoặc module Wi-Fi hỏng.

Cách kiểm tra:

Reset Wi-Fi trên máy, đặt gần router.
Thử với điểm phát 2,4GHz từ điện thoại. Kết nối được là lỗi ở router hoặc cài đặt.
Vẫn không được: kiểm tra dây anten và nguồn module Wi-Fi (thường 3,3V).

Sửa: chỉnh router, cắm lại anten, rồi mới thay module hoặc bo.

Thứ tự kiểm tra chung

1. Đọc mã lỗi theo đúng model, vì mỗi model có thể đánh số khác nhau.
2. Vệ sinh.
3. Tháo nguồn, quay thử bằng tay.
4. Kiểm tra jack và dây.
5. Cuối cùng mới đo bo mạch.
