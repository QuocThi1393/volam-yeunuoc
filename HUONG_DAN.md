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

