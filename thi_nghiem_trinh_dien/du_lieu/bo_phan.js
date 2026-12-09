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

/* Hình bốn ô từ chuỗi số đo video của bốn lượt thử (LUOT): (a, b) quỹ đạo trạng thái góc nghiêng theo cao độ tâm, (c) cao độ tâm theo thời gian chuẩn hóa, (d) phân bố góc nghiêng. */
window.tnBieuDo = function (sang) {
  var so = function (v) { return ('' + Math.round(v * 100) / 100).replace('.', ',').replace('-', '−'); };
  var chu = sang ? '#16202e' : '#e4ebf7', mo = sang ? '#55657a' : '#93a4c0', luoi = sang ? '#e3e8ef' : '#18233b', truc = sang ? '#8492a6' : '#42526e', nen = sang ? '#ffffff' : '#0a1326';
  var MAU = sang ? { D2: '#c2410c', N2: '#1d4ed8', RD2: '#0f766e', RN2: '#7c3aed' } : { D2: '#ff9d5c', N2: '#6aa8ff', RD2: '#3fd6c2', RN2: '#b794ff' };
  var TEN = { D2: 'D2 · quay mặt bên', N2: 'N2 · quay đầu thân', RD2: 'RD2 · quay mặt bên', RN2: 'RN2 · quay đầu thân' };
  var tron = function (a, w) { var o = [], n = a.length; for (var i = 0; i < n; i++) { var s = 0, c = 0; for (var k = Math.max(0, i - w); k <= Math.min(n - 1, i + w); k++) if (a[k] != null) { s += a[k]; c++; } o.push(c ? s / c : null); } return o; };
  var R = {}; ['D2', 'N2', 'RD2', 'RN2'].forEach(function (m) { var L = LUOT[m]; R[m] = { t: L.t, T: L.t[L.t.length - 1], z: L.z, g: L.goc, zs: tron(L.z, 7), gs: tron(L.goc, 7) }; });
  var T = function (x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" fill="' + (o.c || mo) + '" font-size="' + (o.s || 12.5) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.b ? ' font-weight="700"' : '') + (o.i ? ' font-style="italic"' : '') + (o.r ? ' transform="rotate(' + o.r + ' ' + x + ' ' + y + ')"' : '') + '>' + t + '</text>'; };
  var PW = 400, PH = 270;
  var vach = function (a, b, n) { var s = Math.pow(10, Math.floor(Math.log((b - a) / n) / Math.LN10)), bu = [1, 2, 5, 10].map(function (m) { return m * s; }).filter(function (v) { return (b - a) / v <= n; })[0], lo = Math.floor(a / bu) * bu, hi = Math.ceil(b / bu) * bu, t = []; for (var v = lo; v <= hi + 1e-9; v += bu) t.push(Math.round(v * 1000) / 1000); return { min: lo, max: hi, ticks: t }; };
  var khung = function (ox, oy, kh, tde, ax, ay) {
    var X = function (v) { return ox + PW * (v - ax.min) / (ax.max - ax.min); }, Y = function (v) { return oy + PH - PH * (v - ay.min) / (ay.max - ay.min); };
    var s = T(ox - 56, oy - 16, kh, { c: chu, s: 19, b: 1 }) + T(ox - 30, oy - 16, tde, { c: chu, s: 14, b: 1 });
    ay.ticks.forEach(function (v) { s += '<line x1="' + ox + '" x2="' + (ox + PW) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + luoi + '"/>' + T(ox - 8, Y(v) + 4, so(v), { a: 'end' }); });
    ax.ticks.forEach(function (v) { s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + oy + '" y2="' + (oy + PH) + '" stroke="' + luoi + '"/>' + T(X(v), oy + PH + 17, so(v), { a: 'middle' }); });
    s += '<rect x="' + ox + '" y="' + oy + '" width="' + PW + '" height="' + PH + '" fill="none" stroke="' + truc + '"/>';
    s += T(ox + PW / 2, oy + PH + 36, ax.ten, { a: 'middle', c: chu }) + T(ox - 44, oy + PH / 2, ay.ten, { a: 'middle', r: -90, c: chu });
    return { s: s, X: X, Y: Y };
  };
  var mm = function (ms, k) { var a = 1e9, b = -1e9; ms.forEach(function (m) { R[m][k].forEach(function (v) { if (v != null) { a = Math.min(a, v); b = Math.max(b, v); } }); }); var d = (b - a) * 0.06; return [a - d, b + d]; };
  var chuGiai = function (x, y, ds) { var s = ''; ds.forEach(function (d) { s += (d.k === 'o' ? '<circle cx="' + (x + 7) + '" cy="' + (y - 4) + '" r="5" fill="' + (d.rong ? nen : mo) + '" stroke="' + mo + '" stroke-width="1.8"/>' : '<line x1="' + x + '" x2="' + (x + 16) + '" y1="' + (y - 4) + '" y2="' + (y - 4) + '" stroke="' + d.c + '" stroke-width="' + (d.w || 3) + '" opacity="' + (d.o || 1) + '"/>') + T(x + 21, y, d.t, { s: 11.5, c: chu }); x += 29 + d.t.length * 6.3; }); return s; };
  /* quỹ đạo trạng thái: đường đậm dần theo thời gian, vòng rỗng = bắt đầu, chấm đặc = kết thúc */
  var quyDao = function (ox, oy, kh, tde, ms) {
    var rx = mm(ms, 'zs'), ry = mm(ms, 'gs'), p = khung(ox, oy, kh, tde, Object.assign(vach(rx[0], rx[1], 9), { ten: 'Cao độ tâm thân (mm)' }), Object.assign(vach(ry[0], ry[1], 9), { ten: 'Góc nghiêng (°)' })), s = p.s;
    if (p.Y(0) > oy && p.Y(0) < oy + PH) s += '<line x1="' + ox + '" x2="' + (ox + PW) + '" y1="' + p.Y(0) + '" y2="' + p.Y(0) + '" stroke="' + truc + '" stroke-dasharray="6 4"/>' + T(ox + PW - 6, p.Y(0) + 15, 'thân nằm ngang', { s: 11.5, a: 'end', i: 1 });
    ms.forEach(function (m) { var r = R[m], n = r.t.length, K = 36, buoc = Math.ceil(n / K), dau = null, cuoi = null;
      for (var k = 0; k < K; k++) { var pts = []; for (var i = k * buoc; i <= Math.min(n - 1, (k + 1) * buoc); i++) if (r.zs[i] != null && r.gs[i] != null) { var q = [p.X(r.zs[i]), p.Y(r.gs[i])]; pts.push(q[0].toFixed(1) + ',' + q[1].toFixed(1)); if (!dau) dau = q; cuoi = q; }
        if (pts.length > 1) s += '<polyline fill="none" stroke="' + MAU[m] + '" stroke-width="2.4" stroke-linecap="round" opacity="' + (0.22 + 0.78 * k / (K - 1)).toFixed(2) + '" points="' + pts.join(' ') + '"/>'; }
      s += '<circle cx="' + dau[0].toFixed(1) + '" cy="' + dau[1].toFixed(1) + '" r="6" fill="' + nen + '" stroke="' + MAU[m] + '" stroke-width="2.2"/><circle cx="' + cuoi[0].toFixed(1) + '" cy="' + cuoi[1].toFixed(1) + '" r="6" fill="' + MAU[m] + '" stroke="' + nen + '" stroke-width="1.5"/>'; });
    return s + chuGiai(ox, oy + PH + 58, ms.map(function (m) { return { c: MAU[m], t: TEN[m] }; }).concat([{ k: 'o', rong: 1, t: 'bắt đầu' }, { k: 'o', t: 'kết thúc' }]));
  };
  var s = '<svg viewBox="0 0 1040 800" role="img" aria-label="Hình tổng hợp chuyển động của thân mô hình trong bốn lượt thử" style="width:100%;height:auto;display:block;font-family:inherit">';
  s += quyDao(76, 40, 'a', 'Hạ chìm: quỹ đạo góc nghiêng theo cao độ', ['D2', 'N2']) + quyDao(596, 40, 'b', 'Nổi lại: quỹ đạo góc nghiêng theo cao độ', ['RD2', 'RN2']);
  /* (c) cao độ tâm theo thời gian chuẩn hóa: nét mảnh là số đo, nét đậm là trung bình trượt */
  var tat = ['D2', 'N2', 'RD2', 'RN2'], rz = mm(tat, 'z'), c = khung(76, 440, 'c', 'Cao độ tâm thân theo thời gian chuẩn hóa', { min: 0, max: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], ten: 'Thời gian chuẩn hóa t / T' }, Object.assign(vach(rz[0], rz[1], 9), { ten: 'Cao độ tâm thân (mm)' }));
  s += c.s + '<line x1="76" x2="' + (76 + PW) + '" y1="' + c.Y(0) + '" y2="' + c.Y(0) + '" stroke="' + truc + '" stroke-dasharray="6 4"/>';
  tat.forEach(function (m) { var r = R[m], a = [], b = []; for (var i = 0; i < r.t.length; i++) { var x = c.X(r.t[i] / r.T).toFixed(1); if (r.z[i] != null) a.push(x + ',' + c.Y(r.z[i]).toFixed(1)); if (r.zs[i] != null && i % 2 === 0) b.push(x + ',' + c.Y(r.zs[i]).toFixed(1)); }
    s += '<polyline fill="none" stroke="' + MAU[m] + '" stroke-width="1" opacity=".32" points="' + a.join(' ') + '"/><polyline fill="none" stroke="' + MAU[m] + '" stroke-width="2.4" points="' + b.join(' ') + '"/>'; });
  s += chuGiai(76, 768, tat.map(function (m) { return { c: MAU[m], t: m + ' (T = ' + so(Math.round(R[m].T)) + ' s)' }; }));
  /* (d) phân bố góc nghiêng từng lượt: hộp = tứ phân vị, vạch = trung vị, râu = nhỏ nhất đến lớn nhất */
  var rg = mm(tat, 'g'), ag = Object.assign(vach(rg[0], rg[1], 9), { ten: 'Góc nghiêng (°)' }), d = khung(596, 440, 'd', 'Phân bố góc nghiêng trong từng lượt', ag, { min: 0, max: 4, ticks: [], ten: '' });
  s += d.s + '<line x1="' + d.X(0) + '" x2="' + d.X(0) + '" y1="440" y2="' + (440 + PH) + '" stroke="' + truc + '" stroke-dasharray="6 4"/>';
  tat.forEach(function (m, i) { var v = R[m].g.filter(function (x) { return x != null; }).sort(function (p, q) { return p - q; }), q = function (f) { var k = (v.length - 1) * f, lo = Math.floor(k); return v[lo] + (v[Math.min(v.length - 1, lo + 1)] - v[lo]) * (k - lo); }, y = 440 + PH * (i + 0.5) / 4, h = 15;
    var st = { lo: v[0], q1: q(0.25), me: q(0.5), q3: q(0.75), hi: v[v.length - 1] };
    s += '<line x1="' + d.X(st.lo) + '" x2="' + d.X(st.hi) + '" y1="' + y + '" y2="' + y + '" stroke="' + MAU[m] + '" stroke-width="1.6"/>';
    [st.lo, st.hi].forEach(function (e) { s += '<line x1="' + d.X(e) + '" x2="' + d.X(e) + '" y1="' + (y - 7) + '" y2="' + (y + 7) + '" stroke="' + MAU[m] + '" stroke-width="1.6"/>'; });
    s += '<rect x="' + d.X(st.q1) + '" y="' + (y - h) + '" width="' + Math.max(2, d.X(st.q3) - d.X(st.q1)) + '" height="' + (2 * h) + '" rx="3" fill="' + MAU[m] + '" fill-opacity=".28" stroke="' + MAU[m] + '" stroke-width="1.8"/><line x1="' + d.X(st.me) + '" x2="' + d.X(st.me) + '" y1="' + (y - h) + '" y2="' + (y + h) + '" stroke="' + MAU[m] + '" stroke-width="3"/>';
    s += T(598 + 6, y - h - 7, m, { c: MAU[m], s: 12.5, b: 1 }) + T(d.X(st.lo), y + h + 14, so(Math.round(st.lo * 10) / 10) + '°', { s: 11, a: 'middle' }) + T(d.X(st.hi), y + h + 14, so(Math.round(st.hi * 10) / 10) + '°', { s: 11, a: 'middle' }); });
  s += T(596, 768, 'hộp: tứ phân vị · vạch đậm: trung vị · râu: nhỏ nhất đến lớn nhất', { s: 11.5, c: chu });
  return s + '</svg>';
};
