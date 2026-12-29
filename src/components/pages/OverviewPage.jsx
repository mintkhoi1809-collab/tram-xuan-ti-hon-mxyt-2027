import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MapPin, Calendar, Users, CheckCircle2, Coins, Gamepad2, ShieldCheck } from 'lucide-react';
import InteractiveMaiTree from '../tet/InteractiveMaiTree';
import InteractiveLiXi from '../tet/InteractiveLiXi';
import InteractiveTetCultureHub from '../tet/InteractiveTetCultureHub';
import TetFamilyScene from '../tet/TetFamilyScene';
import { ZONES, calcBudgetTotals, formatVND } from '../../data/defaultState';
import { launchFireworks } from '../tet/FireworksCanvas';

export default function OverviewPage({ state, onUpdateMeta, onShowToast }) {
  const [selectedZone, setSelectedZone] = useState('welcome');

  const doneTasks = state.tasks.filter((t) => t.status === 'done').length;
  const totalTasks = state.tasks.length;
  const progressPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
  const budget = calcBudgetTotals(state.items, state.budgetMode);
  const assignedCount = state.members.filter((m) => m.name && m.name.trim().length > 0).length;
  const zoneInfo = ZONES[selectedZone] || ZONES.welcome;

  return (
    <div className="space-y-6">
      {/* Festive Couplets Ribbon (Câu đối đỏ hai bên) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            launchFireworks({ x: e.clientX, y: e.clientY, bursts: 1 });
            onShowToast('Câu đối khai xuân: Xuân An Khang – Đức Tài Như Ý!');
          }}
          className="tet-scroll-pattern rounded-2xl px-4 py-2.5 text-center cursor-pointer"
        >
          <span className="tet-calligraphy text-xs sm:text-sm font-bold text-amber-200 tracking-wide">
            ✦ Xuân An Khang – Đức Tài Như Ý ✦
          </span>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            launchFireworks({ x: e.clientX, y: e.clientY, bursts: 1 });
            onShowToast('Câu đối đoàn viên: Tết Sum Vầy – Hạnh Phúc Tràn Đầy!');
          }}
          className="tet-scroll-pattern rounded-2xl px-4 py-2.5 text-center cursor-pointer"
        >
          <span className="tet-calligraphy text-xs sm:text-sm font-bold text-amber-200 tracking-wide">
            ✦ Tết Sum Vầy – Hạnh Phúc Tràn Đầy ✦
          </span>
        </motion.button>
      </div>

      {/* Hero Card + Interactive Mai Tree */}
      <div className="tet-card overflow-hidden">
        <div className="tet-awning" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 sm:p-6">
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-100 text-[#B91C1C] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" /> Xuân Sum Vầy 2027
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Thiếu nhi &lt; 12 tuổi
                </span>
              </div>
              <h2 className="tet-calligraphy text-2xl sm:text-3xl font-extrabold text-[#B91C1C] leading-tight">
                TRẠM XUÂN TÍ HON
                <span className="block text-base sm:text-lg font-bold text-amber-700 mt-1 font-sans">
                  Hành Trình Hái Lộc Đầu Năm — Ban Hội Chợ MXYT 2027
                </span>
              </h2>
              <p className="text-sm text-[#5C4B45] leading-relaxed">
                Không gian hội chợ xuân thu nhỏ kết hợp <strong>4 trạm trò chơi dân gian an toàn</strong> cùng cơ chế{' '}
                <strong>“Hộ Chiếu Hái Lộc Xuân”</strong> và <strong>“Cây Mai Nhận Quà”</strong>, đảm bảo 100% các em nhỏ
                tham gia đều vui chơi hết mình và có phần quà thiết thực mang về.
              </p>
            </div>

            {/* Editable Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#F2DFC4]">
              <div>
                <label className="flex items-center gap-1 text-xs font-semibold text-[#7C2D12] mb-1">
                  <Calendar className="w-3.5 h-3.5 text-[#D72638]" /> Ngày tổ chức
                </label>
                <input
                  type="text"
                  value={state.meta.eventDate}
                  onChange={(e) => onUpdateMeta('eventDate', e.target.value)}
                  className="tet-input w-full text-xs font-medium"
                />
              </div>
              <div>
                <label className="flex items-center gap-1 text-xs font-semibold text-[#7C2D12] mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D72638]" /> Địa điểm thực hiện
                </label>
                <input
                  type="text"
                  value={state.meta.location}
                  onChange={(e) => onUpdateMeta('location', e.target.value)}
                  className="tet-input w-full text-xs font-medium"
                />
              </div>
              <div>
                <label className="flex items-center gap-1 text-xs font-semibold text-[#7C2D12] mb-1">
                  <Users className="w-3.5 h-3.5 text-[#D72638]" /> Quy mô dự kiến
                </label>
                <input
                  type="text"
                  value={state.meta.scale}
                  onChange={(e) => onUpdateMeta('scale', e.target.value)}
                  className="tet-input w-full text-xs font-medium"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <InteractiveMaiTree onBlossomPop={(b) => onShowToast(`🌸 Hái lộc hoa mai: ${b.wish}`)} />
          </div>
        </div>
      </div>

      {/* 4 Festive Red-Gold KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <motion.div whileHover={{ y: -3 }} className="tet-card p-4 border-t-4 border-t-[#D72638]">
          <div className="flex items-center justify-between text-xs text-[#64534D] mb-1">
            <span>Tiến độ triển khai</span>
            <CheckCircle2 className="w-4 h-4 text-[#D72638]" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#B91C1C]">{progressPct}%</span>
            <span className="text-xs text-[#64534D]">{doneTasks}/{totalTasks} việc</span>
          </div>
          <div className="w-full h-2 rounded-full bg-amber-100 mt-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#D72638] to-[#F59E0B]"
            />
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="tet-card p-4 border-t-4 border-t-[#F59E0B]">
          <div className="flex items-center justify-between text-xs text-[#64534D] mb-1">
            <span>Dự trù ({state.budgetMode === 'standard' ? 'Tiêu chuẩn' : 'Tiết kiệm'})</span>
            <Coins className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-amber-700">{formatVND(budget.totalActive)}</div>
          <div className="text-xs text-[#64534D] mt-1">Thực chi: {formatVND(budget.totalActual)}</div>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="tet-card p-4 border-t-4 border-t-[#15803D]">
          <div className="flex items-center justify-between text-xs text-[#64534D] mb-1">
            <span>Số trạm trò chơi</span>
            <Gamepad2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-700">{state.games.length} trạm</div>
          <div className="text-xs text-[#64534D] mt-1">Tích dấu Hộ Chiếu Hái Lộc</div>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="tet-card p-4 border-t-4 border-t-[#EA580C]">
          <div className="flex items-center justify-between text-xs text-[#64534D] mb-1">
            <span>Nhân sự Ban Hội chợ</span>
            <Users className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-2xl font-extrabold text-orange-700">{assignedCount} / 12</div>
          <div className="text-xs text-[#64534D] mt-1">Dự kiến 12 chiến sĩ (MXYT 2027)</div>
        </motion.div>
      </div>

      {/* Interactive Tết Experience Section */}
      <InteractiveLiXi />
      <TetFamilyScene />
      <InteractiveTetCultureHub />

      {/* 3 Ideas Comparison */}
      <div className="tet-card p-5 space-y-3">
        <h3 className="text-base font-extrabold text-[#B91C1C]">So sánh 3 ý tưởng gian hàng &amp; Lý do chọn tối ưu</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-2xl border-2 border-[#D72638]/50 bg-gradient-to-b from-red-50/70 to-amber-50/60 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-[#B91C1C] text-sm">1. Trạm Xuân Tí Hon</strong>
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-[11px]">ĐƯỢC CHỌN (9.5/10)</span>
            </div>
            <p className="text-[#5C4B45]"><strong>Ưu điểm:</strong> Đồng bộ tuyệt đối chủ đề MXYT 2027; dụng cụ tự chế an toàn, chi phí thấp; hợp mọi độ tuổi 4–12; cơ chế Hộ Chiếu Hái Lộc giúp 100% bé đều có quà.</p>
            <p className="text-[#64534D]"><strong>Hạn chế:</strong> Cần chuẩn bị đồ trang trí thủ công trước 5–7 ngày.</p>
          </div>
          <div className="p-4 rounded-2xl tet-subtle space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-[#231917] text-sm">2. Hành Tinh Kẹo Ngọt</strong>
              <span className="px-2 py-0.5 rounded-full bg-stone-200 text-stone-700 font-bold text-[11px]">Dự phòng (7.0/10)</span>
            </div>
            <p className="text-[#5C4B45]"><strong>Ưu điểm:</strong> Mới lạ, kích thích trí tò mò nhóm bé 8–12 tuổi thích vũ trụ.</p>
            <p className="text-[#64534D]"><strong>Hạn chế:</strong> Chi phí vật liệu nền tối/hành tinh cao hơn, lệch không khí Tết truyền thống của chiến dịch.</p>
          </div>
          <div className="p-4 rounded-2xl tet-subtle space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-[#231917] text-sm">3. Khu Rừng Xanh Diệu Kỳ</strong>
              <span className="px-2 py-0.5 rounded-full bg-stone-200 text-stone-700 font-bold text-[11px]">Dự phòng (8.0/10)</span>
            </div>
            <p className="text-[#5C4B45]"><strong>Ưu điểm:</strong> Giáo dục ý thức môi trường tốt, tận dụng bìa carton tái chế.</p>
            <p className="text-[#64534D]"><strong>Hạn chế:</strong> Tông xanh–nâu kém nổi bật từ xa trên sân trường nắng so với sắc đỏ–vàng ngày Xuân.</p>
          </div>
        </div>
      </div>

      {/* Interactive Booth Floor Plan 6m x 4m */}
      <div className="tet-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-[#B91C1C]">Sơ đồ bố trí gian hàng tương tác (6m × 4m = 24 m²)</h3>
            <p className="text-xs text-[#64534D]">Luồng di chuyển 1 chiều chữ U an toàn • Chạm vào từng khu vực trên sơ đồ để xem chi tiết thiết lập</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Linh hoạt thu gọn 4m × 3m</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-8 overflow-x-auto">
            <svg viewBox="0 0 660 360" className="w-full min-w-[460px] h-auto rounded-2xl border border-amber-200 bg-[#FFFDF7]">
              <rect x="20" y="20" width="620" height="310" rx="12" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="6 4" />
              <text x="330" y="14" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9A3412">CHIỀU NGANG 6.0m (MẶT SAU GIÁP TƯỜNG / LƯỚI CHẮN)</text>

              <g onClick={() => setSelectedZone('storage')} className="cursor-pointer hover:opacity-85">
                <rect x="34" y="30" width="592" height="46" rx="8" fill={selectedZone === 'storage' ? '#CBD5E1' : '#E2E8F0'} stroke="#475569" strokeWidth={selectedZone === 'storage' ? 3 : 1.5} />
                <text x="330" y="57" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E293B">KHU 5: KHO HẬU CẦN &amp; DỰ PHÒNG (6m × 0.8m) — Bọc rèm kín, túi sơ cứu</text>
              </g>

              <g onClick={() => setSelectedZone('game1')} className="cursor-pointer hover:opacity-85">
                <rect x="34" y="90" width="138" height="125" rx="10" fill="#FFEDD5" stroke="#D72638" strokeWidth={selectedZone === 'game1' ? 3.5 : 2} />
                <text x="103" y="116" textAnchor="middle" fontSize="12" fontWeight="800" fill="#B91C1C">TRẠM 1</text>
                <text x="103" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9A3412">Thảy Vòng</text>
                <text x="103" y="153" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9A3412">Đón Lộc</text>
                <text x="103" y="182" textAnchor="middle" fontSize="11" fill="#7C2D12">2–3 làn • 1m / 1.5m</text>
                <text x="103" y="200" textAnchor="middle" fontSize="11" fill="#B91C1C">↑ Hướng ném vào trong</text>
              </g>

              <g onClick={() => setSelectedZone('game2')} className="cursor-pointer hover:opacity-85">
                <rect x="184" y="90" width="142" height="125" rx="10" fill="#DCFCE7" stroke="#15803D" strokeWidth={selectedZone === 'game2' ? 3.5 : 2} />
                <text x="255" y="116" textAnchor="middle" fontSize="12" fontWeight="800" fill="#166534">TRẠM 2</text>
                <text x="255" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803D">Săn Cá Mùa Xuân</text>
                <circle cx="255" cy="176" r="24" fill="#86EFAC" stroke="#15803D" strokeWidth="1.5" />
                <text x="255" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="#14532D">Hồ khô 1.5m</text>
              </g>

              <g onClick={() => setSelectedZone('game3')} className="cursor-pointer hover:opacity-85">
                <rect x="338" y="90" width="138" height="125" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth={selectedZone === 'game3' ? 3.5 : 2} />
                <text x="407" y="116" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400E">TRẠM 3</text>
                <text x="407" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">Đập Lon</text>
                <text x="407" y="153" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">Rước Xuân</text>
                <text x="407" y="182" textAnchor="middle" fontSize="11" fill="#78350F">2 bàn tháp ly giấy</text>
                <text x="407" y="200" textAnchor="middle" fontSize="11" fill="#B45309">↑ Lưới chắn phía sau</text>
              </g>

              <g onClick={() => setSelectedZone('game4')} className="cursor-pointer hover:opacity-85">
                <rect x="488" y="90" width="138" height="125" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth={selectedZone === 'game4' ? 3.5 : 2} />
                <text x="557" y="116" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9F1239">TRẠM 4</text>
                <text x="557" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="#BE123C">Hộp Bí Mật</text>
                <text x="557" y="153" textAnchor="middle" fontSize="12" fontWeight="700" fill="#BE123C">Ngày Tết</text>
                <text x="557" y="182" textAnchor="middle" fontSize="11" fill="#881337">2 hộp bọc xốp mềm</text>
                <text x="557" y="200" textAnchor="middle" fontSize="11" fill="#9F1239">Bàn thấp 60cm</text>
              </g>

              <g onClick={() => setSelectedZone('welcome')} className="cursor-pointer hover:opacity-85">
                <rect x="34" y="232" width="150" height="82" rx="10" fill="#FEE2E2" stroke="#D72638" strokeWidth={selectedZone === 'welcome' ? 3.5 : 2} />
                <text x="109" y="258" textAnchor="middle" fontSize="12" fontWeight="800" fill="#991B1B">KHU 1: LỐI VÀO</text>
                <text x="109" y="277" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">Cổng Chào &amp; Đón Bé</text>
                <text x="109" y="297" textAnchor="middle" fontSize="11" fill="#7F1D1D">Phát Hộ Chiếu Hái Lộc</text>
              </g>

              <g onClick={() => setSelectedZone('queue')} className="cursor-pointer hover:opacity-85">
                <rect x="198" y="232" width="264" height="82" rx="10" fill="#FFF7ED" stroke="#EA580C" strokeWidth={selectedZone === 'queue' ? 3.5 : 2} />
                <text x="330" y="258" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">KHU 2: KHU CHỜ AN TOÀN</text>
                <text x="330" y="277" textAnchor="middle" fontSize="11" fill="#C2410C">Dây cờ mềm phân làn + Dấu chân hoa mai</text>
                <text x="330" y="297" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9A3412">⟶ Luồng di chuyển 1 chiều chữ U ⟶</text>
              </g>

              <g onClick={() => setSelectedZone('prize')} className="cursor-pointer hover:opacity-85">
                <rect x="476" y="232" width="150" height="82" rx="10" fill="#FEF08A" stroke="#CA8A04" strokeWidth={selectedZone === 'prize' ? 3.5 : 2} />
                <text x="551" y="258" textAnchor="middle" fontSize="12" fontWeight="800" fill="#854D0E">KHU 4: LỐI RA</text>
                <text x="551" y="277" textAnchor="middle" fontSize="12" fontWeight="700" fill="#A16207">Cây Mai &amp; Nhận Quà</text>
                <text x="551" y="297" textAnchor="middle" fontSize="11" fill="#854D0E">Bốc lì xì + Chụp ảnh</text>
              </g>

              <text x="330" y="348" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9A3412">MẶT TIỀN SÂN TRƯỜNG — PHỤ HUYNH QUAN SÁT BÊN NGOÀI DÂY CỜ</text>
            </svg>
          </div>

          <motion.div
            key={selectedZone}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-4 tet-subtle p-4 space-y-2.5"
          >
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-900 text-xs font-bold">
              Chi tiết khu vực đang chọn
            </span>
            <h4 className="text-sm font-extrabold text-[#B91C1C]">{zoneInfo.title}</h4>
            <p className="text-xs text-[#5C4B45] leading-relaxed">{zoneInfo.desc}</p>
            <div className="pt-2 border-t border-amber-200/80">
              <div className="text-xs font-bold text-emerald-800 mb-1">🛡️ Lưu ý an toàn &amp; thu hút:</div>
              <p className="text-xs text-[#5C4B45]">{zoneInfo.safety}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
