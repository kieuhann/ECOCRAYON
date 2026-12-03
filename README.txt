ECOCRAYON – website học mà chơi cho bộ màu sáp thiên nhiên
==========================================================

Website có hai phần:
  1. Giới thiệu sản phẩm ECOCRAYON (thương hiệu, nguyên liệu, đặc điểm, giá trị môi trường, mã QR).
  2. Thế giới khám phá ECOCRAYON: 4 vùng đất, 26 bài học, 16 trò chơi (gồm 4 thử thách cuối vùng đất),
     điểm kinh nghiệm (XP), sao, cấp độ, huy hiệu, hộ chiếu khám phá, bộ sưu tập, chứng nhận.

CÁCH MỞ
- Nhanh nhất: bấm đúp vào index.html (Chrome hoặc Edge).
- Thử trên điện thoại cùng mạng Wi-Fi: mở cửa sổ lệnh trong thư mục này, chạy
      python -m http.server 8080
  rồi trên điện thoại vào http://<địa-chỉ-IP-của-máy>:8080
- Đăng lên mạng: chép nguyên thư mục lên GitHub Pages, Netlify... (web tĩnh, không cần máy chủ).
Trang chạy được khi không có mạng; chỉ phông chữ Baloo 2 và Nunito cần mạng.

GIAO DIỆN "VUI SẮC MÀU" (dành cho bé mầm non và tiểu học)
- css/vui.css nạp sau style.css và world.css: bảng màu rực rỡ, nền trời nhiều màu, nút và thẻ to tròn,
  đáp án A/B/C mỗi ô một màu, nút Đúng (xanh lá) / Sai (cam) to. Muốn quay lại giao diện cũ: bỏ dòng <link> vui.css.
- Phông chữ: Baloo 2 (tiêu đề, nút) + Nunito (chữ thường), đều có đủ dấu tiếng Việt.
- Giao diện luôn sáng, không tự chuyển sang nền tối.
- Câu hỏi đã làm dễ hơn: câu ngắn, 2–3 đáp án, nhiều hình minh họa, mỗi lượt chơi chỉ 4–6 câu
  (thử thách tổng kết 6 câu, đạt 40% là 2 sao, 70% là 3 sao). Chỉnh trong js/zones.js (count = số câu mỗi lượt).

CÁC TRANG CHÍNH (địa chỉ sau dấu #)
  #trang-chu            Trang chủ: banner thế giới khám phá, 4 thẻ vùng đất, sản phẩm, giá trị giáo dục
  #ve-ecocrayon         Giới thiệu ECOCRAYON (sản phẩm, vật liệu, lộ trình, rủi ro)
  #kham-pha             Bản đồ 4 vùng đất (vùng nào cũng mở sẵn)
  #vung/sac-mau         Vương quốc sắc màu        – Mầm Xanh        – huy hiệu Nhà thám hiểm thiên nhiên
  #vung/phep-thuat      Phòng thí nghiệm phép thuật – Giáo sư ECO   – huy hiệu Nhà khoa học màu sắc
  #vung/tai-che         Thành phố tái chế          – Rô-bốt Tái Chế – huy hiệu Chiến binh tái chế
  #vung/hanh-tinh       Hành tinh xanh             – Bạn Trái Đất   – huy hiệu Sứ giả bảo vệ Trái Đất
  #bai-hoc/<mã>         Bài học (VD #bai-hoc/sm1)
  #choi/<mã>            Trò chơi và thử thách (VD #choi/truy-tim-sac-mau, #choi/hoa-si-nhi)
  #tro-choi             Danh sách tất cả trò chơi
  #ho-chieu             Hộ chiếu của tôi (cần đăng nhập)
  #ho-so                Hồ sơ người chơi, lịch sử trò chơi, đổi mật khẩu, xóa hồ sơ
  #bo-suu-tap           Tranh, phòng trưng bày phát minh, thẻ nhân vật, vật phẩm, nhãn dán
  #dang-nhap  #dang-ky  Đăng nhập / tạo hồ sơ (có phụ huynh đồng ý)
  #huong-dan            Hướng dẫn 9 mục
  #bao-mat  #dieu-khoan Chính sách bảo mật, điều khoản sử dụng
  #quan-tri             Trang quản trị (mật khẩu riêng, tạo ở lần vào đầu tiên)
  Giữ nguyên các trang cũ: #vuon-mau, #mau-den ... #mau-ca-rot, #tai-che, #to-mau, #thu-thach,
  #phu-huynh, #ma-qr, #ghep-cap, #phan-loai, #do-vui, #pha-mau. (#so-cua-be nay chuyển sang #ho-chieu)

16 TRÒ CHƠI (mỗi vùng: 3 trò + 1 thử thách cuối)
  Vương quốc sắc màu:  Truy tìm sắc màu · Nhà pha chế màu · Thám tử thiên nhiên · cuối: Họa sĩ nhí
  Phòng thí nghiệm:    Chọn nguyên liệu · Sắp xếp bí mật · Nhà khoa học nhí · cuối: Công thức màu sáp (tạo cây sáp riêng)
  Thành phố tái chế:   Đội quân tái chế (tính giờ) · Tìm đồ vật tái sử dụng · Giải cứu thành phố · cuối: Xây dựng thành phố xanh
  Hành tinh xanh:      Giải cứu hành tinh · Bảo vệ động vật · Thử thách sống xanh (lật thẻ) · cuối: Nhà kiến tạo Trái Đất
  Phòng thí nghiệm là mô phỏng để học, không phải quy trình sản xuất sáp thật.

ĐIỂM, SAO, HUY HIỆU
- Mỗi câu/lượt đúng 10 điểm (đúng ở lần thử thứ hai: nửa điểm).
- Sao: dưới 40% → 1 sao · 40% đến dưới 70% → 2 sao · từ 70% → 3 sao. Giữ kết quả tốt nhất.
- XP: phần điểm vượt kỷ lục cũ + 2 XP mỗi lượt (5 lượt đầu mỗi trò); bài học mới +5; đúng câu hỏi nhỏ +5.
  Hoạt động cũ (trang màu, thử thách xanh, tô màu...) đổi 1 lá = 5 XP.
- Cấp độ: Người mới khám phá (0) · Nhà khám phá nhí (200) · Nhà khám phá tài năng (600) · Siêu nhà khám phá (1100).
- Huy hiệu vùng đất: hoàn thành 3 trò chơi + đạt từ 2 sao ở thử thách cuối.
- Đủ 4 huy hiệu → danh hiệu NHÀ KHÁM PHÁ ECOCRAYON, tải hoặc in chứng nhận trong Hộ chiếu.
Tất cả con số trên sửa được trong #quan-tri → Thành tích.

SỬA NỘI DUNG
- Nội dung 4 vùng đất, bài học, câu hỏi, cấp độ, vật phẩm: js/zones.js
- Nội dung cũ (7 màu, rác, đố vui, thử thách xanh, giáo án...) và thông tin sản phẩm: js/data.js
- Hoặc sửa ngay trong trang #quan-tri. Sửa ở đó chỉ áp dụng trên máy đang dùng; muốn mọi máy thấy:
  #quan-tri → Dữ liệu → "Xuất file nội dung", chép file content.js tải về đè lên js/content.js, đăng lại trang.
- Thông tin liên hệ ở chân trang: #quan-tri → Dữ liệu → Thông tin liên hệ (rồi xuất file nội dung như trên).
- Ảnh/âm thanh riêng cho bài học: chép vào thư mục images/ hoặc audio/, rồi điền đường dẫn trong #quan-tri.

DỮ LIỆU VÀ TÀI KHOẢN
- Web tĩnh nên mọi dữ liệu nằm trong trình duyệt của máy đang dùng, không gửi lên mạng:
  localStorage (Users, PlayerProfiles, PlayerProgress, GameAttempts, QRAccess, thống kê)
  và IndexedDB (Artwork – tranh của bé). Cấu trúc bảng xem ở #quan-tri → Dữ liệu.
- Mật khẩu được băm một chiều (SHA-256 kèm chuỗi ngẫu nhiên). Sai 5 lần phải chờ 30 giây.
- Hồ sơ ở máy nào thì chỉ có ở máy đó. Chuyển máy: #quan-tri → Dữ liệu → Tải bản sao lưu / Khôi phục.
  Muốn đồng bộ nhiều máy qua mạng cần thêm một máy chủ (VD Firebase, Supabase); lớp dữ liệu js/db.js
  đã gom mọi thao tác đọc/ghi vào một chỗ để thay thế dễ dàng.
- Bé chơi thử không cần đăng nhập; khi tạo hồ sơ, tiến trình chơi thử được chuyển vào hồ sơ mới.

MÃ QR
- Chỉ MỘT mã QR chung cho cả hộp màu, dẫn về trang chủ (#trang-chu). Không còn mã riêng cho từng cây màu,
  và đã bỏ ô "Nhập mã trên thẻ". Địa chỉ cũ như #mau-nghe, #vung/sac-mau vẫn mở được nếu có ai lưu sẵn.
- #ma-qr: tạo và in mã QR chung. Đăng trang lên mạng trước, dán địa chỉ thật vào ô rồi mới in.
  Mã có gắn ?qr=HOP để trang Quản trị đếm lượt quét.

TÔ MÀU (#to-mau và trò Họa sĩ nhí)
- Bút chì: nét mảnh, xám than, vẽ trước. Vẽ sáp: nét dày có vân, tô lên trên nét chì.
- Có sáp đen và sáp trắng. Sáp trắng nổi rõ trên giấy kem, giấy xanh hoặc giấy đen.
- Chọn màu giấy: trắng, kem, xanh trời, đen. Đường viền của tranh luôn nằm trên nét sáp.

ĐỌC TO
- Ưu tiên file giọng người thật trong audio/ (xem audio/HUONG-DAN-THU-AM.txt, danh sách câu: audio/DANH-SACH-LOI-DOC.csv).
- Chưa có file: dùng giọng tiếng Việt tự nhiên trên máy, đọc từng câu, nghỉ giữa câu. Máy không có giọng thì nút loa ẩn đi.

CẤU TRÚC FILE
  index.html            khung trang, menu, chân trang
  css/style.css         giao diện gốc · css/world.css  giao diện thế giới khám phá
  js/data.js            nội dung cũ, sản phẩm, mã thẻ   · js/zones.js   nội dung 4 vùng đất
  js/content.js         nội dung xuất từ trang Quản trị (mặc định để trống)
  js/art.js, art2.js    hình vẽ SVG (nhân vật, con vật, bản đồ, cảnh trò chơi)
  js/db.js              dữ liệu, tài khoản, thống kê, bộ sưu tập tranh
  js/app.js             điều hướng, trang chủ, trang màu, thử thách xanh, phụ huynh, in QR
  js/world.js           bản đồ, vùng đất, bài học, khung trò chơi, sao/XP/huy hiệu
  js/zone-games.js, js/games-new.js  trò chơi của 4 vùng đất · js/games.js  trò chơi thêm
  js/studio.js          xưởng tô màu · js/account.js  đăng nhập, hồ sơ, hộ chiếu, bộ sưu tập
  js/pages.js           hướng dẫn, bảo mật, điều khoản · js/admin.js  trang quản trị

Thư viện dùng kèm: js/vendor/qrcode.min.js (qrcode-generator 1.4.4, giấy phép MIT).


== BẢN CẬP NHẬT: 7 BẠN BÚT MÀU, NHÂN VẬT, TRANH TÌM ĐỒ ==
- Thêm màu thứ 7: đen từ than tre (js/data.js, id 'than', trang #mau-than).
- Mỗi cây bút là một nhân vật, có phim hoạt hình tự kể nguyên liệu, chất tạo màu, cách làm (js/up-pages.js: EC.crayonShow, js/up-art.js: A.crayonChar).
- Màn chào đầu tiên có nhân vật hướng dẫn; mỗi vùng đất có nhân vật giới thiệu lần đầu vào (nút nghe lại ở đầu trang vùng).
- Hộ chiếu nổi ở góc phải mọi trang; khách (chưa đăng nhập) cũng xem được hộ chiếu.
- Trò chơi "Tìm bạn trong bức tranh" (type 'scene') thay cho trò trốn sau nét vẽ; tranh vẽ ở A.paintBack / A.paintFront.
- Dưa leo được vẽ lại; nhà máy tái chế vẽ lại, co giãn theo màn hình (A.factoryScene).
- Âm thanh dễ thương mới: js/up-sound.js (chuông nhỏ, giọng bi bô, nhạc hộp nhạc).
- Giao diện bổ sung: css/up.css. Mốc sao thống nhất: dưới 40% = 1 sao, 40% đến dưới 70% = 2 sao, từ 70% = 3 sao.


== BẢN CẬP NHẬT 12/2026: 16 TRÒ CHƠI, THẾ GIỚI ĐỔI MÀU ==
- js/games-new.js: các kiểu trò chơi mới. js/zones.js: nội dung 16 trò (DEFAULT_CONTENT v = 3).
  Nội dung vùng đất/phần thưởng đã sửa trong #quan-tri hoặc content.js của bản cũ sẽ được bỏ qua.
- js/scenes.js: tranh vùng đất đổi màu theo tiến độ.
- js/up-home.js: màn chào, 7 bạn bút vẫy tay, phim giới thiệu tự chạy.
- js/certificate.js: giấy chứng nhận mới. css/new.css: giao diện phần mới.
- Nhạc nền: audio/nhac-chinh.mp3 và audio/nhac-choi.mp3 (khi chơi, học, tô màu).
  Muốn đổi nhạc: chép file mp3 khác đè lên, giữ nguyên tên.
- Tô màu: thêm nhiều màu và ô tự chọn màu bất kỳ; tranh vẽ lại hình to, rõ.
