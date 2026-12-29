import { calcBudgetTotals } from '../data/defaultState';

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function exportPlanToExcel(state) {
  const b = calcBudgetTotals(state.items, state.budgetMode);
  const isStd = state.budgetMode === 'standard';
  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head><meta charset="UTF-8"><style>
      table { border-collapse: collapse; font-family: Arial; font-size: 11pt; margin-bottom: 20px; }
      th, td { border: 1px solid #999; padding: 6px; }
      th { background: #FEF3C7; color: #9A3412; font-weight: bold; }
      h2 { font-family: Arial; color: #B91C1C; }
    </style></head>
    <body>
      <h2>KẾ HOẠCH &amp; DỰ TRÙ KINH PHÍ GIAN HÀNG TRẠM XUÂN TÍ HON — MXYT 2027</h2>
      <p>Ngày dự kiến: ${escapeHtml(state.meta.eventDate)} | Địa điểm: ${escapeHtml(state.meta.location)} | Quy mô: ${escapeHtml(state.meta.scale)}</p>

      <h3>1. BẢNG DỰ TRÙ KINH PHÍ &amp; DỤNG CỤ (${isStd ? 'PHƯƠNG ÁN TIÊU CHUẨN' : 'PHƯƠNG ÁN TIẾT KIỆM'})</h3>
      <table>
        <tr><th>STT</th><th>Nhóm</th><th>Tên dụng cụ / Hạng mục</th><th>ĐVT</th><th>SL Tiêu chuẩn</th><th>Đơn giá TC</th><th>Thành tiền TC</th><th>SL Tiết kiệm</th><th>Đơn giá TK</th><th>Thành tiền TK</th><th>Thực chi</th><th>Trạng thái</th><th>Ghi chú</th></tr>
        ${state.items
          .map(
            (it, i) => `
          <tr>
            <td>${i + 1}</td><td>${escapeHtml(it.cat)}</td><td>${escapeHtml(it.name)}</td><td>${escapeHtml(it.unit)}</td>
            <td>${it.qtyStd}</td><td>${it.priceStd}</td><td>${it.qtyStd * it.priceStd}</td>
            <td>${it.qtyEco}</td><td>${it.priceEco}</td><td>${it.qtyEco * it.priceEco}</td>
            <td>${it.actual}</td><td>${escapeHtml(it.status)}</td><td>${escapeHtml(it.note)}</td>
          </tr>`
          )
          .join('')}
        <tr><th colspan="6">TỔNG TIÊU CHUẨN</th><th>${b.totalStd}</th><th colspan="2">TỔNG TIẾT KIỆM</th><th>${b.totalEco}</th><th>${b.totalActual}</th><th colspan="2">Đơn vị: VNĐ (Ước tính)</th></tr>
      </table>

      <h3>2. KẾ HOẠCH TRIỂN KHAI 7 GIAI ĐOẠN</h3>
      <table>
        <tr><th>STT</th><th>Giai đoạn</th><th>Đầu việc</th><th>Phụ trách</th><th>Thời hạn</th><th>Kết quả cần đạt</th><th>Trạng thái</th></tr>
        ${state.tasks
          .map(
            (t, i) =>
              `<tr><td>${i + 1}</td><td>${escapeHtml(t.phase)}</td><td>${escapeHtml(t.title)}</td><td>${escapeHtml(t.owner)}</td><td>${escapeHtml(t.deadline)}</td><td>${escapeHtml(t.output)}</td><td>${
                t.status === 'done' ? 'Hoàn thành' : t.status === 'in_progress' ? 'Đang thực hiện' : 'Chưa bắt đầu'
              }</td></tr>`
          )
          .join('')}
      </table>

      <h3>3. PHÂN CÔNG NHÂN SỰ (BAN HỘI CHỢ — 12 CHIẾN SĨ DỰ KIẾN)</h3>
      <table>
        <tr><th>STT</th><th>Họ tên</th><th>Vị trí</th><th>Trạm / Mảng</th><th>Ca trực</th><th>SĐT</th></tr>
        ${state.members
          .map(
            (m, i) =>
              `<tr><td>${i + 1}</td><td>${escapeHtml(m.name || '[Chưa điền]')}</td><td>${escapeHtml(m.role)}</td><td>${escapeHtml(m.station)}</td><td>${escapeHtml(m.shift)}</td><td>${escapeHtml(m.phone)}</td></tr>`
          )
          .join('')}
      </table>
    </body></html>
  `;
  const blob = new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Ke_Hoach_Tram_Xuan_Ti_Hon_MXYT2027.xls';
  a.click();
  URL.revokeObjectURL(url);
}

export function encodeStateToHash(state) {
  const json = JSON.stringify(state);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return '#data=' + btoa(binary);
}

export function decodeStateFromHash(hash) {
  if (!hash || !hash.startsWith('#data=')) return null;
  const b64 = hash.slice(6);
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

export function exportPlanToJson(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tram_xuan_ti_hon_mxyt2027_backup.json';
  a.click();
  URL.revokeObjectURL(url);
}
