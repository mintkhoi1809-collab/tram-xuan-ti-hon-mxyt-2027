export const STORAGE_KEY = 'mxyt_2027_tram_xuan_ti_hon_v2_tet';

export const PHASES = [
  '1. Chuẩn bị ý tưởng',
  '2. Lập kế hoạch & phân công nhân sự',
  '3. Mua sắm & chuẩn bị dụng cụ',
  '4. Thiết kế & trang trí gian hàng',
  '5. Chạy thử trò chơi (Dry-run)',
  '6. Tổ chức vận hành chính thức',
  '7. Tổng kết & đánh giá',
];

export const CATEGORY_COLORS = {
  'Dụng cụ trò chơi': '#D72638',
  'Trang trí gian hàng': '#F59E0B',
  'Vật dụng hỗ trợ vận hành': '#15803D',
  'Phần thưởng': '#EA580C',
  'Vật tư dự phòng': '#0284C7',
};

export const TET_BLESSINGS = [
  { title: 'Chúc Mừng Năm Mới!', text: 'Vạn sự như ý – An khang thịnh vượng – Cả năm tràn ngập tiếng cười!' },
  { title: 'Xuân Sum Vầy!', text: 'Gia đình luôn mạnh khỏe, bình an, ấm áp và yêu thương đong đầy.' },
  { title: 'Học Giỏi, Chăm Ngoan!', text: 'Chúc các bé thiếu nhi hay ăn chóng lớn, vâng lời ông bà cha mẹ và đạt thật nhiều điểm 10!' },
  { title: 'Tấn Tài Tấn Lộc!', text: 'Xuân mới gõ cửa mang theo may mắn, năng lượng tích cực và thành công rực rỡ.' },
  { title: 'Hội Xuân Rộn Ràng!', text: 'Chúc chiến dịch Mùa Xuân Yêu Thương 2027 thành công tốt đẹp, lan tỏa niềm vui đến mọi em nhỏ!' },
  { title: 'Phúc Lộc Thọ Toàn!', text: 'Một năm mới tươi sáng như hoa mai nở rộ, ngọt ngào như mứt Tết quê hương.' },
];

export const ZONES = {
  welcome: {
    title: 'Khu 1: Cổng Chào & Tiếp Đón (1.5m × 1.5m)',
    desc: 'Đặt tại góc trái mặt tiền gian hàng. Treo bảng hiệu "TRẠM XUÂN TÍ HON", hoa mai giấy, đèn lồng đỏ, câu đối xuân. Chiến sĩ chào đón, phát phiếu "Hộ Chiếu Hái Lộc" và hướng dẫn ngắn gọn trong 15 giây.',
    safety: 'Cố định chắc chắn chân cổng chào bằng bao cát hoặc buộc chặt vào trụ rạp, không để khung sắt lộ cạnh sắc. Mở nhạc Tết thiếu nhi âm lượng vừa phải.',
  },
  queue: {
    title: 'Khu 2: Khu Chờ An Toàn (4m × 1m)',
    desc: 'Hành lang đệm phía trước giúp các bé xếp hàng theo làn chữ U một chiều. Dán vạch dấu chân hoa mai màu sắc xuống sàn giúp bé hào hứng đứng đúng hàng không chen lấn.',
    safety: 'Dùng dây cờ vải mềm để phân làn (tuyệt đối không dùng cọc sắt/dây kẽm). Phụ huynh đứng quan sát phía ngoài dây cờ.',
  },
  game1: {
    title: 'Trạm 1: Thảy Vòng Đón Lộc',
    desc: 'Bố trí 2–3 làn ném song song hướng vào phía tường/trong gian hàng. Dán 2 vạch màu: Đỏ (1.0m cho bé 4–7 tuổi) và Xanh (1.5m cho bé 8–12 tuổi).',
    safety: 'Vòng nhựa dẻo bo tròn, chai nhựa đổ 1/2 cát để vững đáy và bọc giấy đỏ. Hướng ném quay vào trong, tuyệt đối không hướng ra lối đi.',
  },
  game2: {
    title: 'Trạm 2: Săn Cá Mùa Xuân',
    desc: 'Bể phao tròn 1.5m đặt giữa gian hàng (dùng KHÔ lót vải xanh dương mô phỏng mặt hồ), xung quanh trải thảm xốp êm cho 4–5 bé ngồi câu cùng lúc.',
    safety: 'KHÔNG đổ nước thật để tránh trơn trượt và ướt quần áo. Nam châm đầu cần câu bọc vải nỉ kín tránh nuốt dị vật; dây câu ngắn 35cm tránh vướng.',
  },
  game3: {
    title: 'Trạm 3: Đập Lon Rước Xuân',
    desc: '2 bàn xếp đặt tháp 6 ly giấy dày (3–2–1). Vạch ném 1.5m (5–7 tuổi) và 2.2m (8–12 tuổi). Có tấm lưới chắn phía sau bàn giữ bóng gọn gàng.',
    safety: 'Chỉ dùng ly giấy dày tái chế (CẤM dùng lon thiếc cạnh sắc) và bóng vải/nhựa mềm nhẹ Ø7cm để không gây đau nếu văng trúng.',
  },
  game4: {
    title: 'Trạm 4: Hộp Bí Mật Ngày Tết',
    desc: 'Đặt 2 thùng quà carton khoét lỗ trên bàn thấp 60cm vừa tầm trẻ em. Mở mặt sau để quản trò thay 12 vật dụng Tết an toàn kết hợp thẻ đố vui dân gian.',
    safety: 'Viền lỗ khoét bọc xốp mềm/vải nỉ tránh xước tay bé. Lau khử khuẩn đồ vật trong hộp bằng khăn giấy ướt kháng khuẩn mỗi 60 phút.',
  },
  prize: {
    title: 'Khu 4: Cây Mai Hái Lộc & Nhận Thưởng (1.5m × 1.5m)',
    desc: 'Đặt tại lối ra bên phải. Bố trí Cây Mai vàng treo 60 bao lì xì rực rỡ và bàn quà chia sẵn 3 rổ (Mầm Xuân / Lộc Xuân / Đại Cát) để phát cực nhanh.',
    safety: 'Kiểm tra kỹ hạn sử dụng mọi loại bánh kẹo; tránh kẹo cứng tròn nhỏ dễ hóc cho bé dưới 5 tuổi. Có góc check-in Xuân nhanh cùng gia đình.',
  },
  storage: {
    title: 'Khu 5: Kho Vật Tư & Hậu Cần (6m × 0.8m)',
    desc: 'Nằm sau rèm/vách chắn phía sau các trạm. Chứa quà dự phòng, bộ dụng cụ thay thế, thùng nước uống cho chiến sĩ và túi sơ cứu y tế cơ bản.',
    safety: 'Cấm trẻ em đi vào khu hậu cần. Để sẵn số liên hệ khẩn của Ban Sức khỏe (10 chiến sĩ) để hỗ trợ tức thì.',
  },
};

export function getDefaultState() {
  return {
    meta: {
      eventDate: '[Chưa chốt — VD: Tháng 01/2027]',
      location: '[Chưa chốt — Sân trường Tiểu học địa phương]',
      scale: '150 – 200 lượt thiếu nhi (< 12 tuổi)',
    },
    budgetMode: 'standard',
    games: [
      {
        id: 'g1',
        icon: 'ring',
        name: 'Trạm 1: Thảy Vòng Đón Lộc',
        goal: 'Rèn luyện khả năng ước lượng khoảng cách, sự khéo léo cổ tay và tính kiên nhẫn.',
        age: '4 – 12 tuổi (Vạch Đỏ 1.0m cho 4–7t; Vạch Xanh 1.5m cho 8–12t)',
        players: '2 – 3 bé / lượt (2–3 làn song song)',
        duration: '1.5 – 2 phút / lượt',
        tools: '15 chai nhựa 500ml đổ 1/2 cát bọc giấy đỏ dán chữ Phúc–Lộc–Thọ; 15 vòng nhựa dẻo bo tròn Ø18cm; băng keo màu dán vạch.',
        rules: [
          'Bé xếp hàng, đưa Hộ Chiếu Hái Lộc cho chiến sĩ và nhận 5 chiếc vòng nhựa dẻo.',
          'Đứng sau vạch quy định tương ứng độ tuổi (không giẫm vạch).',
          'Lần lượt tung từng vòng về phía dãy chai lộc phía trước.',
          'Hết 5 vòng, chiến sĩ cùng bé đếm số vòng lọt hẳn xuống cổ chai.',
          'Đóng dấu sticker lên Hộ Chiếu và di chuyển sang trạm tiếp theo.',
        ],
        scoring: '≥ 2 vòng lọt chai: Thắng (Dấu Mai Vàng = 2đ) • 0–1 vòng: Hoàn thành (Dấu Hoa Đào = 1đ). Tích điểm đổi quà tại Cây Mai.',
        fallback: 'Nếu hàng chờ > 10 bé: rút xuống 3 vòng/bé và mở rộng thành 3 làn; chiến sĩ hỗ trợ dựng chai ngay sau mỗi lượt.',
      },
      {
        id: 'g2',
        icon: 'fish',
        name: 'Trạm 2: Săn Cá Mùa Xuân',
        goal: 'Rèn sự tập trung, phối hợp tay – mắt; đặc biệt hấp dẫn nhóm bé nhỏ 4–8 tuổi và dễ tạo cảm giác chiến thắng.',
        age: '4 – 12 tuổi (Đặc biệt yêu thích ở nhóm 4–9 tuổi)',
        players: '4 – 5 bé cùng câu quanh hồ phao',
        duration: '1 phút câu + 30 giây đếm (~1.5 phút/lượt)',
        tools: '1 bể phao tròn Ø1.5m (dùng KHÔ lót vải xanh dương); 30 cá xốp EVA gắn kẹp bọc kín băng keo; 6 cần câu gỗ 50cm nam châm bọc vải nỉ; 5 rổ nhỏ; đồng hồ bấm giờ.',
        rules: [
          'Tối đa 5 bé ngồi quanh mép hồ trên thảm xốp, mỗi bé nhận 1 cần câu và 1 rổ nhựa.',
          'Khi quản trò hô "Bắt đầu!" và bấm 60 giây, các bé dùng cần câu hút cá bỏ vào rổ mình.',
          'Không dùng tay bốc cá, không kéo cá từ cần câu của bạn bên cạnh.',
          'Hết 60 giây, nghe tiếng chuông/còi thì dừng tay để chiến sĩ đếm cá.',
          'Thả cá lại hồ, nhận dấu Hộ Chiếu và rời trạm theo chiều một chiều.',
        ],
        scoring: '4–7 tuổi câu ≥ 4 con, 8–12 tuổi câu ≥ 6 con (hoặc câu được Cá Chép Vàng): Dấu Mai Vàng (2đ) • Dưới mức trên: Dấu Hoa Đào (1đ).',
        fallback: 'Giờ cao điểm rút xuống 45 giây/lượt và tăng lên 6 cần; luôn giữ sẵn 2 cần câu dự phòng để đổi ngay nếu rối dây.',
      },
      {
        id: 'g3',
        icon: 'cans',
        name: 'Trạm 3: Đập Lon Rước Xuân',
        goal: 'Giải phóng năng lượng tích cực, rèn độ chính xác, tạo hiệu ứng âm thanh sôi động thu hút trẻ em từ xa.',
        age: '5 – 12 tuổi (Vạch Đỏ 1.5m cho 5–7t; Vạch Xanh 2.2m cho 8–12t)',
        players: '2 bé / lượt (2 bàn tháp độc lập)',
        duration: '1 phút / lượt',
        tools: '20 ly giấy dày dán giấy đỏ–vàng (KHÔNG dùng lon thiếc); 8 bóng vải mềm/nhựa mềm Ø7cm; 2 bàn xếp; 1 lưới chắn bóng phía sau bàn.',
        rules: [
          'Chiến sĩ xếp nhanh 6 ly giấy thành kim tự tháp 3 tầng (3–2–1) trên mặt bàn.',
          'Bé đứng sau vạch quy định theo độ tuổi và nhận 3 quả bóng mềm.',
          'Ném lần lượt 3 quả bóng sao cho làm đổ càng nhiều ly càng tốt.',
          'Chiến sĩ đếm số ly đổ/rơi khỏi vị trí, đóng dấu Hộ Chiếu và xếp lại tháp trong 10 giây.',
        ],
        scoring: 'Đổ đủ 6 ly (hoặc ≥ 5 ly với bé 5–7 tuổi): Dấu Mai Vàng (2đ) • Đổ 1–4 ly hoặc tham gia đủ 3 lượt ném: Dấu Hoa Đào (1đ).',
        fallback: 'Chuẩn bị sẵn 2 bộ ly dự phòng để thay nhanh; nếu ngoài trời gió to, dán 1 đồng xu/sỏi nhỏ cố định dưới đáy ly để chống bay.',
      },
      {
        id: 'g4',
        icon: 'box',
        name: 'Trạm 4: Hộp Bí Mật Ngày Tết',
        goal: 'Kích thích xúc giác, trí tưởng tượng và ôn kiến thức gần gũi về Tết cổ truyền; phù hợp cả khi trời nắng.',
        age: '5 – 12 tuổi',
        players: '2 bé / lượt (2 hộp bí mật song song)',
        duration: '1 – 1.5 phút / lượt',
        tools: '2 thùng carton trang trí Hộp Quà Tết khoét lỗ bọc xốp mềm; 12 đồ vật an toàn (mô hình bánh tét vải, quýt nhựa, gấu bông mini, bút sáp, thước dẻo, muỗng nhựa...); 20 thẻ đố vui Tết.',
        rules: [
          'Quản trò đặt bí mật 1 vật dụng quen thuộc vào mặt sau hộp (bé không nhìn thấy).',
          'Bé đưa 1 bàn tay vào lỗ tròn bọc xốp mềm, sờ và cảm nhận vật trong tối đa 20 giây.',
          'Bé đọc tên đồ vật (tối đa 2 lần đoán; quản trò có thể gợi ý vui nếu bé nhỏ lúng túng).',
          'Mỗi lượt đoán 2 vật (hoặc 1 vật + trả lời 1 câu đố vui dân gian ngày Tết).',
          'Mở hộp công bố kết quả, khen ngợi và đóng dấu Hộ Chiếu cho bé.',
        ],
        scoring: 'Đoán đúng 2/2 (hoặc 1/2 với bé 4–6 tuổi): Dấu Mai Vàng (2đ) • Đoán đúng 0–1: Dấu Hoa Đào (1đ).',
        fallback: 'Nếu đông: giảm còn đoán 1 vật/bé (30 giây/lượt). Lau sát khuẩn vật dụng bằng khăn ướt kháng khuẩn mỗi 60 phút.',
      },
    ],
    tasks: [
      { id: 't1', phase: PHASES[0], title: 'Chốt chủ đề "Trạm Xuân Tí Hon" & bộ 4 trò chơi với Ban Hội chợ', owner: 'Trưởng gian hàng', deadline: 'T-14 ngày', output: 'Văn bản chốt concept & 4 trò chơi', status: 'done' },
      { id: 't2', phase: PHASES[0], title: 'Thiết kế mẫu Hộ Chiếu Hái Lộc, bảng hiệu & sơ đồ 6m×4m', owner: 'Tổ Trang trí / Thiết kế', deadline: 'T-12 ngày', output: 'File in bạt Hiflex & phiếu A6', status: 'done' },
      { id: 't3', phase: PHASES[1], title: 'Họp Ban Hội chợ (12 chiến sĩ) phân chia vị trí & ca trực', owner: 'Trưởng gian hàng', deadline: 'T-10 ngày', output: 'Bảng phân công chi tiết có SĐT', status: 'in_progress' },
      { id: 't4', phase: PHASES[1], title: 'Trình duyệt bảng dự trù kinh phí (chọn PA Tiêu chuẩn / Tiết kiệm)', owner: 'QL Tài chính & Vật tư', deadline: 'T-10 ngày', output: 'Dự toán được BCH phê duyệt', status: 'in_progress' },
      { id: 't5', phase: PHASES[1], title: 'Liên hệ Ban Thanh niên (mượn rạp/bàn) & Ban Sức khỏe (phối hợp sơ cứu)', owner: 'Trưởng gian hàng', deadline: 'T-9 ngày', output: 'Xác nhận hỗ trợ liên ban', status: 'todo' },
      { id: 't6', phase: PHASES[2], title: 'Thu gom vật liệu tái chế (chai nhựa 500ml, thùng carton sạch)', owner: 'QL Tài chính & Vật tư', deadline: 'T-8 ngày', output: 'Đủ 20 chai sạch & 4 thùng carton', status: 'todo' },
      { id: 't7', phase: PHASES[2], title: 'Mua sắm dụng cụ trò chơi, vật tư tiêu hao và bánh kẹo/vở làm quà', owner: 'QL Tài chính & Vật tư', deadline: 'T-6 ngày', output: 'Đủ vật tư + hóa đơn đầy đủ', status: 'todo' },
      { id: 't8', phase: PHASES[2], title: 'Chế tạo bộ cá xốp, 6 cần câu nam châm bọc nỉ, hộp bí mật bọc xốp', owner: 'Người quản lý trò chơi', deadline: 'T-5 ngày', output: 'Bộ dụng cụ hoàn chỉnh, kiểm tra an toàn', status: 'todo' },
      { id: 't9', phase: PHASES[3], title: 'Làm thủ công hoa mai/đào giấy, dây cờ, treo 60 bao lì xì lên Cây Mai', owner: 'Nhóm Trang trí & Hỗ trợ', deadline: 'T-4 ngày', output: 'Đủ bộ trang trí sẵn sàng lắp ráp', status: 'todo' },
      { id: 't10', phase: PHASES[3], title: 'Đóng gói phân loại sẵn 3 hạng quà (Mầm Xuân / Lộc Xuân / Đại Cát)', owner: 'Người phụ trách phát thưởng', deadline: 'T-3 ngày', output: '170–190 phần quà phân rổ rõ ràng', status: 'todo' },
      { id: 't11', phase: PHASES[4], title: 'Chạy thử (Dry-run) toàn bộ 4 trò chơi, đo thời gian thực tế mỗi lượt', owner: 'Toàn bộ thành viên gian hàng', deadline: 'T-2 ngày', output: 'Xác nhận luật chơi dễ hiểu, không lỗi', status: 'todo' },
      { id: 't12', phase: PHASES[4], title: 'Kiểm tra an toàn 100% dụng cụ (cạnh sắc, nam châm, hạn dùng kẹo)', owner: 'Trưởng gian hàng + Ban Sức khỏe', deadline: 'T-1 ngày', output: 'Biên bản kiểm duyệt an toàn đạt 100%', status: 'todo' },
      { id: 't13', phase: PHASES[5], title: 'Dựng khung gian hàng, treo bạt, trải thảm xốp & dán vạch khoảng cách', owner: 'Cả nhóm + hỗ trợ Ban Thanh niên', deadline: 'Ngày D (06:00–07:15)', output: 'Gian hàng hoàn thiện trước khai mạc 30 phút', status: 'todo' },
      { id: 't14', phase: PHASES[5], title: 'Vận hành chính thức 4 trạm, điều phối hàng chờ & đổi quà Cây Mai', owner: 'Tất cả vị trí theo ca', deadline: 'Ngày D (07:45–11:30)', output: 'Phục vụ 150–200 lượt bé, 0 sự cố an toàn', status: 'todo' },
      { id: 't15', phase: PHASES[5], title: 'Thu dọn mặt bằng, kiểm kê vật tư còn lại, phân loại rác sạch sẽ', owner: 'Toàn bộ thành viên gian hàng', deadline: 'Ngày D (11:30–12:15)', output: 'Bàn giao mặt bằng sạch đẹp cho trường', status: 'todo' },
      { id: 't16', phase: PHASES[6], title: 'Quyết toán thu chi thực tế kèm hóa đơn chứng từ', owner: 'QL Tài chính & Vật tư', deadline: 'T+1 ngày', output: 'Bảng quyết toán khớp 100% ngân sách', status: 'todo' },
      { id: 't17', phase: PHASES[6], title: 'Họp rút kinh nghiệm và nộp báo cáo tổng kết cho BTC MXYT 2027', owner: 'Trưởng gian hàng', deadline: 'T+2 ngày', output: 'Báo cáo tổng kết hoàn chỉnh', status: 'todo' },
    ],
    roles: [
      { id: 'r1', name: 'Trưởng gian hàng', qty: '1 (đề xuất)', duties: 'Điều hành chung toàn gian hàng; phân ca trực; duyệt an toàn trước giờ G; làm đầu mối phối hợp BTC, Ban Thanh niên và Ban Sức khỏe; xử lý sự cố phát sinh.', requirements: 'Kỹ năng tổ chức, bình tĩnh, bao quát tốt, quyết đoán trong xử lý tình huống.' },
      { id: 'r2', name: 'Người quản lý trò chơi', qty: '2–3 (đề xuất)', duties: 'Trực tiếp phụ trách kỹ thuật 4 trạm: giải thích luật, bấm giờ, tính điểm công bằng, đóng dấu Hộ Chiếu, xếp lại tháp/chai nhanh giữa các lượt.', requirements: 'Năng động, vui vẻ, giọng nói rõ ràng, yêu trẻ em, thao tác nhanh nhẹn.' },
      { id: 'r3', name: 'Người hướng dẫn & điều phối người chơi', qty: '1–2 (đề xuất)', duties: 'Đứng tại Cổng Chào & Khu Chờ: phát Hộ Chiếu Hái Lộc, hướng dẫn bé xếp hàng làn chữ U, phân luồng sang trạm trống, giao lưu hoạt náo.', requirements: 'Thân thiện, nắm bắt tâm lý thiếu nhi, hoạt náo tốt, kiên nhẫn.' },
      { id: 'r4', name: 'Người phụ trách phát thưởng', qty: '1 (đề xuất)', duties: 'Quản lý khu Cây Mai Hái Lộc: kiểm tra điểm dấu trên Hộ Chiếu, trao đúng hạng quà (Mầm Xuân / Lộc Xuân / Đại Cát), báo tồn kho khi quà còn 25%, hỗ trợ chụp ảnh.', requirements: 'Cẩn thận, niềm nở, biết động viên để bé nào cũng vui vẻ nhận quà.' },
      { id: 'r5', name: 'Người quản lý tài chính & vật tư', qty: '1 (đề xuất)', duties: 'Lập dự toán, trực tiếp mua sắm, lưu giữ hóa đơn chứng từ, quản lý kho hậu cần phía sau gian hàng, cấp phát dự phòng và quyết toán sau sự kiện.', requirements: 'Trung thực, tỉ mỉ, quản lý sổ sách và chi tiêu rõ ràng.' },
      { id: 'r6', name: 'Nhân sự hỗ trợ & dự phòng', qty: '1–2 (đề xuất)', duties: 'Hỗ trợ dựng/tháo dỡ gian hàng; thế chỗ cho chiến sĩ nghỉ 15 phút/ca; giám sát an toàn trẻ nhỏ dưới 6 tuổi; lau khử khuẩn dụng cụ; hỗ trợ đón phụ huynh khi có trẻ lạc.', requirements: 'Linh hoạt, nhiệt tình, có sức khỏe tốt, sẵn sàng ứng biến mọi vị trí.' },
    ],
    members: [
      { id: 'm1', name: '', role: 'Trưởng gian hàng', station: 'Điều phối tổng & An toàn', shift: 'Ca 1 + Ca 2', phone: '' },
      { id: 'm2', name: '', role: 'Người quản lý trò chơi', station: 'Trạm 1 (Thảy Vòng) & Trạm 2 (Săn Cá)', shift: 'Ca 1', phone: '' },
      { id: 'm3', name: '', role: 'Người quản lý trò chơi', station: 'Trạm 3 (Đập Lon) & Trạm 4 (Hộp Bí Mật)', shift: 'Ca 1', phone: '' },
      { id: 'm4', name: '', role: 'Người hướng dẫn & điều phối người chơi', station: 'Cổng Chào & Khu Chờ', shift: 'Ca 1', phone: '' },
      { id: 'm5', name: '', role: 'Người phụ trách phát thưởng', station: 'Cây Mai Hái Lộc & Bàn Quà', shift: 'Ca 1', phone: '' },
      { id: 'm6', name: '', role: 'Người quản lý tài chính & vật tư', station: 'Kho Hậu Cần & Quyết toán', shift: 'Toàn buổi', phone: '' },
      { id: 'm7', name: '', role: 'Nhân sự hỗ trợ & dự phòng', station: 'Hỗ trợ luân phiên / An toàn bé nhỏ', shift: 'Ca 2', phone: '' },
      { id: 'm8', name: '', role: 'Nhân sự hỗ trợ & dự phòng', station: 'Hỗ trợ luân phiên / Hậu cần', shift: 'Ca 2', phone: '' },
    ],
    items: [
      { id: 'i1', cat: 'Dụng cụ trò chơi', name: 'Vòng nhựa dẻo bo tròn (đường kính 18cm)', unit: 'Chiếc', qtyStd: 15, priceStd: 5000, qtyEco: 10, priceEco: 4000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Ước tính; nhựa dẻo an toàn' },
      { id: 'i2', cat: 'Dụng cụ trò chơi', name: 'Chai nhựa 500ml tái chế + cát + giấy đỏ bọc', unit: 'Chiếc', qtyStd: 15, priceStd: 2000, qtyEco: 15, priceEco: 1000, actual: 0, owned: 0, status: 'Mượn / Tái chế', note: 'Thu gom chai, mua giấy bọc' },
      { id: 'i3', cat: 'Dụng cụ trò chơi', name: 'Bể phao tròn 1.5m (dùng khô lót vải xanh)', unit: 'Chiếc', qtyStd: 1, priceStd: 160000, qtyEco: 0, priceEco: 0, actual: 0, owned: 0, status: 'Chưa mua', note: 'PA Tiết kiệm quây bạt + carton' },
      { id: 'i4', cat: 'Dụng cụ trò chơi', name: 'Bộ cá xốp EVA + kẹp bọc keo + 6 cần câu nam châm', unit: 'Bộ', qtyStd: 1, priceStd: 120000, qtyEco: 1, priceEco: 80000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Ước tính vật tư tự làm thủ công' },
      { id: 'i5', cat: 'Dụng cụ trò chơi', name: 'Ly giấy dày làm tháp đập lon (set 25 ly)', unit: 'Set', qtyStd: 1, priceStd: 35000, qtyEco: 1, priceEco: 25000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Cấm dùng lon kim loại cạnh sắc' },
      { id: 'i6', cat: 'Dụng cụ trò chơi', name: 'Bóng vải mềm / bóng nhựa mềm Ø7cm', unit: 'Quả', qtyStd: 8, priceStd: 8000, qtyEco: 6, priceEco: 6000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Nhẹ, không gây đau khi trúng' },
      { id: 'i7', cat: 'Dụng cụ trò chơi', name: 'Hộp bí mật carton + xốp bọc viền + 12 vật an toàn', unit: 'Bộ', qtyStd: 2, priceStd: 45000, qtyEco: 2, priceEco: 25000, actual: 0, owned: 0, status: 'Mượn / Tái chế', note: 'Tận dụng thùng carton + đồ có sẵn' },
      { id: 'i8', cat: 'Dụng cụ trò chơi', name: 'Lưới chắn bóng phía sau khu đập lon', unit: 'Tấm', qtyStd: 1, priceStd: 50000, qtyEco: 1, priceEco: 0, actual: 0, owned: 0, status: 'Chưa mua', note: 'PA Tiết kiệm mượn bạt/màn cũ' },

      { id: 'i9', cat: 'Trang trí gian hàng', name: 'In bạt Hiflex bảng hiệu & Backdrop (3m × 1.5m)', unit: 'Tấm', qtyStd: 1, priceStd: 180000, qtyEco: 1, priceEco: 90000, actual: 0, owned: 0, status: 'Chưa mua', note: 'PA Tiết kiệm vẽ tay giấy roki' },
      { id: 'i10', cat: 'Trang trí gian hàng', name: 'Giấy nhún, giấy màu, bìa cứng làm hoa mai/đào & cổng', unit: 'Gói', qtyStd: 1, priceStd: 100000, qtyEco: 1, priceEco: 60000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Chiến sĩ làm thủ công trước 5 ngày' },
      { id: 'i11', cat: 'Trang trí gian hàng', name: 'Cây mai trang trí + 60 bao lì xì treo lộc', unit: 'Bộ', qtyStd: 1, priceStd: 90000, qtyEco: 1, priceEco: 45000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Gắn hoa giấy vào cành cây khô' },
      { id: 'i12', cat: 'Trang trí gian hàng', name: 'Dây cờ tam giác + đèn lồng giấy mini (combo)', unit: 'Bộ', qtyStd: 2, priceStd: 45000, qtyEco: 1, priceEco: 40000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Tạo điểm nhấn rực rỡ từ xa' },
      { id: 'i13', cat: 'Trang trí gian hàng', name: 'In 200 phiếu Hộ Chiếu Hái Lộc (A6) + bảng luật chơi', unit: 'Bộ', qtyStd: 1, priceStd: 120000, qtyEco: 1, priceEco: 70000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Ước tính in giấy bìa màu' },

      { id: 'i14', cat: 'Vật dụng hỗ trợ vận hành', name: 'Thảm xốp lót sàn khu câu cá (set 10 tấm 60×60cm)', unit: 'Set', qtyStd: 1, priceStd: 140000, qtyEco: 0, priceEco: 0, actual: 0, owned: 0, status: 'Chưa mua', note: 'PA Tiết kiệm mượn chiếu/bạt sạch' },
      { id: 'i15', cat: 'Vật dụng hỗ trợ vận hành', name: 'Băng keo màu dán vạch, keo 2 mặt, dây dù, kéo, ghim', unit: 'Bộ', qtyStd: 1, priceStd: 75000, qtyEco: 1, priceEco: 50000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Vật tư tiêu hao dựng gian hàng' },
      { id: 'i16', cat: 'Vật dụng hỗ trợ vận hành', name: 'Con dấu mặt cười / cuộn 500 sticker mai & đào', unit: 'Cuộn', qtyStd: 2, priceStd: 25000, qtyEco: 1, priceEco: 25000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Đóng dấu Hộ Chiếu Hái Lộc' },
      { id: 'i17', cat: 'Vật dụng hỗ trợ vận hành', name: 'Còi, chuông lắc tay, rổ nhựa nhỏ đựng cá & bóng', unit: 'Bộ', qtyStd: 1, priceStd: 70000, qtyEco: 1, priceEco: 40000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Có thể mượn thêm từ trường' },
      { id: 'i18', cat: 'Vật dụng hỗ trợ vận hành', name: 'Khăn giấy ướt kháng khuẩn + nước rửa tay trẻ em', unit: 'Bộ', qtyStd: 2, priceStd: 35000, qtyEco: 1, priceEco: 35000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Vệ sinh hộp bí mật & tay cho bé' },

      { id: 'i19', cat: 'Phần thưởng', name: 'Quà Mầm Xuân: Kẹo mềm/bánh quy + bút chì (ước tính)', unit: 'Phần', qtyStd: 100, priceStd: 5000, qtyEco: 100, priceEco: 3500, actual: 0, owned: 0, status: 'Chưa mua', note: 'Mua sỉ, kiểm tra kỹ hạn sử dụng' },
      { id: 'i20', cat: 'Phần thưởng', name: 'Quà Lộc Xuân: Tập vở 96 trang / bút sáp 12 màu', unit: 'Phần', qtyStd: 60, priceStd: 10000, qtyEco: 50, priceEco: 7000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Ưu tiên đồ dùng học tập thiết thực' },
      { id: 'i21', cat: 'Phần thưởng', name: 'Quà Đại Cát: Bộ thước + hộp bút / đất nặn an toàn', unit: 'Phần', qtyStd: 30, priceStd: 20000, qtyEco: 20, priceEco: 15000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Quà bốc thăm trên Cây Mai' },

      { id: 'i22', cat: 'Vật tư dự phòng', name: 'Dụng cụ thay thế dự phòng (vòng, dây câu, ly, pin loa)', unit: 'Gói', qtyStd: 1, priceStd: 80000, qtyEco: 1, priceEco: 50000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Thay ngay khi hỏng giờ cao điểm' },
      { id: 'i23', cat: 'Vật tư dự phòng', name: 'Nước uống đóng chai cho chiến sĩ trực gian hàng', unit: 'Thùng', qtyStd: 1, priceStd: 90000, qtyEco: 1, priceEco: 70000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Bổ sung nước hoạt động ngoài trời' },
      { id: 'i24', cat: 'Vật tư dự phòng', name: 'Quỹ dự phòng phát sinh (~8–10% tổng dự toán)', unit: 'Khoản', qtyStd: 1, priceStd: 250000, qtyEco: 1, priceEco: 150000, actual: 0, owned: 0, status: 'Chưa mua', note: 'Xử lý thời tiết / bổ sung quà' },
    ],
    safetyChecklist: [
      { id: 'sc1', text: '100% dụng cụ không có cạnh sắc, đinh ghim hở hoặc vật dễ vỡ', checked: false },
      { id: 'sc2', text: 'Nam châm đầu cần câu được bọc vải nỉ kín chắc chắn, không rơi rời', checked: false },
      { id: 'sc3', text: 'Bánh kẹo phần thưởng còn hạn sử dụng tối thiểu 3 tháng, không kẹo cứng dễ hóc', checked: false },
      { id: 'sc4', text: 'Khung rạp, cổng chào và Cây Mai được neo buộc chắc chắn chống gió', checked: false },
      { id: 'sc5', text: 'Có sẵn khăn ướt kháng khuẩn, nước rửa tay và số liên hệ nhanh Ban Sức khỏe', checked: false },
      { id: 'sc6', text: 'Khu chờ dán vạch rõ ràng, hướng ném bóng/vòng quay vào trong gian hàng', checked: false },
    ],
    risks: [
      { id: 'rk1', title: 'Thương tích do dụng cụ sắc nhọn hoặc bóng văng trúng mặt', level: 'Cao', prevent: 'Cấm hoàn toàn lon thiếc, vật thủy tinh; chỉ dùng ly giấy, bóng vải mềm, vòng nhựa dẻo bo tròn; bố trí lưới chắn bóng phía sau và hướng ném quay vào trong.', action: 'Dừng trạm ngay để kiểm tra bé; sơ cứu cơ bản bằng túi y tế và gọi ngay Ban Sức khỏe (10 chiến sĩ) nếu có trầy xước hoặc sưng bầm.', owner: 'Trưởng gian hàng & QL Trò chơi' },
      { id: 'rk2', title: 'Trẻ nhỏ (4–6 tuổi) nuốt vật nhỏ hoặc dị ứng vật liệu/kẹo', level: 'Cao', prevent: 'Bọc vải nỉ kín đầu nam châm; không dùng đồ chơi chi tiết < 3cm; chọn bút sáp/đất nặn không độc hại; hỏi phụ huynh trước khi trao kẹo cho bé dưới 5 tuổi.', action: 'Can thiệp sơ cứu đường thở khẩn cấp nếu hóc dị vật, đồng thời gọi ngay Ban Sức khỏe & thông báo phụ huynh.', owner: 'Nhân sự hỗ trợ & Phát thưởng' },
      { id: 'rk3', title: 'Quá tải giờ cao điểm, trẻ chen lấn xô đẩy té ngã', level: 'Cao', prevent: 'Phân làn chữ U một chiều bằng dây cờ mềm, dán dấu chân sàn; giới hạn tối đa 2–5 bé/lượt tùy trạm.', action: 'Chuyển sang "Chế độ Cao điểm": rút ngắn thời gian/số lượt ném mỗi bé (còn 3 vòng hoặc 45 giây câu), mở thêm làn phụ và hoạt náo nhẹ ở hàng chờ.', owner: 'Người hướng dẫn & điều phối' },
      { id: 'rk4', title: 'Trẻ bị lạc phụ huynh hoặc khóc hoảng sợ', level: 'Cao', prevent: 'Nhắc phụ huynh đứng quan sát tại ranh giới mặt tiền gian hàng; chiến sĩ luôn giữ thái độ vui vẻ, nói chuyện ngang tầm mắt trẻ.', action: 'Đưa bé ngồi ở góc an toàn gần bàn Phát thưởng (luôn có 2 chiến sĩ đi cùng), trấn an bằng kẹo/đồ chơi, báo ngay BTC đọc loa tìm phụ huynh; chỉ bàn giao đúng người thân.', owner: 'Trưởng gian hàng' },
      { id: 'rk5', title: 'Tranh chấp giữa các bé về điểm số hoặc phần thưởng', level: 'Trung bình', prevent: 'Niêm yết bảng luật & bảng đổi quà bằng tranh minh họa rõ ràng; áp dụng cơ chế 100% bé tham gia đều có Dấu Hoa Đào nhận quà.', action: 'Quản trò hòa giải nhẹ nhàng, công nhận nỗ lực của bé và cho phép bé xếp hàng chơi thêm lượt nếu muốn chinh phục lại.', owner: 'Người quản lý trò chơi' },
      { id: 'rk6', title: 'Thời tiết bất lợi (nắng gắt, gió mạnh hoặc mưa bất ngờ)', level: 'Trung bình', prevent: 'Dựng dưới rạp che hoặc tán cây rộng; cố định chân cổng bằng bao cát; dán đồng xu nhỏ dưới đáy ly giấy chống gió.', action: 'Nếu nắng gắt: kéo thêm bạt che và phát nước mát. Nếu mưa: di chuyển nhanh 2 bàn Hộp Bí Mật + Cây Mai vào hành lang lớp học gần nhất.', owner: 'Trưởng gian hàng & Hỗ trợ' },
      { id: 'rk7', title: 'Hư hỏng dụng cụ hoặc hết quà sớm hơn dự kiến', level: 'Trung bình', prevent: 'Chuẩn bị gói vật tư thay thế (2 cần câu dự phòng, thêm ly/vòng) và đặt mức cảnh báo khi quà còn 25%.', action: 'Thay ngay bộ dự phòng từ Kho Hậu Cần trong 30 giây; sử dụng Quỹ dự phòng (150k–250k) mua bổ sung bánh kẹo/vở tại tiệm gần nhất.', owner: 'QL Tài chính & Vật tư' },
      { id: 'rk8', title: 'Trẻ mệt mỏi, say nắng hoặc chiến sĩ kiệt sức giữa buổi', level: 'Thấp', prevent: 'Chia 2 ca trực luân phiên có nghỉ giải lao 15 phút; chuẩn bị sẵn thùng nước uống đóng chai tại kho.', action: 'Đưa bé/chiến sĩ vào bóng râm, cho uống nước mát, chườm khăn lạnh và báo Ban Sức khỏe theo dõi.', owner: 'Nhân sự hỗ trợ & Ban Sức khỏe' },
    ],
    summary: {
      participants: 0,
      prizesGiven: 0,
      incidents: 0,
      wins: '- (Điền sau sự kiện) Ví dụ: 4 trạm trò chơi hoạt động trơn tru, cơ chế Hộ Chiếu Hái Lộc tạo sự hào hứng lớn...',
      issues: '- (Điền sau sự kiện) Ví dụ: Giờ cao điểm 9h–10h hàng chờ Trạm Câu Cá hơi dài...',
      lessons: '- (Điền sau sự kiện) Ví dụ: Nên chuẩn bị thêm 1 bể câu cá phụ nếu quy mô vượt 200 bé...',
    },
  };
}

export function calcBudgetTotals(items, budgetMode) {
  let totalStd = 0;
  let totalEco = 0;
  let totalActual = 0;
  const byCatPlan = {};
  const byCatActual = {};
  Object.keys(CATEGORY_COLORS).forEach((c) => {
    byCatPlan[c] = 0;
    byCatActual[c] = 0;
  });

  items.forEach((it) => {
    const s = (Number(it.qtyStd) || 0) * (Number(it.priceStd) || 0);
    const e = (Number(it.qtyEco) || 0) * (Number(it.priceEco) || 0);
    const a = Number(it.actual) || 0;
    totalStd += s;
    totalEco += e;
    totalActual += a;
    const activeAmt = budgetMode === 'standard' ? s : e;
    byCatPlan[it.cat] = (byCatPlan[it.cat] || 0) + activeAmt;
    byCatActual[it.cat] = (byCatActual[it.cat] || 0) + a;
  });

  const totalActive = budgetMode === 'standard' ? totalStd : totalEco;
  return { totalStd, totalEco, totalActive, totalActual, byCatPlan, byCatActual };
}

export function formatVND(n) {
  return (Number(n) || 0).toLocaleString('vi-VN') + ' đ';
}
