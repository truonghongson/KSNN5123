/* Mô hình 3D sa bàn hình thái: dựng lại theo kích thước trong biên bản nghiệm thu và báo cáo thiết kế.
   Trục: X dọc sa bàn (0 = đầu cấp nước, 5 m = đầu phía biển), Y lên trên, Z ngang sa bàn (0 – 1,2 m).
   Bồn, bơm và tuyến ống vẽ theo sơ đồ nguyên lý (vị trí, kích thước bồn là minh họa). */
(function () {
  'use strict';
  var T = THREE;
  var L = 5.0, B = 1.2, H = 0.2, CHAN = 0.8, DAY = 0.012; // dài, rộng, cao thành, cao chân, dày thành vẽ
  var MUC = 0.115;                                        // mực nước minh họa trên đáy sa bàn (m)

  function giaiMa(s) { var b = atob(s), n = b.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = b.charCodeAt(i); return new Int16Array(u.buffer); }

  window.dungSaBan = function (khung, goi) {
    var cv = khung.querySelector('canvas');
    var rd = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: !!goi.chup });
    rd.setPixelRatio(Math.min(window.devicePixelRatio || 1, goi.chup ? 2 : 2));
    rd.outputEncoding = T.sRGBEncoding; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFSoftShadowMap;
    var sc = new T.Scene();
    var cam = new T.PerspectiveCamera(36, 1, 0.05, 80);
    var dk = new T.OrbitControls(cam, cv);
    dk.enableDamping = true; dk.dampingFactor = 0.08; dk.target.set(2.6, 0.75, 0.6);
    dk.minDistance = 1.2; dk.maxDistance = 16; dk.maxPolarAngle = Math.PI * 0.495;
    dk.autoRotate = !goi.chup; dk.autoRotateSpeed = 0.5;

    sc.add(new T.HemisphereLight(0xdfeaff, 0x1b2434, 0.85));
    var mt = new T.DirectionalLight(0xffffff, 0.95); mt.position.set(-2.5, 7, 5); mt.castShadow = true;
    mt.shadow.mapSize.set(2048, 2048); var s = mt.shadow.camera; s.left = -6; s.right = 9; s.top = 6; s.bottom = -6; s.near = 0.5; s.far = 24; mt.shadow.bias = -0.0006;
    sc.add(mt);
    var phu = new T.DirectionalLight(0x9fc8ff, 0.3); phu.position.set(6, 3, -5); sc.add(phu);

    // sàn phòng thí nghiệm
    var san = new T.Mesh(new T.CircleGeometry(11, 72), new T.MeshStandardMaterial({ color: goi.sang ? 0xdfe5ec : 0x0d1a2c, roughness: 0.95 }));
    san.rotation.x = -Math.PI / 2; san.position.set(2.5, 0, 0.6); san.receiveShadow = true; sc.add(san);
    var luoiSan = new T.GridHelper(22, 44, goi.sang ? 0xb9c4d2 : 0x1f3553, goi.sang ? 0xcdd6e1 : 0x15263d); luoiSan.position.set(2.5, 0.002, 0.6); sc.add(luoiSan);

    var nhom = {};   // id -> Group
    function N(id) { if (!nhom[id]) { nhom[id] = new T.Group(); nhom[id].userData.id = id; sc.add(nhom[id]); } return nhom[id]; }
    function vl(mau, o) { o = o || {}; return new T.MeshStandardMaterial({ color: mau, roughness: o.r === undefined ? 0.6 : o.r, metalness: o.m || 0, transparent: !!o.a, opacity: o.a || 1, side: o.hai ? T.DoubleSide : T.FrontSide, depthWrite: o.a ? false : true }); }
    function hop(id, x, y, z, dx, dy, dz, m, bong) { var k = new T.Mesh(new T.BoxGeometry(dx, dy, dz), m); k.position.set(x, y, z); k.castShadow = bong !== false; k.receiveShadow = true; N(id).add(k); return k; }
    function tru(id, x, y, z, r, h, m, truc) { var k = new T.Mesh(new T.CylinderGeometry(r, r, h, 28), m); k.position.set(x, y, z); if (truc === 'x') k.rotation.z = Math.PI / 2; if (truc === 'z') k.rotation.x = Math.PI / 2; k.castShadow = true; k.receiveShadow = true; N(id).add(k); return k; }
    function ong(id, a, b, r, m) { var va = new T.Vector3(a[0], a[1], a[2]), vb = new T.Vector3(b[0], b[1], b[2]); var d = vb.clone().sub(va), k = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 14), m); k.position.copy(va).addScaledVector(d, 0.5); k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize()); k.castShadow = true; N(id).add(k); return k; }

    // ---------- 1. Khung đỡ và lòng sa bàn
    var vKhung = vl(0x7d2f2b, { r: 0.55, m: 0.25 }), vNgoai = vl(0xb7bec6, { r: 0.5, m: 0.3 }), vTrong = vl(0x1c5fd6, { r: 0.35 }), vVien = vl(0xf2f4f6, { r: 0.4 });
    var W = B + 0.04;
    [0.05, 1.03, 2.01, 2.99, 3.97, 4.95].forEach(function (x) {
      hop('long', x, CHAN / 2 - 0.02, 0.02, 0.08, CHAN - 0.04, 0.04, vKhung); hop('long', x, CHAN / 2 - 0.02, B - 0.02, 0.08, CHAN - 0.04, 0.04, vKhung);
      hop('long', x, CHAN - 0.06, B / 2, 0.04, 0.08, W, vKhung); hop('long', x, 0.22, B / 2, 0.04, 0.04, W, vKhung);
    });
    hop('long', L / 2, CHAN - 0.06, 0.02, L, 0.08, 0.04, vKhung); hop('long', L / 2, CHAN - 0.06, B - 0.02, L, 0.08, 0.04, vKhung);
    hop('long', L / 2, 0.22, 0.02, L, 0.04, 0.04, vKhung); hop('long', L / 2, 0.22, B - 0.02, L, 0.04, 0.04, vKhung);
    var y0 = CHAN;                                             // mặt đáy lòng sa bàn
    hop('long', L / 2, y0 - 0.008, B / 2, L + 0.03, 0.016, B + 0.03, vNgoai);
    hop('long', L / 2, y0 + 0.001, B / 2, L, 0.002, B, vTrong, false);   // đáy sơn xanh
    function thanh(x, z, dx, dz) { hop('long', x, y0 + H / 2, z, dx + (dx > dz ? 0.03 : 0), H, dz + (dz > dx ? 0 : 0), vNgoai); }
    thanh(L / 2, -DAY / 2, L, DAY); thanh(L / 2, B + DAY / 2, L, DAY); thanh(-DAY / 2, B / 2, DAY, B); thanh(L + DAY / 2, B / 2, DAY, B);
    // mặt trong xanh và viền trắng
    hop('long', L / 2, y0 + H / 2, 0.0012, L, H, 0.002, vTrong, false); hop('long', L / 2, y0 + H / 2, B - 0.0012, L, H, 0.002, vTrong, false);
    hop('long', 0.0012, y0 + H / 2, B / 2, 0.002, H, B, vTrong, false); hop('long', L - 0.0012, y0 + H / 2, B / 2, 0.002, H, B, vTrong, false);
    hop('long', L / 2, y0 + H + 0.004, -DAY / 2, L + 0.03, 0.008, DAY + 0.006, vVien, false); hop('long', L / 2, y0 + H + 0.004, B + DAY / 2, L + 0.03, 0.008, DAY + 0.006, vVien, false);
    hop('long', -DAY / 2, y0 + H + 0.004, B / 2, DAY + 0.006, 0.008, B, vVien, false); hop('long', L + DAY / 2, y0 + H + 0.004, B / 2, DAY + 0.006, 0.008, B, vVien, false);
    [1.25, 2.5, 3.75].forEach(function (x) { hop('long', x, y0 + H / 2, -DAY - 0.004, 0.03, H, 0.008, vVien, false); hop('long', x, y0 + H / 2, B + DAY + 0.004, 0.03, H, 0.008, vVien, false); });

    // ---------- 9. Cát đáy: địa hình lòng dẫn thẳng hình thang, bãi hai bên, vùng cửa và bể phía biển
    var MP = window.MP, bl = giaiMa(MP.g60.bl[0]), bc = 2, nx = Math.floor(MP.nx / bc), ny = Math.floor(MP.ny / bc);
    var vt = new Float32Array(nx * ny * 3), mauC = new Float32Array(nx * ny * 3), cs = [];
    var c1 = new T.Color(0xb9ad92), c2 = new T.Color(0xe6dcc3), ct = new T.Color();
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
      var z = bl[(j * bc) * MP.nx + i * bc] * 1e-5, k = (j * nx + i) * 3;
      vt[k] = MP.x0 + i * bc * MP.dx; vt[k + 1] = y0 + Math.max(z, 0.0015); vt[k + 2] = MP.y0 + j * bc * MP.dx;
      ct.copy(c1).lerp(c2, Math.min(1, z / 0.135)); mauC[k] = ct.r; mauC[k + 1] = ct.g; mauC[k + 2] = ct.b;
    }
    for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
      var a = j * nx + i, b2 = a + 1, c = a + nx, d = c + 1;
      var co = function (q) { return vt[q * 3 + 1] - y0 > 0.004; };
      if (co(a) || co(b2) || co(c) || co(d)) cs.push(a, c, b2, b2, c, d);
    }
    var gCat = new T.BufferGeometry(); gCat.setAttribute('position', new T.BufferAttribute(vt, 3)); gCat.setAttribute('color', new T.BufferAttribute(mauC, 3)); gCat.setIndex(cs); gCat.computeVertexNormals();
    var cat = new T.Mesh(gCat, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })); cat.receiveShadow = true; cat.castShadow = true; N('cat').add(cat);

    // nước
    var nuoc = new T.Mesh(new T.PlaneGeometry(L - 0.01, B - 0.01), new T.MeshStandardMaterial({ color: 0x3a9bff, transparent: true, opacity: 0.5, roughness: 0.08, metalness: 0.1, depthWrite: false }));
    nuoc.rotation.x = -Math.PI / 2; nuoc.position.set(L / 2, y0 + MUC, B / 2); nuoc.renderOrder = 2; sc.add(nuoc);

    // lưới dây tham chiếu
    var dsl = [], yl = y0 + H + 0.012;
    for (var x = 0.1; x < L - 0.05; x += 0.1) dsl.push(x, yl, 0, x, yl, B);
    for (var zz = 0.1; zz < B - 0.05; zz += 0.1) dsl.push(0, yl, zz, L, yl, zz);
    var gl = new T.BufferGeometry(); gl.setAttribute('position', new T.Float32BufferAttribute(dsl, 3));
    var luoiDay = new T.LineSegments(gl, new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 })); luoiDay.visible = false; sc.add(luoiDay);

    // ---------- 10. Công trình mô hình: cửa phẳng dài 15 cm theo hướng dòng, ba độ mở
    var XC = 2.25, vMica = new T.MeshStandardMaterial({ color: 0xcfeaff, transparent: true, opacity: 0.62, roughness: 0.1, metalness: 0.05 }), vTru = vl(0xe9edf1, { r: 0.4 });
    var cua = hop('cong', XC, 0, B / 2, 0.012, 0.10, 0.30, vTru);
    [[0.215, 0.43], [B - 0.215, 0.43]].forEach(function (c) { hop('cong', XC, y0 + 0.10, c[0], 0.012, 0.14, c[1], vTru); });   // tường cánh trắng nối cửa với hai bờ, như cửa thật
    hop('cong', XC, y0 + 0.10, B / 2 - 0.17, 0.17, 0.14, 0.035, vTru); hop('cong', XC, y0 + 0.10, B / 2 + 0.17, 0.17, 0.14, 0.035, vTru);
    hop('cong', XC, y0 + 0.176, B / 2, 0.05, 0.012, 0.375, vTru);
    var DAYKENH = 0.034, doMo = 0.01;
    function datCua(a) { doMo = a; cua.position.y = y0 + DAYKENH + a + 0.05; }
    datCua(0.01);

    // ---------- 2, 3. Khung giá thiết bị đo và hai cảm biến laser (cách cửa 30 cm về hai phía)
    var vInox = vl(0xcfd6dc, { r: 0.3, m: 0.75 }), yg = y0 + H + 0.5;
    [1.75, 2.75].forEach(function (x) { [-0.03, B + 0.03].forEach(function (z) { hop('gia', x, (y0 + H + yg) / 2 - 0.1, z, 0.03, yg - y0 - H + 0.2, 0.03, vInox); }); hop('gia', x, yg, B / 2, 0.03, 0.03, B + 0.09, vInox); });
    [-0.03, B + 0.03].forEach(function (z) { hop('gia', 2.25, yg, z, 1.03, 0.03, 0.03, vInox); hop('gia', 2.25, y0 + H + 0.02, z, 1.2, 0.025, 0.04, vInox); });
    var tia = [], vTia = new T.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.85 }), vDen = vl(0x22272e, { r: 0.5 });
    [XC - 0.30, XC + 0.30].forEach(function (x) {
      hop('gia', x, yg, B / 2, 0.025, 0.025, B + 0.09, vInox);
      tru('cb', x, yg - 0.17, B / 2, 0.006, 0.34, vInox);
      hop('cb', x, yg - 0.365, B / 2, 0.045, 0.06, 0.035, vInox); hop('cb', x, yg - 0.35, B / 2 + 0.02, 0.03, 0.025, 0.006, vDen);
      var t = tru('cb', x, 0, B / 2, 0.0018, 1, vTia); t.castShadow = false; tia.push(t);
      var ch = new T.Mesh(new T.SphereGeometry(0.008, 12, 8), vTia); N('cb').add(ch); t.userData.cham = ch; t.userData.dau = yg - 0.395;
    });
    function datTia() { tia.forEach(function (t) { var day = y0 + MUC, d = t.userData.dau - day; t.scale.y = d; t.position.y = day + d / 2; t.userData.cham.position.set(t.position.x, day + 0.002, B / 2); }); }
    datTia();

    // ---------- 4. Bàn máy tính và bộ thu tín hiệu
    var vGo = vl(0xd9b48c, { r: 0.7 }), vTrang = vl(0xeef1f4, { r: 0.5 });
    hop('daq', 1.3, 0.72, -0.62, 1.0, 0.03, 0.5, vGo);
    [[0.85, -0.82], [1.75, -0.82], [0.85, -0.42], [1.75, -0.42]].forEach(function (p) { hop('daq', p[0], 0.36, p[1], 0.03, 0.72, 0.03, vInox); });
    hop('daq', 1.02, 0.80, -0.62, 0.32, 0.12, 0.28, vTrang);
    hop('daq', 1.5, 0.745, -0.60, 0.30, 0.014, 0.21, vl(0x9aa3ad, { r: 0.4, m: 0.5 }));
    var mh = hop('daq', 1.5, 0.85, -0.71, 0.30, 0.2, 0.01, vDen); mh.rotation.x = -0.25;
    var mhs = new T.Mesh(new T.PlaneGeometry(0.28, 0.18), new T.MeshBasicMaterial({ color: 0x143a2a })); mhs.position.set(1.5, 0.851, -0.703); mhs.rotation.x = -0.25; N('daq').add(mhs);
    ong('daq', [1.02, 0.86, -0.50], [1.75, yg, -0.03], 0.004, vDen);

    // ---------- 11. Thiết bị tạo sóng ở đầu phía biển
    var vNhom = vl(0xd5dade, { r: 0.35, m: 0.7 }), yr = y0 + H + 0.03;
    hop('song', 4.60, yr, 0.12, 0.7, 0.04, 0.04, vNhom); hop('song', 4.60, yr, B - 0.12, 0.7, 0.04, 0.04, vNhom);
    hop('song', 4.27, yr, B / 2, 0.04, 0.04, B - 0.2, vNhom); hop('song', 4.93, yr, B / 2, 0.04, 0.04, B - 0.2, vNhom);
    hop('song', 4.62, yr + 0.05, B / 2, 0.62, 0.05, 0.07, vNhom);                    // ray trượt
    tru('song', 4.62, yr + 0.085, B / 2, 0.008, 0.6, vDen, 'x');                     // vít me
    hop('song', 4.96, yr + 0.07, B / 2, 0.14, 0.09, 0.09, vDen);                     // động cơ
    var xeT = new T.Group(); N('song').add(xeT);
    function hopG(g, x, y, z, dx, dy, dz, m) { var k = new T.Mesh(new T.BoxGeometry(dx, dy, dz), m); k.position.set(x, y, z); k.castShadow = true; g.add(k); }
    hopG(xeT, 0, yr + 0.10, B / 2, 0.08, 0.05, 0.10, vNhom); hopG(xeT, 0, yr - 0.05, B / 2, 0.02, 0.26, 0.03, vNhom);
    hopG(xeT, 0, y0 + 0.07, B / 2, 0.05, 0.10, 1.0, vInox);                          // tấm tạo sóng 100 × 10 × 5 cm
    hop('song', 5.42, 0.70, 0.95, 0.7, 0.03, 0.6, vGo);
    [[5.12, 0.7], [5.72, 0.7], [5.12, 1.2], [5.72, 1.2]].forEach(function (p) { hop('song', p[0], 0.35, p[1], 0.03, 0.7, 0.03, vInox); });
    hop('song', 5.42, 0.80, 0.95, 0.36, 0.17, 0.28, vTrang);
    tru('song', 5.34, 0.895, 0.95, 0.022, 0.02, vl(0xe0322b, { r: 0.4 })); tru('song', 5.47, 0.892, 0.93, 0.012, 0.012, vl(0x21a84a, { r: 0.4 }));
    ong('song', [5.3, 0.80, 0.80], [5.03, yr + 0.07, B / 2], 0.006, vl(0xf2c230, { r: 0.6 }));

    // ---------- 5, 6, 7, 8. Bồn, bơm, đồng hồ lưu lượng, bơm định lượng (sơ đồ nguyên lý)
    var vBon = vl(0xc9d2da, { r: 0.28, m: 0.85 }), vOng = vl(0x9aa5b1, { r: 0.5, m: 0.2 }), vBom = vl(0x2a5fb8, { r: 0.45, m: 0.3 });
    [0.6, 1.35, 2.1].forEach(function (x) { hop('bon', x, 0.3, 0.6, 0.7, 0.55, 0.9, vBon); hop('bon', x, 0.585, 0.6, 0.72, 0.02, 0.92, vBon); });   // ba bồn cấp, đặt dưới gầm
    [3.5, 4.25].forEach(function (x) { hop('bon', x, 0.3, 0.6, 0.7, 0.55, 0.9, vBon); hop('bon', x, 0.585, 0.6, 0.72, 0.02, 0.92, vBon); });        // hai bồn thu, đặt dưới gầm
    var r = 0.015;
    // tuyến cấp: bồn cấp -> bơm -> đồng hồ -> bộ chia dòng 5 nhánh ở đầu sa bàn
    ong('bon', [0.25, 0.06, 0.08], [2.45, 0.06, 0.08], r, vOng); ong('bon', [0.25, 0.06, 0.08], [-1.1, 0.06, 0.08], r, vOng); ong('bon', [-1.1, 0.06, 0.08], [-1.1, 0.06, 0.6], r, vOng); ong('bon', [-1.1, 0.06, 0.6], [-1.1, 0.16, 0.6], r, vOng); ong('bon', [-1.1, 0.16, 0.6], [-0.95, 0.16, 0.6], r, vOng);
    hop('bom', -0.78, 0.16, 0.6, 0.34, 0.2, 0.2, vBom); tru('bom', -0.55, 0.16, 0.6, 0.11, 0.14, vBom, 'x'); hop('bom', -0.72, 0.03, 0.6, 0.44, 0.03, 0.26, vDen);
    ong('bon', [-0.48, 0.16, 0.6], [-0.3, 0.16, 0.6], r, vOng); ong('bon', [-0.3, 0.16, 0.6], [-0.3, y0 + H + 0.1, 0.6], r, vOng);
    ong('bon', [-0.3, y0 + H + 0.1, 0.6], [0.12, y0 + H + 0.1, 0.6], r, vOng);
    hop('dh', -0.3, 0.6, 0.6, 0.06, 0.08, 0.06, vl(0xbfc5cc, { r: 0.4, m: 0.4 })); hop('dh', -0.3, 0.6, 0.632, 0.04, 0.045, 0.006, vl(0x9be35a, { r: 0.3 }));
    ong('bon', [0.12, y0 + H + 0.1, 0.15], [0.12, y0 + H + 0.1, 1.05], r, vOng);
    [0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (z) { ong('bon', [0.12, y0 + H + 0.1, z], [0.12, y0 + 0.14, z], 0.008, vOng); });
    // bơm định lượng tạo màu, đặt cạnh đầu cấp
    hop('mau', 0.1, 0.80, -0.45, 0.22, 0.2, 0.16, vl(0xe07a1f, { r: 0.5 })); hop('mau', 0.1, 0.35, -0.45, 0.3, 0.7, 0.24, vl(0x8f98a3, { r: 0.6 })); tru('mau', 0.1, 0.94, -0.45, 0.05, 0.08, vTrang);
    ong('mau', [0.1, 0.98, -0.45], [0.1, y0 + H + 0.14, -0.05], 0.004, vTrang); ong('mau', [0.1, y0 + H + 0.14, -0.05], [0.3, y0 + H + 0.05, 0.6], 0.004, vTrang);
    // tuyến thu: đầu phía biển -> bồn thu -> bơm hồi về bồn cấp
    ong('bon', [4.9, y0 - 0.02, 0.2], [4.9, 0.66, 0.2], r, vOng); ong('bon', [4.9, 0.66, 0.2], [4.4, 0.66, 0.2], r, vOng); ong('bon', [4.4, 0.66, 0.2], [4.4, 0.59, 0.2], r, vOng);
    hop('bom', 2.86, 0.16, 0.6, 0.26, 0.2, 0.2, vBom); tru('bom', 2.68, 0.16, 0.6, 0.1, 0.12, vBom, 'x'); hop('bom', 2.8, 0.03, 0.6, 0.4, 0.03, 0.26, vDen);
    ong('bon', [3.15, 0.16, 0.6], [2.99, 0.16, 0.6], r, vOng); ong('bon', [2.62, 0.16, 0.6], [2.45, 0.16, 0.6], r, vOng);

    // ---------- nhãn số trên mô hình
    var CHO = { long: [3.4, y0 + 0.1, B + 0.02], gia: [2.75, yg + 0.03, B + 0.03], cb: [XC - 0.3, yg - 0.3, B / 2], daq: [1.3, 0.95, -0.62], bon: [1.35, 0.4, 1.08], bom: [-0.72, 0.34, 0.6], dh: [-0.3, 0.7, 0.6], mau: [0.1, 1.02, -0.45], cat: [1.2, y0 + 0.15, 0.25], cong: [XC, y0 + 0.2, B / 2], song: [4.62, yr + 0.16, B / 2] };
    var lop = khung.querySelector('.nhan3d'), ghim = {};
    window.TB.forEach(function (t) { var e = document.createElement('button'); e.type = 'button'; e.className = 'ghim'; e.textContent = t.so; e.title = t.ten; e.setAttribute('aria-label', t.ten); e.onclick = function () { chon(t.id, false); }; lop.appendChild(e); ghim[t.id] = e; });

    var dangChon = null, vp = new T.Vector3();
    function sang(id, bat) { if (!nhom[id]) return; nhom[id].traverse(function (o) { if (o.isMesh && o.material && o.material.emissive) { if (!o.userData.rieng) { o.material = o.material.clone(); o.userData.rieng = 1; } o.material.emissive.setHex(bat ? 0x2a7fd6 : 0x000000); o.material.emissiveIntensity = bat ? 0.55 : 0; } }); }
    function chon(id, bay) {
      if (dangChon) { sang(dangChon, false); ghim[dangChon].classList.remove('chon'); }
      dangChon = id; if (!id) return; sang(id, true); ghim[id].classList.add('chon'); dk.autoRotate = false;
      if (bay && CHO[id]) { var p = CHO[id]; bayToi(new T.Vector3(p[0], Math.min(p[1], 1.1), p[2])); }
      if (goi.khiChon) goi.khiChon(id);
    }
    var bay = null;
    function bayToi(dich, vt2) { var tu = dk.target.clone(), ct0 = cam.position.clone(); var huong = cam.position.clone().sub(dk.target); if (!vt2) { huong.setLength(Math.max(2.6, Math.min(huong.length(), 5.5))); vt2 = dich.clone().add(huong); } bay = { t: 0, a: tu, b: dich, ca: ct0, cb: vt2 }; }
    var GOC = { toan: [[2.6, 0.75, 0.6], [-2.6, 3.4, 6.4]], tren: [[2.5, 0.8, 0.6], [2.5, 7.2, 0.62]], song: [[2.3, 0.85, 0.6], [-3.3, 2.0, 0.6]], bien: [[3.9, 0.9, 0.6], [7.4, 2.3, 3.3]], cua: [[2.25, 0.9, 0.6], [1.2, 1.75, 2.3]] };
    function goc(ten) { var g = GOC[ten]; bayToi(new T.Vector3(g[0][0], g[0][1], g[0][2]), new T.Vector3(g[1][0], g[1][1], g[1][2])); dk.autoRotate = false; }
    cam.position.set(-2.6, 3.4, 6.4);

    // chọn bằng chuột / chạm
    var tiaCh = new T.Raycaster(), xuong = null;
    cv.addEventListener('pointerdown', function (e) { xuong = [e.clientX, e.clientY]; dk.autoRotate = false; });
    cv.addEventListener('pointerup', function (e) {
      if (!xuong || Math.abs(e.clientX - xuong[0]) + Math.abs(e.clientY - xuong[1]) > 6) return;
      var k = cv.getBoundingClientRect(); tiaCh.setFromCamera(new T.Vector2((e.clientX - k.left) / k.width * 2 - 1, -(e.clientY - k.top) / k.height * 2 + 1), cam);
      var ds = Object.keys(nhom).map(function (i) { return nhom[i]; }), tr = tiaCh.intersectObjects(ds, true);
      for (var q = 0; q < tr.length; q++) { var o = tr[q].object; while (o && !o.userData.id) o = o.parent; if (o) { chon(o.userData.id, false); return; } }
    });

    function coGian() { var w = khung.clientWidth, h = khung.clientHeight; if (!w || !h) return; rd.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 600 ? 48 : 36; cam.updateProjectionMatrix(); }
    window.addEventListener('resize', coGian); coGian();

    var thay = true; if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { thay = e[0].isIntersecting; }).observe(khung);
    var t0 = performance.now(), songBat = true;
    function ve() {
      requestAnimationFrame(ve); if (!thay && !goi.chup) return;
      var t = (performance.now() - t0) / 1000;
      if (bay) { bay.t = Math.min(1, bay.t + 0.03); var u = bay.t * bay.t * (3 - 2 * bay.t); dk.target.lerpVectors(bay.a, bay.b, u); cam.position.lerpVectors(bay.ca, bay.cb, u); if (bay.t >= 1) bay = null; }
      xeT.position.x = 4.62 + (songBat ? 0.06 * Math.sin(t * 2 * Math.PI / 2.5) : 0);
      nuoc.position.y = y0 + MUC + (songBat && nuoc.visible ? 0.0015 * Math.sin(t * 2 * Math.PI / 2.5) : 0);
      dk.update(); rd.render(sc, cam);
      var w = khung.clientWidth, h = khung.clientHeight;
      for (var id in ghim) { var p = CHO[id]; vp.set(p[0], p[1], p[2]).project(cam); var e = ghim[id]; if (vp.z > 1 || vp.z < -1) { e.style.display = 'none'; continue; } e.style.display = ''; e.style.transform = 'translate(' + ((vp.x + 1) / 2 * w - 14).toFixed(1) + 'px,' + ((1 - vp.y) / 2 * h - 14).toFixed(1) + 'px)'; }
    }
    ve();

    return {
      chon: chon, goc: goc,
      lop: function (ten, bat) { if (ten === 'nuoc') { nuoc.visible = bat; tia.forEach(function (t) { var day = y0 + (bat ? MUC : DAYKENH); var d = t.userData.dau - day; t.scale.y = d; t.position.y = day + d / 2; t.userData.cham.position.y = day + 0.002; }); } if (ten === 'cat') nhom.cat.visible = bat; if (ten === 'luoi') luoiDay.visible = bat; if (ten === 'nhan') lop.style.display = bat ? '' : 'none'; if (ten === 'song') songBat = bat; if (ten === 'phu') { ['bon', 'bom', 'dh', 'mau', 'daq'].forEach(function (i) { nhom[i].visible = bat; ghim[i].style.visibility = bat ? '' : 'hidden'; }); } },
      cua: datCua, camera: cam, dk: dk, ve: function () { dk.update(); rd.render(sc, cam); }, rd: rd
    };
  };
  window.giaiMaMP = giaiMa;
})();
