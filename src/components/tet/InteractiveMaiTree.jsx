import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { tetAudio } from '../../utils/tetAudio';

const BLOSSOMS = [
  { id: 1, cx: 112, cy: 76, r: 12, wish: 'Hoa Mai nở 5 cánh báo hiệu Ngũ Phúc: Phúc – Lộc – Thọ – Khang – Ninh!' },
  { id: 2, cx: 162, cy: 52, r: 13, wish: 'Sắc vàng hoa mai tượng trưng cho sự giàu sang, ấm áp và khởi đầu rực rỡ.' },
  { id: 3, cx: 218, cy: 66, r: 11, wish: 'Cầu chúc các bé thiếu nhi năm mới luôn vui tươi, khỏe mạnh và chăm ngoan!' },
  { id: 4, cx: 88, cy: 122, r: 11, wish: 'Mùa Xuân Yêu Thương 2027 – Lan tỏa yêu thương đến từng em nhỏ vùng quê.' },
  { id: 5, cx: 152, cy: 106, r: 13, wish: 'Chạm nhẹ nhành mai, đón lộc bình an cả bốn mùa!' },
  { id: 6, cx: 235, cy: 112, r: 12, wish: 'Cây mai vàng đặt trước sân gian hàng tạo điểm nhấn rực rỡ thu hút từ xa.' },
  { id: 7, cx: 188, cy: 138, r: 11, wish: 'Xuân về chim én lượn, trẻ nhỏ háo hức đi trẩy hội trò chơi dân gian!' },
];

export default function InteractiveMaiTree({ onBlossomPop }) {
  const [treeHovered, setTreeHovered] = useState(false);
  const [bursts, setBursts] = useState([]);
  const [activeWish, setActiveWish] = useState('Chạm vào các bông hoa mai vàng trên cành để rung hoa & đón lộc xuân!');
  const [pickedCount, setPickedCount] = useState(0);

  const handleBlossomTap = (b) => {
    tetAudio.playChime();
    setPickedCount((c) => c + 1);
    setActiveWish(b.wish);
    const burstId = Date.now() + Math.random();
    setBursts((prev) => [...prev, { id: burstId, cx: b.cx, cy: b.cy }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((x) => x.id !== burstId));
    }, 900);
    if (onBlossomPop) onBlossomPop(b);
  };

  return (
    <div
      className="relative flex flex-col items-center justify-between h-full p-4 rounded-2xl bg-gradient-to-br from-[#FFF8E7] via-[#FEF3C7]/70 to-[#FFEDD5]/70 border border-amber-200/80 overflow-hidden"
      onMouseEnter={() => setTreeHovered(true)}
      onMouseLeave={() => setTreeHovered(false)}
    >
      {/* Top Header Pill */}
      <div className="w-full flex items-center justify-between gap-2 text-xs z-10">
        <span className="inline-flex items-center gap-1 font-bold text-amber-800 bg-white/85 px-2.5 py-1 rounded-full border border-amber-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Cây Mai Vàng Tương Tác
        </span>
        <span className="font-bold text-[#C81E2B] bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
          Lộc đã hái: {pickedCount}
        </span>
      </div>

      {/* Interactive Swaying Mai Tree SVG */}
      <motion.svg
        viewBox="0 0 320 245"
        className="w-full max-w-[330px] h-auto select-none my-1"
        role="img"
        aria-label="Cây mai vàng tương tác ngày Tết"
      >
        {/* Warm spring sun & decorative clouds */}
        <circle cx="272" cy="40" r="22" fill="#FDE047" opacity="0.65" />
        <circle cx="272" cy="40" r="32" fill="#FACC15" opacity="0.2" />
        <g className="animate-cloud" opacity="0.75">
          <path d="M22 44 Q32 34 45 40 Q56 32 66 42 Q72 46 65 50 L24 50 Q18 48 22 44 Z" fill="#FFFFFF" />
        </g>

        {/* Flying spring swallow */}
        <motion.g
          animate={{ x: [0, 14, 0], y: [0, -6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M48 64 Q58 55 68 62 Q61 62 56 68 Z" fill="#334155" />
        </motion.g>

        {/* Swaying Tree Group */}
        <motion.g
          animate={
            treeHovered
              ? { rotate: [-2.2, 2.2, -1.5, 1.5, 0] }
              : { rotate: [-1.2, 1.2, -1.2] }
          }
          transition={{
            duration: treeHovered ? 1.8 : 4.5,
            repeat: treeHovered ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '160px 210px' }}
        >
          {/* Trunk & Branches */}
          <path
            d="M158 202 C154 168 148 146 156 112 C162 88 156 66 164 48"
            fill="none"
            stroke="#6B3A1E"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path d="M154 142 C126 130 105 128 84 120" fill="none" stroke="#784222" strokeWidth="6" strokeLinecap="round" />
          <path d="M156 112 C132 95 120 82 104 72" fill="none" stroke="#784222" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M158 102 C188 86 205 74 228 62" fill="none" stroke="#784222" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M156 135 C186 130 212 122 242 110" fill="none" stroke="#784222" strokeWidth="5" strokeLinecap="round" />
          <path d="M155 150 C172 146 184 144 196 138" fill="none" stroke="#784222" strokeWidth="4" strokeLinecap="round" />

          {/* Young spring green leaves */}
          <ellipse cx="128" cy="96" rx="8" ry="4" transform="rotate(-25 128 96)" fill="#22C55E" />
          <ellipse cx="195" cy="84" rx="8" ry="4" transform="rotate(20 195 84)" fill="#16A34A" />
          <ellipse cx="116" cy="134" rx="7" ry="3.5" transform="rotate(-15 116 134)" fill="#22C55E" />
          <ellipse cx="212" cy="128" rx="7" ry="3.5" transform="rotate(25 212 128)" fill="#16A34A" />

          {/* Hanging Mini Red Lantern & Lì Xì on Branch */}
          <g className="animate-lantern" style={{ transformOrigin: '228px 66px' }}>
            <line x1="228" y1="66" x2="228" y2="79" stroke="#B45309" strokeWidth="1.5" />
            <rect x="220" y="79" width="16" height="22" rx="3" fill="#D72638" stroke="#FBBF24" strokeWidth="1.2" />
            <circle cx="228" cy="90" r="3.5" fill="#FBBF24" />
          </g>
          <g className="animate-lantern" style={{ transformOrigin: '96px 124px' }}>
            <line x1="96" y1="124" x2="96" y2="136" stroke="#B45309" strokeWidth="1.5" />
            <ellipse cx="96" cy="147" rx="9" ry="10" fill="#D72638" />
            <rect x="92" y="136" width="8" height="3" fill="#F59E0B" />
            <line x1="96" y1="157" x2="96" y2="165" stroke="#F59E0B" strokeWidth="2" />
          </g>

          {/* Clickable Golden Mai Blossoms */}
          {BLOSSOMS.map((b) => (
            <motion.g
              key={b.id}
              onClick={() => handleBlossomTap(b)}
              whileHover={{ scale: 1.25 }}
              whileTap={{ scale: 0.85, rotate: 28 }}
              style={{ transformOrigin: `${b.cx}px ${b.cy}px`, cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label={`Chạm bông hoa mai số ${b.id}`}
            >
              <circle cx={b.cx} cy={b.cy - b.r * 0.55} r={b.r * 0.55} fill="#FACC15" />
              <circle cx={b.cx + b.r * 0.52} cy={b.cy - b.r * 0.15} r={b.r * 0.55} fill="#FBBF24" />
              <circle cx={b.cx + b.r * 0.34} cy={b.cy + b.r * 0.45} r={b.r * 0.55} fill="#FDE047" />
              <circle cx={b.cx - b.r * 0.34} cy={b.cy + b.r * 0.45} r={b.r * 0.55} fill="#FBBF24" />
              <circle cx={b.cx - b.r * 0.52} cy={b.cy - b.r * 0.15} r={b.r * 0.55} fill="#FACC15" />
              <circle cx={b.cx} cy={b.cy} r={b.r * 0.28} fill="#EA580C" />
            </motion.g>
          ))}

          {/* Petal Burst Particles on Click */}
          <AnimatePresence>
            {bursts.map((burst) =>
              [0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <motion.circle
                    key={`${burst.id}-${deg}`}
                    cx={burst.cx}
                    cy={burst.cy}
                    r={4}
                    fill={deg % 120 === 0 ? '#FACC15' : '#FB923C'}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{
                      x: Math.cos(rad) * 32,
                      y: Math.sin(rad) * 32 + 10,
                      opacity: 0,
                      scale: 0.3,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                  />
                );
              })
            )}
          </AnimatePresence>
        </motion.g>

        {/* Traditional Red Ceramic Pot */}
        <path d="M122 198 L198 198 L188 234 L132 234 Z" fill="#C81E2B" stroke="#FBBF24" strokeWidth="2" />
        <rect x="116" y="191" width="88" height="9" rx="4" fill="#D72638" stroke="#FBBF24" strokeWidth="1.5" />
        <circle cx="160" cy="216" r="10" fill="#FBBF24" opacity="0.25" />
        <text x="160" y="220" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FEF08A">PHÚC</text>
      </motion.svg>

      {/* Live Cultural Lore / Blessing Box */}
      <motion.div
        key={activeWish}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full text-center text-xs bg-white/90 border border-amber-200 rounded-xl px-3 py-2 text-[#7C2D12] font-medium shadow-xs"
      >
        {activeWish}
      </motion.div>
    </div>
  );
}
