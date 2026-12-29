import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Info } from 'lucide-react';
import { tetAudio } from '../../utils/tetAudio';
import { launchFireworks } from './FireworksCanvas';

const WATERMELON_WISHES = [
  'Đỏ ruột xanh vỏ — Cả năm đỏ vận, may mắn gõ cửa!',
  'Chữ Phúc tròn đầy — Gia đình êm ấm, con cháu sum vầy!',
  'Dưa hấu ngọt lành — Học hành tấn tới, sức khỏe dồi dào!',
  'Tài lộc dồi dào — Mùa Xuân Yêu Thương 2027 trọn niềm vui!',
];

const CULTURAL_DECOR = [
  {
    id: 'lantern',
    name: 'Đèn Lồng Đỏ',
    emoji: '🏮',
    short: 'Thắp sáng may mắn',
    lore: 'Đèn lồng đỏ treo trước hiên nhà và cổng hội chợ tượng trưng cho ánh sáng ấm áp, xua tan điều cũ và đón chào bình an, sung túc trong năm mới.',
  },
  {
    id: 'firecracker',
    name: 'Dây Pháo Tết',
    emoji: '🧨',
    short: 'Rộn ràng khai xuân',
    lore: 'Dây pháo đỏ trang trí là biểu tượng quen thuộc của sự hân hoan, náo nức ngày Tết — ngày nay được thay bằng pháo trang trí & pháo hoa ánh sáng an toàn cho thiếu nhi.',
  },
  {
    id: 'fivefruits',
    name: 'Mâm Ngũ Quả',
    emoji: '🍊',
    short: 'Cầu – Dừa – Đủ – Xoài – Sung',
    lore: 'Mâm ngũ quả năm màu sắc thể hiện ngũ hành hòa hợp và lòng hiếu thảo dâng lên tổ tiên, gửi gắm ước mong năm mới đủ đầy, sung túc.',
  },
  {
    id: 'jamtray',
    name: 'Khay Bánh Mứt',
    emoji: '🍬',
    short: 'Ngọt ngào đón khách',
    lore: 'Khay mứt gừng, mứt dừa, hạt dưa đỏ tượng trưng cho sự ngọt ngào, hiếu khách và những câu chuyện đầu năm rôm rả bên tách trà nóng.',
  },
  {
    id: 'couplets',
    name: 'Câu Đối Đỏ',
    emoji: '📜',
    short: 'Xin chữ đầu năm',
    lore: 'Hai dải câu đối đỏ "Xuân An Khang – Đức Tài Như Ý / Tết Sum Vầy – Hạnh Phúc Tràn Đầy" mang nét đẹp thư pháp Việt và lời chúc bình an treo hai bên cổng gian hàng.',
  },
];

export default function InteractiveTetCultureHub() {
  const [banhOpen, setBanhOpen] = useState(false);
  const [melonCut, setMelonCut] = useState(false);
  const [melonWishIdx, setMelonWishIdx] = useState(0);
  const [activeDecor, setActiveDecor] = useState(CULTURAL_DECOR[0]);
  const [poppedDecor, setPoppedDecor] = useState(null);

  const handleToggleBanh = () => {
    tetAudio.playChime();
    setBanhOpen((v) => !v);
  };

  const handleToggleMelon = (e) => {
    tetAudio.playPop();
    setMelonCut((v) => {
      const next = !v;
      if (next) {
        setMelonWishIdx((i) => (i + 1) % WATERMELON_WISHES.length);
        if (e && e.clientX) launchFireworks({ x: e.clientX, y: e.clientY, bursts: 1 });
      }
      return next;
    });
  };

  const handleDecorTap = (item, e) => {
    setActiveDecor(item);
    setPoppedDecor(item.id);
    setTimeout(() => setPoppedDecor(null), 500);
    if (item.id === 'firecracker') {
      tetAudio.playPop();
      if (e && e.clientX) launchFireworks({ x: e.clientX, y: e.clientY, bursts: 2 });
    } else {
      tetAudio.playChime();
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 1. BÁNH CHƯNG & BÁNH DÀY INTERACTIVE CARD */}
        <motion.div
          whileHover={{ y: -2 }}
          className="tet-card p-5 flex flex-col justify-between gap-3 relative overflow-hidden"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 mb-1">
                Tinh hoa ẩm thực Tết
              </span>
              <h3 className="text-base font-extrabold text-[#166534]">
                Bánh Chưng Xanh &amp; Bánh Dày Trắng
              </h3>
            </div>
            <button
              onClick={handleToggleBanh}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shrink-0 shadow-xs"
            >
              {banhOpen ? 'Gói lại bánh' : 'Mở bánh xem nhân'}
            </button>
          </div>

          {/* Clickable SVG Illustration */}
          <motion.div
            onClick={handleToggleBanh}
            whileTap={{ scale: 0.96 }}
            className="cursor-pointer rounded-2xl bg-gradient-to-br from-emerald-50 via-[#FFFDF7] to-amber-50 border border-emerald-200/70 p-3 flex items-center justify-center"
            role="button"
            tabIndex={0}
            aria-label="Nhấn để mở Bánh Chưng và khám phá ý nghĩa Bánh Chưng Bánh Dày"
          >
            <svg viewBox="0 0 320 155" className="w-full max-w-[310px] h-auto select-none">
              {/* Woven bamboo tray */}
              <ellipse cx="160" cy="130" rx="135" ry="18" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
              <ellipse cx="160" cy="130" rx="120" ry="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" strokeDasharray="4 3" />

              {/* Rising steam wisps when opened */}
              <AnimatePresence>
                {banhOpen && (
                  <motion.g
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: [0.3, 0.9, 0.3], y: [-2, -12, -2] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  >
                    <path d="M84 36 Q78 24 86 14" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M106 32 Q112 20 104 10" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M126 36 Q120 24 128 14" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
                  </motion.g>
                )}
              </AnimatePresence>

              {/* BÁNH CHƯNG (Square green wrapped in lá dong) */}
              <motion.g
                animate={banhOpen ? { y: -4 } : { y: [0, -3, 0] }}
                transition={{ duration: 3.4, repeat: banhOpen ? 0 : Infinity, ease: 'easeInOut' }}
              >
                {/* Outer lá dong square */}
                <rect x="48" y="42" width="96" height="84" rx="10" fill="#15803D" stroke="#14532D" strokeWidth="2.5" />
                <rect x="55" y="49" width="82" height="70" rx="6" fill="#16A34A" />

                {banhOpen ? (
                  /* Opened Bánh Chưng showing sticky rice, golden mung bean & pork */
                  <motion.g initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    <rect x="60" y="54" width="72" height="60" rx="6" fill="#ECFCCB" stroke="#65A30D" strokeWidth="1.5" />
                    <rect x="72" y="64" width="48" height="40" rx="5" fill="#FACC15" />
                    <rect x="82" y="74" width="28" height="20" rx="4" fill="#B45309" />
                    <text x="96" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#15803D">Nhân đậu xanh &amp; thịt</text>
                  </motion.g>
                ) : (
                  /* Traditional crossed bamboo lạt strings + red sticker */
                  <g>
                    <line x1="78" y1="42" x2="78" y2="126" stroke="#FEF08A" strokeWidth="4" />
                    <line x1="114" y1="42" x2="114" y2="126" stroke="#FEF08A" strokeWidth="4" />
                    <line x1="48" y1="70" x2="144" y2="70" stroke="#FEF08A" strokeWidth="4" />
                    <line x1="48" y1="98" x2="144" y2="98" stroke="#FEF08A" strokeWidth="4" />
                    <rect x="85" y="73" width="22" height="22" rx="3" fill="#D72638" transform="rotate(45 96 84)" />
                    <text x="96" y="88" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FEF08A">TẾT</text>
                  </g>
                )}
              </motion.g>

              {/* BÁNH DÀY (Round soft white sticky rice cake on green leaf) */}
              <motion.g
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ellipse cx="226" cy="116" rx="52" ry="14" fill="#16A34A" />
                <ellipse cx="226" cy="100" rx="44" ry="24" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
                <ellipse cx="226" cy="94" rx="36" ry="15" fill="#F8FAFC" />
                <circle cx="212" cy="89" r="3" fill="#E2E8F0" opacity="0.6" />
                <text x="226" y="101" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">Bánh Dày</text>
              </motion.g>
            </svg>
          </motion.div>

          <p className="text-xs text-[#5C4B45] leading-relaxed">
            {banhOpen ? (
              <span className="text-emerald-800 font-medium">
                <strong>Sự tích Lang Liêu:</strong> Bánh Chưng hình vuông tượng trưng cho <strong>Đất</strong> (nếp thơm, đậu xanh, thịt mỡ bọc lá dong xanh), Bánh Dày hình tròn tượng trưng cho <strong>Trời</strong> — gửi gắm lòng biết ơn ông bà, cha mẹ mỗi dịp Tết về!
              </span>
            ) : (
              'Nhấn trực tiếp vào chiếc Bánh Chưng lá dong để mở bánh xem nhân và khám phá truyền thuyết Trời tròn – Đất vuông!'
            )}
          </p>
        </motion.div>

        {/* 2. DƯA HẤU KHẮC CHỮ PHÚC/TÀI INTERACTIVE CARD */}
        <motion.div
          whileHover={{ y: -2 }}
          className="tet-card p-5 flex flex-col justify-between gap-3 relative overflow-hidden"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 mb-1">
                May mắn &amp; Tài lộc
              </span>
              <h3 className="text-base font-extrabold text-[#B91C1C]">
                Dưa Hấu Tết Khắc Chữ “Phúc – Tài”
              </h3>
            </div>
            <button
              onClick={handleToggleMelon}
              className="px-3 py-1.5 rounded-xl bg-[#D72638] hover:bg-[#B91C1C] text-white text-xs font-bold cursor-pointer shrink-0 shadow-xs"
            >
              {melonCut ? 'Ghép lại dưa' : 'Bổ dưa đón lộc'}
            </button>
          </div>

          {/* Interactive Watermelon SVG */}
          <motion.div
            onClick={handleToggleMelon}
            whileTap={{ scale: 0.96 }}
            className="cursor-pointer rounded-2xl bg-gradient-to-br from-rose-50 via-[#FFFDF7] to-emerald-50 border border-rose-200/70 p-3 flex items-center justify-center relative"
            role="button"
            tabIndex={0}
            aria-label="Nhấn để bổ đôi quả dưa hấu khắc chữ Phúc Tài"
          >
            <svg viewBox="0 0 320 155" className="w-full max-w-[310px] h-auto select-none overflow-visible">
              {/* Popping decorative black seeds when sliced! */}
              <AnimatePresence>
                {melonCut &&
                  [
                    { x: -38, y: -34 },
                    { x: -16, y: -48 },
                    { x: 16, y: -48 },
                    { x: 38, y: -34 },
                    { x: 0, y: -56 },
                  ].map((pt, idx) => (
                    <motion.ellipse
                      key={`${melonWishIdx}-${idx}`}
                      cx="160"
                      cy="78"
                      rx="3"
                      ry="5"
                      fill="#1E293B"
                      initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                      animate={{ x: pt.x, y: pt.y, opacity: 0, scale: 1.2, rotate: idx * 35 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.75, ease: 'easeOut' }}
                    />
                  ))}
              </AnimatePresence>

              {!melonCut ? (
                /* Whole plump green-striped watermelon carved with gold PHÚC */
                <motion.g
                  animate={{ rotate: [-2, 2, -2] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '160px 88px' }}
                >
                  <ellipse cx="160" cy="134" rx="74" ry="10" fill="#CBD5E1" opacity="0.4" />
                  <path d="M160 28 C162 18 172 16 176 22" fill="none" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="160" cy="84" r="54" fill="#15803D" stroke="#14532D" strokeWidth="2.5" />
                  {/* Dark green stripes */}
                  <path d="M135 35 Q122 84 135 133" fill="none" stroke="#14532D" strokeWidth="6" opacity="0.65" />
                  <path d="M185 35 Q198 84 185 133" fill="none" stroke="#14532D" strokeWidth="6" opacity="0.65" />
                  <path d="M160 30 L160 138" fill="none" stroke="#14532D" strokeWidth="5" opacity="0.35" />
                  {/* Carved golden calligraphy medallion */}
                  <circle cx="160" cy="84" r="24" fill="#FEF08A" opacity="0.92" stroke="#D97706" strokeWidth="2" />
                  <text x="160" y="90" textAnchor="middle" fontSize="15" fontWeight="900" fill="#B91C1C">PHÚC</text>
                </motion.g>
              ) : (
                /* Sliced open juicy red watermelon halves! */
                <g>
                  <motion.g
                    initial={{ x: 24, rotate: 0 }}
                    animate={{ x: -16, rotate: -10 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                    style={{ transformOrigin: '125px 100px' }}
                  >
                    <path d="M62 88 A56 56 0 0 0 174 88 Z" fill="#15803D" />
                    <path d="M68 88 A50 50 0 0 0 168 88 Z" fill="#ECFCCB" />
                    <path d="M73 88 A45 45 0 0 0 163 88 Z" fill="#EF4444" />
                    <circle cx="98" cy="103" r="2.8" fill="#1E293B" />
                    <circle cx="118" cy="112" r="2.8" fill="#1E293B" />
                    <circle cx="138" cy="103" r="2.8" fill="#1E293B" />
                    <text x="118" y="99" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FEF08A">PHÚC</text>
                  </motion.g>

                  <motion.g
                    initial={{ x: -24, rotate: 0 }}
                    animate={{ x: 16, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                    style={{ transformOrigin: '195px 100px' }}
                  >
                    <path d="M146 88 A56 56 0 0 0 258 88 Z" fill="#15803D" />
                    <path d="M152 88 A50 50 0 0 0 252 88 Z" fill="#ECFCCB" />
                    <path d="M157 88 A45 45 0 0 0 247 88 Z" fill="#EF4444" />
                    <circle cx="182" cy="103" r="2.8" fill="#1E293B" />
                    <circle cx="202" cy="112" r="2.8" fill="#1E293B" />
                    <circle cx="222" cy="103" r="2.8" fill="#1E293B" />
                    <text x="202" y="99" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FEF08A">TÀI</text>
                  </motion.g>
                </g>
              )}
            </svg>
          </motion.div>

          <p className="text-xs text-[#5C4B45] leading-relaxed">
            {melonCut ? (
              <span className="text-[#B91C1C] font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                {WATERMELON_WISHES[melonWishIdx]}
              </span>
            ) : (
              'Nhấn vào quả dưa hấu khắc chữ Phúc để bổ đôi xem ruột đỏ may mắn và nhận câu chúc tài lộc đầu năm!'
            )}
          </p>
        </motion.div>
      </div>

      {/* 3. INTERACTIVE TET SYMBOLS BAR (Lanterns, Firecrackers, 5 Fruits, Jam Tray, Couplets) */}
      <div className="tet-card p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-[#9A3412] flex items-center gap-1.5">
            <Info className="w-4 h-4 text-[#D72638]" />
            Khám Phá Biểu Tượng Văn Hóa Tết Việt (Nhấn vào từng biểu tượng)
          </h3>
          <span className="text-xs text-[#64534D]">Tương tác được cả trên điện thoại &amp; máy tính</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {CULTURAL_DECOR.map((item) => {
            const isSelected = activeDecor.id === item.id;
            const isPopped = poppedDecor === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={(e) => handleDecorTap(item, e)}
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.93 }}
                animate={isPopped ? { rotate: [-6, 6, -4, 0], scale: [1, 1.12, 1] } : {}}
                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-br from-red-50 to-amber-50 border-[#D72638] shadow-sm'
                    : 'bg-[#FFFDF7] border-[#F2DFC4] hover:border-amber-400'
                }`}
              >
                <div className="text-2xl mb-1">{item.emoji}</div>
                <div className="text-xs font-extrabold text-[#231917]">{item.name}</div>
                <div className="text-[11px] text-[#64534D] truncate">{item.short}</div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={activeDecor.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="tet-subtle p-3 text-xs text-[#5C4B45] leading-relaxed"
        >
          <strong className="text-[#B91C1C]">
            {activeDecor.emoji} Ý nghĩa {activeDecor.name}:
          </strong>{' '}
          {activeDecor.lore}
        </motion.div>
      </div>
    </div>
  );
}
