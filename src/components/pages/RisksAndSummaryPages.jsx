import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, ShieldAlert, Sparkles, Copy, PartyPopper } from 'lucide-react';
import { calcBudgetTotals, formatVND } from '../../data/defaultState';
import { launchFireworks } from '../tet/FireworksCanvas';
import { tetAudio } from '../../utils/tetAudio';

export function RisksPage({ risks, safetyChecklist, onToggleSafety, onUpdateRiskOwner, onAddRisk, onDeleteRisk }) {
  const [levelFilter, setLevelFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', level: 'Cao', owner: '', prevent: '', action: '' });

  const doneSafety = safetyChecklist.filter((x) => x.checked).length;
  const filtered = risks.filter((r) => levelFilter === 'all' || r.level === levelFilter);

  const handleSafetyCheck = (id, checked, e) => {
    onToggleSafety(id, checked);
    const nextDone = doneSafety + (checked ? 1 : -1);
    if (checked && nextDone === safetyChecklist.length) {
      tetAudio.playChime();
      launchFireworks({ x: e.clientX, y: e.clientY, bursts: 3 });
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAddRisk({
      id: 'rk' + Date.now(),
      title: form.title.trim(),
      level: form.level,
      owner: form.owner.trim() || 'Trưởng gian hàng',
      prevent: form.prevent.trim() || 'Kiểm tra kỹ trước giờ khai mạc.',
      action: form.action.trim() || 'Báo Trưởng gian hàng & Ban Sức khỏe xử lý ngay.',
    });
    setForm({ title: '', level: 'Cao', owner: '', prevent: '', action: '' });
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="tet-calligraphy text-xl sm:text-2xl font-extrabold text-[#B91C1C]">
            Vui Xuân An Toàn — Quản Lý Rủi Ro Trẻ Em (&lt; 12 Tuổi)
          </h2>
          <p className="text-xs sm:text-sm text-[#64534D]">
            Ưu tiên số 1: Không cạnh sắc, không dị vật, không lạc trẻ • Phối hợp trực tiếp Ban Sức khỏe (10 chiến sĩ)
          </p>
        </div>
        <div className="no-print flex items-center gap-2">
          <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} className="tet-input text-xs">
            <option value="all">Tất cả mức độ</option>
            <option value="Cao">Mức độ: Cao</option>
            <option value="Trung bình">Mức độ: Trung bình</option>
            <option value="Thấp">Mức độ: Thấp</option>
          </select>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Thêm rủi ro
          </motion.button>
        </div>
      </div>

      {/* Safety Checklist */}
      <div className="tet-card p-5 space-y-3 bg-gradient-to-r from-emerald-50/60 via-[#FFFDF7] to-amber-50/60">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-emerald-800 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-emerald-600" />
            Checklist Kiểm tra An toàn 30 phút trước giờ khai hội
          </h3>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-xs font-bold">
            {doneSafety}/{safetyChecklist.length} đạt
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          {safetyChecklist.map((sc) => (
            <label
              key={sc.id}
              className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                sc.checked ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-white border-amber-200'
              }`}
            >
              <input
                type="checkbox"
                checked={sc.checked}
                onChange={(e) => handleSafetyCheck(sc.id, e.target.checked, e)}
                className="mt-0.5 w-4 h-4 accent-emerald-600 shrink-0"
              />
              <span className={sc.checked ? 'line-through opacity-75' : 'font-medium'}>{sc.text}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Risks Table */}
      <div className="tet-card overflow-hidden">
        <div className="tet-table-wrap">
          <table className="tet-table">
            <thead>
              <tr>
                <th className="w-10">STT</th>
                <th>Tình huống rủi ro</th>
                <th className="w-28">Mức độ</th>
                <th>Biện pháp phòng ngừa</th>
                <th>Phương án xử lý tức thời</th>
                <th className="w-40">Chịu trách nhiệm</th>
                <th className="no-print w-10"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, idx) => {
                const badgeCls =
                  r.level === 'Cao'
                    ? 'bg-red-100 text-[#B91C1C]'
                    : r.level === 'Trung bình'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-800';
                return (
                  <tr key={r.id} className="hover:bg-amber-50/40">
                    <td className="text-center text-xs font-bold text-amber-700">{idx + 1}</td>
                    <td className="font-bold text-xs text-[#231917]">{r.title}</td>
                    <td>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${badgeCls}`}>
                        {r.level}
                      </span>
                    </td>
                    <td className="text-xs text-[#5C4B45] leading-relaxed">{r.prevent}</td>
                    <td className="text-xs text-[#231917] leading-relaxed">{r.action}</td>
                    <td>
                      <input
                        type="text"
                        value={r.owner}
                        onChange={(e) => onUpdateRiskOwner(r.id, e.target.value)}
                        className="tet-input w-36 text-xs"
                      />
                    </td>
                    <td className="no-print text-center">
                      <button onClick={() => onDeleteRisk(r.id)} className="text-red-600 hover:bg-red-50 p-1 rounded cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Risk Modal */}
      {modalOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-xs">
          <form onSubmit={handleAdd} className="tet-card w-full max-w-lg p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-amber-200 pb-2">
              <h3 className="text-base font-extrabold text-[#B91C1C]">Thêm tình huống rủi ro</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-stone-500 font-bold text-lg cursor-pointer">&times;</button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block font-bold mb-1">Tình huống rủi ro *</label>
                <input required className="tet-input w-full" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold mb-1">Mức độ ảnh hưởng</label>
                  <select className="tet-input w-full" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
                    <option value="Cao">Cao</option>
                    <option value="Trung bình">Trung bình</option>
                    <option value="Thấp">Thấp</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Người chịu trách nhiệm</label>
                  <input className="tet-input w-full" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} placeholder="VD: Trưởng gian hàng" />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Biện pháp phòng ngừa</label>
                <textarea rows={2} className="tet-input w-full" value={form.prevent} onChange={(e) => setForm({ ...form, prevent: e.target.value })} />
              </div>
              <div>
                <label className="block font-bold mb-1">Phương án xử lý tức thời</label>
                <textarea rows={2} className="tet-input w-full" value={form.action} onChange={(e) => setForm({ ...form, action: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-amber-200">
              <button type="button" onClick={() => setModalOpen(false)} className="px-3.5 py-1.5 rounded-xl border border-amber-200 text-xs font-semibold cursor-pointer">Hủy</button>
              <button type="submit" className="px-4 py-1.5 rounded-xl bg-[#D72638] text-white text-xs font-bold cursor-pointer">Lưu rủi ro</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export function SummaryPage({ state, onUpdateSummary, onShowToast }) {
  const s = state.summary;
  const b = calcBudgetTotals(state.items, state.budgetMode);
  const doneTasks = state.tasks.filter((t) => t.status === 'done').length;
  const rate = s.participants > 0 ? Math.min(100, Math.round((s.prizesGiven / s.participants) * 100)) : 0;
  const perKid = s.participants > 0 ? Math.round(b.totalActual / s.participants) : 0;

  const reportText = [
    'BÁO CÁO TỔNG KẾT GIAN HÀNG TRÒ CHƠI THIẾU NHI — MXYT 2027',
    '==========================================================',
    '1. Tên gian hàng: TRẠM XUÂN TÍ HON — Hành Trình Hái Lộc Đầu Năm',
    '2. Đơn vị phụ trách: Ban Hội chợ (Dự kiến 12 chiến sĩ)',
    `3. Thời gian & Địa điểm: ${state.meta.eventDate} | ${state.meta.location}`,
    `4. Tiến độ kế hoạch: ${doneTasks}/${state.tasks.length} đầu việc hoàn thành`,
    '5. Kết quả vận hành:',
    `   - Số lượt thiếu nhi tham gia: ${s.participants} lượt`,
    `   - Số phần quà đã trao: ${s.prizesGiven} phần (${rate}%)`,
    `   - Số sự cố an toàn: ${s.incidents}`,
    '6. Quyết toán kinh phí:',
    `   - Dự toán (${state.budgetMode === 'standard' ? 'Tiêu chuẩn' : 'Tiết kiệm'}): ${formatVND(b.totalActive)}`,
    `   - Chi phí thực tế: ${formatVND(b.totalActual)}`,
    `   - Chênh lệch: ${formatVND(b.totalActive - b.totalActual)}`,
    `7. Điểm làm tốt:\n${s.wins}`,
    `8. Hạn chế cần cải thiện:\n${s.issues}`,
    `9. Đề xuất cho mùa sau:\n${s.lessons}`,
  ].join('\n');

  const handleCelebrate = () => {
    tetAudio.playChime();
    launchFireworks({ bursts: 4 });
    onShowToast('🎆 Chúc mừng Ban Hội chợ hoàn thành xuất sắc Mùa Xuân Yêu Thương 2027!');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(reportText).then(() => onShowToast('Đã sao chép báo cáo tổng kết gửi BTC!'));
  };

  return (
    <div className="space-y-5">
      {/* Celebratory Fireworks Completion Banner */}
      <div className="tet-scroll-pattern rounded-3xl p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200 mb-1">
            <Sparkles className="w-4 h-4" /> KHÚC KHẢI HOÀN MÙA XUÂN 2027
          </div>
          <h2 className="tet-calligraphy text-xl sm:text-2xl font-extrabold text-amber-100">
            Chúc Mừng Hoàn Thành Dự Án — Xuân Sum Vầy Trọn Niềm Vui!
          </h2>
          <p className="text-xs sm:text-sm text-white/90 mt-1">
            Cập nhật số liệu thực tế sau hội chợ để xuất báo cáo nhanh gửi Ban Tổ Chức MXYT 2027.
          </p>
        </div>
        <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleCelebrate}
            className="px-4 py-2.5 rounded-xl bg-amber-300 text-[#991B1B] text-xs font-extrabold shadow-lg flex items-center gap-1.5 cursor-pointer"
          >
            <PartyPopper className="w-4 h-4" /> Bắn Pháo Hoa Mừng Xuân!
          </motion.button>
          <button
            onClick={handleCopy}
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-4 h-4" /> Sao chép báo cáo
          </button>
        </div>
      </div>

      {/* Numeric KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="tet-card p-4">
          <label className="block text-xs font-bold text-[#64534D] mb-1">Số lượt bé tham gia thực tế</label>
          <input
            type="number"
            min="0"
            value={s.participants}
            onChange={(e) => onUpdateSummary('participants', Number(e.target.value))}
            className="tet-input w-full text-lg font-extrabold text-[#B91C1C]"
          />
          <div className="text-xs text-[#64534D] mt-1">Mục tiêu: 150 – 200 lượt</div>
        </div>

        <div className="tet-card p-4">
          <label className="block text-xs font-bold text-[#64534D] mb-1">Số phần quà đã trao</label>
          <input
            type="number"
            min="0"
            value={s.prizesGiven}
            onChange={(e) => onUpdateSummary('prizesGiven', Number(e.target.value))}
            className="tet-input w-full text-lg font-extrabold text-amber-700"
          />
          <div className="text-xs text-[#64534D] mt-1">Tỉ lệ bé có quà: <strong className="text-emerald-700">{rate}%</strong></div>
        </div>

        <div className="tet-card p-4">
          <div className="text-xs font-bold text-[#64534D] mb-1">Tổng chi thực tế (tự đồng bộ)</div>
          <div className="text-xl font-extrabold text-[#D72638] py-1">{formatVND(b.totalActual)}</div>
          <div className="text-xs text-[#64534D] mt-1">Bình quân: {formatVND(perKid)} / bé</div>
        </div>

        <div className="tet-card p-4">
          <label className="block text-xs font-bold text-[#64534D] mb-1">Số sự cố an toàn ghi nhận</label>
          <input
            type="number"
            min="0"
            value={s.incidents}
            onChange={(e) => onUpdateSummary('incidents', Number(e.target.value))}
            className="tet-input w-full text-lg font-extrabold text-emerald-700"
          />
          <div className="text-xs text-emerald-700 font-semibold mt-1">Mục tiêu an toàn: 0 sự cố</div>
        </div>
      </div>

      {/* Qualitative Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="tet-card p-4 space-y-2">
          <label className="block text-sm font-extrabold text-emerald-700">1. Điểm làm tốt &amp; Thành công nổi bật</label>
          <textarea
            rows={5}
            value={s.wins}
            onChange={(e) => onUpdateSummary('wins', e.target.value)}
            className="tet-input w-full text-xs leading-relaxed"
          />
        </div>
        <div className="tet-card p-4 space-y-2">
          <label className="block text-sm font-extrabold text-amber-700">2. Hạn chế &amp; Vấn đề cần cải thiện</label>
          <textarea
            rows={5}
            value={s.issues}
            onChange={(e) => onUpdateSummary('issues', e.target.value)}
            className="tet-input w-full text-xs leading-relaxed"
          />
        </div>
        <div className="tet-card p-4 space-y-2">
          <label className="block text-sm font-extrabold text-[#B91C1C]">3. Đề xuất cho mùa chiến dịch sau</label>
          <textarea
            rows={5}
            value={s.lessons}
            onChange={(e) => onUpdateSummary('lessons', e.target.value)}
            className="tet-input w-full text-xs leading-relaxed"
          />
        </div>
      </div>

      {/* Preview Box */}
      <div className="tet-card p-5 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#B91C1C]">Bản tóm tắt báo cáo gửi Ban Tổ Chức</h3>
          <span className="text-xs text-[#64534D]">Tự động tổng hợp từ cả 8 trang</span>
        </div>
        <pre className="tet-subtle p-3.5 text-xs whitespace-pre-wrap font-mono overflow-x-auto text-[#231917]">
          {reportText}
        </pre>
      </div>
    </div>
  );
}
