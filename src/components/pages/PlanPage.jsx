import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Sparkles } from 'lucide-react';
import { PHASES } from '../../data/defaultState';
import { launchFireworks } from '../tet/FireworksCanvas';
import { tetAudio } from '../../utils/tetAudio';

export default function PlanPage({ tasks, onUpdateTask, onAddTask, onDeleteTask }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ phase: PHASES[0], title: '', owner: '', deadline: '', output: '' });

  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  const filtered = tasks.filter(
    (t) => (statusFilter === 'all' || t.status === statusFilter) && (phaseFilter === 'all' || t.phase === phaseFilter)
  );

  const handleToggle = (t, checked, e) => {
    onUpdateTask(t.id, 'status', checked ? 'done' : 'todo');
    if (checked) {
      tetAudio.playChime();
      launchFireworks({ x: e.clientX, y: e.clientY, bursts: 1 });
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAddTask({
      id: 't' + Date.now(),
      phase: form.phase,
      title: form.title.trim(),
      owner: form.owner.trim() || '[Chưa phân công]',
      deadline: form.deadline.trim() || '[Chưa chốt]',
      output: form.output.trim() || 'Hoàn thành đúng tiến độ',
      status: 'todo',
    });
    setForm({ phase: PHASES[0], title: '', owner: '', deadline: '', output: '' });
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="tet-calligraphy text-xl sm:text-2xl font-extrabold text-[#B91C1C]">
            Hành Trình Đón Xuân — Kế Hoạch 7 Giai Đoạn
          </h2>
          <p className="text-xs sm:text-sm text-[#64534D]">
            Đánh dấu hoàn thành đầu việc để bắn pháo hoa ăn mừng và tự động cập nhật thanh tiến độ mùa xuân
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setModalOpen(true)}
          className="no-print px-4 py-2 rounded-xl bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Thêm đầu việc
        </motion.button>
      </div>

      {/* Spring Blossom Progress Bar */}
      <div className="tet-card p-5 space-y-3 bg-gradient-to-r from-[#FFFDF7] via-[#FFF7E6] to-[#FEF3C7]/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-extrabold text-[#9A3412] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Tiến độ mùa xuân: <span className="text-[#D72638] text-base">{pct}%</span>{' '}
            <span className="text-xs font-normal text-[#64534D]">({doneCount}/{tasks.length} đầu việc hoàn thành)</span>
          </div>
          <div className="no-print flex flex-wrap gap-2">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="tet-input text-xs">
              <option value="all">Tất cả trạng thái</option>
              <option value="todo">Chưa bắt đầu</option>
              <option value="in_progress">Đang thực hiện</option>
              <option value="done">Đã hoàn thành</option>
            </select>
            <select value={phaseFilter} onChange={(e) => setPhaseFilter(e.target.value)} className="tet-input text-xs">
              <option value="all">Tất cả 7 giai đoạn</option>
              {PHASES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Animated Spring Progress Track with Moving Blossom Icon */}
        <div className="relative pt-1">
          <div className="w-full h-3.5 rounded-full bg-amber-100 border border-amber-200 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="h-full rounded-full bg-gradient-to-r from-[#D72638] via-[#F59E0B] to-[#16A34A]"
            />
          </div>
          <div className="flex justify-between text-[11px] font-semibold text-[#7C2D12] mt-1.5">
            <span>🌱 Khởi động</span>
            <span>🌼 Chuẩn bị vật tư</span>
            <span>🏮 Dựng trại</span>
            <span>🎆 Khai hội thành công</span>
          </div>
        </div>
      </div>

      {/* Tasks Table */}
      <div className="tet-card overflow-hidden">
        <div className="tet-table-wrap">
          <table className="tet-table">
            <thead>
              <tr>
                <th className="w-12 text-center">Xong</th>
                <th>Giai đoạn</th>
                <th>Đầu việc chi tiết</th>
                <th>Người phụ trách</th>
                <th>Thời hạn</th>
                <th>Kết quả cần đạt</th>
                <th>Trạng thái</th>
                <th className="no-print w-12"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-6 text-[#64534D]">Không có đầu việc khớp bộ lọc.</td>
                </tr>
              ) : (
                filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-amber-50/40">
                    <td className="text-center">
                      <input
                        type="checkbox"
                        checked={t.status === 'done'}
                        onChange={(e) => handleToggle(t, e.target.checked, e)}
                        className="w-4 h-4 accent-[#D72638] cursor-pointer"
                      />
                    </td>
                    <td className="text-xs font-bold text-[#9A3412] whitespace-nowrap">{t.phase}</td>
                    <td className={t.status === 'done' ? 'line-through text-stone-400' : 'font-medium text-[#231917]'}>
                      {t.title}
                    </td>
                    <td>
                      <input
                        type="text"
                        value={t.owner}
                        onChange={(e) => onUpdateTask(t.id, 'owner', e.target.value)}
                        className="tet-input w-36 text-xs"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={t.deadline}
                        onChange={(e) => onUpdateTask(t.id, 'deadline', e.target.value)}
                        className="tet-input w-28 text-xs"
                      />
                    </td>
                    <td className="text-xs text-[#64534D]">{t.output}</td>
                    <td>
                      <select
                        value={t.status}
                        onChange={(e) => onUpdateTask(t.id, 'status', e.target.value)}
                        className="tet-input text-xs font-semibold"
                      >
                        <option value="todo">Chưa bắt đầu</option>
                        <option value="in_progress">Đang thực hiện</option>
                        <option value="done">Đã hoàn thành</option>
                      </select>
                    </td>
                    <td className="no-print text-center">
                      <button onClick={() => onDeleteTask(t.id)} className="text-red-600 hover:bg-red-50 p-1 rounded cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Task Modal */}
      {modalOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-xs">
          <form onSubmit={handleAdd} className="tet-card w-full max-w-lg p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-amber-200 pb-2">
              <h3 className="text-base font-extrabold text-[#B91C1C]">Thêm đầu việc kế hoạch</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-stone-500 font-bold text-lg cursor-pointer">&times;</button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block font-bold mb-1">Giai đoạn</label>
                <select className="tet-input w-full" value={form.phase} onChange={(e) => setForm({ ...form, phase: e.target.value })}>
                  {PHASES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold mb-1">Tên đầu việc *</label>
                <input required className="tet-input w-full" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold mb-1">Người phụ trách</label>
                  <input className="tet-input w-full" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} placeholder="VD: Trưởng gian hàng" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Thời hạn</label>
                  <input className="tet-input w-full" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} placeholder="VD: T-5 ngày" />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Kết quả cần đạt</label>
                <input className="tet-input w-full" value={form.output} onChange={(e) => setForm({ ...form, output: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-amber-200">
              <button type="button" onClick={() => setModalOpen(false)} className="px-3.5 py-1.5 rounded-xl border border-amber-200 text-xs font-semibold cursor-pointer">Hủy</button>
              <button type="submit" className="px-4 py-1.5 rounded-xl bg-[#D72638] text-white text-xs font-bold cursor-pointer">Thêm việc</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
