import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Coins, PackageCheck, ShoppingBag, Clock, CheckCircle2 } from 'lucide-react';
import { CATEGORY_COLORS, calcBudgetTotals, formatVND } from '../../data/defaultState';

export function AddItemModal({ open, onClose, onAddItem }) {
  const [form, setForm] = useState({
    name: '',
    cat: 'Dụng cụ trò chơi',
    unit: 'Bộ',
    qtyStd: 1,
    priceStd: 50000,
    qtyEco: 1,
    priceEco: 30000,
    note: 'Ước tính giá thị trường',
  });

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAddItem({
      id: 'i' + Date.now(),
      cat: form.cat,
      name: form.name.trim(),
      unit: form.unit.trim() || 'Bộ',
      qtyStd: Number(form.qtyStd) || 0,
      priceStd: Number(form.priceStd) || 0,
      qtyEco: Number(form.qtyEco) || 0,
      priceEco: Number(form.priceEco) || 0,
      actual: 0,
      owned: 0,
      status: 'Chưa mua',
      note: form.note.trim() || 'Ước tính',
    });
    setForm({ name: '', cat: 'Dụng cụ trò chơi', unit: 'Bộ', qtyStd: 1, priceStd: 50000, qtyEco: 1, priceEco: 30000, note: 'Ước tính giá thị trường' });
    onClose();
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-xs">
      <form onSubmit={handleSubmit} className="tet-card w-full max-w-lg p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-amber-200 pb-2">
          <h3 className="text-base font-extrabold text-[#B91C1C]">Thêm dụng cụ / khoản ngân sách</h3>
          <button type="button" onClick={onClose} className="text-stone-500 font-bold text-lg cursor-pointer">&times;</button>
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="col-span-2">
            <label className="block font-bold mb-1">Tên dụng cụ / vật tư *</label>
            <input required className="tet-input w-full" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="block font-bold mb-1">Phân loại</label>
            <select className="tet-input w-full" value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}>
              {Object.keys(CATEGORY_COLORS).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-bold mb-1">Đơn vị tính</label>
            <input className="tet-input w-full" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
          </div>
          <div>
            <label className="block font-bold mb-1">SL (Tiêu chuẩn)</label>
            <input type="number" min="0" className="tet-input w-full" value={form.qtyStd} onChange={(e) => setForm({ ...form, qtyStd: e.target.value })} />
          </div>
          <div>
            <label className="block font-bold mb-1">Đơn giá TC (đ)</label>
            <input type="number" min="0" step="1000" className="tet-input w-full" value={form.priceStd} onChange={(e) => setForm({ ...form, priceStd: e.target.value })} />
          </div>
          <div>
            <label className="block font-bold mb-1">SL (Tiết kiệm)</label>
            <input type="number" min="0" className="tet-input w-full" value={form.qtyEco} onChange={(e) => setForm({ ...form, qtyEco: e.target.value })} />
          </div>
          <div>
            <label className="block font-bold mb-1">Đơn giá TK (đ)</label>
            <input type="number" min="0" step="1000" className="tet-input w-full" value={form.priceEco} onChange={(e) => setForm({ ...form, priceEco: e.target.value })} />
          </div>
          <div className="col-span-2">
            <label className="block font-bold mb-1">Ghi chú</label>
            <input className="tet-input w-full" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2 border-t border-amber-200">
          <button type="button" onClick={onClose} className="px-3.5 py-1.5 rounded-xl border border-amber-200 text-xs font-semibold cursor-pointer">Hủy</button>
          <button type="submit" className="px-4 py-1.5 rounded-xl bg-[#D72638] text-white text-xs font-bold cursor-pointer">Lưu hạng mục</button>
        </div>
      </form>
    </div>
  );
}

export function BudgetPage({ items, budgetMode, onSetBudgetMode, onUpdateItemBudget, onUpdateItemField, onDeleteItem, onOpenAddItem }) {
  const isStd = budgetMode === 'standard';
  const b = calcBudgetTotals(items, budgetMode);
  const savedAmt = b.totalStd - b.totalEco;
  const savedPct = b.totalStd ? Math.round((savedAmt / b.totalStd) * 100) : 0;
  const diff = b.totalActive - b.totalActual;

  const cats = Object.keys(CATEGORY_COLORS);
  const radius = 64;
  const circum = 2 * Math.PI * radius;
  let offset = 0;
  const maxBar = Math.max(1, ...cats.map((c) => Math.max(b.byCatPlan[c] || 0, b.byCatActual[c] || 0)));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="tet-calligraphy text-xl sm:text-2xl font-extrabold text-[#B91C1C]">
            Lộc Xuân &amp; Dự Trù Kinh Phí (2 Phương Án)
          </h2>
          <p className="text-xs sm:text-sm text-[#64534D]">
            Mức giá ước tính tham khảo thị trường Việt Nam (150–200 lượt bé) • Sửa số lượng / đơn giá để tự động tính lại toàn bộ
          </p>
        </div>
        <div className="no-print flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-amber-300 p-1 bg-white">
            <button
              onClick={() => onSetBudgetMode('standard')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${isStd ? 'bg-[#D72638] text-white' : 'text-[#64534D]'}`}
            >
              Tiêu chuẩn
            </button>
            <button
              onClick={() => onSetBudgetMode('economy')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${!isStd ? 'bg-emerald-600 text-white' : 'text-[#64534D]'}`}
            >
              Tiết kiệm
            </button>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenAddItem}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Thêm khoản chi
          </motion.button>
        </div>
      </div>

      {/* Red-Gold Budget KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="tet-card p-4 bg-gradient-to-br from-[#FFFDF7] to-[#FEF3C7]/70 border-l-4 border-l-[#D72638]">
          <div className="text-xs text-[#64534D] flex items-center gap-1"><Coins className="w-3.5 h-3.5 text-[#D72638]" /> Dự kiến (Tiêu chuẩn)</div>
          <div className="text-xl font-extrabold text-[#B91C1C] mt-1">{formatVND(b.totalStd)}</div>
          <div className="text-[11px] text-[#64534D] mt-0.5">Đầy đủ 190 phần quà &amp; bể phao</div>
        </div>

        <div className="tet-card p-4 bg-gradient-to-br from-[#FFFDF7] to-emerald-50 border-l-4 border-l-emerald-600">
          <div className="text-xs text-[#64534D]">Dự kiến (Tiết kiệm)</div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">{formatVND(b.totalEco)}</div>
          <div className="text-[11px] text-emerald-700 font-bold mt-0.5">Tiết kiệm {formatVND(savedAmt)} ({savedPct}%)</div>
        </div>

        <div className="tet-scroll-pattern rounded-[18px] p-4 text-white">
          <div className="text-xs text-amber-200 font-semibold">Phương án đang chọn</div>
          <div className="text-xl font-extrabold text-amber-100 mt-1">{formatVND(b.totalActive)}</div>
          <div className="text-[11px] text-white/90 mt-0.5">{isStd ? 'Phương án Tiêu chuẩn' : 'Phương án Tiết kiệm'}</div>
        </div>

        <div className="tet-card p-4 border-l-4 border-l-amber-500">
          <div className="text-xs text-[#64534D]">Tổng chi thực tế &amp; Chênh lệch</div>
          <div className="text-xl font-extrabold text-[#231917] mt-1">{formatVND(b.totalActual)}</div>
          <div className="text-[11px] mt-0.5 font-semibold">
            {b.totalActual === 0 ? (
              <span className="text-[#64534D]">Chưa nhập số liệu thực chi</span>
            ) : diff >= 0 ? (
              <span className="text-emerald-700">Còn dư: {formatVND(diff)}</span>
            ) : (
              <span className="text-red-600">Vượt dự toán: {formatVND(Math.abs(diff))}</span>
            )}
          </div>
        </div>
      </div>

      {/* Modern Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 tet-card p-5">
          <h3 className="text-sm font-extrabold text-[#B91C1C] mb-3">Phân bổ ngân sách ({isStd ? 'Tiêu chuẩn' : 'Tiết kiệm'})</h3>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <svg viewBox="0 0 180 180" className="w-40 h-40 shrink-0">
              {cats.map((c) => {
                const val = b.byCatPlan[c] || 0;
                const pct = b.totalActive > 0 ? val / b.totalActive : 0;
                const dash = pct * circum;
                const curOffset = offset;
                offset += dash;
                if (val <= 0) return null;
                return (
                  <circle
                    key={c}
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke={CATEGORY_COLORS[c]}
                    strokeWidth="24"
                    strokeDasharray={`${dash} ${circum - dash}`}
                    strokeDashoffset={-curOffset}
                    transform="rotate(-90 90 90)"
                  />
                );
              })}
              <text x="90" y="86" textAnchor="middle" fontSize="11" fill="#64534D">Tổng dự toán</text>
              <text x="90" y="104" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B91C1C">
                {(b.totalActive / 1000000).toFixed(2)} Tr
              </text>
            </svg>
            <div className="space-y-1.5 text-xs w-full">
              {cats.map((c) => {
                const val = b.byCatPlan[c] || 0;
                const pct = b.totalActive > 0 ? Math.round((val / b.totalActive) * 100) : 0;
                return (
                  <div key={c} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: CATEGORY_COLORS[c] }} />
                      <span className="truncate">{c}</span>
                    </div>
                    <span className="font-bold tabular-nums whitespace-nowrap">{pct}% ({formatVND(val)})</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 tet-card p-5">
          <h3 className="text-sm font-extrabold text-[#B91C1C] mb-3">So sánh Dự kiến vs Thực tế theo hạng mục</h3>
          <div className="space-y-3">
            {cats.map((c) => {
              const pv = b.byCatPlan[c] || 0;
              const av = b.byCatActual[c] || 0;
              const pw = Math.round((pv / maxBar) * 100);
              const aw = Math.round((av / maxBar) * 100);
              return (
                <div key={c} className="space-y-1 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="font-bold text-[#231917]">{c}</span>
                    <span className="text-[#64534D] tabular-nums">
                      Dự kiến: <strong>{formatVND(pv)}</strong> • Thực chi: <strong>{formatVND(av)}</strong>
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-amber-100 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-300" style={{ width: `${pw}%`, background: CATEGORY_COLORS[c] }} />
                  </div>
                  <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-300 bg-stone-800" style={{ width: `${aw}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Editable Budget Table */}
      <div className="tet-card overflow-hidden">
        <div className="px-5 py-3 border-b border-[#F2DFC4] flex flex-wrap items-center justify-between gap-2 bg-[#FFF8EB]">
          <h3 className="text-sm font-extrabold text-[#B91C1C]">Bảng chi tiết dự toán &amp; đối chiếu thực chi</h3>
          <span className="text-xs text-[#7C2D12]">* Khung rạp, bàn ghế nhựa, loa kéo: mượn BTC / trường địa phương (0 đ)</span>
        </div>
        <div className="tet-table-wrap">
          <table className="tet-table">
            <thead>
              <tr>
                <th className="w-10">STT</th>
                <th>Hạng mục / Tên vật tư</th>
                <th>Nhóm</th>
                <th className="w-16">ĐVT</th>
                <th className="w-20">SL</th>
                <th className="w-28">Đơn giá (đ)</th>
                <th className="w-28 text-right">Thành tiền</th>
                <th className="w-28">Thực chi (đ)</th>
                <th>Ghi chú (Ước tính)</th>
                <th className="no-print w-10"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, idx) => {
                const qty = isStd ? it.qtyStd : it.qtyEco;
                const price = isStd ? it.priceStd : it.priceEco;
                const total = (Number(qty) || 0) * (Number(price) || 0);
                return (
                  <tr key={it.id} className="hover:bg-amber-50/40">
                    <td className="text-center text-xs font-bold text-amber-700">{idx + 1}</td>
                    <td className="font-medium text-xs text-[#231917]">{it.name}</td>
                    <td>
                      <span
                        className="inline-block px-2 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap"
                        style={{ background: `${CATEGORY_COLORS[it.cat] || '#64748B'}18`, color: CATEGORY_COLORS[it.cat] || '#475569' }}
                      >
                        {it.cat}
                      </span>
                    </td>
                    <td className="text-xs text-[#64534D]">{it.unit}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        value={qty}
                        onChange={(e) => onUpdateItemBudget(it.id, 'qty', Number(e.target.value))}
                        className="tet-input w-16 text-xs text-right"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={price}
                        onChange={(e) => onUpdateItemBudget(it.id, 'price', Number(e.target.value))}
                        className="tet-input w-24 text-xs text-right"
                      />
                    </td>
                    <td className="text-right font-extrabold text-xs text-[#B91C1C] tabular-nums whitespace-nowrap">
                      {formatVND(total)}
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={it.actual}
                        onChange={(e) => onUpdateItemField(it.id, 'actual', Number(e.target.value))}
                        className="tet-input w-24 text-xs text-right"
                      />
                    </td>
                    <td className="text-xs text-[#64534D]">{it.note}</td>
                    <td className="no-print text-center">
                      <button onClick={() => onDeleteItem(it.id)} className="text-red-600 hover:bg-red-50 p-1 rounded cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="font-extrabold bg-[#FFF5E4]">
                <td colSpan={6} className="text-right text-xs uppercase text-[#9A3412]">
                  Tổng cộng ({isStd ? 'Phương án Tiêu chuẩn' : 'Phương án Tiết kiệm'}):
                </td>
                <td className="text-right text-sm text-[#D72638] whitespace-nowrap">{formatVND(b.totalActive)}</td>
                <td className="text-right text-sm text-[#231917] whitespace-nowrap">{formatVND(b.totalActual)}</td>
                <td colSpan={2} className="text-xs font-normal text-[#64534D]">Toàn bộ đơn giá là ước tính tham khảo</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

export function SuppliesPage({ items, budgetMode, onUpdateItemField, onDeleteItem, onOpenAddItem }) {
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const isStd = budgetMode === 'standard';

  const ready = items.filter((x) => x.status === 'Đã đủ' || x.status === 'Mượn / Tái chế').length;
  const buying = items.filter((x) => x.status === 'Đang mua').length;
  const pending = items.filter((x) => x.status === 'Chưa mua').length;

  const filtered = items.filter(
    (it) => (catFilter === 'all' || it.cat === catFilter) && (statusFilter === 'all' || it.status === statusFilter)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="tet-calligraphy text-xl sm:text-2xl font-extrabold text-[#B91C1C]">
            Chuẩn Bị Dụng Cụ &amp; Vật Tư Hội Xuân
          </h2>
          <p className="text-xs sm:text-sm text-[#64534D]">
            Đồng bộ trực tiếp với Bảng Ngân sách • Theo dõi trực quan số lượng đã có &amp; trạng thái mua sắm
          </p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="tet-input text-xs">
            <option value="all">Tất cả 5 nhóm vật tư</option>
            {Object.keys(CATEGORY_COLORS).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="tet-input text-xs">
            <option value="all">Tất cả trạng thái</option>
            <option value="Chưa mua">Chưa mua</option>
            <option value="Đang mua">Đang mua</option>
            <option value="Đã đủ">Đã đủ</option>
            <option value="Mượn / Tái chế">Mượn / Tái chế</option>
          </select>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenAddItem}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Thêm dụng cụ
          </motion.button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="tet-card p-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center"><PackageCheck className="w-5 h-5" /></div>
          <div><div className="text-xs text-[#64534D]">Tổng hạng mục</div><div className="text-lg font-extrabold">{items.length}</div></div>
        </div>
        <div className="tet-card p-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center"><CheckCircle2 className="w-5 h-5" /></div>
          <div><div className="text-xs text-[#64534D]">Đã sẵn sàng</div><div className="text-lg font-extrabold text-emerald-700">{ready}</div></div>
        </div>
        <div className="tet-card p-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center"><ShoppingBag className="w-5 h-5" /></div>
          <div><div className="text-xs text-[#64534D]">Đang mua sắm</div><div className="text-lg font-extrabold text-blue-700">{buying}</div></div>
        </div>
        <div className="tet-card p-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-100 text-[#D72638] flex items-center justify-center"><Clock className="w-5 h-5" /></div>
          <div><div className="text-xs text-[#64534D]">Chưa mua</div><div className="text-lg font-extrabold text-[#D72638]">{pending}</div></div>
        </div>
      </div>

      {/* Table */}
      <div className="tet-card overflow-hidden">
        <div className="tet-table-wrap">
          <table className="tet-table">
            <thead>
              <tr>
                <th className="w-10">STT</th>
                <th>Tên dụng cụ / vật tư</th>
                <th>Phân loại</th>
                <th className="w-24 text-center">SL cần</th>
                <th className="w-24 text-center">SL đã có</th>
                <th className="w-36">Trạng thái</th>
                <th>Ghi chú chuẩn bị</th>
                <th className="no-print w-10"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((it, idx) => {
                const needed = isStd ? it.qtyStd : it.qtyEco;
                const pct = needed > 0 ? Math.min(100, Math.round((it.owned / needed) * 100)) : 100;
                return (
                  <tr key={it.id} className="hover:bg-amber-50/40">
                    <td className="text-center text-xs font-bold text-amber-700">{idx + 1}</td>
                    <td>
                      <div className="font-medium text-xs text-[#231917]">{it.name}</div>
                      <div className="w-32 h-1.5 rounded-full bg-amber-100 mt-1 overflow-hidden">
                        <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${pct}%` }} />
                      </div>
                    </td>
                    <td className="text-xs text-[#64534D] whitespace-nowrap">{it.cat}</td>
                    <td className="text-center font-extrabold text-xs text-[#9A3412]">{needed} {it.unit}</td>
                    <td className="text-center">
                      <input
                        type="number"
                        min="0"
                        value={it.owned}
                        onChange={(e) => onUpdateItemField(it.id, 'owned', Number(e.target.value))}
                        className="tet-input w-16 text-xs text-center"
                      />
                    </td>
                    <td>
                      <select
                        value={it.status}
                        onChange={(e) => onUpdateItemField(it.id, 'status', e.target.value)}
                        className="tet-input text-xs w-32 font-semibold"
                      >
                        <option value="Chưa mua">Chưa mua</option>
                        <option value="Đang mua">Đang mua</option>
                        <option value="Đã đủ">Đã đủ</option>
                        <option value="Mượn / Tái chế">Mượn / Tái chế</option>
                      </select>
                    </td>
                    <td>
                      <input
                        type="text"
                        value={it.note}
                        onChange={(e) => onUpdateItemField(it.id, 'note', e.target.value)}
                        className="tet-input w-48 text-xs"
                      />
                    </td>
                    <td className="no-print text-center">
                      <button onClick={() => onDeleteItem(it.id)} className="text-red-600 hover:bg-red-50 p-1 rounded cursor-pointer">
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
    </div>
  );
}
