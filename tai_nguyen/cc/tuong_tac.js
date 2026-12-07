/* Các phần tương tác của trang câu chuyện: bản đồ mối nguy, phim bão.
   Dữ liệu bản đồ: tai_nguyen/cc/bd/ban_do.js (window.BAN_DO), do _nguon/ma/lam_du_lieu_ban_do.py sinh từ nguồn của báo cáo. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const so = (v, k = 1) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(k).replace('.', ',');
  const soT = (v, k = 1) => v.toFixed(k).replace('.', ',');
  const tao = (ten, thuoc = {}, cha) => { const e = document.createElementNS(NS, ten); for (const k in thuoc) e.setAttribute(k, thuoc[k]); if (cha) cha.appendChild(e); return e; };

  /* ================= BẢN ĐỒ MỐI NGUY ================= */
  const goc = $('#bdo');
  if (goc && window.BAN_DO) {
    const D = window.BAN_DO, svg = $('svg', goc), doc = $('#bdo_doc'), tt = $('#bdo_tt'), mo = $('#bdo_mo'), cu = $('#bdo_cu'), phu = $('#bdo_phu');
    const [VW, VH] = D.vb, [CS, S] = D.cs, HOP = D.hop;
    svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`);
    const lonLat = (x, y) => [HOP[0] + x / CS, HOP[3] - y / S];

    // ---- nền ----
    tao('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#081626' }, svg);
    if (D.nen.cam) tao('path', { d: D.nen.cam, fill: '#141e2b', stroke: '#2a3646', 'stroke-width': .8 }, svg);
    const gTinh = tao('g', {}, svg);
    D.nen.tinh.forEach(t => { const p = tao('path', { d: t.d, fill: t.dbscl ? '#1b2c41' : '#152131', stroke: '#3d5674', 'stroke-width': 1, 'fill-rule': 'evenodd' }, gTinh); p.dataset.ten = t.ten; });
    const gLun = tao('g', { 'class': 'lop', 'data-lop': 'lun' }, svg);
    tao('image', { href: 'tai_nguyen/cc/bd/lun.png', x: D.lun.x, y: D.lun.y, width: D.lun.w, height: D.lun.h, preserveAspectRatio: 'none', style: 'image-rendering:pixelated', opacity: .92 }, gLun);
    tao('path', { d: D.nen.kenh, fill: 'none', stroke: 'rgba(76,195,255,.13)', 'stroke-width': .7 }, svg);
    tao('path', { d: D.nen.song, fill: 'none', stroke: '#3c86c9', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    const gVien = tao('g', {}, svg);
    D.nen.tinh.forEach(t => tao('path', { d: t.d, fill: 'none', stroke: 'rgba(170,200,235,.35)', 'stroke-width': 1.1 }, gVien));
    const gNhan = tao('g', { 'pointer-events': 'none' }, svg);
    D.nhan.forEach(n => { const e = tao('text', { x: n.x, y: n.y, 'text-anchor': 'middle', 'class': 'bdo-ten-tinh' }, gNhan); e.textContent = n.ten; });
    const cam = tao('text', { x: 120, y: 70, 'class': 'bdo-ten-tinh', opacity: .7 }, gNhan); cam.textContent = 'CAMPUCHIA';
    const bien = tao('text', { x: 820, y: 900, 'class': 'bdo-ten-tinh', opacity: .6, 'font-style': 'italic' }, gNhan); bien.textContent = 'Biển Đông';
    const vinh = tao('text', { x: 90, y: 640, 'class': 'bdo-ten-tinh', opacity: .6, 'font-style': 'italic' }, gNhan); vinh.textContent = 'Vịnh Thái Lan';

    // ---- lớp trạm mực nước ----
    const gTram = tao('g', { 'class': 'lop', 'data-lop': 'nuoc' }, svg);
    const VUNG = { dau_nguon: 'đầu nguồn', giua: 'giữa đồng bằng', cua_song: 'vùng cửa sông' };
    D.tram.forEach(t => {
      const g = tao('g', { 'class': 'bdo-diem', tabindex: 0, role: 'button', 'aria-label': `Trạm ${t.ten}` }, gTram);
      const r = 9 + Math.min(16, Math.abs(t.hmax) * 2.2);
      tao('circle', { cx: t.x, cy: t.y, r: r + 7, fill: t.hmax > 0 ? 'rgba(255,90,60,.18)' : 'rgba(76,195,255,.2)', 'class': 'quang' }, g);
      tao('circle', { cx: t.x, cy: t.y, r, fill: t.hmax > 0 ? '#ff5a3c' : '#4cc3ff', stroke: '#fff', 'stroke-width': 2 }, g);
      const lech = { TanChau: [14, -14], ChauDoc: [-14, 6, 'end'], MyThuan: [-14, -12, 'end'], CanTho: [-14, 18, 'end'], MyTho: [-10, -16, 'end'], AnThuan: [16, 20], BinhDai: [18, 10], VamKenh: [16, -8] }[t.ma] || [14, -10];
      const e = tao('text', { x: t.x + lech[0], y: t.y + lech[1], 'text-anchor': lech[2] || 'start', 'class': 'bdo-nhan' }, g); e.textContent = t.ten;
      g.addEventListener('click', () => chonTram(t, g)); g.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.stopPropagation(); chonTram(t, g); } });
    });
    const chonTram = (t, g) => {
      $$('.bdo-diem', gTram).forEach(x => x.classList.toggle('chon', x === g));
      const ynghia = t.hmax_p <= 0.05 ? '' : ' <span class="nho">(chưa đạt ý nghĩa thống kê 5 %)</span>';
      tt.innerHTML = `<b>${t.ten}</b> <span class="nho">· ${VUNG[t.vung]} · ${t.nam[0]}–${t.nam[1]}, ${t.hmax_n} năm đủ số liệu</span>
        <div class="bdo-hai"><div><span>Mực nước lớn nhất năm</span><b class="${t.hmax > 0 ? 'man' : 'ngot'}">${so(t.hmax, 2)}<small> cm/năm</small></b>${ynghia}</div>
        <div><span>Biên độ triều</span><b class="man">${so(t.bd, 2)}<small> cm/năm</small></b></div></div>
        <p class="nho">${t.hmax < 0 ? 'Đỉnh lũ đầu nguồn giảm, trong khi biên độ triều vẫn tăng: triều lấn dần lên phía thượng lưu.' : 'Mực nước cao nhất năm tăng: ngập do triều ngày càng nặng ở giữa đồng bằng và cửa sông.'}</p>`;
    };

    // ---- lớp mặn ----
    const gMan = tao('g', { 'class': 'lop', 'data-lop': 'man' }, svg);
    const MAU_NAM = { '2016': '#ff5a3c', '2020': '#ffd25c' };
    const duongMan = {};
    for (const nam in D.man.ranh) {
      tao('path', { d: D.man.ranh[nam], fill: 'none', stroke: 'rgba(0,0,0,.55)', 'stroke-width': 7, 'stroke-linejoin': 'round', 'data-nam': nam }, gMan);
      duongMan[nam] = tao('path', { d: D.man.ranh[nam], fill: 'none', stroke: MAU_NAM[nam], 'stroke-width': 3.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'data-nam': nam, 'class': 'ranh-man' }, gMan);
    }
    D.man.cua.forEach(c => {
      const g = tao('g', { 'class': 'bdo-diem', tabindex: 0, role: 'button', 'aria-label': `Cửa ${c.ten}` }, gMan);
      tao('circle', { cx: c.x, cy: c.y, r: 16, fill: 'rgba(255,255,255,.14)', 'class': 'quang' }, g);
      tao('circle', { cx: c.x, cy: c.y, r: 9, fill: '#fff', stroke: '#ff5a3c', 'stroke-width': 3 }, g);
      const trai = c.x > 860; const e = tao('text', { x: c.x + (trai ? -14 : 14), y: c.y + (trai ? -12 : 5), 'text-anchor': trai ? 'end' : 'start', 'class': 'bdo-nhan' }, g); e.textContent = c.ten.replace('Sông ', '');
      g.addEventListener('click', () => chonCua(c, g)); g.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.stopPropagation(); chonCua(c, g); } });
    });
    const chonCua = (c, g) => {
      $$('.bdo-diem', gMan).forEach(x => x.classList.toggle('chon', x === g));
      const ds = [['2016', c.km['2016']], ['2020', c.km['2020']], ['2025', c.km['2025']], ['TBNN', c.tbnn]].filter(x => x[1] != null);
      const lon = Math.max(...ds.map(x => x[1]));
      tt.innerHTML = `<b>${c.ten}</b> <span class="nho">· chiều dài xâm nhập mặn 4 g/L lớn nhất mùa khô, km tính từ cửa</span>
        <div class="bdo-cot">${ds.map(([n, v]) => `<div><span>${n === 'TBNN' ? 'TB 2013–24' : n}</span><i style="--w:${(100 * v / lon).toFixed(1)}%;background:${MAU_NAM[n] || (n === 'TBNN' ? '#9db3cd' : '#59d6a4')}"></i><b>${v}</b></div>`).join('')}</div>`;
    };

    // ---- lớp nước dâng do bão ----
    const gBao = tao('g', { 'class': 'lop', 'data-lop': 'bao' }, svg);
    const P = D.bao, doan = [];
    for (let i = 0; i < P.length - 1; i++) doan.push(tao('line', { x1: P[i][0], y1: P[i][1], x2: P[i + 1][0], y2: P[i + 1][1], 'stroke-width': 9, 'stroke-linecap': 'round' }, gBao));
    const dauMax = tao('g', { 'pointer-events': 'none' }, gBao);
    const KB = { rp100: { cot: 3, ten: 'Chu kỳ 100 năm', ghi: 'Nước dâng do bão chu kỳ 100 năm dọc bờ từ Gò Công đến mũi Cà Mau, theo phân tích tần suất của đề tài.' },
                 durian: { cot: 4, ten: 'Bão Durian 2006', ghi: 'Mô phỏng lại cơn bão Durian, 12/2006. Là cận dưới: ở bờ hở, mô hình thấp hơn số đo khoảng 0,8 m.' },
                 linda: { cot: 5, ten: 'Bão Linda 1997', ghi: 'Mô phỏng lại cơn bão Linda, 11/1997. Là cận dưới như trên.' } };
    const thangBao = v => { const t = Math.max(0, Math.min(1, v / 1.8)); const st = [[0, [255, 236, 150]], [.35, [255, 176, 60]], [.65, [255, 90, 60]], [1, [190, 20, 70]]];
      for (let k = 1; k < st.length; k++) if (t <= st[k][0]) { const a = st[k - 1], b = st[k], u = (t - a[0]) / (b[0] - a[0]); return `rgb(${a[1].map((c, j) => Math.round(c + (b[1][j] - c) * u)).join(',')})`; } return 'rgb(190,20,70)'; };
    let kb = 'rp100';
    const veBao = () => {
      const c = KB[kb].cot; let im = 0;
      doan.forEach((l, i) => { const v = (P[i][c] + P[i + 1][c]) / 2; l.setAttribute('stroke', thangBao(v)); if (P[i][c] > P[im][c]) im = i; });
      dauMax.innerHTML = '';
      tao('circle', { cx: P[im][0], cy: P[im][1], r: 13, fill: 'none', stroke: '#fff', 'stroke-width': 2.5 }, dauMax);
      const e = tao('text', { x: P[im][0] + 18, y: P[im][1] + 24, 'class': 'bdo-nhan' }, dauMax); e.textContent = `lớn nhất ${soT(P[im][c], 2)} m`;
      tt.innerHTML = `<b>${KB[kb].ten}</b><p class="nho">${KB[kb].ghi}</p><p class="nho">Di chuột dọc đường bờ để đọc giá trị từng đoạn.</p>`;
      $$('button', phu).forEach(b => b.setAttribute('aria-pressed', b.dataset.kb === kb));
    };

    // ---- chú giải, mô tả, nút phụ theo lớp ----
    const LOP = {
      nuoc: { mo: 'Tám trạm thực đo dọc đồng bằng. <span class="man">Đỏ</span>: mực nước lớn nhất năm tăng; <span class="ngot">lam</span>: giảm. Cỡ chấm theo độ lớn xu thế. Bấm vào trạm để xem.',
              cu: '<span class="cham" style="background:#ff5a3c"></span>tăng <span class="cham" style="background:#4cc3ff"></span>giảm · xu thế Sen, cm/năm',
              nguon: 'Số liệu mực nước thực đo, Báo cáo tóm tắt mục 4.1.' },
      man: { mo: 'Ranh mặn 4 g/L lớn nhất mùa khô 2015–2016 và 2019–2020. Bấm vào cửa sông để xem mặn vào sâu bao nhiêu km theo từng năm.',
             cu: '<span class="vach-m" style="background:#ff5a3c"></span>2016 <span class="vach-m" style="background:#ffd25c"></span>2020',
             nguon: 'Ranh mặn số hóa từ bản đồ của Viện Khoa học Thủy lợi miền Nam; chiều dài xâm nhập theo bảng của Viện.' },
      lun: { mo: 'Tốc độ lún mặt đất 2014–2019 từ ảnh vệ tinh radar. Di chuột để đọc tốc độ lún từng ô 2 km; bấm vào tỉnh để xem trung vị của tỉnh.',
             cu: D.lun.mau.map((m, i) => `<span class="o-m" style="background:${m}"></span>`).join('') + '<span class="nho" style="margin-left:6px">−30 … 0 mm/năm</span>',
             nguon: 'Copernicus EMS EMSN062, Sentinel-1, 11/2014–01/2019; trung vị trên ô 0,02°. Báo cáo tóm tắt mục 4.2.' },
      bao: { mo: 'Nước dâng do bão dọc 310 km bờ biển. Chọn kịch bản, di chuột dọc đường bờ để đọc giá trị.',
             cu: '<span class="thang-b"></span><span class="nho" style="margin-left:6px">0 … 1,8 m</span>',
             nguon: 'Mô hình ngập lụt 2D của đề tài, Báo cáo tóm tắt mục 4.1 (Hình 4.2).' }
    };
    let lop = '';
    const chonLop = l => {
      lop = l;
      $$('.lop', svg).forEach(g => g.style.display = g.dataset.lop === l ? '' : 'none');
      $$('[data-lop-nut]', goc.closest('section')).forEach(b => b.setAttribute('aria-selected', b.dataset.lopNut === l));
      mo.innerHTML = LOP[l].mo; cu.innerHTML = LOP[l].cu + `<p class="nho" style="margin-top:6px">${LOP[l].nguon}</p>`;
      doc.hidden = true;
      phu.innerHTML = '';
      if (l === 'bao') {
        phu.innerHTML = Object.entries(KB).map(([k, v]) => `<button type="button" data-kb="${k}">${v.ten}</button>`).join('') + '<button type="button" class="sang" data-den-id="c_phim_bao">Xem phim bão ↓</button>';
        $$('[data-kb]', phu).forEach(b => b.addEventListener('click', () => { kb = b.dataset.kb; veBao(); }));
        veBao();
      } else if (l === 'man') {
        phu.innerHTML = ['2016', '2020'].map(n => `<button type="button" data-nam="${n}" aria-pressed="true">${n}</button>`).join('');
        $$('[data-nam]', phu).forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); $$(`[data-nam="${b.dataset.nam}"]`, gMan).forEach(p => p.style.display = on ? '' : 'none'); }));
        chonCua(D.man.cua.find(c => c.ten === 'Hàm Luông'), $$('.bdo-diem', gMan)[D.man.cua.findIndex(c => c.ten === 'Hàm Luông')]);
      } else if (l === 'nuoc') {
        const i = D.tram.findIndex(t => t.ma === 'ChauDoc'); chonTram(D.tram[i], $$('.bdo-diem', gTram)[i]);
      } else if (l === 'lun') {
        hienTinh('Cà Mau');
      }
      $$('[data-den-id]', phu).forEach(b => b.addEventListener('click', () => window.ccDenId && window.ccDenId(b.dataset.denId)));
    };
    const hienTinh = ten => {
      const v = D.lun.theo_tinh[ten];
      if (!v) { tt.innerHTML = `<b>${ten}</b><p class="nho">Ngoài vùng đồng bằng, không tính trung vị.</p>`; return; }
      tt.innerHTML = `<b>${ten}</b> <span class="nho">· ${v.n.toLocaleString('vi-VN')} điểm đo</span>
        <div class="bdo-hai"><div><span>Trung vị tốc độ lún</span><b class="man">${soT(-v.tv, 2)}<small> mm/năm</small></b></div>
        <div><span>Số điểm lún nhanh hơn 20 mm/năm</span><b>${soT(v.nhanh, 1)}<small> %</small></b></div></div>
        <p class="nho">Toàn vùng: ${soT(-D.lun.theo_tinh['Toàn vùng'].tv, 2)} mm/năm, ${soT(D.lun.theo_tinh['Toàn vùng'].nhanh, 1)} % số điểm nhanh hơn 20 mm/năm.</p>`;
    };
    $$('path', gTinh).forEach(p => p.addEventListener('click', () => { if (lop === 'lun') hienTinh(p.dataset.ten); }));

    // ---- đọc giá trị theo con trỏ ----
    const toaDo = ev => { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); };
    const hienDoc = (ev, html) => { const r = goc.getBoundingClientRect(); doc.innerHTML = html; doc.hidden = false;
      let x = ev.clientX - r.left + 16, y = ev.clientY - r.top + 16; if (x + 190 > r.width) x -= 210; if (y + 60 > r.height) y -= 76; doc.style.left = x + 'px'; doc.style.top = y + 'px'; };
    svg.addEventListener('pointermove', ev => {
      const p = toaDo(ev);
      if (lop === 'lun') {
        const [lon, lat] = lonLat(p.x, p.y), L = D.lun;
        const i = Math.floor((lon - L.lon0) / L.o), j = Math.floor((L.lat1 - lat) / L.o);
        const v = (i >= 0 && i < L.nx && j >= 0 && j < L.ny) ? L.luoi[j * L.nx + i] : null;
        if (v == null) { doc.hidden = true; return; }
        hienDoc(ev, `<b class="man">${soT(-v / 10, 1)} mm/năm</b><span>${v < 0 ? 'lún' : 'nâng nhẹ'} · ${soT(lat, 2)}°B ${soT(lon, 2)}°Đ</span>`);
      } else if (lop === 'bao') {
        let best = -1, bd = 1e9; P.forEach((q, k) => { const d = (q[0] - p.x) ** 2 + (q[1] - p.y) ** 2; if (d < bd) { bd = d; best = k; } });
        if (bd > 30 * 30) { doc.hidden = true; return; }
        const c = KB[kb].cot; hienDoc(ev, `<b style="color:${thangBao(P[best][c])}">${soT(P[best][c], 2)} m</b><span>km ${soT(P[best][2], 0)} tính từ Gò Công</span>`);
      } else doc.hidden = true;
    });
    svg.addEventListener('pointerleave', () => { doc.hidden = true; });

    $$('[data-lop-nut]', goc.closest('section')).forEach(b => b.addEventListener('click', () => chonLop(b.dataset.lopNut)));
    window.ccChonLop = chonLop;
    chonLop('nuoc');
  }

  /* ================= PHIM BÃO ================= */
  const pb = $('#pb');
  if (pb) {
    const v = $('video', pb), ten = $('#pb_ten'), ghi = $('#pb_ghi');
    const chon = b => {
      $$('[data-phim]', pb).forEach(x => x.setAttribute('aria-pressed', x === b));
      const k = b.dataset.phim;
      v.poster = `tai_nguyen/cc/bao/${k}.jpg`; v.dataset.src = `tai_nguyen/cc/bao/${k}.mp4`;
      if (v.src || pb.closest('section').classList.contains('dang')) { v.src = v.dataset.src; v.load(); v.play().catch(() => {}); }
      ten.textContent = b.dataset.ten; ghi.innerHTML = b.dataset.ghi;
    };
    $$('[data-phim]', pb).forEach(b => b.addEventListener('click', () => chon(b)));
    window.ccChonPhim = k => { const b = $(`[data-phim="${k}"]`, pb); if (b) chon(b); };
  }


  /* ================= QUY MÔ CỬA SÔNG: biểu đồ bấm được ================= */
  const csq = $('#csq');
  if (csq && window.CS) {
    const C = window.CS, svg = $('svg', csq), the = $('#csq_the');
    const X0 = 210, X1 = 985, L0 = Math.log10(15), L1 = Math.log10(7000);
    const xs = w => X0 + (Math.log10(w) - L0) / (L1 - L0) * (X1 - X0);
    const sN = (v, k = 0) => v.toLocaleString('vi-VN', { maximumFractionDigits: k });
    tao('rect', { x: xs(1000), y: 18, width: X1 - xs(1000), height: 560, fill: 'rgba(255,90,60,.08)' }, svg);
    const tz = tao('text', { x: xs(1000) + 10, y: 40, 'class': 'csq-do' }, svg); tz.textContent = 'chưa có công trình nào đã xây';
    const tz2 = tao('text', { x: xs(1000) + 10, y: 60, 'class': 'csq-do' }, svg); tz2.textContent = 'trong bộ so sánh của đề tài';
    [20, 50, 100, 200, 500, 1000, 2000, 5000].forEach(v => {
      tao('line', { x1: xs(v), x2: xs(v), y1: 18, y2: 578, stroke: '#22344f', 'stroke-width': 1 }, svg);
      const t = tao('text', { x: xs(v), y: 600, 'text-anchor': 'middle', 'class': 'csq-truc' }, svg); t.textContent = sN(v);
    });
    const tt2 = tao('text', { x: (X0 + X1) / 2, y: 628, 'text-anchor': 'middle', 'class': 'csq-truc' }, svg); tt2.textContent = 'Bề rộng thông nước (m), thang lôga';
    const nhanHang = (y, t1, t2, mau) => { const a = tao('text', { x: X0 - 16, y: y - 4, 'text-anchor': 'end', 'class': 'csq-hang', fill: mau }, svg); a.textContent = t1;
      const b = tao('text', { x: X0 - 16, y: y + 18, 'text-anchor': 'end', 'class': 'csq-hang', fill: mau }, svg); b.textContent = t2; };
    nhanHang(105, 'Cống, đập', 'ở Việt Nam', '#59d6a4'); nhanHang(235, 'Công trình ngăn', 'sông thế giới', '#4cc3ff');
    const hienThe = (ev, html) => { the.innerHTML = html + '<button type="button" class="dong" aria-label="Đóng">×</button>'; the.hidden = false;
      const r = csq.getBoundingClientRect(), w = the.offsetWidth, h = the.offsetHeight;
      let x = ev.clientX - r.left + 14, y = ev.clientY - r.top - h / 2; if (x + w > r.width) x = ev.clientX - r.left - w - 14; y = Math.max(4, Math.min(r.height - h - 4, y));
      the.style.left = x + 'px'; the.style.top = y + 'px'; $('.dong', the).addEventListener('click', e => { e.stopPropagation(); the.hidden = true; }); };
    const NHAN = { VN04: 'Thảo Long 472,5 m', VN01: 'Cái Lớn 440 m', VN03: 'Ba Lai 84 m', NL05: 'Haringvliet 960,5 m', IT01: 'MOSE 420 m', US04: 'Bolivar Roads 1.922 m (phương án)' };
    const nhanSau = [];
    const VT = { VN04: [16, 5, 'start'], VN01: [0, -16, 'middle'], NL05: [16, 5, 'start'], US04: [0, 32, 'middle'] };
    const nhom = (vn, y0, mau) => {
      const ds = C.cong.filter(c => c.vn === vn).sort((a, b) => a.rong - b.rong);
      ds.forEach((c, k) => {
        const y = y0 + [-26, 0, 26][k % 3], x = xs(c.rong);
        const g = tao('g', { 'class': 'csq-cham', tabindex: 0, role: 'button', 'aria-label': `${c.ten}, ${sN(c.rong, 1)} m` }, svg);
        tao('circle', { cx: x, cy: y, r: 17, fill: 'transparent' }, g);
        tao('circle', { cx: x, cy: y, r: 9, fill: c.pa ? '#0b1628' : mau, stroke: mau, 'stroke-width': 2.5 }, g);
        if (NHAN[c.id]) nhanSau.push([c.id, x, y, y0]);
        const mo = ev => hienThe(ev, `${c.anh ? `<img src="tai_nguyen/cc/cs/${c.id}.jpg" alt="Ảnh vệ tinh ${c.ten}">` : '<div class="khong-anh">Chưa có ảnh vệ tinh trong bộ so sánh</div>'}
          <b>${c.ten}</b><span>Bề rộng thông nước <em>${sN(c.rong, 1)} m</em>${c.nam ? ` · hoàn thành ${c.nam}` : ''}</span><span class="nho">${c.tt}</span>${c.anh ? '<span class="nho">Ảnh vệ tinh: Esri World Imagery</span>' : ''}`);
        g.addEventListener('click', mo); g.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.stopPropagation(); const r = g.getBoundingClientRect(); mo({ clientX: r.right, clientY: r.top + r.height / 2 }); } });
      });
    };
    nhom(true, 105, '#59d6a4'); nhom(false, 235, '#4cc3ff');
    const gN = tao('g', { 'pointer-events': 'none' }, svg);
    nhanSau.forEach(([id, x, y, y0]) => { const v = VT[id]; const t = v ? tao('text', { x: x + v[0], y: y + v[1], 'text-anchor': v[2], 'class': 'csq-nhan' }, gN) : tao('text', { x, y: y0 + 56, 'text-anchor': 'middle', 'class': 'csq-nhan' }, gN); t.textContent = NHAN[id]; });
    const tieuDe = tao('text', { x: X0 - 16, y: 338, 'text-anchor': 'end', 'class': 'csq-hang', fill: '#ff5a3c' }, svg); tieuDe.textContent = 'Bảy cửa sông lớn';
    C.cua.forEach((c, k) => {
      const y = 340 + k * 33, x1 = xs(c.rmin), x2 = Math.max(xs(c.rmax), x1 + 8);
      const g = tao('g', { 'class': 'csq-cham', tabindex: 0, role: 'button', 'aria-label': `Cửa ${c.ten}` }, svg);
      const t = tao('text', { x: X0 - 16, y: y + 24, 'text-anchor': 'end', 'class': 'csq-cua' }, g); t.textContent = c.ten;
      tao('rect', { x: X0 - 150, y: y + 6, width: X1 - X0 + 150, height: 26, fill: 'transparent' }, g);
      tao('rect', { x: x1, y: y + 10, width: x2 - x1, height: 18, rx: 4, fill: '#ff5a3c' }, g);
      const phai = x2 > 900; const v = tao('text', { x: phai ? x1 - 10 : x2 + 10, y: y + 24, 'text-anchor': phai ? 'end' : 'start', 'class': 'csq-nhan' }, g); v.textContent = c.rmin === c.rmax ? `${sN(c.rmin)} m` : `${sN(c.rmin)}–${sN(c.rmax)} m`;
      const mo = ev => hienThe(ev, `<b>Cửa ${c.ten}</b><span>Rộng <em>${c.rmin === c.rmax ? sN(c.rmin) : sN(c.rmin) + '–' + sN(c.rmax)} m</em>${c.smin ? ` · sâu <em>${soT(c.smin, 0)}${c.smax && c.smax !== c.smin ? '–' + soT(c.smax, 0) : ''} m</em>` : ''}</span>${c.ghi ? `<span class="nho">${c.ghi.replace('~', 'khoảng ')}</span>` : ''}<span class="nho">Báo cáo 4.5, Bảng 3.2</span>`);
      g.addEventListener('click', mo); g.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.stopPropagation(); const r = g.getBoundingClientRect(); mo({ clientX: r.left + r.width * .6, clientY: r.top + r.height / 2 }); } });
    });
    csq.addEventListener('click', ev => { if (!ev.target.closest('.csq-cham') && !ev.target.closest('#csq_the')) the.hidden = true; });
  }

  /* ================= MẶT CẮT NGANG CỬA SÔNG ================= */
  const mcg = $('#mcg');
  if (mcg && window.CS) {
    const M = window.CS.mc, svg = $('svg', mcg), doc = $('#mcg_doc');
    const XL = 215, XR = 985, XMAX = 2800, ZT = 4, ZB = -16, HH = 118, GAP = 18;
    const px = x => XL + x / XMAX * (XR - XL);
    svg.setAttribute('viewBox', `0 0 1000 ${M.length * (HH + GAP) + 50}`);
    M.forEach((m, k) => {
      const y0 = 10 + k * (HH + GAP), pz = z => y0 + (ZT - z) / (ZT - ZB) * HH;
      const g = tao('g', { 'class': 'mc-hang' }, svg);
      tao('rect', { x: XL, y: y0, width: XR - XL, height: HH, fill: '#0b1628' }, g);
      for (let z = 0; z >= -15; z -= 5) { tao('line', { x1: XL, x2: XR, y1: pz(z), y2: pz(z), stroke: z === 0 ? 'rgba(76,195,255,.55)' : '#1b2a40', 'stroke-dasharray': z === 0 ? '6 4' : '', 'stroke-width': 1 }, g);
        const t = tao('text', { x: XL - 6, y: pz(z) + 4, 'text-anchor': 'end', 'class': 'csq-truc', style: 'font-size:13px' }, g); t.textContent = (z === 0 ? '0' : '−' + (-z)) + ' m'; }
      const day = m.x.map((x, i) => `${px(x).toFixed(1)},${pz(m.z[i]).toFixed(1)}`).join(' ');
      // nước: giữa mặt 0 và đáy, chỉ nơi đáy thấp hơn 0
      const nuoc = m.x.map((x, i) => `${px(x).toFixed(1)},${pz(Math.min(0, m.z[i])).toFixed(1)}`).join(' ');
      tao('polygon', { points: `${px(m.x[0])},${pz(0)} ${nuoc} ${px(m.x[m.x.length - 1])},${pz(0)}`, fill: 'rgba(54,140,220,.55)' }, g);
      tao('polygon', { points: `${px(m.x[0])},${y0 + HH} ${day} ${px(m.x[m.x.length - 1])},${y0 + HH}`, fill: '#6b5a44' }, g);
      tao('polyline', { points: day, fill: 'none', stroke: '#c9a77a', 'stroke-width': 1.6 }, g);
      // thước so sánh: Thảo Long 472,5 m
      tao('rect', { x: px(80), y: y0 + HH - 14, width: px(472.5) - px(0), height: 7, fill: '#59d6a4' }, g);
      if (k === 0) { const t = tao('text', { x: px(80) + px(472.5) - px(0) + 8, y: y0 + HH - 7, 'class': 'csq-nhan', style: 'font-size:13px;fill:#59d6a4' }, g); t.textContent = 'đập Thảo Long 472,5 m, cùng tỷ lệ'; }
      const t1 = tao('text', { x: 16, y: y0 + 26, 'class': 'mc-ten' }, g); t1.textContent = m.ten.replace('Tuyến công trình ', 'Tuyến ');
      const t2 = tao('text', { x: 16, y: y0 + 48, 'class': 'csq-truc', style: 'font-size:13px' }, g); t2.textContent = m.k === 'tuyen' ? 'khảo sát 2024' : `mặt cắt ${m.ma}`;
      const t3 = tao('text', { x: 16, y: y0 + 72, 'class': 'mc-so' }, g); t3.textContent = `${m.rong_uot.toLocaleString('vi-VN')} m`;
      const t4 = tao('text', { x: 16, y: y0 + 92, 'class': 'csq-truc', style: 'font-size:13px' }, g); t4.textContent = `sâu nhất ${soT(-m.zmin, 1)} m`;
      g.dataset.k = k;
    });
    const yA = M.length * (HH + GAP) + 26;
    [0, 500, 1000, 1500, 2000, 2500].forEach(v => { const t = tao('text', { x: px(v), y: yA, 'text-anchor': 'middle', 'class': 'csq-truc', style: 'font-size:13px' }, svg); t.textContent = v.toLocaleString('vi-VN') + (v === 2500 ? ' m' : ''); });
    const vach = tao('line', { y1: 6, y2: M.length * (HH + GAP), stroke: '#ffd25c', 'stroke-width': 1.5, 'pointer-events': 'none', opacity: 0 }, svg);
    svg.addEventListener('pointermove', ev => {
      const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const k = Math.floor((p.y - 10) / (HH + GAP)); const m = M[k];
      if (!m || p.x < XL || p.x > XR) { doc.hidden = true; vach.setAttribute('opacity', 0); return; }
      const x = (p.x - XL) / (XR - XL) * XMAX; if (x > m.x[m.x.length - 1]) { doc.hidden = true; vach.setAttribute('opacity', 0); return; }
      let i = 0; while (i < m.x.length - 1 && m.x[i + 1] < x) i++;
      const z = m.z[i] + (m.z[Math.min(i + 1, m.z.length - 1)] - m.z[i]) * ((x - m.x[i]) / ((m.x[i + 1] - m.x[i]) || 1));
      vach.setAttribute('x1', p.x); vach.setAttribute('x2', p.x); vach.setAttribute('opacity', 1);
      const r = mcg.getBoundingClientRect(); doc.innerHTML = `<b>${z < 0 ? 'sâu ' + soT(-z, 1) : 'cao ' + soT(z, 1)} m</b><span>${m.ten} · cách bờ ${Math.round(x).toLocaleString('vi-VN')} m</span>`; doc.hidden = false;
      let lx = ev.clientX - r.left + 14; if (lx + 220 > r.width) lx -= 240; doc.style.left = lx + 'px'; doc.style.top = (ev.clientY - r.top - 50) + 'px';
    });
    svg.addEventListener('pointerleave', () => { doc.hidden = true; vach.setAttribute('opacity', 0); });
  }

  /* các ô mối nguy, các ý luận cứ: bấm để mở lớp bản đồ, phim bão, hoặc đến cảnh minh chứng (canh:<id>) */
  $$('[data-mo-lop]').forEach(o => {
    const di = () => { const [loai, gt] = o.dataset.moLop.split(':');
      if (loai === 'lop') { window.ccChonLop && window.ccChonLop(gt); window.ccDenId && window.ccDenId('c_ban_do'); }
      else if (loai === 'phim') { window.ccChonPhim && window.ccChonPhim(gt); window.ccDenId && window.ccDenId('c_phim_bao'); }
      else if (loai === 'canh') { window.ccDenId && window.ccDenId(gt); } };
    o.addEventListener('click', di); o.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); di(); } });
  });
})();
