import React, { useState, useEffect } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Sparkles,
  FileSpreadsheet,
  Printer,
  Share2,
  HelpCircle,
  Flower2,
  RotateCcw,
  Upload,
  Download,
  Copy,
  Eye,
  LayoutDashboard,
  Gamepad2,
  CalendarCheck2,
  Users,
  Coins,
  Package,
  ShieldAlert,
  Award,
} from 'lucide-react';
import { STORAGE_KEY, getDefaultState } from './data/defaultState';
import {
  exportPlanToExcel,
  encodeStateToHash,
  decodeStateFromHash,
  exportPlanToJson,
} from './utils/exporters';
import { tetAudio } from './utils/tetAudio';
import FireworksCanvas, { launchFireworks } from './components/tet/FireworksCanvas';
import FallingPetals from './components/tet/FallingPetals';
import WelcomeModal from './components/tet/WelcomeModal';
import TetYouTubePlayer from './components/tet/TetYouTubePlayer';
import OverviewPage from './components/pages/OverviewPage';
import GamesPage from './components/pages/GamesPage';
import PlanPage from './components/pages/PlanPage';
import TeamPage from './components/pages/TeamPage';
import { BudgetPage, SuppliesPage, AddItemModal } from './components/pages/BudgetAndSuppliesPages';
import { RisksPage, SummaryPage } from './components/pages/RisksAndSummaryPages';

const NAV_ITEMS = [
  { id: 'overview', label: '1. Tổng quan', icon: LayoutDashboard },
  { id: 'games', label: '2. Ý tưởng & Trò chơi', icon: Gamepad2 },
  { id: 'plan', label: '3. Kế hoạch', icon: CalendarCheck2 },
  { id: 'team', label: '4. Nhân sự', icon: Users },
  { id: 'budget', label: '5. Ngân sách', icon: Coins },
  { id: 'supplies', label: '6. Dụng cụ', icon: Package },
  { id: 'risks', label: '7. Rủi ro & An toàn', icon: ShieldAlert },
  { id: 'summary', label: '8. Tổng kết', icon: Award },
];

function loadInitialState() {
  try {
    if (window.location.hash && window.location.hash.startsWith('#data=')) {
      const fromHash = decodeStateFromHash(window.location.hash);
      if (fromHash && fromHash.items && fromHash.games) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fromHash));
        return fromHash;
      }
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.items && parsed.games) return parsed;
    }
  } catch (e) {
    console.warn('State fallback:', e);
  }
  return getDefaultState();
}

export default function App() {
  const [state, setState] = useState(loadInitialState);
  const [page, setPage] = useState('overview');
  const [musicOn, setMusicOn] = useState(false);
  const [petalsOn, setPetalsOn] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(() => {
    try {
      return !sessionStorage.getItem('mxyt_tet_welcomed_v2');
    } catch {
      return true;
    }
  });
  const [addItemOpen, setAddItemOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [toast, setToast] = useState('');
  const [lastSaved, setLastSaved] = useState('');

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setLastSaved(new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }));
    } catch (e) {
      console.warn('Cannot write localStorage:', e);
    }
  }, [state]);

  // Respect OS prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq && mq.matches) setReducedMotion(true);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(window.__tetToastTimer);
    window.__tetToastTimer = setTimeout(() => setToast(''), 2800);
  };

  const handleCloseWelcome = () => {
    setWelcomeOpen(false);
    try {
      sessionStorage.setItem('mxyt_tet_welcomed_v2', '1');
    } catch {}
  };

  const handleToggleMusic = () => {
    setMusicOn((prev) => {
      const next = !prev;
      showToast(next ? '🎵 Đang phát Nhạc Tết Remix 2027 (YouTube)!' : '🔇 Đã tạm dừng nhạc nền Tết');
      return next;
    });
  };

  const handleEnableMusic = () => {
    setMusicOn(true);
    showToast('🎵 Đang phát Nhạc Tết Remix 2027 — H2O Remix!');
  };

  // State updaters
  const updateMeta = (key, val) => {
    setState((prev) => ({ ...prev, meta: { ...prev.meta, [key]: val } }));
  };

  const saveGame = (gameObj) => {
    setState((prev) => {
      const exists = prev.games.some((g) => g.id === gameObj.id);
      const games = exists
        ? prev.games.map((g) => (g.id === gameObj.id ? gameObj : g))
        : [...prev.games, gameObj];
      return { ...prev, games };
    });
    showToast('🏮 Đã lưu thông tin trò chơi hội xuân!');
  };

  const deleteGame = (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa trò chơi này?')) return;
    setState((prev) => ({ ...prev, games: prev.games.filter((g) => g.id !== id) }));
    showToast('Đã xóa trò chơi');
  };

  const updateTask = (id, field, val) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, [field]: val } : t)),
    }));
  };

  const addTask = (taskObj) => {
    setState((prev) => ({ ...prev, tasks: [...prev.tasks, taskObj] }));
    showToast('Đã thêm đầu việc mới!');
  };

  const deleteTask = (id) => {
    setState((prev) => ({ ...prev, tasks: prev.tasks.filter((t) => t.id !== id) }));
    showToast('Đã xóa đầu việc');
  };

  const updateRoleQty = (id, val) => {
    setState((prev) => ({
      ...prev,
      roles: prev.roles.map((r) => (r.id === id ? { ...r, qty: val } : r)),
    }));
  };

  const updateMember = (id, field, val) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, [field]: val } : m)),
    }));
  };

  const addMember = () => {
    setState((prev) => ({
      ...prev,
      members: [
        ...prev.members,
        {
          id: 'm' + Date.now(),
          name: '',
          role: prev.roles[prev.roles.length - 1].name,
          station: '[Bổ sung nhiệm vụ]',
          shift: 'Ca 1 / Ca 2',
          phone: '',
        },
      ],
    }));
    showToast('Đã thêm dòng phân công chiến sĩ');
  };

  const deleteMember = (id) => {
    setState((prev) => ({ ...prev, members: prev.members.filter((m) => m.id !== id) }));
  };

  const setBudgetMode = (mode) => {
    setState((prev) => ({ ...prev, budgetMode: mode }));
    showToast(mode === 'standard' ? 'Đã chọn Phương án Tiêu chuẩn' : 'Đã chọn Phương án Tiết kiệm');
  };

  const updateItemBudget = (id, kind, val) => {
    setState((prev) => {
      const isStd = prev.budgetMode === 'standard';
      return {
        ...prev,
        items: prev.items.map((it) => {
          if (it.id !== id) return it;
          if (kind === 'qty') return isStd ? { ...it, qtyStd: val } : { ...it, qtyEco: val };
          return isStd ? { ...it, priceStd: val } : { ...it, priceEco: val };
        }),
      };
    });
  };

  const updateItemField = (id, field, val) => {
    setState((prev) => {
      const isStd = prev.budgetMode === 'standard';
      return {
        ...prev,
        items: prev.items.map((it) => {
          if (it.id !== id) return it;
          const updated = { ...it, [field]: val };
          if (field === 'owned') {
            const needed = isStd ? it.qtyStd : it.qtyEco;
            if (val >= needed && needed > 0) updated.status = 'Đã đủ';
          }
          return updated;
        }),
      };
    });
  };

  const addItem = (itemObj) => {
    setState((prev) => ({ ...prev, items: [...prev.items, itemObj] }));
    showToast('Đã thêm dụng cụ & đồng bộ bảng ngân sách!');
  };

  const deleteItem = (id) => {
    if (!window.confirm('Xóa hạng mục này khỏi cả bảng Ngân sách và Dụng cụ?')) return;
    setState((prev) => ({ ...prev, items: prev.items.filter((it) => it.id !== id) }));
    showToast('Đã xóa hạng mục');
  };

  const toggleSafety = (id, checked) => {
    setState((prev) => ({
      ...prev,
      safetyChecklist: prev.safetyChecklist.map((s) => (s.id === id ? { ...s, checked } : s)),
    }));
  };

  const updateRiskOwner = (id, val) => {
    setState((prev) => ({
      ...prev,
      risks: prev.risks.map((r) => (r.id === id ? { ...r, owner: val } : r)),
    }));
  };

  const addRisk = (riskObj) => {
    setState((prev) => ({ ...prev, risks: [...prev.risks, riskObj] }));
    showToast('Đã thêm tình huống rủi ro!');
  };

  const deleteRisk = (id) => {
    setState((prev) => ({ ...prev, risks: prev.risks.filter((r) => r.id !== id) }));
  };

  const updateSummary = (field, val) => {
    setState((prev) => ({ ...prev, summary: { ...prev.summary, [field]: val } }));
  };

  const openShareModal = () => {
    try {
      const base = window.location.href.split('#')[0];
      setShareLink(base + encodeStateToHash(state));
    } catch {
      setShareLink('Sử dụng nút Tải file JSON bên dưới để đồng bộ.');
    }
    setShareOpen(true);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed.items || !parsed.games) throw new Error('Invalid');
        setState(parsed);
        setShareOpen(false);
        showToast('🎉 Đã nhập dữ liệu kế hoạch thành công!');
      } catch {
        showToast('File JSON không hợp lệ!');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (!window.confirm('Khôi phục toàn bộ dữ liệu về bản mặc định ban đầu?')) return;
    localStorage.removeItem(STORAGE_KEY);
    setState(getDefaultState());
    setShareOpen(false);
    showToast('Đã khôi phục dữ liệu mặc định!');
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className={`min-h-screen flex flex-col ${reducedMotion ? 'reduced-motion' : ''}`}>
        {/* Ambient Tết Layers */}
        <FallingPetals enabled={petalsOn} reducedMotion={reducedMotion} />
        <FireworksCanvas reducedMotion={reducedMotion} />
        <WelcomeModal open={welcomeOpen} onClose={handleCloseWelcome} onEnableMusic={handleEnableMusic} />
        <TetYouTubePlayer isPlaying={musicOn} onPlayStateChange={setMusicOn} onShowToast={showToast} />

        {/* Print Header */}
        <div className="print-only p-4 border-b-2 border-[#D72638] mb-4">
          <h1 className="text-lg font-extrabold text-[#B91C1C]">
            KẾ HOẠCH GIAN HÀNG TRÒ CHƠI THIẾU NHI — TRẠM XUÂN TÍ HON (MXYT 2027)
          </h1>
          <p className="text-xs text-stone-600">
            Ban Hội chợ (12 chiến sĩ dự kiến) • Ngày: {state.meta.eventDate} • Địa điểm: {state.meta.location}
          </p>
        </div>

        {/* Sticky Festive Header */}
        <header className="no-print sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#F2DFC4] shadow-xs">
          <div className="h-1.5 bg-gradient-to-r from-[#D72638] via-[#F59E0B] to-[#15803D]" />
          <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            {/* Brand + Mini Swinging Lantern */}
            <div className="flex items-center gap-2.5 min-w-0">
              <motion.button
                whileTap={{ scale: 0.9, rotate: 12 }}
                onClick={(e) => {
                  tetAudio.playChime();
                  launchFireworks({ x: e.clientX, y: e.clientY, bursts: 2 });
                  showToast('🏮 Chúc Mừng Năm Mới — Xuân Sum Vầy 2027!');
                }}
                className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#D72638] to-[#F59E0B] text-white flex items-center justify-center shadow-md shadow-red-600/20 shrink-0 cursor-pointer"
                title="Nhấn để bắn pháo hoa mừng xuân!"
              >
                <span className="text-lg leading-none">🏮</span>
              </motion.button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="tet-calligraphy text-base sm:text-lg font-extrabold text-[#B91C1C] truncate leading-tight">
                    Trạm Xuân Tí Hon
                  </h1>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-[11px] font-bold">
                    Tết 2027
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#64534D] truncate">
                  Xuân Sum Vầy • Ban Hội chợ MXYT 2027 {lastSaved && `• Đã lưu ${lastSaved}`}
                </p>
              </div>
            </div>

            {/* Interactive Controls & Export Bar */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={handleToggleMusic}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1 cursor-pointer transition-colors ${
                  musicOn
                    ? 'bg-red-50 border-[#D72638] text-[#B91C1C]'
                    : 'bg-white border-[#F2DFC4] text-[#5C4B45] hover:bg-amber-50'
                }`}
                title="Bật / Tắt nhạc nền Tết ngũ cung"
              >
                {musicOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{musicOn ? 'Nhạc Tết: Bật' : 'Nhạc Tết'}</span>
              </button>

              <button
                onClick={() => setPetalsOn((v) => !v)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                  petalsOn ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-white border-[#F2DFC4] text-stone-500'
                }`}
                title="Bật / Tắt hoa mai rơi"
              >
                <Flower2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{petalsOn ? 'Hoa rơi' : 'Tắt hoa'}</span>
              </button>

              <button
                onClick={(e) => {
                  tetAudio.playChime();
                  launchFireworks({ x: e.clientX, y: e.clientY, bursts: 3 });
                }}
                className="px-2.5 py-1.5 rounded-xl text-xs font-bold border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 flex items-center gap-1 cursor-pointer"
                title="Bắn pháo hoa chúc mừng!"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D72638]" />
                <span className="hidden md:inline">Pháo hoa</span>
              </button>

              <button
                onClick={() => {
                  exportPlanToExcel(state);
                  showToast('📊 Đã tải file Excel kế hoạch & ngân sách!');
                }}
                className="px-2.5 py-1.5 rounded-xl text-xs font-bold border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 flex items-center gap-1 cursor-pointer"
                title="Xuất bảng kế hoạch & ngân sách ra Excel"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Excel</span>
              </button>

              <button
                onClick={() => {
                  showToast('Đang mở cửa sổ In / Lưu PDF...');
                  setTimeout(() => window.print(), 200);
                }}
                className="px-2.5 py-1.5 rounded-xl text-xs font-bold border border-[#F2DFC4] bg-white text-[#5C4B45] hover:bg-amber-50 flex items-center gap-1 cursor-pointer"
                title="In hoặc xuất PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">PDF</span>
              </button>

              <button
                onClick={openShareModal}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#D72638] to-[#EA580C] text-white shadow-sm flex items-center gap-1 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Chia sẻ</span>
              </button>

              <button
                onClick={() => setHelpOpen(true)}
                className="w-8 h-8 rounded-xl border border-[#F2DFC4] bg-white hover:bg-amber-50 text-[#7C2D12] flex items-center justify-center cursor-pointer"
                title="Hướng dẫn & Cài đặt hiệu ứng"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 8-Page Horizontal Navigation */}
          <nav
            className="max-w-7xl mx-auto px-3 sm:px-5 pb-2 flex items-center gap-1.5 overflow-x-auto"
            aria-label="Điều hướng 8 trang dự án"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setPage(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#D72638] text-white border-[#D72638] shadow-sm shadow-red-600/20'
                      : 'bg-white/80 text-[#5C4B45] border-transparent hover:border-amber-200 hover:bg-amber-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Main Animated Page Content */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-5 sm:py-6 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {page === 'overview' && (
                <OverviewPage state={state} onUpdateMeta={updateMeta} onShowToast={showToast} />
              )}
              {page === 'games' && (
                <GamesPage games={state.games} onSaveGame={saveGame} onDeleteGame={deleteGame} />
              )}
              {page === 'plan' && (
                <PlanPage
                  tasks={state.tasks}
                  onUpdateTask={updateTask}
                  onAddTask={addTask}
                  onDeleteTask={deleteTask}
                />
              )}
              {page === 'team' && (
                <TeamPage
                  roles={state.roles}
                  members={state.members}
                  onUpdateRoleQty={updateRoleQty}
                  onUpdateMember={updateMember}
                  onAddMember={addMember}
                  onDeleteMember={deleteMember}
                />
              )}
              {page === 'budget' && (
                <BudgetPage
                  items={state.items}
                  budgetMode={state.budgetMode}
                  onSetBudgetMode={setBudgetMode}
                  onUpdateItemBudget={updateItemBudget}
                  onUpdateItemField={updateItemField}
                  onDeleteItem={deleteItem}
                  onOpenAddItem={() => setAddItemOpen(true)}
                />
              )}
              {page === 'supplies' && (
                <SuppliesPage
                  items={state.items}
                  budgetMode={state.budgetMode}
                  onUpdateItemField={updateItemField}
                  onDeleteItem={deleteItem}
                  onOpenAddItem={() => setAddItemOpen(true)}
                />
              )}
              {page === 'risks' && (
                <RisksPage
                  risks={state.risks}
                  safetyChecklist={state.safetyChecklist}
                  onToggleSafety={toggleSafety}
                  onUpdateRiskOwner={updateRiskOwner}
                  onAddRisk={addRisk}
                  onDeleteRisk={deleteRisk}
                />
              )}
              {page === 'summary' && (
                <SummaryPage state={state} onUpdateSummary={updateSummary} onShowToast={showToast} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Festive Footer */}
        <footer className="no-print border-t border-[#F2DFC4] bg-[#FFF8EB] pt-4 pb-20 sm:pb-16 px-4 text-center text-xs text-[#7C2D12] mt-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              🏮 <strong>Trạm Xuân Tí Hon — Xuân Sum Vầy 2027</strong> • Ban Hội chợ Mùa Xuân Yêu Thương 2027
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setWelcomeOpen(true)}
                className="underline hover:text-[#D72638] font-semibold cursor-pointer inline-flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" /> Xem lại màn Chào Xuân
              </button>
              <button
                onClick={() => setReducedMotion((v) => !v)}
                className="underline hover:text-[#D72638] font-semibold cursor-pointer"
              >
                {reducedMotion ? 'Bật lại chuyển động' : 'Giảm chuyển động'}
              </button>
            </div>
          </div>
        </footer>

        {/* Add Item Modal (shared by Budget & Supplies) */}
        <AddItemModal open={addItemOpen} onClose={() => setAddItemOpen(false)} onAddItem={addItem} />

        {/* Share & Cross-Device Sync Modal */}
        {shareOpen && (
          <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-xs">
            <div className="tet-card w-full max-w-xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-amber-200 pb-2">
                <h3 className="text-base font-extrabold text-[#B91C1C]">Chia Sẻ &amp; Đồng Bộ Dữ Liệu Đa Thiết Bị</h3>
                <button onClick={() => setShareOpen(false)} className="text-stone-500 font-bold text-lg cursor-pointer">&times;</button>
              </div>
              <div className="space-y-3 text-xs">
                <div className="tet-subtle p-3.5 space-y-2">
                  <div className="font-extrabold text-[#9A3412]">1. Đường dẫn HTTPS chia sẻ trực tiếp (Nhúng toàn bộ dữ liệu hiện tại)</div>
                  <p className="text-[#5C4B45]">
                    Sau khi deploy lên <strong>Netlify</strong>, bấm Sao chép đường link này gửi qua Zalo/Messenger. Bất kỳ ai mở link trên điện thoại hay máy tính đều thấy <strong>đúng toàn bộ dữ liệu bạn vừa chỉnh sửa</strong> mà không cần đăng nhập!
                  </p>
                  <div className="flex gap-2">
                    <input readOnly value={shareLink} className="tet-input w-full font-mono text-[11px]" />
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(shareLink).then(() => showToast('Đã sao chép đường link chia sẻ!'));
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#D72638] text-white font-bold shrink-0 flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" /> Chép
                    </button>
                  </div>
                </div>

                <div className="tet-subtle p-3.5 space-y-2">
                  <div className="font-extrabold text-[#9A3412]">2. Sao lưu &amp; Đồng bộ nhóm qua file JSON</div>
                  <p className="text-[#5C4B45]">
                    Vì Netlify lưu trữ website tĩnh (không tự đồng bộ cơ sở dữ liệu giữa các máy), nhóm có thể xuất file JSON gửi lên nhóm chat để thành viên khác nhập vào chỉ với 1 chạm.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        exportPlanToJson(state);
                        showToast('Đã tải file sao lưu JSON!');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 font-bold text-[#7C2D12] flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Xuất JSON
                    </button>
                    <label className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 font-bold text-emerald-800 flex items-center gap-1 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Nhập JSON
                      <input type="file" accept=".json" className="hidden" onChange={handleImportJson} />
                    </label>
                    <button
                      onClick={handleReset}
                      className="px-3 py-1.5 rounded-xl bg-white border border-red-300 font-bold text-red-600 flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Mặc định
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Help Modal */}
        {helpOpen && (
          <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-xs">
            <div className="tet-card w-full max-w-lg p-5 space-y-3 text-xs leading-relaxed">
              <div className="flex items-center justify-between border-b border-amber-200 pb-2">
                <h3 className="text-base font-extrabold text-[#B91C1C]">Hướng Dẫn Trải Nghiệm Hội Chợ Xuân</h3>
                <button onClick={() => setHelpOpen(false)} className="text-stone-500 font-bold text-lg cursor-pointer">&times;</button>
              </div>
              <ul className="space-y-2 text-[#5C4B45]">
                <li>🌸 <strong>Tương tác Tết:</strong> Chạm vào từng bông hoa trên <em>Cây Mai Vàng</em>, mở <em>4 Bao Lì Xì</em>, bấm <em>Chúc Tết Ông Bà</em>, mở <em>Bánh Chưng</em>, bổ đôi <em>Dưa Hấu khắc chữ Phúc</em> và khám phá 5 biểu tượng Tết.</li>
                <li>🎵 <strong>Nhạc nền Tết (YouTube):</strong> Phát liên khúc <em>Nhạc Tết Remix 2027 – H2O Remix</em> qua trình phát góc dưới bên trái (hỗ trợ phát/tạm dừng, tua chuyển bài, chỉnh âm lượng).</li>
                <li>📊 <strong>Quản lý dự án 8 trang:</strong> Mọi chỉnh sửa (tên chiến sĩ, checkbox tiến độ, số lượng &amp; đơn giá) tự lưu cục bộ và tự động cập nhật biểu đồ.</li>
                <li>🚀 <strong>Chia sẻ &amp; Xuất báo cáo:</strong> Xuất Excel chuẩn tiếng Việt, In/PDF, hoặc bấm <strong>Chia sẻ</strong> để tạo link mang theo dữ liệu cho Ban Tổ Chức.</li>
              </ul>
              <div className="text-right pt-2">
                <button onClick={() => setHelpOpen(false)} className="px-4 py-1.5 rounded-xl bg-[#D72638] text-white font-bold cursor-pointer">
                  Đã hiểu
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="no-print fixed bottom-5 right-5 z-50 max-w-sm px-4 py-2.5 rounded-2xl bg-[#231917] text-amber-100 border border-amber-400/50 text-xs font-semibold shadow-xl"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
