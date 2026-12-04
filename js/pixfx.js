// ===== Bản 2.8: hiệu ứng pixel art vẽ sẵn từ pixelfx (MIT, xem fx/pixelfx/LICENSE) =====
// Mỗi hiệu ứng là 1 dải hình webp trong fx/pixelfx/, game chỉ lật khung (15 khung/giây), không tính lại từng điểm ảnh.
// fw, fh = cỡ 1 khung; cols = số khung mỗi hàng; ax, ay = điểm neo (đặt vào vị trí x, y khi vẽ).
export const PIX = {
  stun:      { fw: 48,  fh: 32,  n: 30, cols: 30, fps: 15, loop: true,  ax: 24,  ay: 16 },   // sao xoay trên đầu (choáng)
  crit:      { fw: 161, fh: 119, n: 13, cols: 12, fps: 15, loop: false, ax: 74,  ay: 68 },   // chớp sáng chí mạng
  firering:  { fw: 204, fh: 108, n: 56, cols: 10, fps: 15, loop: false, ax: 102, ay: 74 },   // vòng lửa (Huyết Hỏa Hoàn)
  frostnova: { fw: 254, fh: 125, n: 51, cols: 8,  fps: 15, loop: false, ax: 125, ay: 88 },   // băng nổ (lúc bị đóng băng)
  lootbeam:  { fw: 61,  fh: 166, n: 36, cols: 36, fps: 15, loop: true,  ax: 30,  ay: 159 },  // cột sáng đồ Hoàng Kim (bảng thưởng, dùng CSS)
};
const imgs = {};
export function pixImg(k) {
  if (!imgs[k]) { imgs[k] = new Image(); imgs[k].src = `fx/pixelfx/${k}.webp`; }
  return imgs[k];
}
export const pixDur = k => PIX[k].n / PIX[k].fps;
// vẽ khung ở thời điểm t (giây); scale = phóng to (scaleY: phóng to dọc riêng); trả về false nếu chưa tải xong hoặc đã chạy hết
export function pixDraw(c, k, t, x, y, scale = 1, alpha = 1, scaleY = scale) {
  const m = PIX[k], im = pixImg(k);
  if (!im.complete || !im.naturalWidth) return false;
  let i = Math.floor(t * m.fps);
  if (m.loop) i %= m.n; else if (i >= m.n) return false;
  const sx = (i % m.cols) * m.fw, sy = Math.floor(i / m.cols) * m.fh;
  const sm = c.imageSmoothingEnabled, ga = c.globalAlpha;
  c.imageSmoothingEnabled = false; c.globalAlpha = ga * alpha;
  c.drawImage(im, sx, sy, m.fw, m.fh, x - m.ax * scale, y - m.ay * scaleY, m.fw * scale, m.fh * scaleY);
  c.imageSmoothingEnabled = sm; c.globalAlpha = ga;
  return true;
}
