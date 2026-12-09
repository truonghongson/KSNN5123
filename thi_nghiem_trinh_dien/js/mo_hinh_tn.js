/* Thí nghiệm trình diễn đập tàu thủy: bể kính, ngưỡng mô hình và mô hình vỏ trong suốt hai tầng nhiều khoang.
   Kích thước thân 376 × 132 × 142 mm, ngưỡng dài 840 mm, độ sâu mặt ngưỡng dưới mặt nước lấy theo báo cáo thí nghiệm.
   Chuyển động của thân phát lại theo chuỗi số đo từ video (window.LUOT). Bể, chân ngưỡng, ống và máy quay vẽ theo sơ đồ. */
(function () {
  'use strict';
  var T = THREE;
  window.dungThiNghiem = function (khung, goi) {
    goi = goi || {};
    var cv = khung.querySelector('canvas'), lopNhan = khung.querySelector('.nhan3d');
    var rd = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: !!goi.chup });
    rd.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); rd.outputEncoding = T.sRGBEncoding;
    var sc = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 0.01, 40), dk = new T.OrbitControls(cam, cv);
    dk.enableDamping = true; dk.minDistance = 0.25; dk.maxDistance = 5; dk.maxPolarAngle = Math.PI * 0.52;
    sc.add(new T.HemisphereLight(0xeaf3ff, 0x1a2436, 0.55));
    var d1 = new T.DirectionalLight(0xffffff, 0.7); d1.position.set(-1.5, 3, 2.2); sc.add(d1);
    var d2 = new T.DirectionalLight(0x9fc4ff, 0.28); d2.position.set(2, 1.5, -2); sc.add(d2);
    function M(o) { return new T.MeshStandardMaterial(o); }
    function hop(w, h, d, m, x, y, z, cha) { var k = new T.Mesh(new T.BoxGeometry(w, h, d), m); k.position.set(x, y, z); (cha || sc).add(k); return k; }

    var L = 0.376, B = 0.132, H = 0.142, YN = 0.16;            // thân; cao độ mặt ngưỡng trong bể (sơ đồ)
    var nhom = {};
    function N(id) { var g = new T.Group(); g.userData.id = id; sc.add(g); nhom[id] = g; return g; }

    // sàn, bể kính (đoạn quan sát, sơ đồ)
    var san = new T.Mesh(new T.CircleGeometry(5, 64), M({ color: 0x0d1a2c, roughness: 0.95 })); san.rotation.x = -Math.PI / 2; san.position.y = -0.002; sc.add(san);
    var gBe = N('be'), BL = 1.6, BW = 0.9, BH = 0.5, vKinh = M({ color: 0xbfe3ff, transparent: true, opacity: 0.13, roughness: 0.05, depthWrite: false, side: T.DoubleSide });
    hop(BL, 0.012, BW, M({ color: 0x1b2530, roughness: 0.8 }), 0, 0.006, 0, gBe);
    [[0, BW / 2, BL, 0.008], [0, -BW / 2, BL, 0.008]].forEach(function (a) { hop(a[2], BH, a[3], vKinh, a[0], BH / 2, a[1], gBe).renderOrder = 5; });
    [[BL / 2, 0], [-BL / 2, 0]].forEach(function (a) { hop(0.008, BH, BW, vKinh, a[0], BH / 2, a[1], gBe).renderOrder = 5; });
    var vKhung = M({ color: 0x7d8996, metalness: 0.2, roughness: 0.5 });
    [-1, 1].forEach(function (sx) { [-1, 1].forEach(function (sz) { hop(0.02, BH + 0.02, 0.02, vKhung, sx * BL / 2, BH / 2, sz * BW / 2, gBe); }); });
    [-1, 1].forEach(function (sz) { hop(BL, 0.02, 0.02, vKhung, 0, BH + 0.01, sz * BW / 2, gBe); });
    [-1, 1].forEach(function (sx) { hop(0.02, 0.02, BW, vKhung, sx * BL / 2, BH + 0.01, 0, gBe); });
    // nước
    var nuoc = hop(BL - 0.01, 1, BW - 0.01, new T.MeshBasicMaterial({ color: 0x12877f, transparent: true, opacity: 0.26, depthWrite: false }), 0, 0, 0); nuoc.renderOrder = 4;
    var matNuoc = new T.Mesh(new T.PlaneGeometry(BL - 0.01, BW - 0.01), new T.MeshBasicMaterial({ color: 0x7fe3e0, transparent: true, opacity: 0.20, depthWrite: false, side: T.DoubleSide })); matNuoc.rotation.x = -Math.PI / 2; matNuoc.renderOrder = 6; sc.add(matNuoc);
    function datNuoc(d) { var h = YN + d; nuoc.scale.y = h; nuoc.position.y = h / 2; matNuoc.position.y = h; mucNuoc = h; }
    var mucNuoc = 0;

    // ngưỡng mô hình: mặt bàn phẳng màu tối dài 840 mm
    var gNg = N('nguong'), vBan = M({ color: 0x39434e, roughness: 0.85 });
    hop(0.84, 0.03, 0.34, vBan, 0, YN - 0.015, 0, gNg);
    [-1, 1].forEach(function (sx) { [-1, 1].forEach(function (sz) { hop(0.025, YN - 0.03, 0.025, M({ color: 0x77808a, metalness: 0.5, roughness: 0.5 }), sx * 0.38, (YN - 0.03) / 2, sz * 0.14, gNg); }); hop(0.02, 0.02, 0.28, M({ color: 0x77808a, metalness: 0.5, roughness: 0.5 }), sx * 0.38, 0.05, 0, gNg); });

    // thân mô hình
    var than = new T.Group(); sc.add(than);
    var gVo = new T.Group(); gVo.userData.id = 'than'; nhom.than = gVo; than.add(gVo);
    var vMica = M({ color: 0xdff3ff, transparent: true, opacity: 0.20, roughness: 0.05, depthWrite: false, side: T.DoubleSide });
    var vo = hop(L, H, B, vMica, 0, H / 2, 0, gVo); vo.renderOrder = 8;
    var vienVo = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(L, H, B)), new T.LineBasicMaterial({ color: 0xe8f6ff })); vienVo.position.y = H / 2; gVo.add(vienVo);
    var gKh = new T.Group(); gKh.userData.id = 'khoang'; nhom.khoang = gKh; than.add(gKh);
    var vVach = M({ color: 0xcfeaff, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false, side: T.DoubleSide }), vien = new T.LineBasicMaterial({ color: 0xa9d4f5, transparent: true, opacity: 0.8 });
    function vach(w, h, d, x, y, z) { var m = hop(w, h, d, vVach, x, y, z, gKh); m.renderOrder = 7; var e = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w, h, d)), vien); e.position.set(x, y, z); gKh.add(e); }
    vach(L, 0.002, B, 0, H / 2, 0);                                   // sàn giữa hai tầng
    vach(L, H, 0.002, 0, H / 2, 0);                                   // vách dọc tim
    [-1, 0, 1].forEach(function (i) { vach(0.002, H, B, i * L / 4, H / 2, 0); });   // ba vách ngang: bốn ô theo chiều dài
    // nước dằn (minh họa): hai tầng
    var vDan = M({ color: 0x1f6fe0, transparent: true, opacity: 0.62, roughness: 0.1, depthWrite: false });
    var dan1 = hop(L - 0.006, 1, B - 0.006, vDan, 0, 0, 0, than), dan2 = hop(L - 0.006, 1, B - 0.006, vDan, 0, 0, 0, than); dan1.renderOrder = 6; dan2.renderOrder = 6;
    function datDan(f) { var h1 = Math.min(1, f * 2) * (H / 2 - 0.004), h2 = Math.max(0, f * 2 - 1) * (H / 2 - 0.004); dan1.visible = h1 > 0.001; dan1.scale.y = Math.max(h1, 0.001); dan1.position.y = 0.002 + h1 / 2; dan2.visible = h2 > 0.001; dan2.scale.y = Math.max(h2, 0.001); dan2.position.y = H / 2 + 0.002 + h2 / 2; }
    // bốn tấm nhôm đứng ở bốn góc, vạch đỏ trên nóc
    var gNh = new T.Group(); gNh.userData.id = 'nhom'; nhom.nhom = gNh; than.add(gNh);
    var vNhom = M({ color: 0xcfd6dd, metalness: 0.25, roughness: 0.45 });
    [-1, 1].forEach(function (sx) { [-1, 1].forEach(function (sz) { hop(0.045, H + 0.012, 0.003, vNhom, sx * (L / 2 + 0.0025), H / 2 + 0.004, sz * (B / 2 + 0.0025), gNh); hop(0.003, H + 0.012, 0.027, vNhom, sx * (L / 2 + 0.0235), H / 2 + 0.004, sz * (B / 2 + 0.0145), gNh); }); });
    hop(0.012, 0.003, B * 0.9, M({ color: 0xff2a1f, emissive: 0xaa1108, emissiveIntensity: 0.5 }), -L / 2 + 0.02, H + 0.002, 0, gNh);
    // ống mềm cấp, rút nước dằn (sơ đồ)
    var gOng = new T.Group(); gOng.userData.id = 'ong'; nhom.ong = gOng; than.add(gOng);
    var vOng = M({ color: 0xf2fbff, transparent: true, opacity: 0.55, roughness: 0.2 });
    [[-0.12, 0.03], [0.05, -0.03], [0.13, 0.03]].forEach(function (p, i) { var c = new T.CatmullRomCurve3([new T.Vector3(p[0], H * 0.8, p[1]), new T.Vector3(p[0], H + 0.06, p[1]), new T.Vector3(p[0] + 0.04, H + 0.16, p[1] - 0.08), new T.Vector3(p[0] + 0.02, H + 0.22 + i * 0.02, p[1] - 0.24)]); gOng.add(new T.Mesh(new T.TubeGeometry(c, 24, 0.004, 8), vOng)); });

    // thước và máy quay (sơ đồ)
    var gMq = N('mayquay');
    hop(0.9, 0.025, 0.004, M({ color: 0xd9d2c0, roughness: 0.6 }), 0, BH + 0.035, BW / 2 + 0.006, gMq);
    for (var i = -8; i <= 8; i++) hop(0.002, 0.012, 0.005, M({ color: 0x20262e }), i * 0.05, BH + 0.03, BW / 2 + 0.0065, gMq);
    hop(0.07, 0.12, 0.012, M({ color: 0x14181e, roughness: 0.4 }), 0, mucNuoc || 0.33, BW / 2 + 0.75, gMq);
    [[-0.12, 0.1], [0.12, 0.1], [0, -0.14]].forEach(function (a) { var c = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, 0.36, 8), M({ color: 0x3a424c })); c.position.set(a[0] / 2, 0.16, BW / 2 + 0.75 + a[1] / 2); c.rotation.z = -a[0] * 1.3; c.rotation.x = a[1] * 1.3; gMq.add(c); });

    // nhãn số
    var NH = [['than', 1, [0, H + 0.03, B / 2], 1], ['khoang', 2, [L / 8, H * 0.3, B / 2 + 0.005], 1], ['nhom', 3, [L / 2 + 0.01, H + 0.03, -B / 2], 1], ['ong', 4, [0.07, H + 0.2, -0.2], 1], ['nguong', 5, [-0.36, YN + 0.01, 0.15], 0], ['be', 6, [BL / 2, BH + 0.03, BW / 2], 0], ['mayquay', 7, [0, 0.42, BW / 2 + 0.75], 0]];
    var ghim = {};
    NH.forEach(function (n) { var b = document.createElement('button'); b.className = 'ghim'; b.textContent = n[1]; b.onclick = function () { chon(n[0], true); }; if (lopNhan) lopNhan.appendChild(b); ghim[n[0]] = b; });
    var dangChon = null, v3 = new T.Vector3();
    function sang(id, bat) { nhom[id].traverse(function (o) { if (o.isMesh && o.material && o.material.emissive && !o.material.transparent) { if (!o.userData.rieng) { o.material = o.material.clone(); o.userData.rieng = 1; o.userData.e0 = o.material.emissive.getHex(); } o.material.emissive.setHex(bat ? 0x2a7fd6 : o.userData.e0); o.material.emissiveIntensity = bat ? 0.6 : (o.userData.e0 ? 0.5 : 0); } }); }
    function chon(id, bao) { if (dangChon) { sang(dangChon, false); ghim[dangChon].classList.remove('chon'); } dangChon = id; if (!id) return; sang(id, true); ghim[id].classList.add('chon'); if (bao && goi.khiChon) goi.khiChon(id); }

    // phát lại số đo
    var KB = { D2: { d: 0.160, truc: 'doc', ha: 1 }, N2: { d: 0.160, truc: 'ngang', ha: 1 }, RD2: { d: 0.110, truc: 'doc', ha: 0 }, RN2: { d: 0.110, truc: 'ngang', ha: 0 } };
    var st = { luot: 'D2', u: 0, chay: false, toc: 1 };
    function noi(a, s) { var i = Math.min(a.length - 2, Math.floor(s)), f = s - i; return a[i] + (a[i + 1] - a[i]) * f; }
    function capNhat() {
      var D = window.LUOT[st.luot], K = KB[st.luot], n = D.t.length - 1, s = st.u * n, g = noi(D.goc, s), z = noi(D.z, s), x = noi(D.x, s);
      var zr = K.ha ? D.z[n] : D.z[0], xr = K.ha ? D.x[n] : D.x[0], dy = (z - zr) / 1000, dx = (x - xr) / 1000;
      datNuoc(K.d);
      than.rotation.set(0, 0, 0);
      var a = -g * Math.PI / 180;
      // quay quanh tâm hình học của thân
      var cy = YN + H / 2 + Math.max(0, dy);
      if (K.truc === 'doc') { than.rotation.z = a; than.position.set(dx - Math.sin(a) * -H / 2, cy - Math.cos(a) * H / 2, 0); }
      else { than.rotation.x = -a; than.position.set(0, cy - Math.cos(a) * H / 2, dx + Math.sin(a) * H / 2); }
      var mon = Math.min(K.d - Math.max(0, dy), H + 0.05), f = Math.max(0.04, Math.min(1, (mon - 0.03) / (H * 0.78)));
      if (K.ha && K.d - Math.max(0, dy) >= H) f = 1;
      datDan(f);
      if (goi.khiDoi) goi.khiDoi({ luot: st.luot, t: noi(D.t, s), T: D.t[n], goc: g, day: (K.d - Math.max(0, dy)) * 1000, cach: Math.max(0, dy) * 1000, lech: dx * 1000, noc: (K.d - Math.max(0, dy) - H) * 1000, K: K });
    }
    var GOC = { toan: [[0, 0.22, 0], [-0.62, 0.55, 1.5]], ben: [[0, 0.24, 0], [0, 0.3, 1.02]], dau: [[0, 0.24, 0], [1.2, 0.3, 0.001]], tren: [[0, 0.2, 0], [0, 1.6, 0.02]], gan: [[0, 0.24, 0], [-0.3, 0.42, 0.75]] };
    function goc(ten) { var G = GOC[ten]; dk.target.set(G[0][0], G[0][1], G[0][2]); var k = khung.clientWidth < 600 ? 1.55 : 1; cam.position.set(G[0][0] + (G[1][0] - G[0][0]) * k, G[0][1] + (G[1][1] - G[0][1]) * k, G[0][2] + (G[1][2] - G[0][2]) * k); }
    goc('toan');
    function coGian() { var w = khung.clientWidth, h = khung.clientHeight; if (!w || !h) return; rd.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 600 ? 44 : 32; cam.updateProjectionMatrix(); }
    window.addEventListener('resize', coGian); coGian();
    var thay = true; if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { thay = e[0].isIntersecting; }).observe(khung);
    var truoc = performance.now(), hienNhan = true;
    function ve() {
      requestAnimationFrame(ve); var now = performance.now(), dt = Math.min(0.05, (now - truoc) / 1000); truoc = now; if (!thay && !goi.chup) return;
      if (st.chay) { var D = window.LUOT[st.luot], Tt = D.t[D.t.length - 1]; st.u += dt * st.toc * (Tt > 100 ? 6 : 1) / Tt; if (st.u >= 1) { st.u = 1; st.chay = false; if (goi.khiDung) goi.khiDung(); } capNhat(); }
      dk.update(); rd.render(sc, cam);
      var w = khung.clientWidth, h = khung.clientHeight;
      NH.forEach(function (n) { var b = ghim[n[0]]; v3.set(n[2][0], n[2][1], n[2][2]); if (n[3]) than.localToWorld(v3); v3.project(cam); var an = !hienNhan || v3.z > 1 || Math.abs(v3.x) > 1 || Math.abs(v3.y) > 1; b.style.display = an ? 'none' : ''; var gx = (v3.x + 1) / 2 * w - 14, gy = (1 - v3.y) / 2 * h - 14; if (b._x == null || an || Math.abs(gx - b._x) + Math.abs(gy - b._y) > 60) { b._x = gx; b._y = gy; } else { b._x += (gx - b._x) * 0.12; b._y += (gy - b._y) * 0.12; } b.style.transform = 'translate(' + b._x.toFixed(1) + 'px,' + b._y.toFixed(1) + 'px)'; });
    }
    capNhat(); ve();
    return {
      chon: chon, goc: goc, st: st, camera: cam, dk: dk,
      dat: function (o) { for (var k in o) st[k] = o[k]; if (o.luot) { st.u = 0; st.chay = false; } capNhat(); },
      chay: function (b) { if (b && st.u >= 1) st.u = 0; st.chay = b; }, dangChay: function () { return st.chay; },
      nhan: function (b) { hienNhan = b; }
    };
  };
})();
