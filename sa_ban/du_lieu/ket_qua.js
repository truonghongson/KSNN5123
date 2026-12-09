/* Bảng kịch bản, thông số đo và kết quả đo của ba thí nghiệm trên sa bàn hình thái (đợt đo năm 2026).
   Số liệu lấy từ báo cáo kết quả thí nghiệm thủy động lực trên sa bàn. */
window.SB_KB = [
  ['TN1-1', 'Chống bão', 'Cửa mở 1 cm, mực nước phía biển cao (khối d3), ba cấp lưu lượng', 'C1Q1d3, C1Q2d3, C1Q3d3'],
  ['TN2-1', 'Tiêu thoát lũ', 'Cửa mở hoàn toàn, mực nước phía biển thấp (d1), ba cấp lưu lượng', 'C0Q1d1, C0Q2d1, C0Q3d1'],
  ['TN2-2', 'Tiêu thoát lũ', 'Cửa mở hoàn toàn, mực nước phía biển trung bình (d2), ba cấp lưu lượng', 'C0Q1d2, C0Q2d2, C0Q3d2'],
  ['TN2-3', 'Tiêu thoát lũ', 'Cửa mở hoàn toàn, mực nước phía biển cao (d3), ba cấp lưu lượng; đồng thời là đối chứng của TN1', 'C0Q1d3, C0Q2d3, C0Q3d3'],
  ['TN2-ĐC', 'Tiêu thoát lũ', 'Không công trình (K), mực nước tĩnh 5,3 cm (h1) và 6,5 cm (h2), lưu lượng 2,2 – 15,2 lít/phút', 'KQ1h1 – KQ6h1, KQ1h2 – KQ7h2'],
  ['TN3-1', 'Vận hành theo triều', 'Cửa mở 2 cm, pha triều thấp (d1), ba cấp lưu lượng', 'C2Q1d1, C2Q2d1, C2Q3d1'],
  ['TN3-2', 'Vận hành theo triều', 'Cửa mở 2 cm, pha triều trung bình (d2), ba cấp lưu lượng', 'C2Q1d2, C2Q2d2, C2Q3d2'],
  ['TN3-3', 'Vận hành theo triều', 'Cửa mở 2 cm, pha triều cao (d3), ba cấp lưu lượng', 'C2Q1d3, C2Q2d3, C2Q3d3'],
  ['TN3-4', 'Vận hành theo triều', 'Cửa mở 1 cm, pha triều thấp (d1), ba cấp lưu lượng', 'C1Q1d1, C1Q2d1, C1Q3d1'],
  ['TN3-5', 'Vận hành theo triều', 'Cửa mở 1 cm, pha triều trung bình (d2), ba cấp lưu lượng', 'C1Q1d2, C1Q2d2, C1Q3d2']
];
window.SB_DO = [
  ['Độ mở cửa', 'C1 = 1 cm; C2 = 2 cm; C0 = mở hoàn toàn', 'đặt trước mỗi lượt'],
  ['Lưu lượng sông Q', 'ba cấp Q1, Q2, Q3; trị đo 174 – 398 ml/s (10 – 24 lít/phút)', 'đồng hồ lưu lượng trên tuyến cấp'],
  ['Mực nước phía biển', 'ba khối d1, d2, d3; trị đo 4 – 8 mm, 14 – 26 mm, 29 – 36 mm', 'cảm biến laser tại điểm đo hạ lưu'],
  ['Mực nước thượng lưu, hạ lưu', 'milimét, ghi khi mực nước đã ổn định', 'hai cảm biến laser, cách cửa 30 cm về hai phía'],
  ['Chênh mực nước ΔH', 'milimét, so với cửa mở hoàn toàn cùng khối mực nước', 'tính từ hai mực nước đo'],
  ['Vận tốc và số Froude hạ lưu', 'm/s và không thứ nguyên', 'tính từ lưu lượng, mực nước, bề rộng lòng dẫn 0,25 m'],
  ['Biến đổi đáy cát', 'ảnh trước và sau mỗi lượt, cao độ đáy', 'khung chụp cố định, cảm biến laser'],
  ['Thời gian một lượt', '7 – 14 phút', 'giữ lưu lượng và mực nước phía biển không đổi']
];
/* [kịch bản, tổ hợp, Q ml/s, h thượng lưu mm, h hạ lưu mm, ΔH mm, vận tốc hạ lưu m/s, Fr hạ lưu, chế độ qua cửa] */
window.SB_KQ = [
  ['TN1-1', 'C1Q1d3', '347,8', '38,2', '35,6', '2,6', '', '0,07', 'chảy ngập'],
  ['TN1-1', 'C1Q2d3', '253,9', '36,1', '33,9', '2,2', '', '0,05', 'chảy ngập'],
  ['TN1-1', 'C1Q3d3', '187,7', '33,8', '28,9', '4,9', '', '0,05', 'chảy ngập'],
  ['TN2-1', 'C0Q1d1', '353,6', '', '7,6', '', '0,19', '0,68', 'cửa mở hoàn toàn'],
  ['TN2-1', 'C0Q2d1', '252,7', '', '5,3', '', '0,19', '0,83', 'cửa mở hoàn toàn'],
  ['TN2-1', 'C0Q3d1', '173,9', '', '6,1', '', '0,11', '0,47', 'cửa mở hoàn toàn'],
  ['TN2-2', 'C0Q1d2', '397,8', '', '21,7', '', '0,07', '0,16', 'cửa mở hoàn toàn'],
  ['TN2-2', 'C0Q3d2', '184,4', '', '22,9', '', '0,03', '0,07', 'cửa mở hoàn toàn'],
  ['TN2-3', 'C0Q1d3', '340,1', '', '30,8', '', '0,04', '0,08', 'cửa mở hoàn toàn'],
  ['TN2-3', 'C0Q2d3', '256,5', '', '35,8', '', '0,03', '0,05', 'cửa mở hoàn toàn'],
  ['TN2-3', 'C0Q3d3', '188,1', '', '32,6', '', '0,02', '0,04', 'cửa mở hoàn toàn'],
  ['TN3-1', 'C2Q1d1', '353,7', '8,1', '6,0', '2,1', '', '0,97', 'chưa chạm mép cửa'],
  ['TN3-1', 'C2Q2d1', '249,8', '7,3', '6,1', '1,2', '', '0,67', 'chưa chạm mép cửa'],
  ['TN3-2', 'C2Q1d2', '350,2', '16,6', '15,2', '1,4', '', '0,24', 'chưa chạm mép cửa'],
  ['TN3-2', 'C2Q2d2', '256,4', '15,3', '14,4', '0,9', '', '0,19', 'chưa chạm mép cửa'],
  ['TN3-2', 'C2Q3d2', '184,7', '18,3', '17,7', '0,6', '', '0,10', 'chưa chạm mép cửa'],
  ['TN3-3', 'C2Q1d3', '339,1', '33,7', '32,6', '1,1', '', '0,07', 'chảy ngập'],
  ['TN3-3', 'C2Q2d3', '256,6', '32,1', '31,3', '0,8', '', '0,06', 'chảy ngập'],
  ['TN3-3', 'C2Q3d3', '187,2', '33,9', '33,3', '0,6', '', '0,04', 'chảy ngập'],
  ['TN3-4', 'C1Q1d1', '353,7', '19,7', '5,8', '14,0', '', '1,03', 'chảy tự do'],
  ['TN3-4', 'C1Q2d1', '248,9', '9,9', '6,0', '3,9', '', '0,68', 'chưa chạm mép cửa'],
  ['TN3-4', 'C1Q3d1', '177,3', '5,0', '4,4', '0,5', '', '0,77', 'chưa chạm mép cửa'],
  ['TN3-5', 'C1Q1d2', '352,2', '36,5', '17,3', '19,2', '', '0,20', 'chảy ngập'],
  ['TN3-5', 'C1Q2d2', '255,7', '31,3', '13,5', '17,8', '', '0,21', 'chảy ngập'],
  ['TN3-5', 'C1Q3d2', '184,7', '31,5', '26,2', '5,3', '', '0,06', 'chảy ngập']
];
window.SB_MP = [['Lưu lượng giảm do vách chắn', '3,41 %'], ['Chênh mực nước trung bình qua vách', '1,505 mm'], ['Vận tốc lớn nhất qua khe', '0,332 m/s']];
window.sbBang = function () {
  var h = function (a) { return '<thead><tr>' + a.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead>'; };
  var r = function (a, n) { return '<tr>' + a.map(function (x, i) { return i < (n || 1) ? '<th>' + x + '</th>' : '<td>' + (x === '' ? '–' : x) + '</td>'; }).join('') + '</tr>'; };
  return {
    kb: h(['Mã', 'Thí nghiệm', 'Điều kiện', 'Các lượt đo', 'Kết quả']) + '<tbody>' + SB_KB.map(function (a) { return r(a.concat(['<span class="tich" role="img" aria-label="đạt" style="color:#22a565;font-weight:800;font-size:1.25em;line-height:1">✓</span>'])); }).join('') + '</tbody>',
    'do': h(['Thông số', 'Giá trị, đơn vị', 'Cách đo']) + '<tbody>' + SB_DO.map(function (a) { return r(a); }).join('') + '</tbody>',
    kq: h(['Kịch bản', 'Tổ hợp', 'Q (ml/s)', 'h thượng lưu (mm)', 'h hạ lưu (mm)', 'ΔH (mm)', 'V hạ lưu (m/s)', 'Fr hạ lưu', 'Chế độ qua cửa']) + '<tbody>' + SB_KQ.map(function (a) { return r(a, 2); }).join('') + '</tbody>'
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

/* Hình bốn ô từ bảng kết quả SB_KQ: (a) ΔH theo Q, (b) quan hệ mực nước hai phía cửa, (c) Fr theo độ sâu hạ lưu, (d) ma trận ΔH. */
window.sbBieuDo = function (sang) {
  var f = function (x) { return x === '' ? null : parseFloat(x.replace(',', '.')); }, so = function (v) { return ('' + v).replace('.', ','); };
  var D = SB_KQ.map(function (r) { return { c: r[1].slice(0, 2), q: +r[1].charAt(3), d: r[1].slice(-2), Q: f(r[2]), hu: f(r[3]), hd: f(r[4]), dH: f(r[5]), Fr: f(r[7]), cd: r[8] }; });
  var chu = sang ? '#16202e' : '#e4ebf7', mo = sang ? '#55657a' : '#93a4c0', luoi = sang ? '#e3e8ef' : '#18233b', truc = sang ? '#8492a6' : '#42526e', nen = sang ? '#ffffff' : '#0a1326';
  var cTrieu = sang ? { d1: '#c2410c', d2: '#0f766e', d3: '#1d4ed8' } : { d1: '#ff9d5c', d2: '#3fd6c2', d3: '#6aa8ff' }, tTrieu = { d1: 'triều thấp', d2: 'triều trung bình', d3: 'triều cao' };
  var cCD = sang ? { 'chảy tự do': '#be123c', 'chưa chạm mép cửa': '#b45309', 'chảy ngập': '#1d4ed8' } : { 'chảy tự do': '#ff6b8b', 'chưa chạm mép cửa': '#f5b544', 'chảy ngập': '#6aa8ff' };
  var cQ = sang ? { 1: '#4c1d95', 2: '#7c3aed', 3: '#c4b5fd' } : { 1: '#f0e4ff', 2: '#b794ff', 3: '#7446d8' };
  var hinh = { C0: 'tam', C1: 'tron', C2: 'vuong' }, tCua = { C0: 'mở hoàn toàn', C1: 'mở 1 cm', C2: 'mở 2 cm' };
  var lg = function (v) { return Math.log(v) / Math.LN10; };
  var mk = function (h, x, y, c, rong) { var a = 'fill="' + (rong ? nen : c) + '" stroke="' + c + '" stroke-width="1.8"', r = 5.2;
    if (h === 'tron') return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" ' + a + '/>';
    if (h === 'vuong') return '<rect x="' + (x - r + .6).toFixed(1) + '" y="' + (y - r + .6).toFixed(1) + '" width="' + (2 * r - 1.2) + '" height="' + (2 * r - 1.2) + '" ' + a + '/>';
    return '<path d="M' + x.toFixed(1) + ' ' + (y - r - 1).toFixed(1) + 'l' + (r + 1) + ' ' + (2 * r) + 'h-' + (2 * r + 2) + 'z" ' + a + '/>'; };
  var T = function (x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" fill="' + (o.c || mo) + '" font-size="' + (o.s || 12.5) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.b ? ' font-weight="700"' : '') + (o.i ? ' font-style="italic"' : '') + (o.r ? ' transform="rotate(' + o.r + ' ' + x + ' ' + y + ')"' : '') + '>' + t + '</text>'; };
  var PW = 400, PH = 270;
  /* khung một ô: ox, oy gốc trên trái; trục x, y: {min,max,log,ticks,ten} */
  var khung = function (ox, oy, kh, tde, ax, ay) {
    var X = function (v) { return ox + PW * ((ax.log ? lg(v) : v) - (ax.log ? lg(ax.min) : ax.min)) / ((ax.log ? lg(ax.max) : ax.max) - (ax.log ? lg(ax.min) : ax.min)); };
    var Y = function (v) { return oy + PH - PH * ((ay.log ? lg(v) : v) - (ay.log ? lg(ay.min) : ay.min)) / ((ay.log ? lg(ay.max) : ay.max) - (ay.log ? lg(ay.min) : ay.min)); };
    var s = T(ox - 56, oy - 16, kh, { c: chu, s: 19, b: 1 }) + T(ox - 30, oy - 16, tde, { c: chu, s: 14, b: 1 });
    ay.ticks.forEach(function (v) { s += '<line x1="' + ox + '" x2="' + (ox + PW) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + luoi + '"/>' + T(ox - 8, Y(v) + 4, so(v), { a: 'end' }); });
    ax.ticks.forEach(function (v) { s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + oy + '" y2="' + (oy + PH) + '" stroke="' + luoi + '"/>' + T(X(v), oy + PH + 17, so(v), { a: 'middle' }); });
    s += '<rect x="' + ox + '" y="' + oy + '" width="' + PW + '" height="' + PH + '" fill="none" stroke="' + truc + '"/>';
    s += T(ox + PW / 2, oy + PH + 36, ax.ten, { a: 'middle', c: chu }) + T(ox - 42, oy + PH / 2, ay.ten, { a: 'middle', r: -90, c: chu });
    return { s: s, X: X, Y: Y };
  };
  var chuGiai = function (x, y, ds) { var s = ''; ds.forEach(function (d) { s += (d.h ? mk(d.h, x + 6, y - 4, d.c || mo, d.rong) : '<line x1="' + x + '" x2="' + (x + 14) + '" y1="' + (y - 4) + '" y2="' + (y - 4) + '" stroke="' + d.c + '" stroke-width="3"/>') + T(x + 19, y, d.t, { s: 11.5, c: chu }); x += 27 + d.t.length * 6.5; }); return s; };
  var s = '<svg viewBox="0 0 1040 800" role="img" aria-label="Hình tổng hợp kết quả các lượt đo trên sa bàn" style="width:100%;height:auto;display:block;font-family:inherit">';
  /* (a) ΔH theo Q, trục tung logarit */
  var a = khung(76, 40, 'a', 'Chênh mực nước qua cửa theo lưu lượng', { min: 150, max: 400, ticks: [150, 200, 250, 300, 350, 400], ten: 'Lưu lượng Q (ml/s)' }, { min: 0.3, max: 30, log: 1, ticks: [0.3, 1, 3, 10, 30], ten: 'ΔH (mm), thang logarit' });
  s += a.s;
  ['C1', 'C2'].forEach(function (c) { ['d1', 'd2', 'd3'].forEach(function (d) { var p = D.filter(function (r) { return r.c === c && r.d === d && r.dH > 0; }).sort(function (u, v) { return u.Q - v.Q; });
    s += '<polyline fill="none" stroke="' + cTrieu[d] + '" stroke-width="1.6"' + (c === 'C2' ? ' stroke-dasharray="5 4"' : '') + ' points="' + p.map(function (r) { return a.X(r.Q).toFixed(1) + ',' + a.Y(r.dH).toFixed(1); }).join(' ') + '"/>';
    p.forEach(function (r) { s += mk(hinh[c], a.X(r.Q), a.Y(r.dH), cTrieu[d], c === 'C2'); }); }); });
  s += chuGiai(76, 368, [{ c: cTrieu.d1, t: tTrieu.d1 }, { c: cTrieu.d2, t: tTrieu.d2 }, { c: cTrieu.d3, t: tTrieu.d3 }, { h: 'tron', t: 'mở 1 cm' }, { h: 'vuong', rong: 1, t: 'mở 2 cm' }]);
  /* (b) mực nước thượng lưu theo hạ lưu, đường 1:1 */
  var b = khung(596, 40, 'b', 'Mực nước hai phía cửa và chế độ chảy', { min: 0, max: 40, ticks: [0, 10, 20, 30, 40], ten: 'Mực nước hạ lưu (mm)' }, { min: 0, max: 40, ticks: [0, 10, 20, 30, 40], ten: 'Mực nước thượng lưu (mm)' });
  s += '<path d="M' + b.X(0) + ' ' + b.Y(0) + 'L' + b.X(40) + ' ' + b.Y(40) + 'L' + b.X(0) + ' ' + b.Y(40) + 'z" fill="' + (sang ? '#1d4ed8' : '#6aa8ff') + '" opacity=".06"/>' + b.s;
  s += '<line x1="' + b.X(0) + '" y1="' + b.Y(0) + '" x2="' + b.X(40) + '" y2="' + b.Y(40) + '" stroke="' + truc + '" stroke-dasharray="6 4"/>' + T(b.X(39), b.Y(20), 'đường 1 : 1, không chênh', { s: 11.5, a: 'end', i: 1 }) + T(b.X(1), b.Y(25), 'cửa giữ nước phía thượng lưu', { s: 11.5, i: 1 });
  D.filter(function (r) { return r.hu != null; }).forEach(function (r) { s += '<line x1="' + b.X(r.hd) + '" x2="' + b.X(r.hd) + '" y1="' + b.Y(r.hd) + '" y2="' + b.Y(r.hu) + '" stroke="' + cCD[r.cd] + '" stroke-width="1" opacity=".55"/>' + mk(hinh[r.c], b.X(r.hd), b.Y(r.hu), cCD[r.cd], r.c === 'C2'); });
  s += chuGiai(596, 368, [{ c: cCD['chảy tự do'], t: 'chảy tự do' }, { c: cCD['chưa chạm mép cửa'], t: 'chưa chạm mép' }, { c: cCD['chảy ngập'], t: 'chảy ngập' }, { h: 'tron', t: '1 cm' }, { h: 'vuong', rong: 1, t: '2 cm' }]);
  /* (c) Fr hạ lưu theo độ sâu hạ lưu, hai trục logarit */
  var c = khung(76, 440, 'c', 'Số Froude hạ lưu theo độ sâu hạ lưu', { min: 3, max: 45, log: 1, ticks: [3, 5, 10, 20, 40], ten: 'Độ sâu hạ lưu (mm), thang logarit' }, { min: 0.02, max: 2, log: 1, ticks: [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2], ten: 'Fr hạ lưu, thang logarit' });
  s += '<rect x="76" y="' + c.Y(2) + '" width="' + PW + '" height="' + (c.Y(1) - c.Y(2)) + '" fill="' + (sang ? '#be123c' : '#ff6b8b') + '" opacity=".07"/>' + c.s;
  s += '<line x1="76" x2="' + (76 + PW) + '" y1="' + c.Y(1) + '" y2="' + c.Y(1) + '" stroke="' + (sang ? '#be123c' : '#ff6b8b') + '" stroke-dasharray="6 4"/>' + T(76 + PW - 6, c.Y(1) - 6, 'Fr = 1, dòng tới hạn', { s: 11.5, a: 'end', i: 1 });
  s += '<line x1="' + c.X(6) + '" y1="' + c.Y(1.5) + '" x2="' + c.X(40) + '" y2="' + c.Y(1.5 * Math.pow(6 / 40, 1.5)) + '" stroke="' + truc + '" stroke-dasharray="2 4"/>' + T(c.X(3.2), c.Y(0.027), 'đường chấm: độ dốc −3/2 (Fr ∝ h⁻³ᐟ² khi Q không đổi)', { s: 11.5, i: 1 });
  D.filter(function (r) { return r.Fr != null && r.hd != null; }).forEach(function (r) { s += mk(hinh[r.c], c.X(r.hd), c.Y(r.Fr), cQ[r.q], r.c === 'C2'); });
  s += chuGiai(76, 768, [{ c: cQ[1], t: 'Q ≈ 350 ml/s' }, { c: cQ[2], t: '≈ 255' }, { c: cQ[3], t: '≈ 180' }, { h: 'tam', t: 'mở hết' }, { h: 'tron', t: '1 cm' }, { h: 'vuong', rong: 1, t: '2 cm' }]);
  /* (d) ma trận ΔH: độ mở × pha triều theo cấp lưu lượng */
  var ox = 596, oy = 440; s += T(ox - 56, oy - 16, 'd', { c: chu, s: 19, b: 1 }) + T(ox - 30, oy - 16, 'Ma trận ΔH (mm) theo độ mở, pha triều và lưu lượng', { c: chu, s: 14, b: 1 });
  var hang = []; ['C1', 'C2'].forEach(function (g) { ['d1', 'd2', 'd3'].forEach(function (d) { hang.push([g, d]); }); });
  var cw = 92, ch = 38, x0 = ox + 124, y0 = oy + 30, mau = function (v) { var t = Math.sqrt(Math.min(v, 20) / 20), A = sang ? [239, 246, 255] : [14, 26, 52], B = sang ? [30, 64, 175] : [120, 190, 255]; return 'rgb(' + A.map(function (k, i) { return Math.round(k + (B[i] - k) * t); }).join(',') + ')'; };
  [[3, '≈ 180 ml/s'], [2, '≈ 255 ml/s'], [1, '≈ 350 ml/s']].forEach(function (q, j) { s += T(x0 + cw * j + cw / 2, y0 - 9, q[1], { a: 'middle', c: chu, s: 12 }); });
  hang.forEach(function (h, i) { s += T(x0 - 10, y0 + ch * i + ch / 2 + 4, tCua[h[0]] + ' · ' + tTrieu[h[1]], { a: 'end', c: chu, s: 11.5 });
    [3, 2, 1].forEach(function (q, j) { var r = D.filter(function (k) { return k.c === h[0] && k.d === h[1] && k.q === q; })[0], v = r ? r.dH : null, t = v == null ? 0 : Math.sqrt(Math.min(v, 20) / 20);
      s += '<rect x="' + (x0 + cw * j + 1.5) + '" y="' + (y0 + ch * i + 1.5) + '" width="' + (cw - 3) + '" height="' + (ch - 3) + '" rx="3" fill="' + (v == null ? 'none' : mau(v)) + '" stroke="' + (v == null ? truc : 'none') + '"' + (v == null ? ' stroke-dasharray="3 3"' : '') + '/>' + T(x0 + cw * j + cw / 2, y0 + ch * i + ch / 2 + 5, v == null ? '–' : so(v.toFixed(1)), { a: 'middle', s: 13.5, b: 1, c: v == null ? mo : (sang ? (t > .55 ? '#fff' : '#16202e') : (t > .6 ? '#06101f' : '#e4ebf7')) }); }); });
  var gy = y0 + ch * 6 + 26; for (var k = 0; k < 60; k++) s += '<rect x="' + (x0 + k * 4.6) + '" y="' + gy + '" width="4.8" height="10" fill="' + mau(20 * k / 59) + '"/>';
  [0, 1, 5, 10, 20].forEach(function (v) { s += T(x0 + 276 * Math.sqrt(v / 20), gy + 25, so(v), { a: 'middle', s: 11 }); }); s += T(x0 - 10, gy + 9, 'ΔH (mm)', { a: 'end', s: 11.5, c: chu });
  return s + '</svg>';
};
