/* Cát đáy và diễn biến hình thái: mặt đáy 3D dựng từ kết quả mô phỏng số của sa bàn
   (hai ca: vách chắn mỏng mở 60 % và đối chứng không công trình cùng lưu lượng; 30 phút đáy động).
   Trị số trên hình là kết quả mô phỏng số, không phải số đo trên sa bàn. */
(function () {
  'use strict';
  var T = THREE;
  function thang(ds) { return function (u) { u = Math.max(0, Math.min(1, u)); var n = ds.length - 1, i = Math.min(n - 1, Math.floor(u * n)), f = u * n - i, a = ds[i], b = ds[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }; }
  var hx = function (h) { return [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255]; };
  var TH = {
    day: thang([0x2a3f66, 0x4f6f8f, 0x9a927c, 0xcdbf9d, 0xefe6cf].map(hx)),
    dz: thang([0xb2182b, 0xe2674f, 0xeda77f, 0xd9c79a, 0x8dbbd8, 0x3f8ecf, 0x134a96].map(hx)),       // đỏ = xói, lam = bồi
    u: thang([0x10204a, 0x2456c8, 0x25b3d8, 0x6fe39a, 0xf5e24a, 0xf58a2a, 0xd92b1f].map(hx)),
    tau: thang([0x1b1437, 0x5a2a82, 0xb0387a, 0xf0603f, 0xfbb341, 0xfdf3a1].map(hx))
  };
  window.THANG_MAU = TH;

  window.dungMoPhong = function (khung, goi) {
    var MP = window.MP, nx = MP.nx, ny = MP.ny, n = nx * ny, giai = window.giaiMaMP;
    var D = {};
    ['g60', 'dc'].forEach(function (k) { var c = MP[k]; D[k] = { bl: c.bl.map(giai), h: giai(c.h), u: giai(c.u), v: giai(c.v), tau: giai(c.tau) }; });
    var cv = khung.querySelector('canvas');
    var rd = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: !!goi.chup });
    rd.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); rd.outputEncoding = T.sRGBEncoding;
    var sc = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.02, 60), dk = new T.OrbitControls(cam, cv);
    dk.enableDamping = true; dk.target.set(2.5, 0, 0.6); dk.minDistance = 0.5; dk.maxDistance = 12; dk.maxPolarAngle = Math.PI * 0.495;
    cam.position.set(2.5, 2.9, 4.8);
    sc.add(new T.HemisphereLight(0xf2f6ff, 0x20283a, 0.42));
    var mt = new T.DirectionalLight(0xffffff, 0.62); mt.position.set(-3, 5, 2.5); sc.add(mt);
    var mt2 = new T.DirectionalLight(0xbcd6ff, 0.2); mt2.position.set(5, 2, -4); sc.add(mt2);

    var st = { ca: 'g60', kieu: 'dz', t: 1, pd: 1, nuoc: true, hat: true };
    var pos = new Float32Array(n * 3), col = new Float32Array(n * 3), idx = new Uint32Array((nx - 1) * (ny - 1) * 6), q = 0;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) { var k = (j * nx + i) * 3; pos[k] = MP.x0 + i * MP.dx; pos[k + 2] = MP.y0 + j * MP.dx; }
    for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) { var a = j * nx + i; idx[q++] = a; idx[q++] = a + nx; idx[q++] = a + 1; idx[q++] = a + 1; idx[q++] = a + nx; idx[q++] = a + nx + 1; }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(new T.BufferAttribute(idx, 1));
    var day = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, side: T.DoubleSide })); sc.add(day);

    // mặt nước (chỉ nơi có nước)
    var posN = new Float32Array(n * 3); posN.set(pos);
    var gN = new T.BufferGeometry(); gN.setAttribute('position', new T.BufferAttribute(posN, 3));
    var nuoc = new T.Mesh(gN, new T.MeshStandardMaterial({ color: 0x4aa8ff, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false, side: T.DoubleSide })); nuoc.renderOrder = 3; sc.add(nuoc);

    // khung lòng sa bàn và vách chắn
    var vien = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(5.0, 0.001, 1.2)), new T.LineBasicMaterial({ color: goi.sang ? 0x52647c : 0x6f8db3 })); vien.position.set(2.5, 0, 0.6); sc.add(vien);
    var nen = new T.Mesh(new T.PlaneGeometry(5.0, 1.2), new T.MeshStandardMaterial({ color: 0x1c5fd6, roughness: 0.5 })); nen.rotation.x = -Math.PI / 2; nen.position.set(2.5, -0.002, 0.6); sc.add(nen);
    var vach = new T.Group(), vVach = new T.MeshStandardMaterial({ color: 0x1b1f27, roughness: 0.4 }); sc.add(vach);
    var KHE = 0.1616, v1 = new T.Mesh(new T.BoxGeometry(0.012, 1, 1), vVach), v2 = v1.clone(); vach.add(v1); vach.add(v2);
    function datVach() { var cao = 0.145 * st.pd, r1 = 0.6 - KHE / 2 - 0.42, r2 = r1; v1.scale.set(1, cao, r1); v2.scale.set(1, cao, r2); v1.position.set(2.25, cao / 2, 0.42 + r1 / 2); v2.position.set(2.25, cao / 2, 0.6 + KHE / 2 + r2 / 2); vach.visible = st.ca === 'g60'; }

    // hạt chỉ thị dòng chảy
    var NH = goi.hat || 1400, ph = new Float32Array(NH * 3), tuoi = new Float32Array(NH);
    var gH = new T.BufferGeometry(); gH.setAttribute('position', new T.BufferAttribute(ph, 3));
    var hat = new T.Points(gH, new T.PointsMaterial({ color: 0xffffff, size: 0.014, sizeAttenuation: true, transparent: true, opacity: 0.9, depthWrite: false })); hat.renderOrder = 4; sc.add(hat);
    function gieo(p) { var c = D[st.ca]; for (var z = 0; z < 30; z++) { var x = MP.x0 + Math.random() * (nx - 1) * MP.dx, y = MP.y0 + Math.random() * (ny - 1) * MP.dx, i = Math.round((x - MP.x0) / MP.dx), j = Math.round((y - MP.y0) / MP.dx); if (c.h[j * nx + i] > 300 && (c.u[j * nx + i] > 200 || z > 20)) { ph[p * 3] = x; ph[p * 3 + 2] = y; tuoi[p] = 2 + Math.random() * 6; return; } } }
    for (var p = 0; p < NH; p++) gieo(p);

    // thành bao quanh khối cát
    var vb = []; for (i = 0; i < nx - 1; i++) vb.push([i, i + 1]); for (j = 0; j < ny - 1; j++) vb.push([j * nx + nx - 1, (j + 1) * nx + nx - 1]); for (i = nx - 1; i > 0; i--) vb.push([(ny - 1) * nx + i, (ny - 1) * nx + i - 1]); for (j = ny - 1; j > 0; j--) vb.push([j * nx, (j - 1) * nx]);
    var posV = new Float32Array(vb.length * 18), gV = new T.BufferGeometry(); gV.setAttribute('position', new T.BufferAttribute(posV, 3));
    sc.add(new T.Mesh(gV, new T.MeshStandardMaterial({ color: 0xb9a777, roughness: 0.9, side: T.DoubleSide })));
    function capThanh() { for (var e = 0; e < vb.length; e++) { var a = vb[e][0] * 3, b = vb[e][1] * 3, o = e * 18, D0 = -0.004; var P = [pos[a], pos[a + 1], pos[a + 2], pos[b], pos[b + 1], pos[b + 2], pos[b], D0, pos[b + 2], pos[a], pos[a + 1], pos[a + 2], pos[b], D0, pos[b + 2], pos[a], D0, pos[a + 2]]; for (var z = 0; z < 18; z++) posV[o + z] = P[z]; } gV.attributes.position.needsUpdate = true; gV.computeVertexNormals(); }
    var KHO = [0.50, 0.47, 0.40];
    var zc = new Float32Array(n);   // cao độ đáy hiện thời (m)
    function capNhat() {
      var c = D[st.ca], F = c.bl, nf = F.length - 1, s = st.t * nf, f0 = Math.min(nf - 1, Math.floor(s)), w = s - f0, A = F[f0], Bf = F[f0 + 1], Z0 = F[0], m, k, i;
      for (i = 0; i < n; i++) {
        var z = (A[i] + (Bf[i] - A[i]) * w) * 1e-5; zc[i] = z; k = i * 3; pos[k + 1] = z * st.pd;
        if (st.kieu === 'dz') { var dzz = z - Z0[i] * 1e-5; m = (Z0[i] >= 13300 && Math.abs(dzz) < 2e-4) ? KHO : TH.dz(0.5 + dzz / 0.03); }
        else if (st.kieu === 'day') m = TH.day(z / 0.135);
        else if (st.kieu === 'u') m = c.h[i] > 100 ? TH.u(Math.sqrt(c.u[i] * c.u[i] + c.v[i] * c.v[i]) * 1e-4 / 0.32) : KHO;
        else m = c.h[i] > 100 ? TH.tau(c.tau[i] * 1e-3 / 1.0) : KHO;
        col[k] = m[0]; col[k + 1] = m[1]; col[k + 2] = m[2];
        var hh = c.h[i] * 1e-5; posN[k + 1] = hh > 0.002 ? (F[nf][i] * 1e-5 + hh) * st.pd : -1;
      }
      g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals(); capThanh();
      // mặt nước: chỉ giữ tam giác ướt
      var ds = [], Hh = c.h;
      for (var j = 0; j < ny - 1; j += 1) for (i = 0; i < nx - 1; i += 1) { var a = j * nx + i; if (Hh[a] > 200 && Hh[a + 1] > 200 && Hh[a + nx] > 200 && Hh[a + nx + 1] > 200) ds.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1); }
      gN.setIndex(ds); gN.attributes.position.needsUpdate = true; gN.computeVertexNormals();
      nuoc.visible = st.nuoc; hat.visible = st.hat; datVach();
      if (goi.khiDoi) goi.khiDoi(st, { phut: st.t * MP.t_bl[MP.t_bl.length - 1] / 60 });
    }

    function coGian() { var w = khung.clientWidth, h = khung.clientHeight; if (!w || !h) return; rd.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 600 ? 46 : 34; cam.updateProjectionMatrix(); }
    window.addEventListener('resize', coGian); coGian();
    var thay = true; if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { thay = e[0].isIntersecting; }).observe(khung);
    var chay = false, truoc = performance.now();
    function ve() {
      requestAnimationFrame(ve); var now = performance.now(), dt = Math.min(0.05, (now - truoc) / 1000); truoc = now; if (!thay && !goi.chup) return;
      if (chay) { st.t += dt / 9; if (st.t >= 1) { st.t = 1; chay = false; if (goi.khiDung) goi.khiDung(); } capNhat(); }
      if (st.hat) { var c = D[st.ca], kt = 1.6; for (var p = 0; p < NH; p++) { var x = ph[p * 3], y = ph[p * 3 + 2], i = Math.round((x - MP.x0) / MP.dx), j = Math.round((y - MP.y0) / MP.dx), a = j * nx + i; tuoi[p] -= dt; if (i < 1 || j < 1 || i >= nx - 1 || j >= ny - 1 || tuoi[p] < 0 || c.h[a] < 200) { gieo(p); continue; } ph[p * 3] = x + c.u[a] * 1e-4 * dt * kt; ph[p * 3 + 2] = y + c.v[a] * 1e-4 * dt * kt; ph[p * 3 + 1] = (zc[a] + c.h[a] * 1e-5) * st.pd + 0.004; } gH.attributes.position.needsUpdate = true; }
      dk.update(); rd.render(sc, cam);
    }
    capNhat(); ve();
    return {
      dat: function (o) { for (var k in o) st[k] = o[k]; if (o.ca) for (var p = 0; p < NH; p++) gieo(p); capNhat(); },
      chay: function (b) { if (b && st.t >= 1) st.t = 0; chay = b; }, dangChay: function () { return chay; }, st: st,
      goc: function (ten) { var G = { toan: [[2.5, 0, 0.6], [2.5, 2.9, 4.8]], tren: [[2.65, 0, 0.6], [2.65, 7.4, 0.61]], cua: [[2.4, 0.1, 0.6], [1.0, 1.9, 2.2]], bien: [[3.9, 0.1, 0.6], [6.2, 1.9, 3.2]] }[ten]; dk.target.set(G[0][0], G[0][1], G[0][2]); cam.position.set(G[1][0], G[1][1], G[1][2]); },
      camera: cam, dk: dk, rd: rd
    };
  };
})();
