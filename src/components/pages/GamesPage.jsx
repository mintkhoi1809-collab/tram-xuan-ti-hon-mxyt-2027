import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Sparkles, Clock, Users } from 'lucide-react';

function GameIconSvg({ icon }) {
  if (icon === 'ring') {
    return (
      <svg viewBox="0 0 80 64" className="w-16 h-12 shrink-0">
        <rect width="80" height="64" rx="12" fill="#FEE2E2" />
        <rect x="34" y="20" width="12" height="32" rx="4" fill="#D72638" />
        <rect x="36" y="14" width="8" height="8" rx="2" fill="#F59E0B" />
        <ellipse cx="40" cy="24" rx="20" ry="7" fill="none" stroke="#EA580C" strokeWidth="3.5" />
      </svg>
    );
  }
  if (icon === 'fish') {
    return (
      <svg viewBox="0 0 80 64" className="w-16 h-12 shrink-0">
        <rect width="80" height="64" rx="12" fill="#DCFCE7" />
        <ellipse cx="36" cy="36" rx="17" ry="10" fill="#15803D" />
        <polygon points="51,36 63,27 63,45" fill="#16A34A" />
        <circle cx="27" cy="33" r="2.5" fill="#FFF" />
        <path d="M18 14 Q28 14 28 24" fill="none" stroke="#B45309" strokeWidth="2" />
      </svg>
    );
  }
  if (icon === 'cans') {
    return (
      <svg viewBox="0 0 80 64" className="w-16 h-12 shrink-0">
        <rect width="80" height="64" rx="12" fill="#FEF3C7" />
        <rect x="18" y="36" width="13" height="16" rx="2" fill="#D97706" />
        <rect x="34" y="36" width="13" height="16" rx="2" fill="#EA580C" />
        <rect x="50" y="36" width="13" height="16" rx="2" fill="#D97706" />
        <rect x="26" y="19" width="13" height="16" rx="2" fill="#D72638" />
        <rect x="42" y="19" width="13" height="16" rx="2" fill="#D72638" />
        <circle cx="15" cy="18" r="6" fill="#15803D" />
      </svg>
    );
  }
  if (icon === 'box') {
    return (
      <svg viewBox="0 0 80 64" className="w-16 h-12 shrink-0">
        <rect width="80" height="64" rx="12" fill="#FFE4E6" />
        <rect x="20" y="16" width="40" height="36" rx="6" fill="#D72638" />
        <rect x="17" y="12" width="46" height="9" rx="3" fill="#F59E0B" />
        <circle cx="40" cy="36" r="9" fill="#FFFBEB" />
        <text x="40" y="41" textAnchor="middle" fontSize="14" fontWeight="800" fill="#D72638">?</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 64" className="w-16 h-12 shrink-0">
      <rect width="80" height="64" rx="12" fill="#FEF3C7" />
      <path d="M40 12l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#D72638" />
    </svg>
  );
}

export default function GamesPage({ games, onSaveGame, onDeleteGame }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    id: '',
    name: '',
    age: '',
    players: '',
    duration: '',
    goal: '',
    tools: '',
    rulesText: '',
    scoring: '',
    fallback: '',
  });

  const openModal = (g = null) => {
    if (g) {
      setForm({
        id: g.id,
        name: g.name,
        age: g.age,
        players: g.players,
        duration: g.duration,
        goal: g.goal,
        tools: g.tools,
        rulesText: g.rules.join('\n'),
        scoring: g.scoring,
        fallback: g.fallback,
      });
    } else {
      setForm({
        id: '',
        name: '',
        age: '4 – 12 tuổi',
        players: '2 bé / lượt',
        duration: '1.5 phút / lượt',
        goal: '',
        tools: '',
        rulesText: '',
        scoring: 'Đóng dấu Hộ Chiếu Hái Lộc đổi quà tại Cây Mai.',
        fallback: '',
      });
    }
    setEditing(g ? 'edit' : 'add');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const rules = form.rulesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    onSaveGame({
      id: form.id || 'g' + Date.now(),
      icon: form.id ? games.find((x) => x.id === form.id)?.icon || 'star' : 'star',
      name: form.name.trim(),
      age: form.age.trim() || '4 – 12 tuổi',
      players: form.players.trim() || '2 bé / lượt',
      duration: form.duration.trim() || '1.5 phút / lượt',
      goal: form.goal.trim() || 'Vui chơi vận động an toàn ngày xuân.',
      tools: form.tools.trim() || 'Dụng cụ an toàn tự chế.',
      rules: rules.length ? rules : ['Xếp hàng nhận lượt, hoàn thành thử thách và nhận dấu Hộ Chiếu.'],
      scoring: form.scoring.trim() || 'Đóng dấu Hộ Chiếu Hái Lộc đổi quà.',
      fallback: form.fallback.trim() || 'Rút ngắn lượt chơi khi đông.',
    });
    setEditing(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="tet-calligraphy text-xl sm:text-2xl font-extrabold text-[#B91C1C]">
            Khu Hội Chợ Trò Chơi Ngày Xuân
          </h2>
          <p className="text-xs sm:text-sm text-[#64534D]">
            Mỗi trò chơi được trình bày như một gian hàng hội xuân riêng • Tự chế chi phí thấp • An toàn cho trẻ dưới 12 tuổi
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => openModal(null)}
          className="no-print px-4 py-2 rounded-xl bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Thêm gian trò chơi
        </motion.button>
      </div>

      {/* Hộ Chiếu Hái Lộc Banner */}
      <div className="tet-card p-5 bg-gradient-to-r from-[#FFF8EB] via-[#FFFDF7] to-[#FEF3C7]/70">
        <h3 className="text-sm font-extrabold text-[#B91C1C] flex items-center gap-1.5 mb-3">
          <Sparkles className="w-4 h-4 text-amber-500" />
          Cơ chế “Hộ Chiếu Hái Lộc Xuân” tại Cây Mai Nhận Quà
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white border border-emerald-200">
            <div className="font-extrabold text-emerald-700 mb-1">🌱 Mức 1: Quà Mầm Xuân (2–4 điểm dấu)</div>
            <p className="text-[#5C4B45]">Tham gia từ 2 trạm trở lên. Quà: Bánh quy/kẹo mềm an toàn + 1 bút chì/sticker. Đảm bảo 100% bé đều có quà!</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-amber-300">
            <div className="font-extrabold text-amber-700 mb-1">🌼 Mức 2: Quà Lộc Xuân (5–6 điểm dấu)</div>
            <p className="text-[#5C4B45]">Hoàn thành 3–4 trạm (có ít nhất 1–2 dấu Mai Vàng). Quà: Tập vở 96 trang hoặc hộp bút sáp 12 màu + bánh kẹo.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-red-300">
            <div className="font-extrabold text-[#B91C1C] mb-1">🧧 Mức 3: Quà Đại Cát (7–8 điểm dấu)</div>
            <p className="text-[#5C4B45]">Xuất sắc thắng 3–4 trạm. Tự tay bốc bao lì xì trên Cây Mai: Bộ thước + hộp bút / đất nặn an toàn + kẹo.</p>
          </div>
        </div>
        <p className="text-xs text-[#7C2D12] mt-2.5">
          <em>Quy ước đóng dấu: Thắng = 1 Dấu Mai Vàng (2 điểm) • Tham gia/Hoàn thành = 1 Dấu Hoa Đào (1 điểm khuyến khích).</em>
        </p>
      </div>

      {/* Spring Fair Stall Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {games.map((g) => (
          <motion.div
            key={g.id}
            whileHover={{ y: -3 }}
            className="tet-card tet-card-hover overflow-hidden flex flex-col justify-between"
          >
            <div className="tet-awning" />
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <GameIconSvg icon={g.icon} />
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold text-[#231917] leading-snug">{g.name}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                        <Users className="w-3 h-3" /> {g.players}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                        <Clock className="w-3 h-3" /> {g.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="no-print flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => openModal(g)}
                    className="p-1.5 rounded-lg border border-amber-200 hover:bg-amber-50 text-amber-800 cursor-pointer"
                    title="Chỉnh sửa trò chơi"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteGame(g.id)}
                    className="p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 cursor-pointer"
                    title="Xóa trò chơi"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-xs space-y-1.5 text-[#5C4B45]">
                <p><strong className="text-[#231917]">Mục tiêu:</strong> {g.goal}</p>
                <p><strong className="text-[#231917]">Độ tuổi:</strong> {g.age}</p>
                <p><strong className="text-[#231917]">Dụng cụ:</strong> {g.tools}</p>
              </div>

              <div className="tet-subtle p-3 text-xs space-y-1">
                <div className="font-bold text-[#9A3412]">📜 Luật chơi từng bước:</div>
                <ol className="list-decimal pl-4 space-y-0.5 text-[#5C4B45]">
                  {g.rules.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ol>
              </div>

              <div className="text-xs space-y-1.5">
                <p><strong className="text-emerald-800">🏆 Tính điểm &amp; Quà:</strong> <span className="text-emerald-700 font-medium">{g.scoring}</span></p>
                <p><strong className="text-[#9A3412]">⚡ Xử lý quá đông / sự cố:</strong> <span className="text-[#5C4B45]">{g.fallback}</span></p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add/Edit Game Modal */}
      {editing && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-xs">
          <form onSubmit={handleSubmit} className="tet-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-amber-200 pb-2">
              <h3 className="text-base font-extrabold text-[#B91C1C]">
                {editing === 'edit' ? 'Chỉnh sửa trò chơi' : 'Thêm gian trò chơi mới'}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="text-stone-500 font-bold text-lg cursor-pointer">&times;</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Tên trò chơi *</label>
                <input required className="tet-input w-full" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="VD: Bịt mắt đánh trống xuân" />
              </div>
              <div>
                <label className="block font-bold mb-1">Độ tuổi phù hợp</label>
                <input className="tet-input w-full" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
              </div>
              <div>
                <label className="block font-bold mb-1">Số người chơi / lượt</label>
                <input className="tet-input w-full" value={form.players} onChange={(e) => setForm({ ...form, players: e.target.value })} />
              </div>
              <div>
                <label className="block font-bold mb-1">Thời gian / lượt</label>
                <input className="tet-input w-full" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold mb-1">Mục tiêu &amp; ý nghĩa</label>
                <input className="tet-input w-full" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold mb-1">Dụng cụ cần chuẩn bị</label>
                <input className="tet-input w-full" value={form.tools} onChange={(e) => setForm({ ...form, tools: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold mb-1">Luật chơi từng bước (mỗi bước 1 dòng)</label>
                <textarea rows={4} className="tet-input w-full" value={form.rulesText} onChange={(e) => setForm({ ...form, rulesText: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold mb-1">Cách tính điểm &amp; Phần thưởng</label>
                <input className="tet-input w-full" value={form.scoring} onChange={(e) => setForm({ ...form, scoring: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold mb-1">Phương án xử lý quá đông / sự cố</label>
                <input className="tet-input w-full" value={form.fallback} onChange={(e) => setForm({ ...form, fallback: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-amber-200">
              <button type="button" onClick={() => setEditing(null)} className="px-3.5 py-1.5 rounded-xl border border-amber-200 text-xs font-semibold cursor-pointer">Hủy</button>
              <button type="submit" className="px-4 py-1.5 rounded-xl bg-[#D72638] text-white text-xs font-bold cursor-pointer">Lưu trò chơi</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
