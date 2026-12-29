import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Trash2, Users } from 'lucide-react';

export default function TeamPage({ roles, members, onUpdateRoleQty, onUpdateMember, onAddMember, onDeleteMember }) {
  const assignedCount = members.filter((m) => m.name && m.name.trim().length > 0).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="tet-calligraphy text-xl sm:text-2xl font-extrabold text-[#B91C1C]">
            Đội Hình Chiến Sĩ Xuân — Ban Hội Chợ
          </h2>
          <p className="text-xs sm:text-sm text-[#64534D]">
            Căn cứ tài liệu <strong>[MXYT_2027]_MÔ_TẢ_CÔNG_VIỆC.docx</strong>: Ban Hội chợ có <strong>12 chiến sĩ dự kiến</strong>
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={onAddMember}
          className="no-print px-4 py-2 rounded-xl bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" /> Thêm dòng thành viên
        </motion.button>
      </div>

      {/* Festive Note Box */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-red-50/70 border border-amber-300 text-xs text-[#7C2D12] leading-relaxed">
        <strong>🏮 Ghi chú minh bạch dữ liệu nhân sự:</strong> Tài liệu gốc cung cấp tổng dự kiến <strong>Ban Hội chợ (12 chiến sĩ)</strong>,
        phối hợp <strong>Ban Thanh niên (14 chiến sĩ)</strong> &amp; <strong>Ban Sức khỏe (10 chiến sĩ)</strong>. Vì chưa có danh sách tên thành viên cụ thể,
        cột số lượng dưới đây là <em>mức đề xuất (8 vị trí/ca hoặc gộp 6 người)</em> và tên thành viên để dạng <strong>placeholder</strong> để bạn nhập trực tiếp.
      </div>

      {/* Role Matrix */}
      <div className="tet-card overflow-hidden">
        <div className="tet-awning" />
        <div className="px-5 py-3 border-b border-[#F2DFC4] flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#B91C1C]">Bảng 1: Khung 6 vị trí chức năng (Nhiệm vụ rõ ràng, không chồng chéo)</h3>
          <span className="text-xs text-[#64534D]">Có thể sửa số lượng đề xuất</span>
        </div>
        <div className="tet-table-wrap">
          <table className="tet-table">
            <thead>
              <tr>
                <th>Vị trí</th>
                <th className="w-32">Số lượng (Đề xuất)</th>
                <th>Nhiệm vụ chính</th>
                <th>Yêu cầu tố chất</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.id} className="hover:bg-amber-50/40">
                  <td className="font-bold text-[#9A3412] whitespace-nowrap">{r.name}</td>
                  <td>
                    <input
                      type="text"
                      value={r.qty}
                      onChange={(e) => onUpdateRoleQty(r.id, e.target.value)}
                      className="tet-input w-28 text-xs font-bold text-center"
                    />
                  </td>
                  <td className="text-xs leading-relaxed text-[#231917]">{r.duties}</td>
                  <td className="text-xs text-[#64534D] leading-relaxed">{r.requirements}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editable Member Table */}
      <div className="tet-card overflow-hidden">
        <div className="px-5 py-3 border-b border-[#F2DFC4] flex flex-wrap items-center justify-between gap-2 bg-[#FFF8EB]">
          <h3 className="text-sm font-extrabold text-[#B91C1C] flex items-center gap-1.5">
            <Users className="w-4 h-4" /> Bảng 2: Danh sách phân công thành viên thực tế
          </h3>
          <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-[#B91C1C] text-xs font-bold">
            {assignedCount} / {members.length} vị trí đã điền tên
          </span>
        </div>
        <div className="tet-table-wrap">
          <table className="tet-table">
            <thead>
              <tr>
                <th className="w-10">STT</th>
                <th>Họ và tên chiến sĩ</th>
                <th>Vị trí đảm nhận</th>
                <th>Trạm / Mảng phụ trách</th>
                <th>Ca trực</th>
                <th>Liên hệ (SĐT)</th>
                <th className="no-print w-12"></th>
              </tr>
            </thead>
            <tbody>
              {members.map((m, idx) => (
                <tr key={m.id} className="hover:bg-amber-50/40">
                  <td className="text-center text-xs font-bold text-amber-700">{idx + 1}</td>
                  <td>
                    <input
                      type="text"
                      value={m.name}
                      placeholder={`[Nhập họ tên chiến sĩ #${idx + 1}]`}
                      onChange={(e) => onUpdateMember(m.id, 'name', e.target.value)}
                      className="tet-input w-44 text-xs font-medium"
                    />
                  </td>
                  <td>
                    <select
                      value={m.role}
                      onChange={(e) => onUpdateMember(m.id, 'role', e.target.value)}
                      className="tet-input w-48 text-xs"
                    >
                      {roles.map((r) => (
                        <option key={r.id} value={r.name}>{r.name}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      type="text"
                      value={m.station}
                      onChange={(e) => onUpdateMember(m.id, 'station', e.target.value)}
                      className="tet-input w-44 text-xs"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={m.shift}
                      onChange={(e) => onUpdateMember(m.id, 'shift', e.target.value)}
                      className="tet-input w-24 text-xs"
                    />
                  </td>
                  <td>
                    <input
                      type="tel"
                      value={m.phone}
                      placeholder="[Nhập SĐT]"
                      onChange={(e) => onUpdateMember(m.id, 'phone', e.target.value)}
                      className="tet-input w-28 text-xs"
                    />
                  </td>
                  <td className="no-print text-center">
                    <button onClick={() => onDeleteMember(m.id)} className="text-red-600 hover:bg-red-50 p-1 rounded cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
