// ===== Bản 2.8: hiệu ứng pixel art vẽ sẵn từ pixelfx (MIT, xem fx/pixelfx/LICENSE) =====
// Mỗi hiệu ứng là 1 dải hình webp trong fx/pixelfx/, game chỉ lật khung (15 khung/giây), không tính lại từng điểm ảnh.
// Bản 2.9: thêm 13 hiệu ứng (khiên, vòng sáng, phù văn, gồng, khói, nổ độc, hút hồn, lóe biến, phi kiếm, hồi máu boss, phân thân, hồi sinh, bụi đập).
// Bản 2.10: thêm 10 hiệu ứng từ pixel-vfx-codex (MIT, xem fx/pixelfx/LICENSE), vẽ ở góc nghiêng 2.5D.
// fw, fh = cỡ 1 khung; cols = số khung mỗi hàng; ax, ay = điểm neo (đặt vào vị trí x, y khi vẽ).
export const PIX = {
  stun:      { fw: 48,  fh: 32,  n: 30, cols: 30, fps: 15, loop: true,  ax: 24,  ay: 16 },   // sao xoay trên đầu (choáng)
  crit:      { fw: 161, fh: 119, n: 13, cols: 12, fps: 15, loop: false, ax: 74,  ay: 68 },   // chớp sáng chí mạng
  firering:  { fw: 204, fh: 108, n: 56, cols: 10, fps: 15, loop: false, ax: 102, ay: 74 },   // vòng lửa (Huyết Hỏa Hoàn)
  frostnova: { fw: 254, fh: 125, n: 51, cols: 8,  fps: 15, loop: false, ax: 125, ay: 88 },   // băng nổ (lúc bị đóng băng)
  lootbeam:  { fw: 61,  fh: 166, n: 36, cols: 36, fps: 15, loop: true,  ax: 30,  ay: 159 },  // cột sáng đồ Hoàng Kim (bảng thưởng, dùng CSS)
  // bản 2.9 (điểm neo = chân hình nộm gốc của pixelfx)
  shield:    { fw: 70,  fh: 72,  n: 36, cols: 29, fps: 15, loop: true,  ax: 35,  ay: 60 },   // khiên cầu vàng (Kim Chung Tráo)
  halo:      { fw: 35,  fh: 37,  n: 30, cols: 30, fps: 15, loop: true,  ax: 16,  ay: 62 },   // vòng sáng trên đầu (Phật Quang Phổ Chiếu)
  rune:      { fw: 112, fh: 85,  n: 60, cols: 18, fps: 15, loop: true,  ax: 56,  ay: 66 },   // vòng phù văn dưới chân (Nhân Kiếm Hợp Nhất, Tọa Vọng Vô Ngã)
  cast:      { fw: 168, fh: 218, n: 54, cols: 12, fps: 15, loop: false, ax: 84,  ay: 192 },  // cột sáng lúc gồng (Lục Mạch Thần Kiếm, Kháng Long Hữu Hối)
  smoke:     { fw: 189, fh: 122, n: 73, cols: 10, fps: 15, loop: false, ax: 121, ay: 105 },  // khói (Mê Hồn Yên)
  spore:     { fw: 100, fh: 105, n: 48, cols: 20, fps: 15, loop: false, ax: 50,  ay: 93 },   // nổ độc (Vạn Độc Phệ Tâm)
  drain:     { fw: 190, fh: 84,  n: 48, cols: 10, fps: 15, loop: true,  ax: 33,  ay: 45 },   // hút hồn (Bắc Minh Thần Công), neo ở đầu tia
  blink:     { fw: 113, fh: 83,  n: 22, cols: 18, fps: 15, loop: false, ax: 54,  ay: 69 },   // lóe biến (Linh Tê Nhất Chỉ, Thê Vân Tung)
  smite:     { fw: 179, fh: 174, n: 39, cols: 11, fps: 15, loop: false, ax: 90,  ay: 146 },  // tia sáng từ trời (Thiên Ngoại Phi Tiên)
  healring:  { fw: 226, fh: 110, n: 43, cols: 9,  fps: 15, loop: false, ax: 113, ay: 81 },   // vòng hồi máu (boss Vận Công Liệu Thương)
  poof:      { fw: 83,  fh: 72,  n: 22, cols: 22, fps: 15, loop: false, ax: 38,  ay: 62 },   // khói (boss Phân Thân)
  revive:    { fw: 159, fh: 158, n: 68, cols: 12, fps: 15, loop: false, ax: 80,  ay: 140 },  // đôi cánh vàng (Cửu Chuyển Hoàn Hồn Đan, Mê Hồn Yên tự cứu)
  slam:      { fw: 235, fh: 169, n: 45, cols: 8,  fps: 15, loop: false, ax: 118, ay: 127 },  // bụi đập đất (Sư Tử Hống, Đả Cẩu Bổng đập)
  // bản 2.10: từ pixel-vfx-codex (MIT), góc nghiêng 2.5D; điểm neo = tâm hiệu ứng trên mặt đất
  thunder:   { fw: 84, fh: 100, n: 24, cols: 24, fps: 15, loop: false, ax: 42, ay: 49 },   // sét đánh xuống (chiêu boss vùng nổ)
  fog:       { fw: 141, fh: 83, n: 61, cols: 14, fps: 15, loop: false, ax: 72, ay: 35 },   // vũng độc xanh (chiêu boss mây độc), giữ khung 6–48
  blackhole: { fw: 98, fh: 91, n: 88, cols: 20, fps: 15, loop: false, ax: 49, ay: 45 },   // hố đen dưới chân boss (chiêu boss hút), giữ khung 5–76
  aegis:     { fw: 145, fh: 105, n: 54, cols: 14, fps: 15, loop: false, ax: 79, ay: 59 },   // cầu xanh (boss Giang Hồ Kim Cang Hộ Thể)
  iceshatter:{ fw: 161, fh: 133, n: 38, cols: 12, fps: 15, loop: false, ax: 84, ay: 66 },   // băng vỡ (lốc xoáy Tuyết Mãn Thương Sơn trúng)
  barrier:   { fw: 186, fh: 103, n: 58, cols: 11, fps: 15, loop: false, ax: 88, ay: 35 },   // mái vòm tím (Tọa Vọng Vô Ngã), giữ khung 5–49
  goldaura:  { fw: 117, fh: 107, n: 69, cols: 17, fps: 15, loop: false, ax: 48, ay: 47 },   // lồng sáng vàng (Phật Quang Phổ Chiếu), giữ khung 22–65
  healfield: { fw: 114, fh: 102, n: 58, cols: 17, fps: 15, loop: false, ax: 57, ay: 51 },   // vòng hồi máu (uống thuốc hồi máu)
  bloom:     { fw: 74, fh: 81, n: 35, cols: 27, fps: 15, loop: false, ax: 38, ay: 45 },   // hoa sen hồng (Giải Độc Hoàn)
  burnground:{ fw: 126, fh: 108, n: 59, cols: 16, fps: 15, loop: false, ax: 63, ay: 54 },   // đất cháy (vệt lửa Hồ Gia Đao Pháp)
};
const imgs = {};
export function pixImg(k) {
  if (!imgs[k]) { imgs[k] = new Image(); imgs[k].src = `fx/pixelfx/${k}.webp`; }
  return imgs[k];
}
export const pixDur = k => PIX[k].n / PIX[k].fps;
// vẽ khung ở thời điểm t (giây); scale = phóng to; o: sy (phóng to dọc riêng), alpha, rot (xoay quanh điểm neo, radian), hold [đầu, cuối] (lặp đoạn khung)
// trả về false nếu chưa tải xong hoặc đã chạy hết
export function pixDraw(c, k, t, x, y, scale = 1, o = {}) {
  const m = PIX[k], im = pixImg(k);
  if (!im.complete || !im.naturalWidth) return false;
  let i = Math.floor(t * m.fps);
  if (o.hold && i >= o.hold[0]) i = o.hold[0] + (i - o.hold[0]) % (o.hold[1] - o.hold[0]);   // bản 2.10: lặp đoạn giữa suốt lúc trạng thái còn
  if (m.loop) i %= m.n; else if (i >= m.n) return false;
  const sx = (i % m.cols) * m.fw, sy = Math.floor(i / m.cols) * m.fh, scaleY = o.sy || scale;
  const sm = c.imageSmoothingEnabled, ga = c.globalAlpha;
  c.imageSmoothingEnabled = false; c.globalAlpha = ga * (o.alpha ?? 1);
  if (o.rot) {
    c.save(); c.translate(x, y); c.rotate(o.rot);
    c.drawImage(im, sx, sy, m.fw, m.fh, -m.ax * scale, -m.ay * scaleY, m.fw * scale, m.fh * scaleY);
    c.restore();
  } else c.drawImage(im, sx, sy, m.fw, m.fh, x - m.ax * scale, y - m.ay * scaleY, m.fw * scale, m.fh * scaleY);
  c.imageSmoothingEnabled = sm; c.globalAlpha = ga;
  return true;
}

// bản 2.9: hiệu ứng theo skill. BUFF_FX vẽ suốt lúc buff Q còn (theo id skill); CAST_FX nổ 1 lần lúc tung chiêu (theo cơ chế)
export const BUFF_FX = { sk_fov34a: "shield", sk_021egq: "rune", sk_p0gh43: "barrier" };   // Kim Chung Tráo; Nhân Kiếm Hợp Nhất; Tọa Vọng Vô Ngã (bản 2.10: mái vòm)
export const HOLD = { barrier: [5, 49], goldaura: [22, 65], blackhole: [5, 76], fog: [6, 48] };          // bản 2.10: đoạn khung lặp khi trạng thái còn
export const DRAIN_ID = "sk_1v9pie";                                                  // Bắc Minh Thần Công: tia hút hồn lúc tung chiêu
export const CAST_FX = { smoke_veil: "smoke", poison_burst: "spore", beam: "cast", charge_wave: "cast", cone: "slam", staff_combo: "slam", gh_linhte: "blink", orbit: "blink", invuln: "goldaura" };

