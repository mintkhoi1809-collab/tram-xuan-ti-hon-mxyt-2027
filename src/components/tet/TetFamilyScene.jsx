import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { tetAudio } from '../../utils/tetAudio';
import { launchFireworks } from './FireworksCanvas';

const GREETINGS = [
  {
    kids: '“Con kính chúc Ông Bà năm mới sống lâu trăm tuổi, luôn mạnh khỏe ạ!”',
    grandparents: '“Ông Bà cảm ơn các cháu ngoan! Lì xì may mắn, chúc các cháu học giỏi nhé!”',
  },
  {
    kids: '“Cháu khoanh tay chúc Ông Bà Xuân Sum Vầy, bình an và vui vẻ mỗi ngày!”',
    grandparents: '“Giỏi quá! Năm mới hay ăn chóng lớn và đi hội chợ chơi thật vui nhé!”',
  },
  {
    kids: '“Chúc mừng năm mới Ông Bà! Gia đình mình mãi sum họp ấm áp ạ!”',
    grandparents: '“Xuân có con cháu quây quần là quý nhất! Nhận bao lì xì đỏ thắm nào!”',
  },
];

export default function TetFamilyScene() {
  const [celebrating, setCelebrating] = useState(false);
  const [greetIdx, setGreetIdx] = useState(0);
  const [heartKey, setHeartKey] = useState(0);

  const triggerGreeting = (e) => {
    tetAudio.playChime();
    setCelebrating(true);
    setGreetIdx((i) => (i + 1) % GREETINGS.length);
    setHeartKey((k) => k + 1);
    if (e && e.clientX) {
      launchFireworks({ x: e.clientX, y: e.clientY, bursts: 1 });
    }
    setTimeout(() => setCelebrating(false), 2600);
  };

  const current = GREETINGS[greetIdx];

  return (
    <div className="tet-card p-5 space-y-4 overflow-hidden relative">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-100 text-[#B91C1C] mb-1">
            <Heart className="w-3 h-3 fill-current" /> Nét đẹp truyền thống Việt Nam
          </span>
          <h3 className="text-base sm:text-lg font-extrabold text-[#231917]">
            Gia Đình Sum Họp — Con Cháu Chúc Tết Ông Bà
          </h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={triggerGreeting}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D72638] to-[#F59E0B] text-white text-xs font-bold shadow-md shadow-red-500/20 flex items-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Chúc Tết Ông Bà &amp; Nhận Lì Xì
        </motion.button>
      </div>

      {/* Warm Living Room Interactive SVG Illustration */}
      <div
        onClick={triggerGreeting}
        className="cursor-pointer rounded-2xl border border-amber-200 bg-gradient-to-b from-[#FFF9EB] via-[#FFF4DA] to-[#FDEBD0] p-3 relative overflow-hidden"
        role="button"
        tabIndex={0}
        aria-label="Nhấn để xem cảnh con cháu chúc Tết ông bà và nhận bao lì xì"
      >
        {/* Floating Hearts when Greeting */}
        <AnimatePresence>
          {celebrating && (
            <div key={heartKey} className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
              {[-110, -55, 0, 55, 110].map((dx, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 20, x: dx, opacity: 0, scale: 0.4 }}
                  animate={{ y: -70 - (i % 2) * 24, x: dx + (i % 2 === 0 ? 10 : -10), opacity: [0, 1, 0], scale: [0.6, 1.25, 0.9] }}
                  transition={{ duration: 1.8, delay: i * 0.12, ease: 'easeOut' }}
                  className="absolute text-rose-500 text-xl"
                >
                  ❤️
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        <svg viewBox="0 0 640 260" className="w-full h-auto select-none">
          {/* Warm Traditional Vietnamese Home Backdrop */}
          <rect x="0" y="0" width="640" height="196" fill="#FFF8E8" />
          <rect x="0" y="196" width="640" height="64" fill="#F4D3A1" />

          {/* Red Calligraphy Scroll at Center Wall */}
          <rect x="242" y="16" width="156" height="44" rx="8" fill="#C81E2B" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="320" y="43" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FEF08A">XUÂN SUM VẦY</text>

          {/* Left Peach Blossom Branch (Cành Đào Hồng) */}
          <path d="M0 54 Q65 44 128 66" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <circle cx="48" cy="46" r="7" fill="#FB7185" />
          <circle cx="84" cy="52" r="8" fill="#FDA4AF" />
          <circle cx="112" cy="64" r="6" fill="#FB7185" />
          <circle cx="66" cy="62" r="6" fill="#FECDD3" />

          {/* Right Apricot Blossom Branch (Cành Mai Vàng) */}
          <path d="M640 54 Q575 44 512 66" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <circle cx="592" cy="46" r="7" fill="#FACC15" />
          <circle cx="556" cy="52" r="8" fill="#FBBF24" />
          <circle cx="528" cy="64" r="6" fill="#FDE047" />
          <circle cx="574" cy="62" r="6" fill="#FACC15" />

          {/* Wooden Sofa / Traditional Bench behind Grandparents */}
          <rect x="195" y="128" width="250" height="82" rx="12" fill="#9A3412" stroke="#7C2D12" strokeWidth="2.5" />
          <rect x="208" y="142" width="224" height="58" rx="8" fill="#B45309" />
          {/* Cushion */}
          <rect x="210" y="182" width="220" height="24" rx="6" fill="#D72638" stroke="#FBBF24" strokeWidth="1.5" />

          {/* ===== GRANDFATHER (ÔNG - Center Left) ===== */}
          <motion.g
            animate={celebrating ? { y: [0, 3, 0] } : { y: [0, -1.5, 0] }}
            transition={{ duration: celebrating ? 0.7 : 3, repeat: celebrating ? 2 : Infinity }}
          >
            {/* Traditional Áo dài brown/gold */}
            <path d="M236 150 Q268 136 300 150 L306 206 L230 206 Z" fill="#92400E" stroke="#FBBF24" strokeWidth="1.5" />
            {/* Collar */}
            <path d="M258 145 L268 156 L278 145" fill="none" stroke="#FEF08A" strokeWidth="2" />
            {/* Head */}
            <circle cx="268" cy="116" r="24" fill="#FDE2C4" />
            {/* Silver Hair & Traditional Khăn Đóng */}
            <path d="M244 108 Q268 88 292 108 Z" fill="#78350F" />
            <rect x="245" y="102" width="46" height="8" rx="4" fill="#B45309" stroke="#FBBF24" strokeWidth="1" />
            {/* Kind smiling eyes & white beard */}
            <path d="M256 115 Q260 111 264 115" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
            <path d="M272 115 Q276 111 280 115" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
            <circle cx="253" cy="122" r="3" fill="#FCA5A5" opacity="0.6" />
            <circle cx="283" cy="122" r="3" fill="#FCA5A5" opacity="0.6" />
            <path d="M261 124 Q268 130 275 124" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
            <path d="M256 132 Q268 146 280 132 Z" fill="#F1F5F9" />
            {/* Hand offering Lì Xì to Grandson */}
            <motion.g
              animate={celebrating ? { x: [-4, -14, -4], y: [0, -6, 0] } : { x: 0 }}
              transition={{ duration: 0.9, repeat: celebrating ? 2 : 0 }}
            >
              <circle cx="228" cy="172" r="7" fill="#FDE2C4" />
              <rect x="210" y="160" width="16" height="22" rx="3" fill="#D72638" stroke="#FBBF24" strokeWidth="1.5" />
              <circle cx="218" cy="171" r="3" fill="#FBBF24" />
            </motion.g>
          </motion.g>

          {/* ===== GRANDMOTHER (BÀ - Center Right) ===== */}
          <motion.g
            animate={celebrating ? { y: [0, 3, 0] } : { y: [0, -1.5, 0] }}
            transition={{ duration: celebrating ? 0.7 : 3.2, delay: 0.2, repeat: celebrating ? 2 : Infinity }}
          >
            {/* Traditional Crimson/Plum Áo dài */}
            <path d="M340 150 Q372 136 404 150 L410 206 L334 206 Z" fill="#BE123C" stroke="#FBBF24" strokeWidth="1.5" />
            {/* Pearl necklace */}
            <path d="M358 152 Q372 162 386 152" fill="none" stroke="#FEF9C3" strokeWidth="2.5" strokeDasharray="3 2" />
            {/* Head */}
            <circle cx="372" cy="116" r="23" fill="#FDE2C4" />
            {/* Silver Hair Bun & Khăn Vấn */}
            <circle cx="372" cy="92" r="10" fill="#E2E8F0" />
            <path d="M349 112 Q372 90 395 112 Q382 103 372 103 Q362 103 349 112 Z" fill="#E2E8F0" />
            <path d="M352 104 Q372 94 392 104" fill="none" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
            {/* Warm smile */}
            <path d="M360 115 Q364 111 368 115" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
            <path d="M376 115 Q380 111 384 115" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
            <circle cx="357" cy="122" r="3.5" fill="#FCA5A5" opacity="0.65" />
            <circle cx="387" cy="122" r="3.5" fill="#FCA5A5" opacity="0.65" />
            <path d="M365 124 Q372 131 379 124" fill="none" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" />
            {/* Hand offering Lì Xì to Granddaughter */}
            <motion.g
              animate={celebrating ? { x: [4, 14, 4], y: [0, -6, 0] } : { x: 0 }}
              transition={{ duration: 0.9, repeat: celebrating ? 2 : 0 }}
            >
              <circle cx="412" cy="172" r="7" fill="#FDE2C4" />
              <rect x="414" y="160" width="16" height="22" rx="3" fill="#D72638" stroke="#FBBF24" strokeWidth="1.5" />
              <circle cx="422" cy="171" r="3" fill="#FBBF24" />
            </motion.g>
          </motion.g>

          {/* ===== GRANDSON (CHÁU TRAI - Left, Bowing & Folding Hands) ===== */}
          <motion.g
            animate={celebrating ? { rotate: [0, 14, 0, 14, 0] } : { y: [0, -2, 0] }}
            transition={{ duration: celebrating ? 1.4 : 2.8, repeat: celebrating ? 0 : Infinity }}
            style={{ transformOrigin: '140px 218px' }}
          >
            {/* Red Áo Dài Trẻ Em */}
            <path d="M116 168 Q140 158 164 168 L168 228 L112 228 Z" fill="#D72638" stroke="#FBBF24" strokeWidth="1.5" />
            <circle cx="140" cy="192" r="8" fill="#FBBF24" opacity="0.85" />
            {/* Folded hands chúc Tết */}
            <ellipse cx="146" cy="186" rx="14" ry="7" fill="#FDE2C4" stroke="#EA580C" strokeWidth="1" />
            {/* Head */}
            <circle cx="140" cy="138" r="21" fill="#FDE2C4" />
            <path d="M119 135 Q140 112 161 135 Q148 124 140 124 Q132 124 119 135 Z" fill="#1E293B" />
            <circle cx="134" cy="139" r="2.3" fill="#1E293B" />
            <circle cx="148" cy="139" r="2.3" fill="#1E293B" />
            <circle cx="128" cy="145" r="3" fill="#FCA5A5" opacity="0.7" />
            <circle cx="152" cy="145" r="3" fill="#FCA5A5" opacity="0.7" />
            <path d="M135 147 Q141 153 147 147" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          </motion.g>

          {/* ===== GRANDDAUGHTER (CHÁU GÁI - Right, Bowing & Folding Hands) ===== */}
          <motion.g
            animate={celebrating ? { rotate: [0, -14, 0, -14, 0] } : { y: [0, -2, 0] }}
            transition={{ duration: celebrating ? 1.4 : 2.9, delay: 0.15, repeat: celebrating ? 0 : Infinity }}
            style={{ transformOrigin: '500px 218px' }}
          >
            {/* Golden Yellow Áo Dài Trẻ Em */}
            <path d="M476 168 Q500 158 524 168 L528 228 L472 228 Z" fill="#F59E0B" stroke="#D72638" strokeWidth="1.5" />
            <circle cx="500" cy="192" r="7" fill="#D72638" opacity="0.85" />
            {/* Folded hands chúc Tết */}
            <ellipse cx="494" cy="186" rx="14" ry="7" fill="#FDE2C4" stroke="#EA580C" strokeWidth="1" />
            {/* Head with cute double hair buns */}
            <circle cx="479" cy="126" r="8" fill="#1E293B" />
            <circle cx="521" cy="126" r="8" fill="#1E293B" />
            <circle cx="479" cy="126" r="3" fill="#D72638" />
            <circle cx="521" cy="126" r="3" fill="#D72638" />
            <circle cx="500" cy="138" r="21" fill="#FDE2C4" />
            <path d="M479 135 Q500 113 521 135 Q510 126 500 126 Q490 126 479 135 Z" fill="#1E293B" />
            <circle cx="492" cy="139" r="2.3" fill="#1E293B" />
            <circle cx="506" cy="139" r="2.3" fill="#1E293B" />
            <circle cx="487" cy="145" r="3" fill="#FCA5A5" opacity="0.7" />
            <circle cx="511" cy="145" r="3" fill="#FCA5A5" opacity="0.7" />
            <path d="M494 147 Q500 153 506 147" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          </motion.g>

          {/* Low Tea Table with Teapot & Mứt Tết in Foreground */}
          <rect x="268" y="216" width="104" height="12" rx="4" fill="#78350F" />
          <rect x="278" y="228" width="8" height="22" fill="#78350F" />
          <rect x="354" y="228" width="8" height="22" fill="#78350F" />
          {/* Red Jam Box + Teapot */}
          <rect x="284" y="204" width="28" height="12" rx="3" fill="#D72638" stroke="#FBBF24" strokeWidth="1.2" />
          <circle cx="336" cy="208" r="8" fill="#16A34A" />
          <rect x="331" y="198" width="10" height="3" rx="1" fill="#FBBF24" />
        </svg>
      </div>

      {/* Speech Bubbles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <motion.div
          key={`k-${greetIdx}`}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[#7C2D12]"
        >
          <div className="font-extrabold text-[#C81E2B] mb-0.5">👧👦 Con cháu khoanh tay chúc Tết:</div>
          <div>{current.kids}</div>
        </motion.div>
        <motion.div
          key={`g-${greetIdx}`}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-3 rounded-xl bg-red-50 border border-red-200 text-[#7F1D1D]"
        >
          <div className="font-extrabold text-amber-700 mb-0.5">👴👵 Ông Bà trao lì xì chúc cháu:</div>
          <div>{current.grandparents}</div>
        </motion.div>
      </div>
    </div>
  );
}
