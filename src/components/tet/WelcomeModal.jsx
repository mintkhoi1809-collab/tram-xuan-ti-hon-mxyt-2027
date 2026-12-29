import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2 } from 'lucide-react';
import { launchFireworks } from './FireworksCanvas';
import { tetAudio } from '../../utils/tetAudio';

export default function WelcomeModal({ open, onClose, onEnableMusic }) {
  const handleEnter = (withMusic = false) => {
    if (withMusic) {
      onEnableMusic();
      tetAudio.playChime();
    }
    launchFireworks({ bursts: 3 });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.86, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: -16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative w-full max-w-lg rounded-3xl overflow-hidden border-2 border-amber-400 bg-gradient-to-b from-[#FFFDF7] via-[#FFF7E6] to-[#FEF3C7] shadow-2xl p-6 sm:p-8 text-center"
          >
            {/* Top Red Festive Arch */}
            <div className="absolute top-0 inset-x-0 h-2.5 bg-gradient-to-r from-[#D72638] via-[#F59E0B] to-[#D72638]" />

            {/* Decorative Hanging Lanterns */}
            <div className="flex justify-between items-start -mt-3 mb-2 px-2">
              <motion.svg
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top center' }}
                width="38"
                height="58"
                viewBox="0 0 38 58"
              >
                <line x1="19" y1="0" x2="19" y2="10" stroke="#B45309" strokeWidth="2" />
                <rect x="13" y="9" width="12" height="4" rx="2" fill="#F59E0B" />
                <ellipse cx="19" cy="26" rx="14" ry="15" fill="#D72638" />
                <ellipse cx="19" cy="26" rx="8" ry="15" fill="none" stroke="#FBBF24" strokeWidth="1.2" />
                <text x="19" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FEF08A">Tết</text>
                <rect x="14" y="40" width="10" height="4" rx="1.5" fill="#F59E0B" />
                <line x1="19" y1="44" x2="19" y2="56" stroke="#D72638" strokeWidth="2.5" />
              </motion.svg>

              {/* Swallows flying */}
              <motion.svg
                animate={{ y: [0, -6, 0], x: [-4, 4, -4] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                width="92"
                height="42"
                viewBox="0 0 92 42"
                className="mt-2"
              >
                <path d="M12 22 Q24 10 34 20 Q26 19 20 26 Z" fill="#1E293B" />
                <path d="M52 16 Q66 4 78 15 Q68 14 60 22 Z" fill="#334155" />
                <circle cx="44" cy="24" r="3" fill="#FACC15" />
                <circle cx="44" cy="24" r="6" fill="#FACC15" opacity="0.25" />
              </motion.svg>

              <motion.svg
                animate={{ rotate: [5, -5, 5] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top center' }}
                width="38"
                height="58"
                viewBox="0 0 38 58"
              >
                <line x1="19" y1="0" x2="19" y2="10" stroke="#B45309" strokeWidth="2" />
                <rect x="13" y="9" width="12" height="4" rx="2" fill="#F59E0B" />
                <ellipse cx="19" cy="26" rx="14" ry="15" fill="#D72638" />
                <ellipse cx="19" cy="26" rx="8" ry="15" fill="none" stroke="#FBBF24" strokeWidth="1.2" />
                <text x="19" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FEF08A">Xuân</text>
                <rect x="14" y="40" width="10" height="4" rx="1.5" fill="#F59E0B" />
                <line x1="19" y1="44" x2="19" y2="56" stroke="#D72638" strokeWidth="2.5" />
              </motion.svg>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/20 text-[#C81E2B] text-xs font-bold mb-3"
            >
              <Sparkles className="w-3.5 h-3.5" />
              MÙA XUÂN YÊU THƯƠNG 2027 • BAN HỘI CHỢ
            </motion.div>

            <motion.h2
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.22 }}
              className="tet-calligraphy text-2xl sm:text-3xl font-extrabold text-[#C81E2B] leading-tight mb-2"
            >
              Chúc Mừng Năm Mới
              <span className="block text-amber-600 text-xl sm:text-2xl mt-1">
                Xuân Sum Vầy – Rộn Ràng Sắc Xuân
              </span>
            </motion.h2>

            <p className="text-sm text-[#5C4B45] max-w-md mx-auto mb-5 leading-relaxed">
              Chào mừng bạn bước vào không gian hội chợ Tết <strong>“Trạm Xuân Tí Hon”</strong>.
              Hãy chạm vào <strong>cây mai vàng, bao lì xì, bánh chưng, dưa hấu</strong> và cùng khám phá kế hoạch vận hành gian hàng thiếu nhi!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleEnter(true)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white font-bold text-sm shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Khai Xuân + Bật Nhạc Tết
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleEnter(false)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white border border-amber-300 text-[#9A3412] font-bold text-sm hover:bg-amber-50 cursor-pointer"
              >
                Vào Hội Chợ (Tắt tiếng)
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
