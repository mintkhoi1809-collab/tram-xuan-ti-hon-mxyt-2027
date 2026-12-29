import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';
import { TET_BLESSINGS } from '../../data/defaultState';
import { launchFireworks } from './FireworksCanvas';
import { tetAudio } from '../../utils/tetAudio';

const ENVELOPES = [
  { id: 'phuc', label: 'PHÚC', color: '#D72638', accent: '#FBBF24' },
  { id: 'loc', label: 'LỘC', color: '#C81E2B', accent: '#FDE047' },
  { id: 'tho', label: 'THỌ', color: '#E11D48', accent: '#FBBF24' },
  { id: 'an', label: 'AN', color: '#B91C1C', accent: '#FCD34D' },
];

export default function InteractiveLiXi() {
  const [openedId, setOpenedId] = useState(null);
  const [blessing, setBlessing] = useState(null);
  const [coinsKey, setCoinsKey] = useState(0);

  const handleOpen = (env, e) => {
    tetAudio.playChime();
    const randomBlessing = TET_BLESSINGS[Math.floor(Math.random() * TET_BLESSINGS.length)];
    setOpenedId(env.id);
    setBlessing({ ...randomBlessing, label: env.label });
    setCoinsKey((k) => k + 1);
    if (e && e.clientX) {
      launchFireworks({ x: e.clientX, y: e.clientY, bursts: 1 });
    }
  };

  return (
    <div className="tet-card p-5 space-y-4 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-[#B91C1C] flex items-center gap-2">
            <Gift className="w-4 h-4 text-[#D72638]" />
            Hái Bao Lì Xì Nhận Lời Chúc Đầu Xuân
          </h3>
          <p className="text-xs text-[#64534D]">
            Chạm vào bất kỳ bao lì xì nào bên dưới để mở lì xì, tung đồng tiền vàng và nhận lời chúc Tết ngẫu nhiên!
          </p>
        </div>
        {openedId && (
          <button
            onClick={() => {
              setOpenedId(null);
              setBlessing(null);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-800 hover:bg-amber-100 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Rút bao khác
          </button>
        )}
      </div>

      {/* 4 Floating Lì Xì Envelopes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        {ENVELOPES.map((env, idx) => {
          const isOpen = openedId === env.id;
          return (
            <motion.button
              key={env.id}
              onClick={(e) => handleOpen(env, e)}
              animate={
                isOpen
                  ? { y: -6, scale: 1.04 }
                  : { y: [0, -6, 0] }
              }
              transition={
                isOpen
                  ? { type: 'spring', stiffness: 300, damping: 18 }
                  : { duration: 2.6 + idx * 0.35, repeat: Infinity, ease: 'easeInOut' }
              }
              whileHover={{ scale: 1.06, rotate: idx % 2 === 0 ? -2 : 2 }}
              whileTap={{ scale: 0.94 }}
              className="relative flex flex-col items-center justify-center p-2 rounded-2xl bg-gradient-to-b from-[#FFFDF7] to-[#FEF3C7]/60 border border-amber-200 hover:border-red-300 cursor-pointer focus:outline-none"
              aria-label={`Mở bao lì xì chữ ${env.label}`}
            >
              {/* Bursting Gold Coins when opened */}
              <AnimatePresence>
                {isOpen && (
                  <div key={coinsKey} className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    {[-44, -22, 0, 22, 44].map((dx, ci) => (
                      <motion.div
                        key={ci}
                        initial={{ y: 0, x: 0, opacity: 1, scale: 0.5, rotate: 0 }}
                        animate={{
                          y: -55 - (ci % 2) * 18,
                          x: dx,
                          opacity: 0,
                          scale: 1.15,
                          rotate: 360,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="absolute w-5 h-5 rounded-full bg-amber-400 border-2 border-amber-600 flex items-center justify-center text-[9px] font-black text-amber-900 shadow"
                      >
                        ₫
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>

              {/* Traditional Red Envelope SVG */}
              <svg viewBox="0 0 96 124" className="w-20 sm:w-22 h-auto drop-shadow-sm">
                {/* Envelope body */}
                <rect x="10" y="18" width="76" height="98" rx="10" fill={env.color} stroke={env.accent} strokeWidth="2.5" />
                {/* Inner decorative corner lines */}
                <rect x="16" y="24" width="64" height="86" rx="6" fill="none" stroke={env.accent} strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
                {/* Top Flap (opens upward when clicked!) */}
                <motion.path
                  d={isOpen ? 'M10 22 Q48 -4 86 22 Z' : 'M10 22 Q48 52 86 22 Z'}
                  fill={isOpen ? '#FEF08A' : '#B91C1C'}
                  stroke={env.accent}
                  strokeWidth="2"
                  transition={{ duration: 0.3 }}
                />
                {/* Gold Blessing Paper Peeking Out */}
                {isOpen && (
                  <motion.rect
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 4, opacity: 1 }}
                    x="22"
                    y="6"
                    width="52"
                    height="24"
                    rx="4"
                    fill="#FFFBEB"
                    stroke="#F59E0B"
                    strokeWidth="1.5"
                  />
                )}
                {/* Center Gold Medallion */}
                <circle cx="48" cy="70" r="19" fill={env.accent} />
                <circle cx="48" cy="70" r="15" fill={env.color} stroke="#FFFBEB" strokeWidth="1" />
                <text x="48" y="75" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FEF08A">
                  {env.label}
                </text>
                {/* Bottom cloud motif */}
                <path d="M30 102 Q38 96 48 102 Q58 96 66 102" fill="none" stroke={env.accent} strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="mt-1 text-xs font-bold text-[#9A3412]">
                {isOpen ? 'Đã mở lộc!' : `Bao ${env.label}`}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Opened Blessing Display Card */}
      <AnimatePresence mode="wait">
        {blessing && (
          <motion.div
            key={`${blessing.title}-${coinsKey}`}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-4 rounded-2xl bg-gradient-to-r from-[#D72638] via-[#DC2626] to-[#EA580C] text-white border-2 border-amber-300 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-11 h-11 rounded-full bg-amber-300 text-[#B91C1C] font-black text-sm flex items-center justify-center shrink-0 shadow">
                {blessing.label}
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold text-amber-200 flex items-center justify-center sm:justify-start gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  {blessing.title}
                </div>
                <p className="text-xs sm:text-sm text-white/95 mt-0.5">{blessing.text}</p>
              </div>
            </div>
            <span className="text-[11px] font-bold bg-white/15 px-3 py-1 rounded-full whitespace-nowrap">
              Lộc Xuân 2027
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
