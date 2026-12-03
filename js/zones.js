/* ECOCRAYON – nội dung "Thế giới khám phá": 4 vùng đất, bài học, 16 trò chơi (8 ngắn, 4 tư duy, 4 thử thách cuối),
   cấp độ, huy hiệu và vật phẩm.
   Nhóm có thể sửa trực tiếp file này, hoặc sửa trong trang Quản trị (#quan-tri) rồi bấm
   "Xuất file nội dung" để có file js/content.js dùng chung cho mọi máy. */
window.EC = window.EC || {};

/* Bảng màu dùng trong trò chơi (tên màu bé học) */
EC.COLORSET = {
  do: { name: 'Đỏ', hex: '#D7263D', fam: 'do' },
  hong: { name: 'Đỏ hồng', hex: '#B8336A', fam: 'do' },
  cam: { name: 'Cam', hex: '#E2702A', fam: 'cam' },
  vang: { name: 'Vàng', hex: '#F2C230', fam: 'vang' },
  xanhla: { name: 'Xanh lá', hex: '#4C9A3B', fam: 'xanhla' },
  xanhduong: { name: 'Xanh dương', hex: '#2F62B0', fam: 'xanhduong' },
  tim: { name: 'Tím', hex: '#6E3C8F', fam: 'tim' },
  nau: { name: 'Nâu', hex: '#8B5A2B', fam: 'nau' },
  trang: { name: 'Trắng', hex: '#FFFFFF', fam: 'trang' },
  den: { name: 'Đen', hex: '#2B2722', fam: 'den' }
};

/* Ảnh đại diện có sẵn (nhân vật vùng đất mở khóa thêm qua Bộ sưu tập) */
EC.AVATARS = [
  { id: 'besap', name: 'Bé Sáp' }, { id: 'ing-den', name: 'Củ Dền' }, { id: 'ing-nghe', name: 'Nghệ' },
  { id: 'ing-la-dua', name: 'Lá Dứa' }, { id: 'ing-dau-biec', name: 'Đậu Biếc' }, { id: 'ing-bap-cai', name: 'Bắp Cải' },
  { id: 'ing-ca-rot', name: 'Cà Rốt' }, { id: 'rabbit', name: 'Thỏ' }, { id: 'fish', name: 'Cá' },
  { id: 'bird', name: 'Chim' }, { id: 'turtle', name: 'Rùa' }, { id: 'frog', name: 'Ếch' }
];
EC.AGE_GROUPS = ['Dưới 5 tuổi', '5–6 tuổi', '6–8 tuổi', '8–11 tuổi', 'Trên 11 tuổi'];

(function () {
  /* Câu Đúng/Sai: ok = true nghĩa là câu đó đúng */
  function tf(q, ok, ex) { return { q: q, a: ['Đúng', 'Sai'], ok: ok ? 0 : 1, ex: ex || (ok ? 'Câu này đúng.' : 'Câu này sai.'), tf: true }; }
  function mc(q, a, ex, extra) { var o = { q: q, a: a, ok: 0, ex: ex || '' }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }

  EC.DEFAULT_CONTENT = {
    v: 3,
    settings: {
      stars: [40, 70],          /* % để đạt 2 sao và 3 sao (dưới mức đầu là 1 sao) — để thấp cho bé nhỏ */
      xpLesson: 5,              /* XP khi xem một bài học lần đầu */
      xpLessonQuiz: 5,          /* XP khi trả lời đúng câu hỏi nhỏ lần đầu */
      xpPlay: 2,                /* XP thưởng mỗi lượt chơi (tối đa xpPlayLimit lượt mỗi trò) */
      xpPlayLimit: 5,
      badgeGames: 3,            /* số trò chơi của vùng cần hoàn thành để nhận huy hiệu */
      badgeChallengeStars: 2,   /* số sao tối thiểu ở thử thách tổng kết */
      contact: { org: 'Nhóm dự án ECOCRAYON', email: '', phone: '', address: '', facebook: '' }
    },

    levels: [
      { name: 'Người mới khám phá', xp: 0 },
      { name: 'Nhà khám phá nhí', xp: 200 },
      { name: 'Nhà khám phá tài năng', xp: 600 },
      { name: 'Siêu nhà khám phá', xp: 1100 }
    ],

    zones: [
      /* ================= VÙNG 1 ================= */
      {
        id: 'sac-mau', name: 'Vương quốc sắc màu', color: 'la-dua', place: 'Khu vườn kỳ diệu',
        char: 'mam', charName: 'Mầm Xanh', charRole: 'Người bạn thực vật',
        short: 'Khu vườn kỳ diệu, nơi rau củ, hoa lá cho ta những màu sắc tự nhiên.',
        learn: ['Màu sắc trong tự nhiên', 'Màu của rau củ, hoa lá', 'Màu sáp làm từ thực vật'],
        hello: 'Chào bé! Mình là Mầm Xanh. Cùng mình tìm lại màu cho khu vườn nhé!',
        story: ['Ngày xưa, khu vườn kỳ diệu rực rỡ đủ màu.', 'Một sáng, cơn gió xám thổi qua làm rau củ mất hết màu!', 'Mầm Xanh cần bé giúp trả lại màu cho khu vườn.'],
        badge: { name: 'Nhà thám hiểm thiên nhiên', icon: 'b-rainbow' },
        lessons: [
          { id: 'sm1', title: 'Màu sắc quanh bé', vis: ['sky', 'leaf', 'sunflower', 'tomato'],
            text: 'Bé nhìn nhé! Trời màu xanh dương. Lá cây màu xanh lá. Hoa hướng dương màu vàng. Quả cà chua màu đỏ.',
            quiz: mc('Lá cây màu gì?', ['Xanh lá', 'Đỏ'], 'Lá cây màu xanh lá.') },
          { id: 'sm2', title: 'Màu của rau củ', vis: ['ing-ca-rot', 'ing-den', 'eggplant', 'corn'],
            text: 'Cà rốt màu cam. Củ dền màu đỏ hồng. Cà tím màu tím. Bắp ngô màu vàng. Ăn nhiều màu, bé khỏe mạnh!',
            quiz: mc('Cà rốt màu gì?', ['Cam', 'Xanh dương', 'Trắng'], 'Cà rốt màu cam.') },
          { id: 'sm3', title: 'Màu của hoa', vis: ['ing-dau-biec', 'flower', 'leaf', 'lakho'],
            text: 'Hoa có nhiều màu rất đẹp. Hoa đậu biếc màu xanh dương. Hoa hướng dương màu vàng. Ong và bướm thích đến chơi với hoa.',
            quiz: mc('Ai thích đến chơi với hoa?', ['Ong và bướm', 'Con cá'], 'Ong và bướm đến hút mật hoa.') },
          { id: 'sm4', title: 'Cây có những phần nào?', vis: 'plantparts',
            text: 'Cây có rễ, thân, lá và hoa. Rễ nằm dưới đất và hút nước. Lá đón nắng cho cây.',
            quiz: mc('Rễ cây nằm ở đâu?', ['Dưới đất', 'Trên trời'], 'Rễ nằm dưới đất và hút nước cho cây.') },
          { id: 'sm5', title: 'Từ rau củ đến bút sáp', vis: ['ing-nghe', 'arrow', 'b-crayon'],
            text: 'Người lớn lấy màu từ củ nghệ, lá dứa, củ dền rồi làm thành bút sáp ECOCRAYON. Bút sáp để vẽ, không để ăn nhé!',
            link: { href: '#vuon-mau', label: 'Gặp 7 bạn màu sáp' },
            quiz: mc('Bút sáp dùng để làm gì?', ['Để vẽ', 'Để ăn'], 'Bút sáp để vẽ, không ăn nhé!') }
        ],
        games: [
          { id: 'truy-tim-sac-mau', kind: 'ngan', type: 'hunt', title: 'Truy tìm sắc màu', icon: 'b-rainbow', pts: 10,
            desc: 'Tìm rau củ, hoa quả đúng màu Mầm Xanh yêu cầu. Mỗi bạn tìm được có một điều thú vị!',
            rounds: [{ color: 'do', n: 3, size: 8 }, { color: 'vang', n: 3, size: 8 }, { color: 'xanhla', n: 3, size: 8 }, { color: 'cam', n: 2, size: 8 }, { color: 'tim', n: 3, size: 8 }],
            items: [
              { art: 'tomato', name: 'Cà chua', color: 'do', fact: 'Cà chua xanh chín dần thành đỏ.' }, { art: 'strawberry', name: 'Dâu tây', color: 'do', fact: 'Hạt dâu tây nằm ở bên ngoài quả.' },
              { art: 'chili', name: 'Ớt đỏ', color: 'do', fact: 'Ớt cay, bé không dụi tay lên mắt nhé.' }, { art: 'watermelon', name: 'Dưa hấu', color: 'do', fact: 'Dưa hấu có rất nhiều nước.' },
              { art: 'banana', name: 'Quả chuối', color: 'vang', fact: 'Chuối chín chuyển từ xanh sang vàng.' }, { art: 'corn', name: 'Bắp ngô', color: 'vang', fact: 'Mỗi bắp ngô có hàng trăm hạt.' },
              { art: 'sunflower', name: 'Hoa hướng dương', color: 'vang', fact: 'Hoa hướng dương non quay theo mặt trời.' }, { art: 'mango', name: 'Quả xoài', color: 'vang', fact: 'Xoài chín thơm và ngọt.' },
              { art: 'cucumber', name: 'Dưa leo', color: 'xanhla', fact: 'Dưa leo mọc trên dây leo.' }, { art: 'broccoli', name: 'Bông cải xanh', color: 'xanhla', fact: 'Phần ta ăn là các nụ hoa non.' },
              { art: 'leaf', name: 'Chiếc lá', color: 'xanhla', fact: 'Lá xanh nhờ chất diệp lục.' }, { art: 'lime', name: 'Quả chanh', color: 'xanhla', fact: 'Vỏ chanh xanh có mùi rất thơm.' },
              { art: 'orange', name: 'Quả cam', color: 'cam', fact: 'Cam có nhiều vitamin C.' }, { art: 'pumpkin', name: 'Bí đỏ', color: 'cam', fact: 'Màu cam của bí đỏ có beta-carotene.' },
              { art: 'ing-ca-rot', name: 'Cà rốt', color: 'cam', fact: 'Cà rốt có chất màu beta-carotene.' },
              { art: 'eggplant', name: 'Cà tím', color: 'tim', fact: 'Cà tím thật ra là một loại quả.' }, { art: 'grapes', name: 'Chùm nho', color: 'tim', fact: 'Vỏ nho tím có chất màu anthocyanin.' },
              { art: 'sweetpotato', name: 'Khoai lang tím', color: 'tim', fact: 'Khoai lang tím cũng có anthocyanin.' }, { art: 'ing-bap-cai', name: 'Bắp cải tím', color: 'tim', fact: 'Nước bắp cải tím đổi màu khi gặp chanh.' }
            ] },
          { id: 'nha-pha-che', kind: 'ngan', type: 'brew', title: 'Nhà pha chế màu', icon: 'b-beaker', pts: 10, count: 5,
            desc: 'Kéo hai lọ màu vào bình, đoán màu sẽ hiện ra, rồi xem phép thuật!',
            bases: [{ id: 'do', name: 'Đỏ', hex: '#E02B3C' }, { id: 'vang', name: 'Vàng', hex: '#FFD21F' }, { id: 'xanh', name: 'Xanh dương', hex: '#2563C9' }, { id: 'trang', name: 'Trắng', hex: '#FFFFFF' }, { id: 'den', name: 'Đen', hex: '#26221E' }],
            recipes: [
              { a: 'do', b: 'vang', name: 'Cam', hex: '#F47B20', ex: 'Đỏ và vàng đều là màu nóng, trộn lại ra màu cam.' },
              { a: 'vang', b: 'xanh', name: 'Xanh lá', hex: '#3FA34D', ex: 'Vàng gặp xanh dương thành xanh lá, màu của cây cối.' },
              { a: 'do', b: 'xanh', name: 'Tím', hex: '#7B3FA0', ex: 'Đỏ và xanh dương trộn lại ra màu tím.' },
              { a: 'do', b: 'trang', name: 'Hồng', hex: '#F58CA8', ex: 'Màu trắng làm màu đỏ nhạt đi thành hồng.' },
              { a: 'xanh', b: 'trang', name: 'Xanh da trời', hex: '#8EC5F5', ex: 'Thêm trắng, xanh dương nhạt như bầu trời.' },
              { a: 'den', b: 'trang', name: 'Xám', hex: '#98948E', ex: 'Đen trộn trắng ra màu xám như mây mưa.' }
            ] },
          { id: 'tham-tu', kind: 'tuduy', type: 'detective', title: 'Thám tử thiên nhiên', icon: 'b-quiz', pts: 10, count: 2,
            desc: 'Mở đủ 3 manh mối, đoán nguyên nhân rồi chọn cách giúp khu vườn.',
            cases: [
              { title: 'Ai làm khu vườn mất màu xanh?', art: 'leaf',
                clues: [{ art: 'chainhua', name: 'Dòng suối', text: 'Dòng suối đầy chai và túi nhựa.' }, { art: 'lakho', name: 'Cây cối', text: 'Lá cây héo vì thiếu nước sạch.' }, { art: 'frog', name: 'Bạn ếch', text: 'Ếch và nhiều con vật đã bỏ đi.' }],
                cause: ['Rác làm bẩn dòng suối, cây thiếu nước sạch', 'Mặt trời không chịu mọc', 'Cây ngủ quên'], why: 'Cả ba manh mối đều liên quan tới nước: suối bẩn thì cây khát và ếch mất nhà.',
                fix: ['Người lớn và bé cùng dọn rác ở suối, không vứt thêm', 'Sơn xanh lên lá héo', 'Đổ thêm nước ngọt vào suối'], fixWhy: 'Phải bỏ nguyên nhân đi: dọn rác và không vứt thêm thì nước sạch dần.' },
              { title: 'Vì sao ong không đến vườn hoa?', art: 'bee',
                clues: [{ art: 'flower', name: 'Vườn hoa', text: 'Vườn gần như không còn bông hoa nào.' }, { art: 'daugoi', name: 'Bình xịt', text: 'Có người xịt rất nhiều thuốc diệt côn trùng.' }, { art: 'bee', name: 'Bạn ong', text: 'Ong cần mật và phấn hoa để sống.' }],
                cause: ['Thiếu hoa và có thuốc xịt nên ong không sống được', 'Ong thích đi bơi', 'Vườn có quá nhiều lá'], why: 'Ong cần hoa để ăn. Thuốc diệt côn trùng cũng làm hại ong.',
                fix: ['Trồng thêm hoa và nói người lớn bớt xịt thuốc', 'Bắt ong về nhốt trong lọ', 'Đặt hoa giấy trong vườn'], fixWhy: 'Hoa thật cho ong thức ăn. Ong lại giúp hoa kết quả.' },
              { title: 'Vì sao đất trong chậu cứng và cây còi?', art: 'sprout',
                clues: [{ art: 'sprout', name: 'Cây non', text: 'Cây bé xíu, lâu không lớn.' }, { art: 'bag', name: 'Trong đất', text: 'Có nhiều mảnh nilon lẫn trong đất.' }, { art: 'drop', name: 'Nước tưới', text: 'Nước đọng trên mặt, khó ngấm xuống.' }],
                cause: ['Nilon trong đất cản nước và rễ cây', 'Cây không thích màu chậu', 'Trời có mây'], why: 'Nilon rất lâu phân hủy, nó chặn đường của nước và rễ.',
                fix: ['Nhặt nilon ra, trộn thêm phân ủ từ vỏ rau củ', 'Tưới thật nhiều nước ngọt', 'Phủ thêm một lớp nilon'], fixWhy: 'Đất sạch và có phân ủ thì tơi xốp, rễ lớn khỏe.' }
            ] }
        ],
        challenge: { id: 'hoa-si-nhi', kind: 'cuoi', type: 'paint', title: 'Họa sĩ nhí: trả màu cho khu vườn', icon: 'b-crayon', pts: 10,
          desc: 'Thử thách cuối! Dùng thật nhiều màu thiên nhiên để tô lại bức tranh và lưu vào bộ sưu tập.', pages: ['vuon', 'dongvat', 'bien'] }
      },

      /* ================= VÙNG 2 ================= */
      {
        id: 'phep-thuat', name: 'Phòng thí nghiệm phép thuật', color: 'bap-cai', place: 'Phòng thí nghiệm',
        char: 'eco', charName: 'Giáo sư ECO', charRole: 'Nhà khoa học màu sắc',
        short: 'Nơi pha trộn, khám phá và sáng tạo màu sắc như một nhà khoa học.',
        learn: ['Màu cơ bản, màu nóng và màu lạnh', 'Pha màu, sắc độ đậm nhạt', 'Vẽ tranh thật đẹp'],
        hello: 'Xin chào trợ lý nhí! Ta là Giáo sư ECO. Hôm nay mình cùng pha màu nhé!',
        story: ['Giáo sư ECO có một chiếc bình thần kỳ.', 'Chỉ cần trộn đúng màu, bình sẽ phát sáng và vẽ nên cầu vồng.', 'Bé hãy làm trợ lý của Giáo sư nhé!'],
        badge: { name: 'Nhà khoa học màu sắc', icon: 'b-beaker' },
        lessons: [
          { id: 'pt1', title: 'Ba màu cơ bản', vis: 'primaries',
            text: 'Đỏ, vàng và xanh dương là ba màu cơ bản. Trộn chúng lại, ta có thêm thật nhiều màu mới!',
            quiz: mc('Màu nào là màu cơ bản?', ['Đỏ', 'Cam', 'Tím'], 'Đỏ, vàng, xanh dương là ba màu cơ bản.') },
          { id: 'pt2', title: 'Màu nóng và màu lạnh', vis: 'warmcool',
            text: 'Đỏ, cam, vàng là màu nóng, như mặt trời và lửa. Xanh dương, xanh lá là màu lạnh, như biển và cây.',
            quiz: mc('Màu nào là màu nóng?', ['Cam', 'Xanh dương'], 'Cam là màu nóng, như ánh nắng.') },
          { id: 'pt3', title: 'Cặp màu đứng cạnh nhau', vis: 'pairs',
            text: 'Có những cặp màu đứng cạnh nhau rất đẹp: đỏ với xanh lá, xanh dương với cam, vàng với tím.',
            quiz: mc('Màu nào đứng cạnh màu đỏ rất đẹp?', ['Xanh lá', 'Hồng'], 'Đỏ và xanh lá là một cặp màu rất nổi bật.') },
          { id: 'pt4', title: 'Pha trộn màu sắc', vis: 'mixes',
            text: 'Đỏ + vàng = cam. Vàng + xanh dương = xanh lá. Đỏ + xanh dương = tím. Trộn màu như làm phép thuật!',
            quiz: mc('Vàng trộn xanh dương ra màu gì?', ['Xanh lá', 'Đỏ', 'Nâu'], 'Vàng + xanh dương = xanh lá.') },
          { id: 'pt5', title: 'Màu đậm, màu nhạt', vis: 'shades',
            text: 'Thêm màu trắng thì màu nhạt đi. Tô nhẹ tay thì màu nhạt, tô mạnh tay thì màu đậm.',
            quiz: mc('Màu đỏ thêm màu trắng thành màu gì?', ['Hồng', 'Đen'], 'Đỏ thêm trắng thì thành màu hồng.') },
          { id: 'pt6', title: 'Vẽ tranh bằng màu', vis: 'painting',
            text: 'Màu nóng làm bức tranh vui và ấm áp. Màu lạnh làm bức tranh mát và yên bình. Bé cũng là họa sĩ đó!',
            link: { href: '#to-mau', label: 'Mở sổ tô màu' },
            quiz: mc('Vẽ biển xanh, bé chọn màu gì?', ['Xanh dương', 'Đỏ'], 'Xanh dương giống màu biển.') }
        ],
        games: [
          { id: 'chon-nguyen-lieu', kind: 'ngan', type: 'vlab', title: 'Chọn nguyên liệu', icon: 'ing-den', pts: 10, count: 3,
            desc: 'Phòng thí nghiệm ảo: chọn nguyên liệu, đoán màu, cho vào máy nghiền và lấy màu.',
            items: [
              { art: 'ing-den', name: 'Củ dền', color: 'Đỏ hồng', hex: '#B8336A', method: 'ep', why: 'Củ dền có chất màu tên là betanin nên đỏ tím.', note: 'Màu củ dền dễ phai khi gặp nắng và nhiệt cao.' },
              { art: 'ing-nghe', name: 'Củ nghệ', color: 'Vàng', hex: '#E3A21A', method: 'ep', why: 'Củ nghệ có chất màu vàng tên là curcumin.', note: 'Nghệ gặp xà phòng có thể đổi sang đỏ.' },
              { art: 'ing-la-dua', name: 'Lá dứa', color: 'Xanh lá', hex: '#4C9A3B', method: 'xay', why: 'Lá xanh nhờ chất diệp lục.', note: 'Lá non và lá già cho màu đậm nhạt khác nhau.' },
              { art: 'ing-dau-biec', name: 'Hoa đậu biếc', color: 'Xanh dương', hex: '#2F62B0', method: 'ngam', why: 'Hoa đậu biếc có anthocyanin màu xanh.', note: 'Thêm chanh, nước hoa đậu biếc hóa tím.' },
              { art: 'ing-bap-cai', name: 'Bắp cải tím', color: 'Tím', hex: '#6E3C8F', method: 'ngam', why: 'Lá bắp cải tím có anthocyanin.', note: 'Gặp chanh hóa hồng, gặp muối nở hóa xanh.' },
              { art: 'ing-ca-rot', name: 'Cà rốt', color: 'Cam', hex: '#E2702A', method: 'ep', why: 'Cà rốt có beta-carotene màu cam.', note: 'Giống cà rốt khác nhau cho màu khác nhau.' }
            ] },
          { id: 'sap-xep-bi-mat', kind: 'ngan', type: 'order', title: 'Sắp xếp bí mật', icon: 'b-cards', pts: 10, count: 3,
            desc: 'Xếp các bước làm màu sáp thiên nhiên theo đúng thứ tự.',
            sets: [
              { name: 'Bút sáp vàng từ nghệ', art: 'ing-nghe', steps: ['Rửa sạch củ nghệ', 'Cạo vỏ, giã nhỏ', 'Lọc lấy nước vàng', 'Làm khô thành bột màu', 'Trộn vào sáp ấm (người lớn)', 'Đổ khuôn, chờ nguội'] },
              { name: 'Bút sáp đỏ hồng từ củ dền', art: 'ing-den', steps: ['Rửa sạch củ dền', 'Gọt vỏ, bào nhỏ', 'Ép lấy nước đỏ', 'Sấy thành bột màu', 'Trộn vào sáp ấm (người lớn)', 'Đổ khuôn, chờ nguội'] },
              { name: 'Bút sáp xanh từ lá dứa', art: 'ing-la-dua', steps: ['Hái lá, rửa sạch', 'Cắt nhỏ lá', 'Xay và lọc nước xanh', 'Làm khô thành bột', 'Trộn vào sáp ấm (người lớn)', 'Đổ khuôn, chờ nguội'] },
              { name: 'Bút sáp đen từ than tre', art: 'ing-than', steps: ['Chọn tre khô, sạch', 'Nung thành than (người lớn)', 'Nghiền than thành bột', 'Rây lấy bột mịn', 'Trộn vào sáp ấm (người lớn)', 'Đổ khuôn, chờ nguội'] }
            ] },
          { id: 'nha-khoa-hoc', kind: 'tuduy', type: 'hero', title: 'Nhà khoa học nhí', icon: 'b-beaker', pts: 10, count: 6,
            desc: 'Giải các tình huống về nguyên liệu, màu sắc và môi trường. Câu nào cũng có lời giải thích!',
            questions: [
              mc('Bé vắt chanh vào nước hoa đậu biếc. Chuyện gì xảy ra?', ['Nước hóa tím', 'Nước vẫn y nguyên', 'Nước hóa vàng'], 'Chanh có vị chua, làm chất anthocyanin đổi sang tím.', { art: 'ing-dau-biec' }),
              mc('Tranh tô màu củ dền để ngoài nắng nhiều ngày sẽ thế nào?', ['Màu nhạt dần', 'Màu đậm thêm', 'Tranh phát sáng'], 'Màu thực vật dễ phai khi gặp nắng. Nên cất tranh nơi mát.', { art: 'ing-den' }),
              mc('Hai củ cà rốt cho màu cam đậm nhạt khác nhau. Vì sao?', ['Mỗi củ có lượng chất màu khác nhau', 'Một củ bị làm phép', 'Vì cái đĩa khác nhau'], 'Giống cây, đất, nắng và độ chín làm lượng chất màu khác nhau.', { art: 'ing-ca-rot' }),
              mc('Muốn có màu xanh lá mà chỉ có sáp vàng và xanh dương, bé làm gì?', ['Tô chồng hai màu lên nhau', 'Tô thật mạnh màu vàng', 'Đành chịu thôi'], 'Vàng chồng xanh dương cho ra xanh lá.', { art: 'leaf' }),
              mc('Bút sáp làm từ rau củ. Bé có ăn được không?', ['Không, bút để vẽ', 'Ăn được như rau', 'Ăn một chút cũng được'], 'Bút sáp có sáp và được làm để vẽ, không phải thức ăn.', { art: 'b-crayon' }),
              mc('Vỏ rau củ còn lại sau khi lấy màu nên làm gì?', ['Ủ làm phân bón', 'Đổ xuống cống', 'Gói nilon vứt ra đường'], 'Vỏ rau củ là rác hữu cơ, ủ thành phân nuôi cây.', { art: 'raucu' }),
              mc('Vết nghệ vàng gặp xà phòng chuyển đỏ. Đó là vì sao?', ['Chất curcumin đổi màu khi gặp xà phòng', 'Xà phòng có sơn đỏ', 'Tay bé bị nóng'], 'Một số chất màu tự nhiên đổi màu khi môi trường thay đổi.', { art: 'ing-nghe' }),
              mc('Hộp màu hết bút. Chiếc hộp giấy nên làm gì?', ['Dùng lại đựng đồ hoặc tái chế giấy', 'Ném xuống sông', 'Đốt ở sân'], 'Dùng lại trước, hỏng rồi thì bỏ thùng giấy để tái chế.', { art: 'k-box' })
            ] }
        ],
        challenge: { id: 'cong-thuc-mau-sap', kind: 'cuoi', type: 'crayonlab', title: 'Công thức màu sáp của bé', icon: 'b-crayon', pts: 10,
          desc: 'Thử thách cuối! Tự thiết kế cây sáp của riêng bé: nguyên liệu, màu, hình dáng, họa tiết và tên.' }
      },

      /* ================= VÙNG 3 ================= */
      {
        id: 'tai-che', name: 'Thành phố tái chế', color: 'ca-rot', place: 'Nhà máy tái chế',
        char: 'robo', charName: 'Rô-bốt Tái Chế', charRole: 'Kỹ sư tái chế',
        short: 'Thành phố nơi rác được phân loại đúng cách và biến thành đồ dùng mới.',
        learn: ['Phân loại giấy, nhựa, kim loại, hữu cơ', 'Quy trình tái chế', 'Tái sử dụng và giảm rác'],
        hello: 'Bíp bíp! Chào bé! Mình là Rô-bốt Tái Chế. Cùng làm sạch thành phố nhé!',
        story: ['Nhà máy tái chế của thành phố bỗng ngừng chạy.', 'Rác bị trộn lẫn lung tung, máy móc không phân loại kịp!', 'Rô-bốt Tái Chế cần bé giúp sắp xếp lại.'],
        badge: { name: 'Chiến binh tái chế', icon: 'b-recycle' },
        lessons: [
          { id: 'tc1', title: 'Rác là gì?', vis: ['chainhua', 'vochuoi', 'bao', 'lon'],
            text: 'Rác là những thứ ta không dùng nữa và bỏ đi, như vỏ chuối, giấy cũ, chai nhựa, lon nước.',
            quiz: mc('Thứ nào là rác?', ['Vỏ chuối đã ăn xong', 'Quyển sách đang đọc'], 'Vỏ chuối không dùng nữa nên là rác.') },
          { id: 'tc2', title: 'Bỏ rác vào đúng thùng', vis: 'bins',
            text: 'Mỗi loại rác có một thùng riêng. Bỏ rác vào đúng thùng thì dễ tái chế hơn.',
            quiz: mc('Rác nên bỏ vào đâu?', ['Đúng thùng rác', 'Ra ngoài đường'], 'Rác bỏ đúng thùng thì thành phố sạch đẹp.') },
          { id: 'tc3', title: 'Giấy, nhựa và kim loại', vis: ['carton', 'chainhua', 'lon'],
            text: 'Giấy là báo, vở, hộp. Nhựa là chai, nắp. Kim loại là lon nước. Rác sạch và khô thì tái chế được.',
            quiz: mc('Lon nước làm bằng gì?', ['Kim loại', 'Giấy', 'Nhựa'], 'Lon nước làm bằng kim loại.') },
          { id: 'tc4', title: 'Rác hữu cơ', vis: ['vochuoi', 'votrung', 'lakho', 'raucu'],
            text: 'Vỏ trái cây, rau thừa, lá khô là rác hữu cơ. Chúng biến thành phân bón cho cây.',
            quiz: mc('Rau củ thừa biến thành gì?', ['Phân bón cho cây', 'Chai nhựa'], 'Rau củ thừa ủ thành phân bón.') },
          { id: 'tc5', title: 'Rác được tái chế thế nào?', vis: 'process',
            text: 'Đầu tiên, người ta thu gom rác. Sau đó phân loại và làm sạch. Cuối cùng làm thành đồ mới. Chai nhựa cũ có thể thành áo mới!',
            quiz: mc('Bước đầu tiên là gì?', ['Thu gom rác', 'Làm đồ mới'], 'Phải thu gom rác trước.') },
          { id: 'tc6', title: 'Dùng lại đồ cũ', vis: ['loigiay', 'arrow', 'p-penholder'],
            text: 'Lõi giấy thành ống cắm bút. Hộp sữa chua thành chậu cây. Dùng lại đồ cũ thật vui!',
            link: { href: '#thu-thach', label: 'Xem đồ tái chế tự làm' },
            quiz: mc('Hộp sữa chua sạch làm được gì?', ['Chậu trồng cây', 'Ném xuống ao'], 'Hộp sữa chua làm chậu cây rất xinh.') },
          { id: 'tc7', title: 'Bớt rác đi nhé', vis: ['k-bag', 'p-bag', 'drop'],
            text: 'Đi chợ, bé mang túi vải. Uống nước bằng bình của mình. Như vậy sẽ có ít rác hơn!',
            quiz: mc('Đi chợ, bé nên mang gì?', ['Túi vải', 'Thêm túi nilon'], 'Túi vải dùng được nhiều lần.') }
        ],
        games: [
          { id: 'doi-quan-tai-che', kind: 'ngan', type: 'rush', title: 'Đội quân tái chế', icon: 'b-recycle', pts: 10, count: 14, seconds: 90,
            desc: 'Phân loại rác vào đúng thùng trước khi hết giờ. Đúng liên tiếp được khen to!' },
          { id: 'tai-su-dung', kind: 'ngan', type: 'reuse', title: 'Tìm đồ vật tái sử dụng', icon: 'p-penholder', pts: 10,
            desc: 'Tìm những đồ cũ còn dùng lại được và xem chúng biến thành gì.',
            rounds: [
              { title: 'Trong bếp', items: [{ art: 'hopsua', name: 'Hộp sữa chua sạch', to: 'p-sprout', use: 'Thành chậu ươm mầm.' }, { art: 'chainhua', name: 'Chai nhựa sạch', to: 'p-pot', use: 'Cắt đôi thành chậu cây (người lớn cắt).' }, { art: 'vochuoi', name: 'Vỏ chuối', no: 'Vỏ chuối để ủ phân, không làm đồ dùng.' }, { art: 'votrung', name: 'Vỏ trứng bẩn', no: 'Vỏ trứng vụn bỏ vào rác hữu cơ.' }, { art: 'khanban', name: 'Khăn giấy bẩn', no: 'Giấy bẩn không dùng lại được.' }, { art: 'loitao', name: 'Lõi táo', no: 'Lõi táo là rác hữu cơ.' }] },
              { title: 'Góc học tập', items: [{ art: 'loigiay', name: 'Lõi giấy', to: 'p-penholder', use: 'Thành ống cắm bút.' }, { art: 'carton', name: 'Hộp carton', to: 'p-car', use: 'Thành ô tô đồ chơi.' }, { art: 'vaivun', name: 'Vải vụn', to: 'p-bag', use: 'May thành túi vải.' }, { art: 'lakho', name: 'Lá khô', no: 'Lá khô có thể làm tranh, rồi ủ phân. Vòng này mình tìm đồ dùng nhé.' }, { art: 'vochuoi', name: 'Vỏ chuối', no: 'Vỏ chuối hỏng nhanh, đem ủ phân.' }, { art: 'raucu', name: 'Rau thừa', no: 'Rau thừa là rác hữu cơ.' }] },
              { title: 'Ngoài sân', items: [{ art: 'lon', name: 'Lon nhôm sạch', to: 'p-phone', use: 'Làm điện thoại dây đồ chơi.' }, { art: 'nap', name: 'Nắp chai', to: 'p-car', use: 'Làm bánh xe đồ chơi.' }, { art: 'day', name: 'Sợi dây', to: 'p-bag', use: 'Làm quai túi.' }, { art: 'loitao', name: 'Lõi táo', no: 'Lõi táo đem ủ phân.' }, { art: 'khanban', name: 'Khăn giấy bẩn', no: 'Khăn bẩn bỏ vào thùng rác.' }, { art: 'votrung', name: 'Vỏ trứng', no: 'Vỏ trứng là rác hữu cơ.' }] }
            ] },
          { id: 'giai-cuu-thanh-pho', kind: 'tuduy', type: 'choice', title: 'Giải cứu thành phố', icon: 'factory', pts: 10, count: 4,
            desc: 'Nếu là con, con sẽ chọn gì? Mỗi lựa chọn làm thành phố thay đổi.',
            scenes: [
              { art: 'chainhua', q: 'Bạn Bi uống xong chai nước và định vứt đi.', options: [{ t: 'Rửa sạch, bỏ vào thùng tái chế', ok: true, then: 'Chai đến nhà máy và thành đồ mới.' }, { t: 'Vứt xuống sông cho nhanh', then: 'Chai trôi ra biển, cá và rùa có thể mắc phải.' }, { t: 'Đốt chai đi', then: 'Nhựa cháy tạo khói độc, cả phố khó thở.' }] },
              { art: 'bao', q: 'Lớp học có một chồng giấy mới viết một mặt.', options: [{ t: 'Dùng mặt còn lại để vẽ nháp', ok: true, then: 'Tiết kiệm giấy là giữ lại thêm cây xanh.' }, { t: 'Vò lại ném đi hết', then: 'Phải chặt thêm cây để làm giấy mới.' }, { t: 'Trộn chung với rác thức ăn', then: 'Giấy bị bẩn, không tái chế được nữa.' }] },
              { art: 'vochuoi', q: 'Chợ có rất nhiều vỏ rau củ thừa.', options: [{ t: 'Gom riêng để ủ phân', ok: true, then: 'Phân ủ giúp vườn hoa thành phố tươi tốt.' }, { t: 'Bỏ chung với lon và chai', then: 'Rác tái chế bị bẩn và bốc mùi.' }, { t: 'Đổ xuống miệng cống', then: 'Cống tắc, mưa xuống là phố ngập.' }] },
              { art: 'k-bag', q: 'Đi mua đồ, cô bán hàng định lấy túi nilon.', options: [{ t: 'Đưa túi vải mang theo', ok: true, then: 'Thành phố bớt đi nhiều túi nilon.' }, { t: 'Xin thêm vài túi nữa', then: 'Túi nilon dùng một lúc nhưng rất lâu mới phân hủy.' }, { t: 'Lấy rồi thả cho gió bay', then: 'Túi mắc lên cây, làm tắc cống.' }] },
              { art: 'lon', q: 'Công viên có thùng rác đầy, bé cầm một lon rỗng.', options: [{ t: 'Giữ lại, tìm thùng khác để bỏ', ok: true, then: 'Công viên vẫn sạch cho mọi người chơi.' }, { t: 'Đặt bừa dưới ghế đá', then: 'Lon đọng nước, muỗi đến đẻ trứng.' }, { t: 'Đá lon ra đường', then: 'Người đi đường có thể vấp ngã.' }] }
            ] }
        ],
        challenge: { id: 'xay-thanh-pho', kind: 'cuoi', type: 'boss', title: 'Xây dựng thành phố xanh', icon: 'factory', pts: 10, scene: 'tai-che', boss: 'Quái Rác',
          desc: 'Thử thách cuối! Đuổi Quái Rác và xây lại thành phố xanh qua 3 chặng.',
          stages: [
            { type: 'pick', title: 'Chặng 1: Cái gì làm thành phố bẩn?', hint: 'Chạm vào TẤT CẢ thủ phạm.', items: [{ art: 'bag', name: 'Túi nilon vứt bừa', ok: true }, { art: 'factory', name: 'Khói bụi', ok: true }, { art: 'chainhua', name: 'Chai nhựa dưới cống', ok: true }, { art: 'tree', name: 'Cây xanh', ok: false, why: 'Cây giúp không khí trong lành.' }, { art: 'bird', name: 'Chim hót', ok: false, why: 'Chim không làm bẩn thành phố.' }, { art: 'k-bag', name: 'Túi vải', ok: false, why: 'Túi vải giúp bớt rác.' }] },
            { type: 'quiz', title: 'Chặng 2: Chọn giải pháp', list: [mc('Đường phố nhiều rác. Việc nào giúp lâu dài?', ['Đặt thùng phân loại và bỏ đúng thùng', 'Quét rác xuống cống', 'Che rác bằng tấm bạt'], 'Phân loại từ đầu thì rác được tái chế thay vì nằm trên đường.'), mc('Thành phố nóng và nhiều khói. Bé đề xuất gì?', ['Trồng thêm cây, đi bộ khi đường gần', 'Đốt lá khô', 'Chặt cây cho thoáng'], 'Cây cho bóng mát. Đi bộ không tạo khói.')] },
            { type: 'build', title: 'Chặng 3: Xây thành phố xanh', hint: 'Chọn đúng 4 thứ làm thành phố xanh hơn.', need: 4, items: [{ art: 'tree', name: 'Hàng cây', ok: true }, { art: 'b-bin', name: 'Thùng phân loại', ok: true }, { art: 'flower', name: 'Vườn hoa', ok: true }, { art: 'sun', name: 'Đèn năng lượng mặt trời', ok: true }, { art: 'bag', name: 'Quầy phát túi nilon', ok: false, why: 'Sẽ có thêm nhiều rác nilon.' }, { art: 'coal', name: 'Bãi đốt rác', ok: false, why: 'Đốt rác tạo khói độc.' }] }
          ] }
      },

      /* ================= VÙNG 4 ================= */
      {
        id: 'hanh-tinh', name: 'Hành tinh xanh', color: 'dau-biec', place: 'Trái Đất',
        char: 'earth', charName: 'Bạn Trái Đất', charRole: 'Người bảo vệ hành tinh',
        short: 'Khám phá rừng, biển, động vật và cách bảo vệ ngôi nhà chung Trái Đất.',
        learn: ['Cây xanh, động vật, hệ sinh thái', 'Nguồn nước và ô nhiễm', 'Tiết kiệm năng lượng'],
        hello: 'Chào bé! Mình là Trái Đất. Cùng mình làm cho hành tinh xanh hơn nhé!',
        story: ['Bạn Trái Đất đang hơi mệt: biển có rác, rừng thiếu cây.', 'Bạn ấy cần những siêu anh hùng nhí.', 'Bé sẵn sàng bảo vệ hành tinh xanh chưa?'],
        badge: { name: 'Sứ giả bảo vệ Trái Đất', icon: 'earth' },
        lessons: [
          { id: 'ht1', title: 'Trái Đất của mình', vis: ['earth'],
            text: 'Trái Đất là ngôi nhà chung của mọi người, cây cối và các con vật. Nhìn từ xa, Trái Đất có màu xanh dương của biển và xanh lá của rừng.',
            quiz: mc('Trái Đất là gì?', ['Ngôi nhà chung', 'Một quả bóng bay'], 'Trái Đất là ngôi nhà chung của chúng ta.') },
          { id: 'ht2', title: 'Cây xanh rất quý', vis: ['tree', 'sun', 'drop'],
            text: 'Cây cho bóng mát, cho quả ngọt và cho không khí trong lành. Chim và sóc cũng ở trên cây.',
            quiz: mc('Cây xanh cho ta điều gì?', ['Bóng mát', 'Khói bụi'], 'Cây xanh cho bóng mát và không khí trong lành.') },
          { id: 'ht3', title: 'Rừng, biển và ao hồ', vis: 'ecos',
            text: 'Rừng, biển và ao hồ là nhà của nhiều cây cối và con vật. Mình cùng giữ cho nơi đó sạch đẹp nhé!',
            quiz: mc('Trong khu rừng có gì?', ['Cây cối và con vật', 'Xe ô tô'], 'Khu rừng có cây và nhiều con vật.') },
          { id: 'ht4', title: 'Con vật sống ở đâu?', vis: ['fish', 'bird', 'rabbit'],
            text: 'Cá sống dưới nước. Chim làm tổ trên cây. Thỏ đào hang dưới đất.',
            quiz: mc('Cá sống ở đâu?', ['Dưới nước', 'Trên cây', 'Trong hang đất'], 'Cá sống dưới nước.') },
          { id: 'ht5', title: 'Rác làm bẩn môi trường', vis: ['factory', 'bag', 'chainhua'],
            text: 'Khói bụi, rác và nước bẩn làm môi trường bị ô nhiễm. Con vật và người dễ bị ốm.',
            quiz: mc('Vứt rác xuống sông thì sao?', ['Sông bị bẩn', 'Sông sạch hơn'], 'Rác làm bẩn nước sông.') },
          { id: 'ht6', title: 'Tiết kiệm nước', vis: ['drop', 'wave', 'fish'],
            text: 'Nước sạch rất quý. Bé nhớ khóa vòi nước khi đánh răng nhé!',
            quiz: mc('Khi đánh răng, bé nên làm gì?', ['Khóa vòi nước', 'Mở vòi suốt'], 'Khóa vòi để tiết kiệm nước.') },
          { id: 'ht7', title: 'Tiết kiệm điện', vis: ['bulb', 'sun'],
            text: 'Ra khỏi phòng, bé nhớ tắt đèn và tắt quạt. Ban ngày, ánh nắng giúp phòng sáng rồi!',
            quiz: mc('Ra khỏi phòng, bé nhớ làm gì?', ['Tắt đèn, tắt quạt', 'Bật thêm đèn'], 'Tắt đèn, tắt quạt là tiết kiệm điện.') },
          { id: 'ht8', title: 'Việc tốt cho Trái Đất', vis: ['sprout', 'k-bag', 'b-recycle'],
            text: 'Bé có thể trồng cây, bỏ rác đúng thùng và mang túi vải. Việc nhỏ cũng giúp Trái Đất vui!',
            link: { href: '#thu-thach', label: 'Xem thử thách xanh ở nhà' },
            quiz: mc('Việc nào tốt cho Trái Đất?', ['Trồng thêm cây', 'Vứt rác bừa bãi'], 'Trồng cây giúp Trái Đất xanh hơn.') }
        ],
        games: [
          { id: 'giai-cuu-hanh-tinh', kind: 'ngan', type: 'ocean', title: 'Giải cứu hành tinh', icon: 'turtle', pts: 10, trashCount: 7,
            desc: 'Nhặt rác trong biển và gỡ lưới cho các bạn sinh vật.',
            trash: [
              { art: 'chainhua', name: 'Chai nhựa', fact: 'Chai nhựa có thể trôi trên biển rất nhiều năm.' }, { art: 'bag', name: 'Túi nilon', fact: 'Rùa dễ nhầm túi nilon với sứa.' }, { art: 'lon', name: 'Lon nước', fact: 'Lon nhôm tái chế được nhiều lần.' },
              { art: 'hopsua', name: 'Hộp nhựa', fact: 'Hộp nhựa vỡ thành mảnh rất nhỏ.' }, { art: 'nap', name: 'Nắp chai', fact: 'Chim biển có thể tưởng nắp chai là thức ăn.' }, { art: 'daugoi', name: 'Chai dầu gội', fact: 'Dùng chai to, đổ thêm lại thì bớt rác.' }, { art: 'carton', name: 'Hộp giấy', fact: 'Giấy bẩn và ướt rất khó tái chế.' }
            ],
            animals: [{ art: 'turtle', name: 'Rùa biển', trapped: true }, { art: 'fish', name: 'Cá nhỏ', trapped: true }, { art: 'crab', name: 'Bạn cua', trapped: false }, { art: 'jelly', name: 'Bạn sứa', trapped: false }] },
          { id: 'bao-ve-dong-vat', kind: 'ngan', type: 'forest', title: 'Bảo vệ động vật', icon: 'rabbit', pts: 10,
            desc: 'Đưa các bạn động vật bị lạc về đúng nhà của mình.',
            homes: { dat: 'Mặt đất', nuoc: 'Ao nước', troi: 'Bầu trời' },
            items: [
              { art: 'rabbit', name: 'Thỏ', home: 'dat', why: 'Thỏ chạy nhảy và đào hang dưới đất.' }, { art: 'fish', name: 'Cá', home: 'nuoc', why: 'Cá thở bằng mang, phải ở trong nước.' },
              { art: 'frog', name: 'Ếch', home: 'nuoc', why: 'Ếch đẻ trứng dưới nước.' }, { art: 'turtle', name: 'Rùa', home: 'nuoc', why: 'Rùa này sống ở ao, thích bơi lội.' },
              { art: 'bird', name: 'Chim', home: 'troi', why: 'Chim bay lượn và làm tổ trên cao.' }, { art: 'butterfly', name: 'Bướm', home: 'troi', why: 'Bướm bay đi tìm hoa.' },
              { art: 'bee', name: 'Ong', home: 'troi', why: 'Ong bay đi hút mật, giúp hoa kết quả.' }, { art: 'mushroom', name: 'Cây nấm', home: 'dat', why: 'Nấm mọc trên đất ẩm.' }
            ],
            slots: [{ home: 'troi', x: 22, y: 18 }, { home: 'troi', x: 50, y: 12 }, { home: 'troi', x: 78, y: 22 }, { home: 'dat', x: 14, y: 68 }, { home: 'dat', x: 38, y: 78 }, { home: 'nuoc', x: 64, y: 70 }, { home: 'nuoc', x: 86, y: 74 }, { home: 'nuoc', x: 74, y: 88 }] },
          { id: 'song-xanh', kind: 'tuduy', type: 'memory', title: 'Thử thách sống xanh', icon: 'b-cards', pts: 10, count: 6,
            desc: 'Lật thẻ tìm hai hình giống nhau, khám phá thông tin rồi trả lời câu hỏi nhỏ.',
            cards: [
              { art: 'drop', name: 'Tiết kiệm nước', info: 'Khóa vòi khi đánh răng giúp tiết kiệm nhiều nước sạch.', q: 'Đang xoa xà phòng thì vòi nước nên...', a: ['Khóa lại', 'Mở to'] },
              { art: 'bulb', name: 'Tiết kiệm điện', info: 'Tắt đèn, tắt quạt khi ra khỏi phòng.', q: 'Phòng không có ai thì đèn nên...', a: ['Tắt', 'Bật'] },
              { art: 'tree', name: 'Trồng cây', info: 'Cây hút khí carbonic và thải ra khí oxy.', q: 'Cây xanh giúp không khí...', a: ['Trong lành hơn', 'Nhiều khói hơn'] },
              { art: 'k-bag', name: 'Túi vải', info: 'Một túi vải có thể dùng đi dùng lại rất lâu.', q: 'Đi chợ nên mang...', a: ['Túi vải', 'Không mang gì, xin túi nilon'] },
              { art: 'b-bin', name: 'Phân loại rác', info: 'Rác sạch, khô và đúng loại dễ được tái chế.', q: 'Vỏ chuối bỏ vào thùng...', a: ['Hữu cơ', 'Nhựa'] },
              { art: 'turtle', name: 'Giữ biển sạch', info: 'Rác trên đường có thể theo mưa trôi ra biển.', q: 'Đi biển, rác của mình thì...', a: ['Mang về bỏ thùng', 'Chôn trong cát'] },
              { art: 'bee', name: 'Bảo vệ ong', info: 'Ong thụ phấn giúp nhiều loài cây kết quả.', q: 'Thấy tổ ong ngoài vườn, bé nên...', a: ['Tránh xa và báo người lớn', 'Chọc cho vỡ'] }
            ] }
        ],
        challenge: { id: 'kien-tao-trai-dat', kind: 'cuoi', type: 'boss', title: 'Nhà kiến tạo Trái Đất', icon: 'earth', pts: 10, scene: 'hanh-tinh', boss: 'Quái Ô Nhiễm',
          desc: 'Trùm cuối! Quái Ô Nhiễm đang phủ khu rừng. Vận dụng mọi điều đã học để giải cứu.',
          stages: [
            { type: 'pick', title: 'Chặng 1: Nhận diện nguyên nhân', hint: 'Chạm vào TẤT CẢ nguyên nhân gây ô nhiễm.', items: [{ art: 'factory', name: 'Khói thải', ok: true }, { art: 'chainhua', name: 'Rác nhựa', ok: true }, { art: 'daugoi', name: 'Nước xà phòng đổ xuống suối', ok: true }, { art: 'cloudrain', name: 'Mưa sạch', ok: false, why: 'Mưa cho cây nước uống.' }, { art: 'butterfly', name: 'Bướm bay', ok: false, why: 'Bướm giúp hoa thụ phấn.' }, { art: 'seed', name: 'Hạt giống', ok: false, why: 'Hạt giống sẽ thành cây xanh.' }] },
            { type: 'sort', title: 'Chặng 2: Dọn những vật gây hại', hint: 'Mỗi món: gây hại hay có ích cho rừng?', items: [{ art: 'bag', name: 'Túi nilon', ok: false }, { art: 'lakho', name: 'Lá khô', ok: true }, { art: 'lon', name: 'Lon rỉ', ok: false }, { art: 'bee', name: 'Đàn ong', ok: true }, { art: 'nap', name: 'Nắp nhựa', ok: false }, { art: 'sprout', name: 'Cây non', ok: true }] },
            { type: 'quiz', title: 'Chặng 3: Chọn giải pháp', list: [mc('Suối trong rừng bị đổ rác. Nên làm gì?', ['Báo người lớn, cùng dọn và đặt thùng rác', 'Lấp suối đi', 'Mặc kệ, mưa sẽ cuốn'], 'Mưa chỉ đưa rác đi chỗ khác. Phải dọn và ngăn rác mới.'), mc('Đi cắm trại xong, đống lửa và rác nên thế nào?', ['Nhờ người lớn dập lửa, mang rác về', 'Để lửa cháy tiếp', 'Giấu rác trong bụi'], 'Lửa còn lại có thể gây cháy rừng.')] },
            { type: 'build', title: 'Chặng 4: Khôi phục khu rừng', hint: 'Chọn đúng 4 thứ giúp rừng sống lại.', need: 4, items: [{ art: 'tree', name: 'Trồng cây', ok: true }, { art: 'flower', name: 'Gieo hoa', ok: true }, { art: 'drop', name: 'Suối sạch', ok: true }, { art: 'bird', name: 'Tổ chim', ok: true }, { art: 'factory', name: 'Nhà máy xả khói', ok: false, why: 'Khói làm rừng ốm.' }, { art: 'bag', name: 'Bãi rác', ok: false, why: 'Rác làm đất và nước bẩn.' }] }
          ] }
      }
    ],

    /* Vật phẩm mở khóa khi chơi (không mua bằng tiền).
       rule.t: free | stars (n) | level (n) | badge (zone) | badges (n) | game (id, stars?) | title | xp (n) */
    rewards: [
      { id: 'nv-mam', kind: 'char', art: 'mam', name: 'Nhân vật Mầm Xanh', rule: { t: 'badge', zone: 'sac-mau' } },
      { id: 'nv-eco', kind: 'char', art: 'eco', name: 'Nhân vật Giáo sư ECO', rule: { t: 'badge', zone: 'phep-thuat' } },
      { id: 'nv-robo', kind: 'char', art: 'robo', name: 'Nhân vật Rô-bốt Tái Chế', rule: { t: 'badge', zone: 'tai-che' } },
      { id: 'nv-earth', kind: 'char', art: 'earth', name: 'Nhân vật Bạn Trái Đất', rule: { t: 'badge', zone: 'hanh-tinh' } },
      { id: 'nv-hero', kind: 'char', art: 'hero', name: 'Bé Sáp siêu anh hùng', rule: { t: 'game', id: 'kien-tao-trai-dat', stars: 3 } },
      { id: 'khung-la', kind: 'frame', art: 'leaf', name: 'Khung lá xanh', rule: { t: 'stars', n: 6 } },
      { id: 'khung-sao', kind: 'frame', art: 'b-star', name: 'Khung ngôi sao', rule: { t: 'stars', n: 20 } },
      { id: 'khung-cau-vong', kind: 'frame', art: 'b-rainbow', name: 'Khung cầu vồng', rule: { t: 'level', n: 3 } },
      { id: 'khung-vang', kind: 'frame', art: 'i-passport', name: 'Khung vàng Nhà khám phá', rule: { t: 'title' } },
      { id: 'ho-chieu-bien', kind: 'theme', art: 'wave', name: 'Hộ chiếu Biển xanh', rule: { t: 'level', n: 2 } },
      { id: 'ho-chieu-rung', kind: 'theme', art: 'tree', name: 'Hộ chiếu Rừng xanh', rule: { t: 'badges', n: 2 } },
      { id: 'ho-chieu-cau-vong', kind: 'theme', art: 'b-rainbow', name: 'Hộ chiếu Cầu vồng', rule: { t: 'level', n: 4 } },
      { id: 'deco-cau-vong', kind: 'deco', art: 'b-rainbow', name: 'Cầu vồng trên bản đồ', rule: { t: 'game', id: 'truy-tim-sac-mau' } },
      { id: 'deco-khinh-khi-cau', kind: 'deco', art: 'b-star', name: 'Khinh khí cầu trên bản đồ', rule: { t: 'stars', n: 12 } },
      { id: 'deco-coi-xay-gio', kind: 'deco', art: 'factory', name: 'Cối xay gió trên bản đồ', rule: { t: 'game', id: 'doi-quan-tai-che' } },
      { id: 'deco-thuyen', kind: 'deco', art: 'boat', name: 'Thuyền buồm trên bản đồ', rule: { t: 'game', id: 'giai-cuu-hanh-tinh' } },
      { id: 'deco-dan-chim', kind: 'deco', art: 'bird', name: 'Đàn chim trên bản đồ', rule: { t: 'game', id: 'bao-ve-dong-vat' } }
    ]
  };
})();
