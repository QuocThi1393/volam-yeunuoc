# Võ Lâm Yêu Nước — Hướng dẫn cài đặt (bản 2.5)

## 1. Đưa game lên GitHub Pages
1. Tạo repo mới, ví dụ `volam-yeunuoc`.
2. Upload toàn bộ, giữ nguyên thư mục:
   - `index.html`
   - `gamedata.json` (để **cạnh** `index.html`; game đọc mọi chỉ số, hình, icon từ file này)
   - `editor.html` (trang soạn dữ liệu)
   - `css/style.css`
   - `js/` (8 file: config, data, logic, icons, store, net, battle, main)
   - `firestore.rules` và `database.rules.json` (không bắt buộc upload, chỉ để copy nội dung)
3. Vào Settings → Pages → Branch: `main` → Save.
4. Mở `https://quocthi1393.github.io/volam-yeunuoc/`.

Lúc này game đang chạy **chế độ thử**: đăng nhập tên gì cũng được, dữ liệu lưu trên trình duyệt. Chơi thử trước cũng được.

### Sửa dữ liệu game
1. Mở `editor.html` → **Mở file gamedata.json** → sửa (dán icon bằng Ctrl+V).
2. Bấm **Xuất gamedata.json** → upload đè file `gamedata.json` trên GitHub. Không cần sửa code.
3. Thiếu hình ở đâu thì game tự vẽ ô thay thế.
4. Hình đạn của skill (mục Kỹ năng): dán vào ô **Hình 1**, **Hình 2**, **Khung 1–4**. Editor tự cắt sát hình và thu về tối đa 64px. Mũi hình chưa chỉ đúng hướng bay thì sửa ô **Góc xoay** (hình mũi chỉ lên trên: 90; chỉ chéo lên phải: 45). Hình nét đen thì chọn **Tô đậm theo màu hệ** cho dễ thấy trên nền tối.

### Nhân vật bản 1
Bản 2.0 đổi cấu trúc nhân vật, nên nhân vật tạo ở bản 1 phải **tạo lại**. Game tự báo khi gặp nhân vật cũ.

## 2. Tạo Firebase (miễn phí, gói Spark)
Menu bên trái của Firebase Console (bản mới): **Authentication** nằm trong nhóm **Security**; **Firestore** và **Realtime Database** nằm trong nhóm **Databases & Storage**.

1. Vào https://console.firebase.google.com → **Create a project** (hoặc Add project) → đặt tên (ví dụ `volam-yeunuoc`), tắt Google Analytics cũng được.
2. **Security → Authentication** → Get started → tab *Sign-in method* → bật **Email/Password** (chỉ bật dòng đầu) → Save.
3. **Authentication → Settings → User actions**: nếu project của anh có mục này, bỏ chọn **Enable create (sign-up)** để người lạ không tự tạo được tài khoản.
4. **Databases & Storage → Firestore** → Create database → nếu hỏi phiên bản thì chọn **Standard** → vùng `asia-southeast1` (Singapore) → **Production mode** → Create.
5. Firestore → tab **Rules** → xóa hết, dán nội dung file `firestore.rules` → **Publish**. Bản 2.1 có thêm luật cho **Chợ** (`market`, `payouts`); bản 2.3 thêm luật **3 nhân vật** và **tên nhân vật** (`names`). Mỗi lần nâng bản có đổi file này thì nhớ dán lại.
6. **Project settings** (bánh răng) → *Your apps* → bấm biểu tượng **</>** (Web) → đặt tên → Register. Firebase hiện đoạn `firebaseConfig = {...}`.
7. Mở `js/config.js`, thay các dòng `DIEN_VAO_DAY` bằng giá trị trong đoạn đó, rồi upload lại file này lên GitHub. Dòng `databaseURL` xem mục 7 (chơi chung).
8. **Authentication → Settings → Authorized domains** → Add domain → `quocthi1393.github.io`.

## 3. Tạo tài khoản người chơi
- Authentication → Users → **Add user**
  - Email: `tendangnhap@vlyn.game` (ví dụ `qthi@vlyn.game`). Domain này không cần tồn tại thật.
  - Mật khẩu: từ 6 ký tự.
- Người chơi đăng nhập bằng **tên đăng nhập** (`qthi`), không cần gõ `@vlyn.game`.
- Người chơi tự đổi mật khẩu trong game ở tab **Tùy chỉnh** → **Đổi mật khẩu**.
- Màn đăng nhập có ô **Ghi nhớ đăng nhập**: bỏ tick thì tắt trình duyệt là phải đăng nhập lại (dùng khi đăng nhập trên máy người khác).

## 4. Admin
- `js/config.js` → `ADMIN_USERNAMES = ["qthi"]`
- `firestore.rules` → `['qthi@vlyn.game']`
- Hai chỗ phải khớp nhau. Muốn thêm admin thì thêm vào cả hai chỗ, sau đó Publish lại rules.

## 5. Điều khiển khi đánh boss
Có 2 kiểu, đổi ở tab **Tùy chỉnh**, hoặc trong trận bấm Esc rồi C.

| Việc | Kiểu A (WASD) | Kiểu B (chuột để đi) |
|---|---|---|
| Di chuyển | WASD | Bấm chuột trái để đi tới điểm đó, giữ để đi theo chuột |
| Chiêu chính | Tự đánh (bản 2.4). Võ Đang Quyền có Thê Vân Tung: bấm chuột trái để lướt | Tự đánh. Võ Đang Quyền có Thê Vân Tung: bấm Q để lướt |
| Chiêu phụ | Chuột phải | W |
| Buff / debuff | Q | E |
| Để dành | — | R (chiêu sau này) |
| Khinh công (tốn thể lực) | Space | Space (lướt về phía chuột) |
| Thuốc | 1 / 2 / 3 | 1 / 2 / 3 |
| Tạm dừng | Esc (F bỏ chạy, C đổi điều khiển, G đồ họa, P hiện FPS) | như kiểu A |

- Sân đánh rộng hơn màn hình, camera chạy theo nhân vật. Boss ra ngoài khung thì có mũi tên chỉ hướng.
- Máy yếu: tab Tùy chỉnh → Đồ họa **Thấp** (bỏ hình nền và hiệu ứng phụ), bật **Hiện FPS** để xem số khung hình mỗi giây.
- Vạn Kiếm Quy Tông: bấm chiêu phụ lần nữa để gọi kiếm về sớm.
- **Khinh công** (bản 2.3): thanh thể lực màu vàng nhạt dưới thanh nội lực, tối đa 100, hồi 3/giây, mỗi lần tốn 20, hồi chiêu 1,2 giây, bất tử 0,28 giây. Thiếu thể lực thì ô Khinh công hiện "Thiếu thể lực".
- **Boss map và boss Hoàng Kim** (bản 2.3): sát thương ×2, đạn bay nhanh ×2, ra chiêu dày hơn (giãn cách ×0,8). Dưới 50% máu boss **nổi giận**: vòng đỏ quanh boss, chữ "NỔI GIẬN!", ra chiêu dồn dập (×0,5) và thêm 2 chiêu. Mộc nhân ở phòng Tổ đội không đổi.

- Cầm sai vũ khí thì chiêu hiện chữ đỏ "Cần …" và không dùng được.
- Vé boss Hoàng Kim bị trừ ngay khi vào trận, kể cả khi thua hoặc bỏ chạy.
- Có Cửu Chuyển Hoàn Hồn Đan trong túi thì chết lần đầu sẽ tự hồi sinh.

Chấm đỏ giữa người là điểm trúng đạn.

## 6. Chợ
- Rao bán: Túi đồ → bấm món muốn bán → **Rao bán ở Chợ** → đặt giá. Mỗi **nhân vật** tối đa 10 món, không thu thuế, không giới hạn thời gian. Vàng bán được về đúng nhân vật đã rao.
- Mỗi món hiện luôn chỉ số chính, dòng phụ và so sánh với đồ đang mặc (xanh tăng, đỏ giảm). Lọc theo ô trang bị ở hàng nút trên cùng.
- Món đang rao rời khỏi túi. Rút về ở tab Chợ khi túi còn chỗ. Đồ đã khóa phải mở khóa mới rao được.
- Người bán đang offline vẫn nhận vàng ở lần vào game sau.
- Chế độ thử: chỉ thấy hàng giữa các tài khoản trên cùng một trình duyệt. Muốn bạn bè thấy hàng của nhau thì phải bật Firebase thật (mục 2).

## 7. Chơi chung: tab Tổ đội (bản 2.2)
Tab **Tổ đội** cho thấy ai đang online (treo máy, đánh boss hay trong phòng) và có **phòng thử** tối đa 5 người: thấy nhau đi lại, ra chiêu, cùng đánh 1 mộc nhân có máu chung. Chiêu của người khác chỉ để nhìn, không trúng mình. Rời phòng: Esc → F. Ẩn tab quá 1 phút thì tự rời phòng.

### Bật Realtime Database (làm 1 lần, sau mục 2)
1. Firebase Console → **Databases & Storage → Realtime Database** → **Create Database**.
2. Vùng: **Singapore (asia-southeast1)** cho ping thấp → chọn **Start in locked mode** → Enable.
3. Tab **Rules** → xóa hết, dán nội dung file `database.rules.json` → **Publish**.
4. Tab **Data**: dòng trên cùng là địa chỉ dạng `https://ten-du-an-default-rtdb.asia-southeast1.firebasedatabase.app`. Copy địa chỉ đó dán vào dòng `databaseURL` trong `js/config.js`, upload lại `config.js`.
   (Nếu anh tạo Realtime Database **trước** bước 6 của mục 2 thì đoạn `firebaseConfig` đã có sẵn dòng `databaseURL`.)
5. Chưa làm bước này thì tab Tổ đội báo "Chưa bật phần chơi chung"; treo máy, lưu nhân vật, Chợ vẫn chạy bình thường.

### Chi phí (gói miễn phí Spark, không cần thẻ)
- Không gắn thẻ nên không bao giờ bị trừ tiền. Dùng lố thì tính năng đó tạm ngưng.
- Đo thử 5 người vừa chạy vừa đánh liên tục: khoảng 60 MB mỗi giờ cho cả phòng. Firebase tính thêm phần đóng gói nên thực tế có thể 100–150 MB/giờ. Gói miễn phí cho 10 GB/tháng, tức khoảng 70–100 giờ chơi chung mỗi tháng. Lố thì chỉ phòng chơi chung bị khóa tới tháng sau.
- Xem số thật: Realtime Database → tab **Usage**. Trong phòng, góc dưới bên phải màn hình có số nhỏ: độ trễ (ms) và dữ liệu đã nhận (MB).
- Game tự lưu nhân vật 5 phút 1 lần (thao tác quan trọng như mặc đồ, nâng skill, đánh boss xong vẫn lưu ngay). Tắt web khi treo máy thì không tốn lượt lưu nào.
- Lưu lên Firebase bị lỗi (mất mạng, hết hạn mức ngày) thì game lưu tạm trong máy, lần sau tự đẩy lên.

### Thử nhiều người trên 1 máy (chế độ thử)
- Chưa có Firebase cũng thử được: mở 2–5 tab cùng địa chỉ game, mỗi tab đăng nhập 1 tên khác nhau (mỗi tab nhớ tài khoản riêng). Tab mới mở sẽ tự vào tài khoản vừa dùng: bấm **Đăng xuất** rồi đăng nhập tên khác.
- Vào tab Tổ đội ở tab thứ nhất → **+ Tạo phòng**; các tab khác bấm **Vào**.

### Chuyển nhân vật chơi thử lên Firebase
Lần đầu đăng nhập Firebase mà tài khoản chưa có nhân vật, màn tạo nhân vật có nút chuyển nhân vật chơi ở chế độ thử (còn trên trình duyệt đó) lên tài khoản.

## 8. Kỹ năng: 3 tầng sau cấp tối đa
- Mỗi skill sau cấp 10 còn 3 tầng (cấp 11–13). Mỗi tầng tốn 2 điểm skill và gấp đôi ngọc. Một đường max hết tốn 80 điểm, nhân vật cấp 99 có khoảng 100 điểm nên phải chọn.
- Số tầng, số điểm, hệ số ngọc sửa trong editor → Cài đặt chung.
- Tab kỹ năng: 2 tab đường (tên phái + vũ khí, sửa được trong editor → Môn phái → "Tên tab kỹ năng"), tab Bí kíp và Bí kíp giang hồ.

## 9. Bản 2.3: 3 nhân vật, treo máy mới, vật phẩm mới
### Nhân vật
- Mỗi tài khoản có **3 ô nhân vật**. Đăng nhập xong luôn vào màn **Chọn nhân vật** (hình đại diện là hình môn phái).
- Nhân vật đang có từ bản 2.2 nằm ở ô 1, không phải làm gì.
- Tên nhân vật không được trùng trong toàn game (không phân biệt hoa thường).
- **Xóa nhân vật**: Firebase phải nhập mật khẩu tài khoản; chế độ thử thì gõ lại đúng tên nhân vật. Xóa là mất luôn hàng đang rao trên Chợ và vàng bán hàng chưa nhận của nhân vật đó; tên được nhả ra cho người khác dùng.
- Cả 3 nhân vật cùng tính treo máy khi vắng mặt (tối đa 24 giờ mỗi nhân vật).
- Tab **Tùy chỉnh** gom: Chọn nhân vật, Điều khiển & đồ họa, Đổi mật khẩu, Đăng xuất.

### Treo máy
- Mỗi map có 3 hệ số riêng: **Máu quái (%)**, **Sát thương quái (%)**, **Kinh nghiệm quái (%)** (editor → Bãi luyện). Đồ Hiếm đúng cấp hạ 1 con khoảng 3–4 lượt, mất khoảng 18–25% máu mỗi con; đồ yếu sẽ chết nhiều (chết nghỉ 8 giây).
- Map cao cho kinh nghiệm nhiều hơn hẳn: lên map cao train chết lên chết xuống vẫn lên cấp nhanh hơn ở map thấp.
- Quái cao hơn mình mỗi cấp thêm 5% kinh nghiệm, tối đa +150% (editor → Cài đặt chung).
- Treo offline tính cùng công thức với online (đã tính cả số lần chết).
- Vàng: 70% quái có rơi vàng, mỗi lần rơi bằng 50% công thức gốc.
- Thời gian treo ước tính với đồ Hiếm đúng cấp: cấp 30 → 40 khoảng 3 giờ, cấp 1 → 89 khoảng 36 giờ.

### Trang bị
- Không mặc được đồ cao hơn cấp nhân vật (editor → Cài đặt chung → "Mặc đồ cao hơn cấp mình tối đa" = 0).
- Boss map có 1% rơi đồ Hoàng Kim (theo trọng số Hoàng Kim ở cột boss trong editor → Độ hiếm & tỉ lệ rơi).

### Vật phẩm mới
- **Lễ bao tân thủ**: nhân vật mới (và mỗi nhân vật cũ 1 lần) có trong túi Vật phẩm. Bấm **Mở lễ bao**: nhận 10 Ngộ Đạo Ngọc, 10 Kim Sang Dược, 10 Ngưng Thần Tán và chọn 1 vũ khí Huyền thoại cấp 10 theo 1 trong 2 đường của phái (dòng phụ ngẫu nhiên).
- **Thiên Sơn Tuyết Liên (Hạ / Trung / Thượng)**: dùng lên ngay 1 cấp, giữ % kinh nghiệm, thêm 1 điểm skill. Hạ dùng khi dưới cấp 50, Trung dưới 70, Thượng dưới 100. Mỗi loại tối đa 3 bông mỗi nhân vật.
  - Boss map rơi 5% (boss dưới cấp 50 rơi Hạ, 50–69 Trung, từ 70 Thượng). Boss Hoàng Kim 28% rơi kèm theo bậc boss.
  - Không bán cho cửa hàng, rao bán ở Chợ được.
- Các con số trên đều sửa được trong editor (Cài đặt chung và Vật phẩm & cửa hàng).

## 10. Bản 2.4: tự đánh, Võ Đang Quyền mới, nội lực theo cấp
### Đánh boss
- **Chiêu chính (chuột trái) tự đánh cho mọi phái**, không cần giữ chuột hay giữ Q, và không tốn nội lực. Vẫn ngắm theo con trỏ chuột.
- **Chiêu phụ và Q tốn nội lực = nội lực gốc của skill + cấp nhân vật × hệ số của phái** (editor → Môn phái → "Nội lực chiêu phụ, Q: cộng thêm mỗi cấp nhân vật"). Hệ số hiện tại: Thiếu Lâm 0,45 · Đường Môn 1,6 · Võ Đang 6,3 · Đoàn Thị 2,8 · Cái Bang 1,6. Mỗi lần tung tốn khoảng 15–40% thanh nội lực, xả liên tục đúng hồi chiêu thì tốn xấp xỉ lượng nội lực hồi được, nên phải canh. Skill gốc 0 (như Tọa Vọng Vô Ngã) cũng tốn phần theo cấp.
- Bắc Minh Thần Công: nội lực gốc 300 → 109 (trước đây cấp thấp không tung nổi).

### Võ Đang Quyền
- **Võ Đang Trường Quyền:** tay quyền tự xoay quanh người. Cấp 1 có 1 tay; cấp 4, 8, 12 mỗi mốc thêm 1 tay (tối đa 4 tay). Mỗi tay trúng gây choáng 0,3 giây.
- **Thê Vân Tung:** bấm chuột trái (kiểu B: bấm Q) thì lướt tới kẻ địch gần con trỏ nhất nếu nó ở ngoài vòng tay quyền; hồi 3 giây, choáng 0,5 giây. Chưa học thì bấm chuột trái không làm gì. Ô chiêu chính trong trận hiện "Chuột trái: lướt" và số giây hồi.
- **Thiên Địa Vô Cực:** vòng thái cực bay, nảy tường, xóa đạn trên đường bay (tối đa 3,5 giây). Trúng kẻ địch: gây sát thương 1 lần, vòng dừng tại chỗ và to gấp đôi trong 3–4 giây (ô Thời gian). Kẻ địch chạm vòng bị choáng 0,3 giây, nghỉ 0,5 giây rồi choáng tiếp (bỏ qua miễn choáng). Vòng lớn không xóa đạn. Hồi chiêu tính từ lúc vòng biến mất. Mê Tung Nhuyễn Ảnh tăng sát thương suốt lúc vòng còn trên sân.

### Rơi đồ
- **Đồ Hoàng Kim không bao giờ bị tự bán**: túi đầy vẫn cho vào (túi có thể vượt 50 ô, ví dụ 52/50). Lúc đó phải bán bớt mới nhặt tiếp đồ thường.
- **Boss map:** mỗi trận 2% rơi thêm 1 món Hoàng Kim (editor → Cài đặt chung → "% boss map rơi thêm 1 món Hoàng Kim (mỗi trận)"). Trọng số Hoàng Kim ở cột boss trong Độ hiếm không còn dùng.
- **Túi đồ → "Không nhặt đồ xanh khi treo máy":** bật lên thì đồ Hiếm (xanh) rơi lúc treo máy và lúc tắt web tự bán lấy vàng, không vào túi. Rơi từ boss vẫn nhặt bình thường.
- **Vàng treo máy:** ô "Vàng mỗi con quái" 50 → 75, tổng vàng mỗi giờ khoảng 35% so với bản trước 2.3.
- Viền đồ Hoàng Kim: vệt sáng chạy vòng trên đường viền, không bị hình món đồ che (sửa sau bản 2.3).

## 11. Bản 2.5: mở Cái Bang và Đường Môn
Đủ 5 phái chơi được. Trong trận, con trỏ chuột là **dao găm** (mọi phái); ngoài trận vẫn là con trỏ thường.

### Hiệu ứng mới
- **Thiêu đốt** (Cái Bang Chưởng): mỗi lần trúng thêm 1 đốm, tối đa 3 đốm. Mỗi đốm đốt 1,2% máu tối đa mỗi giây (có trừ phòng thủ). 3 giây không thêm đốm thì mất hết.
- **Xuất huyết** (tên mới của Bỏng, Cái Bang Côn): tối đa 3 tầng, mỗi tầng làm mục tiêu gây ít hơn 10% sát thương, vẫn mất máu mỗi giây như Bỏng cũ. 3 giây không thêm tầng thì mất hết. Dòng đồ "Gây Bỏng" đổi tên **"Gây Xuất huyết"**. Không có dòng kháng Xuất huyết riêng: dòng giảm sát thương đốt cũ dùng để kháng Xuất huyết.
- **Trúng độc** (Đường Môn): tối đa 5 tầng. Mỗi tầng rút **20 + 0,5 × cấp người trúng độc** máu mỗi giây, bỏ qua phòng thủ; boss (boss map, boss Hoàng Kim, mộc nhân) ×10. Đang trúng độc thì **mọi nguồn hồi máu chỉ còn 50%** (hút máu, bình, hồi của chiêu). 3 giây không thêm tầng thì mất hết. Giải Độc Hoàn giải được. Boss gây độc cho người chơi cũng tính theo công thức này. Dòng đồ "Sát thương Độc" vẫn thêm tầng mỗi đòn, mỗi tầng rút thêm (giá trị dòng ÷ 10) mỗi giây.
- Biểu tượng trạng thái (Thiêu đốt, Xuất huyết, Trúng độc, Đóng băng) hiện **dưới chân** boss, quái và người chơi kèm số tầng. Đổi hình ở editor → Hiệu ứng → Biểu tượng trạng thái.
- Số máu mất mỗi giây do độc / lửa hiện 1 lần mỗi giây cạnh mục tiêu (xanh lá: độc, cam: Thiêu đốt, đỏ: Xuất huyết).
- Hệ số độc (0,5 × cấp, boss ×10, hồi máu −50%) sửa ở editor → Cài đặt chung.

### Cái Bang · Chưởng (cầm Quyền)
- **Hàng Long Chưởng** (tự đánh): rồng chưởng bay thẳng, xuyên qua mọi địch, mỗi lần trúng thêm 1 đốm Thiêu đốt.
- **Kháng Long Hữu Hối** (chuột phải): gồng 0,5 giây đứng yên (không hủy được, không dùng được khinh công) rồi phóng rồng lớn xuyên thẳng, thêm 1 đốm. Boss dưới 30% máu nhận thêm 40%.
- **Phi Long Tại Thiên**: +5% sát thương, +3% tốc đánh mỗi cấp; sát thương chí mạng 12% ở cấp 1, +4,2% mỗi cấp.
- **Kiến Long Tại Điền**: mỗi 1% máu đã mất, Kháng Long +2% sát thương, +0,4% chí mạng; lửa cộng dồn theo cấp (cấp 1 +20 … cấp 13 tổng 572, từ cấp 14 +70 mỗi cấp); −3% nội lực mỗi cấp.
- **Túy Quyền** (Q, cần Quyền): người nhòe đi. Chưởng trúng mục tiêu, bay qua rồi quay đầu về mục tiêu đầu tiên nổ lần 2 (100% sát thương, thêm 1 đốm); mỗi chưởng quay đầu 1 lần. Hút máu và hút nội lực 10% (+1,5% mỗi cấp). Hồi chiêu 14 giây.

### Cái Bang · Côn (cầm Bổng)
- **Đả Cẩu Bổng Pháp** (tự đánh): quét tam giác trước mặt (xóa đạn), 0,22 giây sau đập thẳng dài gấp đôi tầm quét; đòn đập gây 1 tầng Xuất huyết.
- **Thiên Hạ Vô Cẩu** (chuột phải): vòng lửa đi theo người; mỗi giây gây sát thương cộng 1% máu tối đa của địch. Mỗi tầng Xuất huyết trên địch lúc tung chiêu thêm 0,5 giây. Hồi chiêu 14 giây.
- **Triền Tự Quyết**: +3% tốc đánh, +3% tầm, +1,5% chí mạng mỗi cấp; góc quét 35° → 150° (cấp 10).
- **Thiêu Tự Quyết**: lúc vòng lửa còn, hồi 3% → 9% máu tối đa mỗi giây và giảm 10% → 40% thời gian hiệu ứng xấu.
- **Đả Cẩu Trận** (Q): ném trận xuống kẻ địch gần con trỏ nhất. Mỗi tầng Xuất huyết trên địch trong trận: nhận thêm 7% sát thương, −10% tốc đánh và tốc chạy. Không có Xuất huyết thì trận không có tác dụng. Hồi chiêu 16 giây.

### Đường Môn · Độc Đao (cầm Đao)
- **Đường Môn Đao Pháp** (tự đánh): đường đao bay khoảng 300, chạm kẻ địch đầu tiên là mất; 50% thêm 1 tầng độc; tốc đánh +3% mỗi cấp.
- **Thiên La Địa Võng** (chuột phải): đặt hoa sen ngay tại con trỏ. Hoa nở 1,5 giây rồi nổ và bắn 5 tia đạn (mỗi tia 20% sát thương nổ). Nổ và đạn đều thêm tầng độc. Tích 2 / 3 / 4 bông (cấp 1–6 / 7–12 / 13), mỗi bông hồi lại sau 3 giây; ô chiêu hiện "Hoa sen 2/3 · 1,8s".
- **Hạc Đỉnh Hồng**: +2% gây độc, +4% sát thương, +3% chí mạng mỗi cấp cho Đao Pháp.
- **Đoạn Trường Tán**: vùng nổ +5% mỗi cấp; dính nổ chậm 20% → 80% trong 2 giây.
- **Vạn Độc Phệ Tâm** (Q): kẻ địch quanh mình (bán kính bằng tầm Đao Pháp) đủ 5 tầng độc bị choáng 3 giây (xuyên miễn khống chế) và mất tầng độc. Bản thân giải hết hiệu ứng xấu, +20% → 150% sát thương và 20% → 60% hút máu trong 3 giây. Không ai đủ 5 tầng thì buff còn 50%. Hồi chiêu 13 giây.

### Đường Môn · Phi Đao (cầm Phi Đao)
- **Xuyên Tâm Tiễn** (tự đánh, tên cũ Đoạt Mệnh Phi Đao): gồng 0,3 giây **đứng yên** rồi bắn; mũi tên xuyên qua mọi địch, mỗi lần trúng thêm 1 tầng độc; nhiều mũi bay song song. Sát thương chí mạng +5% mỗi cấp. Khinh công hủy lúc gồng.
- **Lệ Bất Hư Phát**: mũi tên tự dí kẻ địch gần con trỏ; 1 / 2 / 3 / 4 mũi ở cấp 1 / 4 / 8 / 13.
- **Bạo Vũ Lê Hoa Châm** (chuột phải): ném vòng tới chỗ con trỏ, vòng quay 2,5 giây bắn kim độc ra khắp nơi; chạm vòng mỗi 0,5 giây nhận sát thương bằng 1 kim. Hồi chiêu 5 giây.
- **Mãn Thiên Hoa Vũ**: kim trúng làm chậm 20% trong 1,5 giây; vòng to hơn 6% mỗi cấp; vòng quay xong rơi xuống đất 3 giây, đi qua nhặt được thì hồi chiêu −1 giây.
- **Mê Hồn Yên** (Q): mờ người 4 giây, không nhận sát thương (đạn bay xuyên qua), +50% → 200% sát thương. Hồi chiêu 17 giây (−0,5 giây mỗi cấp). **Tự cứu 1 lần mỗi trận**: đã học skill là có, nhận đòn chết thì giữ 1 máu trong 3 giây (vẫn hồi máu được); hết 3 giây vẫn bị đánh thì chết, Cửu Chuyển Hoàn Hồn Đan cứu tiếp như thường. Thanh trạng thái hiện "Tự cứu: còn / hết".

### Editor
- Kỹ năng: ô mới **Sát thương đòn 2** (Đả Cẩu Bổng Pháp), **% máu tối đa của địch mỗi giây** (Thiên Hạ Vô Cẩu), **Tốc đánh + % mỗi cấp**, **Sát thương chí mạng + % mỗi cấp**; Tăng cường mỗi cấp có thêm ô **Gốc**.
- Hiệu ứng: thêm **Thiêu đốt**, đổi Bỏng → **Xuất huyết**, ô **Biểu tượng trạng thái**.
- Danh sách chỉ số: thêm **Tăng sát thương** (dùng cho buff Vạn Độc Phệ Tâm, Mê Hồn Yên).
- Cài đặt chung: 3 ô hệ số Trúng độc.
- Cơ chế skill: thêm các cơ chế mới của 2 phái (đã có code).


## 12. Bản 2.6: đồ Hoàng Kim mới, boss và skill Võ Lâm Giang Hồ

### Túi đồ
- Thêm nút **Bán hết cam** (đồ Huyền thoại) cạnh Bán hết tím. Có hộp hỏi lại; đồ đã khóa và đồ Hoàng Kim luôn được giữ.

### Đồ Hoàng Kim
- **Chỉ số chính** bằng đồ Huyền thoại cùng cấp, cùng ô (vũ khí: cùng loại vũ khí).
- **5 dòng phụ ngẫu nhiên** như đồ Huyền thoại.
- **Dòng Hoàng Kim cố định**: các dòng riêng cũ của từng món, nằm thêm ngoài 5 dòng random. Dòng cộng cấp skill môn phái giữ nguyên. Đặc tính riêng vẫn để bản sau.
- Phượng Sí Tử Kim Quan: +1 tất cả kỹ năng đổi thành Giảm thời gian choáng 30%. Thánh Hỏa Lệnh: +1 tất cả kỹ năng đổi thành giảm hồi chiêu (Giảm hồi chiêu 10% → 25%).
- Đồ Hoàng Kim người chơi đang có: vào game sẽ tự random 5 dòng phụ 1 lần. Chỉ số chính về bằng Huyền thoại cùng cấp.
- Dòng **+1 tất cả kỹ năng** trên đồ Huyền thoại và Hoàng Kim chỉ còn khoảng **1%** mỗi món (Cài đặt chung). Đồ đang có giữ nguyên.

### Boss Hoàng Kim
- Hạ: cấp 30 → **50**, mở ở Tương Dương. Trung: cấp 60 → **70**, mở ở Thiết Chưởng Phong. Máu, công, phòng tăng theo tỉ lệ boss map cùng cấp. Thượng giữ nguyên. Đồ rơi như cũ.
- Bí kíp Thượng trước đây chỉ rơi Hạ cấp (lỗi): nay rơi đủ tới Cao cấp.

### Bí kíp môn phái
- Cần cấp nhân vật để đọc: Hạ cấp 40, Trung cấp 60, Cao cấp 70 (Cài đặt chung).

### Boss Võ Lâm Giang Hồ (tab Treo máy → mục Võ Lâm Giang Hồ)
- 8 boss cấp 100, cần cấp 90 và 1 tờ **Chiến Thư Giang Hồ** (Cửa hàng, 120.000 vàng).
- Mỗi boss 1 kiểu máu, công, phòng; ra chiêu và đạn nhanh hơn boss Hoàng Kim 90 khoảng 30% (Tây Môn nhanh hơn nữa, Dương Quá chậm hơn).
- Mỗi boss 1 **chiêu riêng** và 2 trong 5 **chiêu boss mới**:
  - Huyết Hỏa Hoàn: vòng lửa máu dưới chân 4 giây, đứng trong mất máu và bị Xuất huyết.
  - Kim Cang Hộ Thể: 3,5 giây phản 30% sát thương, mỗi đòn tối đa 4% máu tối đa của mình.
  - Vận Công Liệu Thương: đứng vận công 2 giây hồi 5% máu tối đa; choáng hoặc đóng băng được thì đứt.
  - Lăng Ba Vi Bộ: 4 giây né 50% đòn của người chơi.
  - Phân Thân: phân thân ½ máu hiện tại, sát thương ÷ 1,5, tồn tại 20 giây hoặc tới khi bị hạ.
- Dưới 50% máu nổi giận: ra chiêu nhanh thêm 20%, chiêu riêng mạnh lên (nhiều đạn hơn, to hơn).
- Rơi đồ, mỗi dòng quay riêng: đồ Hoàng Kim cấp 90 **20%**, vũ khí của boss **15%** (lúc open beta hạ về 5% trong editor), sách skill giang hồ **30%**, bí kíp môn phái 15%. EXP, vàng = boss Hoàng Kim 90 × 1,3.

### Vũ khí boss Giang Hồ (cấp 90 đeo được)
- Chỉ số chính bằng Huyền thoại cấp 99 cùng loại, 5 dòng phụ ngẫu nhiên, thêm **+1–2 tất cả kỹ năng** và **+1–3 cấp skill giang hồ** của boss đó. Dòng +1 random 1% vẫn có thể ra, nên tối đa +3 tất cả kỹ năng.

### Bí kíp giang hồ (tab Kỹ năng)
- Sách rơi từ boss tương ứng. Đọc sách là học cấp 1. Nâng cấp tốn điểm skill và ngọc như skill môn phái; lên cấp 11, 12, 13 mỗi cấp tốn thêm 1 cuốn sách. Đồ cộng cấp đẩy tới 20. Reset skill: skill giang hồ về cấp 1, trả lại sách đã dùng cho cấp 11–13.
- **Ô Chính** thay chuột trái, **ô Phụ** thay chuột phải (kéo thả hoặc bấm Gắn). Cầm sai vũ khí thì tự dùng lại chiêu môn phái. Bị động môn phái chỉ tăng đúng chiêu môn phái có tên trong mô tả, không tăng cho skill giang hồ (bản 2.7).
- **Bị động** học xong là chạy, không cần gắn.
- 8 skill:
  - Nhất Kiếm Tây Lai (Chính, cần Kiếm): đòn 1–4 kiếm băng nhỏ xuyên địch, có tỉ lệ đóng băng 0,5 giây; đòn 5 vầng băng nguyệt 300%, chắc chắn đóng băng 1 giây.
  - Thiên Ngoại Phi Tiên (Bị động, skill cần Kiếm): mỗi chiêu Kiếm 10% → 29,5% (cấp 13) gọi phi kiếm từ trời, sát thương vùng + 1 tầng Thiêu đốt; cách nhau ít nhất 0,5 giây.
  - Thiên Nhai Minh Nguyệt Đao (Phụ, cần Đao): xuyên, chậm 20% → 60% (tối đa 75%) trong 2 giây, đẩy lùi; người ra chiêu giật lùi 1 chút; hồi 6 giây.
  - Linh Tê Nhất Chỉ (Phụ): lướt tới địch gần con trỏ (tầm 480), choáng 3 → 5 giây xuyên kháng, kể cả boss; hồi 20 giây. Không có địch trong tầm thì không tốn hồi chiêu.
  - Đạn Chỉ Thần Công (Chính): viên đá tầm 900, +1% mỗi 10 tầm (trần +50% → +80%), 20% choáng 0,2 giây (gần) tới 1 giây (xa nhất). Không nảy, không xuyên.
  - Độc Cô Cửu Kiếm (Chính, cần Kiếm): kiếm khí tím, bộ đếm 1 → 9, mỗi số +10%; từ 4 xóa đạn, từ 8 chắc chắn bạo kích, số 9 tung X + Z; 3 giây không trúng về 1.
  - Hồ Gia Đao Pháp (Bị động, skill cần Đao): đòn Đao trúng +1 Đao thế (tối đa 10, mỗi tầng +3% → +5%); đủ 10 chém hỏa nguyệt để lại vệt lửa 2 giây gây Thiêu đốt; bị trúng đòn mất 2 tầng.
  - Ám Nhiên Tiêu Hồn Chưởng (Phụ): mất 10% máu hiện tại, +1 tầng Tiêu Hồn (tối đa 5, 10 giây); mỗi tầng bất lợi trên người +15% → +50% sát thương (tối đa +500%); có sẵn 25% chí mạng; hồi 8 giây.

### Editor
- Kỹ năng: lọc phái **Võ Lâm Giang Hồ**, đường **Giang Hồ** để sửa 8 skill (ô Loại, Boss rơi sách, Bị động áp cho skill cần cầm). Cơ chế skill có thêm 8 cơ chế Giang Hồ (đã có code).
- Đồ Hoàng Kim: ô Stats nay là **Dòng Hoàng Kim cố định**; thêm ô Chỉ số chính theo cấp, các ô vũ khí boss Giang Hồ.
- Boss Hoàng Kim: loại **Giang Hồ** với các ô chiêu riêng, chiêu boss mới, tốc ra chiêu, vũ khí, sách, tỉ lệ rơi, thưởng.
- Vật phẩm: loại **Sách skill Giang Hồ**. Cài đặt chung: % dòng +1 tất cả kỹ năng, cấp đọc bí kíp, các số của chiêu boss Giang Hồ.

## 13. Bản 2.7–2.8: công thức sát thương, hiệu ứng pixel
- **Bản 2.7:** mọi % tăng sát thương (bị động, Nam +15%, sát thương lên boss, buff Q, Đả Cẩu Trận, Đao thế, Tiêu Hồn, Kháng Long, Kiến Long) cộng chung 1 nhóm, trần +300% (Cài đặt chung → Trần tổng % tăng sát thương). Skill giang hồ không nhận bị động môn phái.
- **Bản 2.8: hiệu ứng pixel** vẽ sẵn từ [pixelfx](https://github.com/patch-gg/pixelfx) (MIT), để trong thư mục `fx/pixelfx/` (5 file webp + LICENSE, phải up cả thư mục):
  - Choáng: sao xoay trên đầu boss, quái, người chơi.
  - Chí mạng lên boss: chớp sáng (tối đa 1 lần mỗi 0,3 giây).
  - Boss vừa bị đóng băng: băng nổ dưới chân (tối đa 1 lần mỗi 2,5 giây).
  - Boss Giang Hồ tung Huyết Hỏa Hoàn: tường lửa quanh boss.
  - Bảng thưởng boss: cột sáng sau món đồ Hoàng Kim.
- **Khựng và rung màn hình:** 1 đòn ≥ 4% máu boss → cả trận đứng 0,07 giây (tối đa 1 lần mỗi 0,6 giây) và rung; chí mạng rung nhẹ; trúng đòn ≥ 12% máu mình → rung; hạ boss → rung mạnh. Phòng Tổ đội không khựng.
- Tắt từng phần ở **Tùy chỉnh → Điều khiển & đồ họa**: ô "Hiệu ứng pixel" và ô "Khựng và rung màn hình".

## 14. Bản 2.9: Bộ chiêu theo vũ khí, thêm 13 hiệu ứng pixel
- **Kỹ năng → Bộ chiêu** (tab đầu tiên): mỗi loại vũ khí 1 bộ 3 ô **Chính** (tự đánh), **Phụ** (chuột phải), **Q**. Đổi vũ khí là game tự đổi bộ.
  - Gắn được skill đã học của cả 2 đường và skill giang hồ, nhưng đúng loại ô (ô Chính chỉ nhận chiêu chính...).
  - Skill cần vũ khí chỉ gắn vào bộ của vũ khí đó; skill không cần vũ khí gắn bộ nào cũng được. Ví dụ Võ Đang cầm Kiếm: Nhất Kiếm Tây Lai + Thiên Địa Vô Cực + Tọa Vọng Vô Ngã.
  - Ô chưa gắn dùng chiêu mặc định của đường theo vũ khí (như bản cũ). Nút × trên ô = về mặc định. Chỉ đổi được ngoài trận.
  - Bị động của cả 2 đường đã học luôn chạy, mỗi cái chỉ tăng đúng chiêu có tên. Treo máy dùng ô Chính.
  - Bộ của vũ khí đang cầm không có chiêu Chính dùng được thì game nhắc ở màn Treo máy, tab Bộ chiêu và màn vào trận (sẽ đánh tay không).
  - Ô Chính / Phụ ở tab Bí kíp giang hồ cũ đã gộp vào Bộ chiêu; skill đang gắn tự chuyển sang.
- **Hiệu ứng pixel mới** (thêm 13 file webp vào `fx/pixelfx/`, phải up cả thư mục): khiên cầu vàng (Kim Chung Tráo), vòng sáng trên đầu (Phật Quang Phổ Chiếu), vòng phù văn (Nhân Kiếm Hợp Nhất, Tọa Vọng Vô Ngã), cột sáng lúc gồng (Lục Mạch Thần Kiếm, Kháng Long Hữu Hối), khói (Mê Hồn Yên), nổ độc (Vạn Độc Phệ Tâm), tia hút hồn (Bắc Minh Thần Công), lóe biến (Linh Tê Nhất Chỉ, Thê Vân Tung), tia sáng từ trời (Thiên Ngoại Phi Tiên), vòng hồi máu (boss Vận Công Liệu Thương), khói phân thân (boss Phân Thân), đôi cánh vàng (Cửu Chuyển Hoàn Hồn Đan, Mê Hồn Yên tự cứu), bụi đập đất (Sư Tử Hống, Đả Cẩu Bổng). Tắt chung bằng ô "Hiệu ứng pixel" ở Tùy chỉnh.

## 15. Bản 2.10: thêm 10 hiệu ứng từ pixel-vfx-codex
Vẽ sẵn ở góc nghiêng 2.5D từ [pixel-vfx-codex](https://github.com/888wing/pixel-vfx-codex) (MIT), giữ màu gốc, để trong `fx/pixelfx/` (10 file webp mới, phải up cả thư mục). Tắt chung bằng ô "Hiệu ứng pixel" ở Tùy chỉnh.
- Chiêu boss "vùng nổ": vòng cảnh báo hết giờ thì sét đánh xuống.
- Chiêu boss "mây độc": vũng độc xanh to dần theo vùng độc, tan dần ở 0,8 giây cuối.
- Chiêu boss "hút": hố đen dưới chân boss suốt lúc hút.
- Boss Giang Hồ bật Kim Cang Hộ Thể (phản đòn): quả cầu xanh bao boss.
- Lốc xoáy Tuyết Mãn Thương Sơn trúng: băng vỡ (thay băng nổ ở lần đóng băng đó).
- Tọa Vọng Vô Ngã: mái vòm tím (thay vòng phù văn của bản 2.9). Nhân Kiếm Hợp Nhất vẫn là vòng phù văn.
- Phật Quang Phổ Chiếu (bất tử): lồng sáng vàng sau lưng nhân vật (thay vòng sáng nhỏ trên đầu).
- Uống thuốc hồi máu: vòng hồi máu xanh dưới chân. Uống Giải Độc Hoàn: hoa sen hồng.
- Hồ Gia Đao Pháp chém hỏa nguyệt: đất cháy dọc vệt lửa.
