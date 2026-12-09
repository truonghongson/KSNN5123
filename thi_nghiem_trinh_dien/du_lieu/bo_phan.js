/* Các bộ phận của thí nghiệm trình diễn đập tàu thủy. Số liệu lấy từ báo cáo kết quả thí nghiệm trình diễn (bản 08/12/2026).
   Cờ xn = mục chờ chủ nhiệm xác nhận, chỉ tô vàng ở bản nháp. */
window.BP = [
  { id: 'than', so: 1, ten: 'Thân mô hình đập tàu thủy', nhom: 'Mô hình', anh: 'noi_dan',
    tom: 'Hộp vỏ trong suốt để nhìn thấy nước dằn dâng lên trong từng khoang khi thân chìm dần.',
    ts: [['Kích thước thân', 'dài 376 mm × rộng 132 mm × cao 142 mm'], ['Bao ngoài kể cả tấm nhôm', '426 × 186 mm'], ['Tỉ lệ so với nguyên mẫu', 'khoảng 1:213 theo chiều dài, 1:227 theo bề rộng'], ['Nguyên mẫu', 'đập tàu thủy 80 × 30 × 16,99 m'], ['Lưu ý', 'chiều cao thân lớn gấp khoảng 1,8 lần đồng dạng']] },
  { id: 'khoang', so: 2, ten: 'Hai tầng khoang dằn', nhom: 'Mô hình', anh: 'chui_dau',
    tom: 'Nước dằn làm thân nặng dần và chìm xuống; rút nước dằn thì thân nổi lại.',
    ts: [['Số tầng', '2'], ['Chia ô mỗi tầng', '4 ô theo chiều dài × 2 ô theo chiều ngang'], ['Cách dằn', 'cấp nước liên tục vào lòng thân qua ống mềm'], ['Tốc độ tăng mớn đã đo', '1,1 – 1,6 mm/giây ở đợt 02/12'], ['Lưu lượng cấp dằn tương ứng', 'khoảng 0,065 lít/giây']] },
  { id: 'nhom', so: 3, ten: 'Tấm nhôm góc và vạch đỏ', nhom: 'Mô hình', anh: 'nghieng_ngang',
    tom: 'Mốc để đọc tư thế của thân trên ảnh: mép tấm nhôm và vạch đỏ cho góc nghiêng.',
    ts: [['Tấm nhôm', '4 tấm đứng ở bốn góc thân'], ['Vạch đỏ', 'trên nóc thân, dùng đọc góc lắc ngang'], ['Sai khác giữa hai cách đọc góc', 'trung bình 1,0 – 1,6°']] },
  { id: 'ong', so: 4, ten: 'Ống mềm cấp và rút nước dằn', nhom: 'Mô hình', anh: null,
    tom: 'Đưa nước vào thân khi hạ chìm và rút nước ra khi làm nổi lại.',
    ts: [['Hạ chìm', 'cấp nước dằn liên tục, mớn tăng dần từ trạng thái nổi'], ['Nổi lại', 'rút nước dằn, thân tách khỏi ngưỡng']] },
  { id: 'nguong', so: 5, ten: 'Ngưỡng mô hình', nhom: 'Bể thử', anh: 'tren_nguong',
    tom: 'Mặt tựa đặt sẵn dưới nước, tượng trưng cho ngưỡng đáy sông nơi đập hạ xuống.',
    ts: [['Cấu tạo', 'bàn phẳng màu tối'], ['Chiều dài', 'khoảng 840 mm'], ['Độ sâu mặt ngưỡng dưới mặt nước', '150 – 174 mm (đợt 02/12, nóc thân ngập khi nằm trên ngưỡng)'], ['Các đợt 03/12 và 06/12', 'nước nông hơn, nóc thân nhô khỏi mặt nước']] },
  { id: 'be', so: 6, ten: 'Bể thử có vách kính', nhom: 'Bể thử', anh: 'song',
    tom: 'Bể nước có vách kính ở phía máy quay để ghi hình toàn bộ quá trình từ ngang mặt nước.',
    ts: [['Bể theo hồ sơ đề tài', '3 × 4 × 0,5 m, mực nước làm việc 25 – 30 cm'], ['Điều kiện thử', 'nước lặng; riêng lượt kéo ngày 07/12 có sóng đều'], ['Sóng đã tạo được', 'cao 28 – 41 mm, chu kỳ 0,56 – 0,68 giây'], ['Dao động dư của mặt nước lặng', 'chu kỳ khoảng 4 giây, độ lệch chuẩn tới 1,4 mm']] },
  { id: 'mayquay', so: 7, ten: 'Máy quay và thước', nhom: 'Đo đạc', anh: null,
    tom: 'Mọi số đo đều lấy từ video: theo dõi mép đáy thân và vạch đỏ trên từng khung hình, quy đổi ra milimét bằng thước đặt trong khung.',
    ts: [['Video', '854 × 480 điểm ảnh, 30 khung hình/giây'], ['Vị trí máy', 'ngang mặt nước, trên chân cố định, trước vách kính'], ['Tỉ lệ ảnh', '8,77 – 8,93 điểm ảnh/cm theo thước đứng đặt trong nước'], ['Sai số kích thước tuyệt đối', 'khoảng ± 5 %'], ['Rung ảnh', 'không quá 0,2 điểm ảnh']] }
];
/* [mã, loại, mực nước, sóng ở công trình thật, lượt thử, kết quả đo] */
window.KICH_BAN = [
  ['TD-L1', 'Lai dắt', '+3,50 m', 'nước lặng', '3 lượt, tháng 10', 'thân đi ngang 218 – 304 mm; góc chúi lớn nhất 0,4 – 0,6°; dao động góc 0,17 – 0,18°'],
  ['TD-L2', 'Lai dắt', '+3,50 m', 'Hs 2,0 m, Tp 5 s', '3 lượt S4, S9, S10 ngày 07/12', 'sóng H1/3 35,7 – 41,2 mm; tỉ số đáp ứng đứng 0,44 – 0,96; tỉ số đáp ứng góc 0,63 – 1,19'],
  ['TD-L3', 'Lai dắt', '+2,90 m', 'nước lặng', 'đoạn kéo tháng 10 và pha trôi tự do ngày 06/12', 'góc lớn nhất 0,5 – 6,2°; dao động góc 0,12 – 0,21°'],
  ['TD-L4', 'Lai dắt', '+2,90 m', 'Hs 2,0 m, Tp 5 s', '3 lượt S3, S6, S7 ngày 07/12', 'sóng H1/3 32,3 – 34,6 mm, Tp 0,58 – 0,62 s; tỉ số đáp ứng đứng 0,58 – 1,15; tỉ số đáp ứng góc 0,46 – 0,61'],
  ['TD-H1', 'Hạ chìm', '+3,50 m', 'nước lặng', '6 lượt D1 – D3, N1 – N3 ngày 02/12', 'góc lớn nhất 3,3 – 13,2° (20,7° ở lượt N2); dao động góc 0,68 – 1,91°'],
  ['TD-H2', 'Hạ chìm', '+3,50 m', 'Hs 1,5 m, Tp 5 s', '10 lượt ngày 25/11 và 2 lượt sóng S1, S5', 'tâm hạ 270 – 293 mm; góc lớn nhất 3,0 – 9,0°; dao động góc 0,35 – 0,70°; sóng H1/3 30,7 – 32,3 mm'],
  ['TD-H3', 'Hạ chìm', '+2,90 m', 'nước lặng', '4 lượt D4, D5, N4, N5 ngày 03/12', 'góc lớn nhất 2,3 – 2,6°; dao động góc 0,32 – 0,58°; thân hạ đều và ổn định'],
  ['TD-H4', 'Hạ chìm', '+2,90 m', 'Hs 1,5 m, Tp 5 s', '2 lượt D6, N6 và 2 lượt sóng S2, S8', 'góc lớn nhất 7,7 – 8,3°, giảm dần khi mớn tăng; dao động góc 0,28 – 0,51°; sóng H1/3 27,9 – 32,0 mm'],
  ['TD-V1', 'Nổi lại', '+3,50 m', 'nước lặng', '5 lượt ngày 06/12', 'tâm nâng 28 – 70 mm; góc lớn nhất 5,2 – 12,2°; dao động góc 0,16 – 0,38°'],
  ['TD-V2', 'Nằm trên ngưỡng', '+3,50 m', 'Hs 1,5 m, Tp 5 s', 'các lượt mặt bên ngày 02/12 và 2 lượt sóng S1, S8', 'góc lớn nhất 3,9 – 5,6° lúc chạm ngưỡng; sóng H1/3 30,7 – 32,0 mm'],
  ['TD-V3', 'Nằm trên ngưỡng', '+3,50 m', 'Hs 2,0 m, Tp 5 s', 'các lượt đầu thân ngày 02/12 và 2 lượt sóng S7, S10', 'góc lớn nhất 2,0 – 13,2°; sóng H1/3 34,6 – 35,7 mm'],
  ['TD-V4', 'Nằm trên ngưỡng', '+3,00 m', 'Hs 1,5 m, Tp 5 s', 'pha nằm trên ngưỡng và 2 lượt sóng S2, S5', 'góc lớn nhất 0,1 – 0,7°; dao động góc 0,07 – 0,17°; hành trình đứng 1 – 5 mm; sóng H1/3 27,9 – 32,3 mm']
];
window.TN_DO = [
  ['Góc chúi dọc, góc nghiêng ngang', 'độ', 'đọc mép đáy thân và vạch đỏ trên từng khung hình; hai cách đọc sai khác trung bình 1,0 – 1,6°'],
  ['Cao độ tâm thân, mớn nước', 'mm', 'theo dõi mép thân so với mặt nước và mặt ngưỡng'],
  ['Độ trôi ngang, độ lệch tâm so với ngưỡng', 'mm', 'vị trí tâm thân theo thời gian'],
  ['Chiều cao sóng H1/3, chu kỳ', 'mm, giây', 'đường mặt nước tại vách kính'],
  ['Tần suất ghi', '30 lần/giây', 'video 854 × 480 điểm ảnh, máy đặt cố định'],
  ['Tỉ lệ ảnh', '8,77 – 8,93 điểm ảnh/cm', 'thước đứng đặt trong nước; sai số kích thước khoảng ± 5 %']
];
window.tnBang = function () {
  var h = function (a) { return '<thead><tr>' + a.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead>'; };
  return {
    kb: h(['Mã', 'Loại', 'Mực nước', 'Sóng ở công trình thật', 'Lượt thử', 'Kết quả đo', 'Đánh giá']) + '<tbody>' + KICH_BAN.map(function (k) { return '<tr><th>' + k[0] + '</th><td>' + k.slice(1).join('</td><td>') + '</td><td><span class="tich" role="img" aria-label="đạt" style="color:#22a565;font-weight:800;font-size:1.25em;line-height:1">✓</span></td></tr>'; }).join('') + '</tbody>',
    'do': h(['Thông số đo', 'Đơn vị', 'Cách đo']) + '<tbody>' + TN_DO.map(function (k) { return '<tr><th>' + k[0] + '</th><td>' + k[1] + '</td><td>' + k[2] + '</td></tr>'; }).join('') + '</tbody>'
  };
};

/* Vẽ biểu đồ đường dạng SVG: o = {w,h,x:[min,max],y:[min,max],tx,ty,nx,ny,ds:[{ten,mau,net,p:[[x,y],...]}],sang,tde} */
window.veDuong = function (o) {
  var W = o.w || 520, H = o.h || 300, L = 52, R = 14, T = 30, B = 62, sang = o.sang;
  var cChu = sang ? '#1d2a3a' : '#dfe7f5', cMo = sang ? '#5b6b80' : '#8fa0bd', cLuoi = sang ? '#dde3ec' : '#1b2740';
  var X = function (v) { return L + (W - L - R) * (v - o.x[0]) / (o.x[1] - o.x[0]); }, Y = function (v) { return H - B - (H - B - T) * (v - o.y[0]) / (o.y[1] - o.y[0]); };
  var so = function (v) { return ('' + Math.round(v * 100) / 100).replace('.', ','); };
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + o.tde + '" style="width:100%;height:auto;display:block;font-family:inherit">';
  s += '<text x="' + L + '" y="16" fill="' + cChu + '" font-size="13" font-weight="700">' + o.tde + '</text>';
  var i, v;
  for (i = 0; i <= o.ny; i++) { v = o.y[0] + (o.y[1] - o.y[0]) * i / o.ny; s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + cLuoi + '"/><text x="' + (L - 7) + '" y="' + (Y(v) + 4) + '" fill="' + cMo + '" font-size="11" text-anchor="end">' + so(v) + '</text>'; }
  for (i = 0; i <= o.nx; i++) { v = o.x[0] + (o.x[1] - o.x[0]) * i / o.nx; s += '<text x="' + X(v) + '" y="' + (H - B + 16) + '" fill="' + cMo + '" font-size="11" text-anchor="middle">' + so(v) + '</text>'; }
  s += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - B + 32) + '" fill="' + cMo + '" font-size="11" text-anchor="middle">' + o.tx + '</text>';
  s += '<text transform="translate(13,' + ((T + H - B) / 2) + ') rotate(-90)" fill="' + cMo + '" font-size="11" text-anchor="middle">' + o.ty + '</text>';
  o.ds.forEach(function (d) {
    s += '<polyline fill="none" stroke="' + d.mau + '" stroke-width="2"' + (d.net ? ' stroke-dasharray="' + d.net + '"' : '') + ' points="' + d.p.map(function (q) { return X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1); }).join(' ') + '"/>';
    if (!o.khongDiem) d.p.forEach(function (q) { s += '<circle cx="' + X(q[0]).toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="3.2" fill="' + d.mau + '"/>'; });
  });
  var cot = o.cot || 3, bw = (W - L - R) / cot;
  o.ds.forEach(function (d, k) { var x = L + (k % cot) * bw, y = H - 20 + Math.floor(k / cot) * 14; s += '<line x1="' + x + '" x2="' + (x + 18) + '" y1="' + (y - 4) + '" y2="' + (y - 4) + '" stroke="' + d.mau + '" stroke-width="2.4"' + (d.net ? ' stroke-dasharray="' + d.net + '"' : '') + '/><text x="' + (x + 23) + '" y="' + y + '" fill="' + cChu + '" font-size="10.5">' + d.ten + '</text>'; });
  return s + '</svg>';
};

/* Biểu đồ từ chuỗi số đo video của bốn lượt thử: cao độ tâm thân và góc nghiêng theo thời gian. */
window.tnBieuDo = function (sang) {
  var lay = function (ma, k, buoc) { var L = LUOT[ma], p = []; for (var i = 0; i < L.t.length; i += buoc) if (L[k][i] != null) p.push([L.t[i], L[k][i]]); return p; };
  var mm = function (ds) { var a = 1e9, b = -1e9, x = 0; ds.forEach(function (d) { d.p.forEach(function (q) { a = Math.min(a, q[1]); b = Math.max(b, q[1]); x = Math.max(x, q[0]); }); }); return [a, b, x]; };
  var tron = function (a, b, n) { var s = Math.pow(10, Math.floor(Math.log10((b - a) / n))); var buoc = [1, 2, 5, 10].map(function (m) { return m * s; }).filter(function (v) { return (b - a) / v <= n; })[0]; return [Math.floor(a / buoc) * buoc, Math.ceil(b / buoc) * buoc, buoc]; };
  var c = sang ? ['#b45309', '#1e40af'] : ['#f5a524', '#4cc3ff'];
  var ve = function (tde, k, ty, cap) { var ds = cap.map(function (m, i) { return { ten: m[1], mau: c[i], p: lay(m[0], k, 4) }; }), r = mm(ds), y = tron(r[0], r[1], 6), x = tron(0, r[2], 6);
    return veDuong({ sang: sang, tde: tde, tx: 'Thời gian (giây)', ty: ty, x: [0, x[1]], y: [y[0], y[1]], nx: Math.round(x[1] / x[2]), ny: Math.round((y[1] - y[0]) / y[2]), ds: ds, cot: 2, khongDiem: true, h: 300 }); };
  var ha = [['D2', 'Lượt D2, quay mặt bên'], ['N2', 'Lượt N2, quay đầu thân']], noi = [['RD2', 'Lượt RD2, quay mặt bên'], ['RN2', 'Lượt RN2, quay đầu thân']];
  return '<div class="bd2"><div>' + ve('Hạ chìm: cao độ tâm thân', 'z', 'Cao độ tâm thân (mm)', ha) + '</div><div>' + ve('Hạ chìm: góc nghiêng', 'goc', 'Góc nghiêng (°)', ha) + '</div><div>' + ve('Nổi lại: cao độ tâm thân', 'z', 'Cao độ tâm thân (mm)', noi) + '</div><div>' + ve('Nổi lại: góc nghiêng', 'goc', 'Góc nghiêng (°)', noi) + '</div></div>';
};
