/* Danh mục phân hệ, thiết bị của sa bàn hình thái.
   Nguồn số liệu: biên bản nghiệm thu đưa sa bàn vào sử dụng ngày 29/8/2025 (ký hiệu NT),
   báo cáo thiết kế sa bàn (TK), báo cáo thí nghiệm thủy động lực và hình thái (TN).
   Cờ xn = mục đang chờ chủ nhiệm xác nhận (chỉ tô vàng ở bản nháp, mở trang với ?nhap). */
window.TB = [
  { id: 'long', so: 1, ten: 'Lòng sa bàn và khung đỡ', nhom: 'Kết cấu',
    tom: 'Khoang chứa cát và nước, nơi lòng dẫn, bãi và vùng cửa sông được tạo hình và biến đổi dưới dòng chảy.',
    ts: [
      ['Kích thước lọt lòng', 'dài 5,0 m × rộng 1,2 m × cao thành 0,20 m', 'TK'],
      ['Tấm đáy', 'inox 304, khối lượng 124 kg', 'NT'],
      ['Khung đỡ', 'thép hộp 40 × 80 mm dày 2 mm, khối lượng 101 kg; cột cao 0,8 m', 'NT'],
      ['Tải trọng làm việc', '1,5 tấn, không rung khi vận hành, lòng kín nước', 'NT'],
      ['Độ dốc lòng', 'điều chỉnh được, tối đa 1/50', 'TK']
    ], anh: 'toan_canh_4' },
  { id: 'gia', so: 2, ten: 'Khung giá thiết bị đo', nhom: 'Đo đạc',
    tom: 'Khung trượt dọc sa bàn, mang cảm biến tới bất kỳ vị trí nào trên mặt nước và mặt cát.',
    ts: [
      ['Vật liệu', 'inox 304, khối lượng 82 kg cả bộ gá', 'NT'],
      ['Kích thước khung', '1,0 × 0,7 m', 'NT'],
      ['Điều chỉnh chiều cao', '0,3 – 1,0 m', 'NT'],
      ['Tầm với tay gá', '0,1 – 0,7 m', 'NT'],
      ['Di chuyển', 'theo chiều dọc, chiều ngang và chiều cao; tháo lắp nhanh thiết bị', 'NT']
    ], anh: 'khung_do' },
  { id: 'cb', so: 3, ten: 'Cảm biến laser đo khoảng cách', nhom: 'Đo đạc',
    tom: 'Chiếu tia laser thẳng xuống mặt nước hoặc mặt cát để đo mực nước và cao độ đáy, không chạm vào dòng chảy.',
    ts: [
      ['Cảm biến tầm gần', 'Banner Q4X, dải đo 25 – 100 mm, đáp ứng từ 0,5 ms', 'NT'],
      ['Cảm biến tầm xa', 'SICK OD2, dải đo 100 – 400 mm, đáp ứng từ 0,75 ms', 'NT'],
      ['Tín hiệu ra', 'analog 4 – 20 mA, hiển thị số ngay trên cảm biến', 'TK'],
      ['Nguồn sáng', 'laser đỏ, loại 1 (Q4X) và loại 2 (OD2)', 'NT'],
      ['Cấp bảo vệ', 'IP67 / IP68 / IP69K, vỏ thép không gỉ', 'NT'],
      ['Số lượng', 'mỗi loại 1 chiếc theo biên bản nghiệm thu', 'NT']
    ], anh: 'cam_bien_mat_nuoc' },
  { id: 'daq', so: 4, ten: 'Bộ thu tín hiệu và máy tính ghi số liệu', nhom: 'Đo đạc',
    tom: 'Khuếch đại, thu tín hiệu từ các cảm biến, hiển thị và ghi số liệu theo thời gian trên máy tính.',
    ts: [
      ['Số kênh', 'kết nối đồng thời 5 cảm biến', 'NT'],
      ['Chức năng phần mềm', 'hiển thị, ghi dữ liệu, vẽ biểu đồ số liệu đo', 'NT'],
      ['Kết nối', 'cáp tín hiệu tới hộp đấu nối, truyền về máy tính', 'NT']
    ], anh: 'may_tinh_ghi' },
  { id: 'bon', so: 5, ten: 'Hệ thống cấp, thoát nước tuần hoàn', nhom: 'Cấp nước',
    tom: 'Bồn chứa, đường ống và van đưa nước vào thượng lưu, thu nước ở hạ lưu và quay vòng trở lại.',
    ts: [
      ['Bồn cấp', '3 bồn inox trụ đứng, mỗi bồn 2.000 lít', 'NT'],
      ['Bồn thu', '2 bồn inox hình hộp, mỗi bồn 2.000 lít', 'NT'],
      ['Đường ống cấp, thu', 'đường kính 30 mm, tổng dài 25 m', 'NT'],
      ['Van', '10 bộ van điều tiết, xả tràn', 'NT'],
      ['Chia dòng và lọc', 'bộ chia dòng đầu cấp từ 5 dòng; 3 bộ lọc nước đầu thu', 'NT']
    ], anh: 'mat_nuoc' },
  { id: 'bom', so: 6, ten: 'Máy bơm cấp nước', nhom: 'Cấp nước',
    tom: 'Tạo lưu lượng sông ở thượng lưu và giữ mực nước phía biển.',
    ts: [
      ['Số lượng', '2 máy', 'NT'],
      ['Công suất', '2,2 kW mỗi máy', 'NT'],
      ['Cột áp', '20 m', 'NT'],
      ['Lưu lượng danh định', '600 lít/phút', 'NT'],
      ['Dải lưu lượng đã dùng khi thí nghiệm', '2,2 – 15,2 lít/phút (năm 2025); 10 – 24 lít/phút (năm 2026)', 'TN']
    ], anh: null },
  { id: 'dh', so: 7, ten: 'Đồng hồ đo lưu lượng', nhom: 'Cấp nước',
    tom: 'Đồng hồ số lắp trên ống cấp, cho biết lưu lượng tức thời đi vào sa bàn.',
    ts: [
      ['Nguyên lý', 'cảm biến Hall và cánh quạt', 'TK'],
      ['Sai số', '± 5 %', 'TK'],
      ['Hiển thị', 'lưu lượng tức thời (lít/phút) và tổng lượng nước', 'TK']
    ], anh: 'dong_ho_luu_luong' },
  { id: 'mau', so: 8, ten: 'Bơm định lượng tạo màu', nhom: 'Cấp nước',
    tom: 'Bơm màng đưa chất chỉ thị màu vào dòng chảy để nhìn thấy đường dòng, vùng xoáy và ranh giới hai khối nước.',
    ts: [
      ['Lưu lượng', '75 lít/giờ', 'NT'],
      ['Động cơ', '0,37 kW, 1 pha 220 V, 50 Hz', 'NT'],
      ['Kiểu bơm', 'bơm màng cơ khí, định lượng', 'TK']
    ], anh: 'bom_dinh_luong' },
  { id: 'cat', so: 9, ten: 'Cát đáy mô hình', nhom: 'Vật liệu',
    tom: 'Cát thạch anh trắng, hạt mịn và đều, bắt đầu chuyển động ở vận tốc nhỏ nên phù hợp với mô hình thu nhỏ.',
    ts: [
      ['Loại vật liệu', 'cát thạch anh trắng', 'NT'],
      ['Cỡ hạt', '0,1 – 0,3 mm', 'TK'],
      ['Khối lượng', '500 kg', 'NT'],
      ['Ứng suất khởi động của hạt 0,10 mm', '0,125 Pa (tính theo ngưỡng Shields)', 'TN'],
      ['Khối lượng riêng hạt', '2.650 kg/m³ (cát thạch anh thí nghiệm)', 'TK'],
      ['Độ rỗng', 'khoảng 0,40', 'TK'],
      ['Cỡ hạt giữa', 'khoảng 0,2 mm', 'TK']
    ], anh: 'dia_hinh_cat' },
  { id: 'cong', so: 10, ten: 'Công trình mô hình', nhom: 'Mô hình',
    tom: 'Cửa cống đặt ngang lòng dẫn, đóng mở theo phương đứng để tái hiện ba trạng thái vận hành của công trình kiểm soát nguồn nước.',
    ts: [
      ['Cửa cống thí nghiệm', 'cửa phẳng, dài 15 cm theo hướng dòng, đặt trên lòng dẫn rộng khoảng 0,25 m', 'TN'],
      ['Độ mở', '1 cm, 2 cm và mở hoàn toàn', 'TN'],
      ['Mô hình cống dạng hộp', '20 × 10 × 10 cm, chia khoang, có cửa đóng mở', 'NT'],
      ['Mô hình địa hình', 'lòng sông 20 × 10 × 10 cm; cửa sông 50 × 50 × 15 cm', 'NT'],
      ['Mô hình cảnh quan', '30 chi tiết nhà, cây, hạ tầng', 'NT']
    ], anh: 'cua_that' },
  { id: 'song', so: 11, ten: 'Thiết bị tạo sóng', nhom: 'Mô hình',
    tom: 'Tấm tạo sóng chuyển động tịnh tiến ở đầu phía biển, điều khiển từ máy tính, tạo dao động mặt nước cho phần trình diễn.',
    ts: [
      ['Tấm tạo sóng', 'inox, 100 × 10 × 5 cm', 'NT'],
      ['Hành trình', 'tịnh tiến, biên độ tối đa 15 cm', 'NT'],
      ['Sóng tạo được', 'cao đến 10 cm, chu kỳ đến 5 giây', 'TK'],
      ['Điều khiển', 'từ máy tính theo chương trình lập sẵn cho từng kịch bản; có nút dừng khẩn cấp', 'NT']
    ], anh: 'may_tao_song' }
];

window.NGUON = { NT: 'Biên bản nghiệm thu đưa sa bàn vào sử dụng, 29/8/2025', TK: 'Báo cáo thiết kế mô hình sa bàn hình thái', TN: 'Báo cáo thí nghiệm trên sa bàn' };
