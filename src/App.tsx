import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { FeedbackItem, CategoryType, FeedbackStatus, PriorityType } from './types';
import { 
  fetchFeedbacks, 
  createFeedback, 
  addReaction, 
  addComment, 
  submitAdminReply, 
  updateFeedbackStatus, 
  togglePinFeedback, 
  deleteFeedbackItem, 
  verifyAdminPin 
} from './services/feedbackApi';
import { Header } from './components/Header';
import { StatsBanner } from './components/StatsBanner';
import { FilterBar } from './components/FilterBar';
import { FeedbackCard } from './components/FeedbackCard';
import { CreateFeedbackModal } from './components/CreateFeedbackModal';
import { AdminModal } from './components/AdminModal';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { DonateModal } from './components/DonateModal';
import { ShareModal } from './components/ShareModal';
import { BossProfileSection } from './components/BossProfileSection';
import { BoxAvatar } from './components/BoxAvatar';
import { getPublicAppUrl } from './utils/appUrl';
import { 
  Send, 
  RefreshCw, 
  Inbox, 
  CheckCircle, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  MessageSquarePlus,
  Share2,
  Copy,
  ArrowUp
} from 'lucide-react';

export default function App() {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Filters & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<FeedbackStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'comments'>('latest');
  const [showOnlyPrivate, setShowOnlyPrivate] = useState(false);

  // Admin authentication state
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('box_tu_ky_admin_logged') === 'true';
  });
  const [adminPin, setAdminPin] = useState(() => {
    return localStorage.getItem('box_tu_ky_admin_pin') || '';
  });

  // Modal dialog states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [feedbackToDelete, setFeedbackToDelete] = useState<FeedbackItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Load feedbacks
  const loadData = useCallback(async (isSilent = false) => {
    if (!isSilent) setRefreshing(true);
    try {
      const data = await fetchFeedbacks(isAdmin ? adminPin : undefined);
      setFeedbacks(data);
    } catch (err) {
      console.error('Error loading feedbacks:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAdmin, adminPin]);

  useEffect(() => {
    loadData();
    // Auto-poll every 15s to fetch new incoming suggestions
    const interval = setInterval(() => {
      loadData(true);
    }, 15000);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loadData]);

  // Verify cached admin session on mount so old invalid PINs (e.g., 1234) are cleared
  useEffect(() => {
    if (!isAdmin) return;
    if (!adminPin) {
      setIsAdmin(false);
      localStorage.removeItem('box_tu_ky_admin_logged');
      localStorage.removeItem('box_tu_ky_admin_pin');
      return;
    }
    let cancelled = false;
    verifyAdminPin(adminPin).then(valid => {
      if (!cancelled && !valid) {
        setIsAdmin(false);
        setAdminPin('');
        localStorage.removeItem('box_tu_ky_admin_logged');
        localStorage.removeItem('box_tu_ky_admin_pin');
      }
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle Admin Login
  const handleAdminLogin = async (pin: string) => {
    const isValid = await verifyAdminPin(pin);
    if (isValid) {
      setIsAdmin(true);
      setAdminPin(pin);
      localStorage.setItem('box_tu_ky_admin_logged', 'true');
      localStorage.setItem('box_tu_ky_admin_pin', pin);
      showToast('Đăng nhập Quản Trị Viên thành công! 👑');
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setAdminPin('');
    setShowOnlyPrivate(false);
    localStorage.removeItem('box_tu_ky_admin_logged');
    localStorage.removeItem('box_tu_ky_admin_pin');
    showToast('Đã thoát chế độ Quản Trị Viên.');
  };

  // Handle Feedback Submission
  const handleCreateFeedback = async (data: {
    title: string;
    content: string;
    author: string;
    category: CategoryType;
    priority: PriorityType;
    isPrivateToAdmin: boolean;
    imageUrl?: string;
  }) => {
    const newItem = await createFeedback(data);
    setFeedbacks(prev => [newItem, ...prev]);
    showToast('Thư góp ý ẩn danh đã được gửi thành công! 📬');
  };

  // Handle Reaction
  const handleReact = async (id: string, type: 'like' | 'heart' | 'clown' | 'angry' | 'fire') => {
    // Optimistic UI update
    setFeedbacks(prev =>
      prev.map(item => {
        if (item.id === id) {
          return {
            ...item,
            reactions: {
              ...item.reactions,
              [type]: (item.reactions[type] || 0) + 1
            }
          };
        }
        return item;
      })
    );

    await addReaction(id, type);
  };

  // Handle Comment
  const handleAddComment = async (id: string, author: string, content: string) => {
    const comment = await addComment(id, author, content, isAdmin ? adminPin : undefined);
    if (comment) {
      setFeedbacks(prev =>
        prev.map(item => {
          if (item.id === id) {
            return {
              ...item,
              comments: [...item.comments, comment]
            };
          }
          return item;
        })
      );
      showToast('Bình luận ẩn danh đã được đăng! 💬');
    }
  };

  // Handle Admin Official Reply
  const handleAdminReply = async (id: string, content: string) => {
    if (!isAdmin) return;
    const res = await submitAdminReply(id, content, adminPin, 'Admin Box Tự Kỷ');
    if (res && res.success) {
      setFeedbacks(prev =>
        prev.map(item => {
          if (item.id === id) {
            return {
              ...item,
              adminReply: res.adminReply,
              status: res.status
            };
          }
          return item;
        })
      );
      showToast('Đã lưu phản hồi chính thức từ Admin! 👑');
    }
  };

  // Handle Status Update
  const handleUpdateStatus = async (id: string, status: FeedbackStatus) => {
    if (!isAdmin) return;
    const res = await updateFeedbackStatus(id, status, adminPin);
    if (res && res.success) {
      setFeedbacks(prev =>
        prev.map(item => {
          if (item.id === id) {
            return { ...item, status };
          }
          return item;
        })
      );
      showToast('Đã cập nhật trạng thái thư góp ý! ✨');
    }
  };

  // Handle Pin Toggle
  const handleTogglePin = async (id: string) => {
    if (!isAdmin) return;
    const res = await togglePinFeedback(id, adminPin);
    if (res && res.success) {
      setFeedbacks(prev =>
        prev.map(item => {
          if (item.id === id) {
            return { ...item, isPinned: res.isPinned };
          }
          return item;
        })
      );
      showToast('Đã thay đổi trạng thái ghim! 📌');
    }
  };

  // Handle Delete - ONLY Admin can delete
  const handleRequestDelete = (id: string) => {
    if (!isAdmin) {
      showToast('Chỉ Quản Trị Viên (Admin) mới có quyền xóa thư góp ý!');
      return;
    }
    const found = feedbacks.find(f => f.id === id);
    if (found) {
      setFeedbackToDelete(found);
    }
  };

  const handleConfirmDelete = async () => {
    if (!feedbackToDelete || !isAdmin) return;
    try {
      setIsDeleting(true);
      const ok = await deleteFeedbackItem(feedbackToDelete.id, adminPin);
      if (ok) {
        setFeedbacks(prev => prev.filter(item => item.id !== feedbackToDelete.id));
        showToast('Admin đã xóa thư góp ý thành công! 🗑️');
        setFeedbackToDelete(null);
      } else {
        showToast('Không thể xóa thư. Vui lòng thử lại!');
      }
    } catch {
      showToast('Lỗi khi xóa thư.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Filtered and Sorted Feedbacks
  const filteredFeedbacks = useMemo(() => {
    return feedbacks
      .filter(item => {
        // Private filter
        if (showOnlyPrivate && !item.isPrivateToAdmin) return false;

        // Category filter
        if (selectedCategory !== 'all' && item.category !== selectedCategory) {
          return false;
        }

        // Status filter
        if (selectedStatus !== 'all' && item.status !== selectedStatus) {
          return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = item.title.toLowerCase().includes(q);
          const matchContent = item.content.toLowerCase().includes(q);
          const matchAuthor = item.author.toLowerCase().includes(q);
          if (!matchTitle && !matchContent && !matchAuthor) return false;
        }

        return true;
      })
      .sort((a, b) => {
        // Pinned items stay on top
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;

        if (sortBy === 'popular') {
          const totalA = a.reactions.like + a.reactions.heart + a.reactions.fire;
          const totalB = b.reactions.like + b.reactions.heart + b.reactions.fire;
          return totalB - totalA;
        }
        if (sortBy === 'comments') {
          return b.comments.length - a.comments.length;
        }
        // Default latest
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [feedbacks, showOnlyPrivate, selectedCategory, selectedStatus, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="px-4 py-3 rounded-2xl bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-2xl flex items-center gap-2.5 border-2 border-yellow-300">
            <CheckCircle className="w-4 h-4 fill-current shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <Header
        onOpenCreate={() => setIsCreateOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenDonate={() => setIsDonateOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        isAdmin={isAdmin}
        onAdminLogout={handleAdminLogout}
        totalCount={feedbacks.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        
        {/* Hero & Stats Banner */}
        <StatsBanner
          feedbacks={feedbacks}
          onOpenCreate={() => setIsCreateOpen(true)}
        />

        {/* Filter and Search Bar */}
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          sortBy={sortBy}
          onSortChange={setSortBy}
          isAdmin={isAdmin}
          showOnlyPrivate={showOnlyPrivate}
          onToggleOnlyPrivate={() => setShowOnlyPrivate(!showOnlyPrivate)}
        />

        {/* Feedbacks Grid / Stream */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-1 text-xs text-slate-400">
            <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-slate-300">
              <Inbox className="w-4 h-4 text-amber-400" />
              <span>
                Danh sách thư góp ý ({filteredFeedbacks.length} thư)
              </span>
            </div>

            <button
              onClick={() => loadData()}
              disabled={refreshing}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer text-[11px]"
              title="Làm mới danh sách"
            >
              <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin text-amber-400' : ''}`} />
              <span>{refreshing ? 'Đang tải...' : 'Làm mới'}</span>
            </button>
          </div>

          {loading ? (
            <div className="py-20 text-center space-y-4">
              <div className="inline-block animate-bounce">
                <BoxAvatar size="xl" glow showBorder />
              </div>
              <p className="text-sm font-semibold text-slate-400">
                Đang mở hòm thư Box Tự Kỷ AOV...
              </p>
            </div>
          ) : filteredFeedbacks.length === 0 ? (
            <div className="py-16 px-6 text-center rounded-3xl bg-slate-900/40 border border-slate-800/80 space-y-4 max-w-md mx-auto">
              <div className="inline-block">
                <BoxAvatar size="lg" glow showBorder />
              </div>
              <h4 className="text-base font-bold text-white">Chưa tìm thấy thư góp ý phù hợp</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {searchQuery || selectedCategory !== 'all' || selectedStatus !== 'all'
                  ? 'Hãy thử thay đổi từ khóa tìm kiếm hoặc bỏ chọn các bộ lọc để xem đầy đủ thư.'
                  : 'Chưa có thành viên nào gửi góp ý trong mục này. Bạn hãy là người đầu tiên lên tiếng nhé!'}
              </p>
              <button
                onClick={() => setIsCreateOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-all cursor-pointer shadow-md"
              >
                <MessageSquarePlus className="w-4 h-4 fill-current" />
                <span>Viết Góp Ý Mới</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFeedbacks.map(item => (
                <FeedbackCard
                  key={item.id}
                  item={item}
                  isAdmin={isAdmin}
                  onReact={handleReact}
                  onAddComment={handleAddComment}
                  onUpdateStatus={handleUpdateStatus}
                  onTogglePin={handleTogglePin}
                  onAdminReply={handleAdminReply}
                  onDelete={handleRequestDelete}
                />
              ))}
            </div>
          )}
        </div>

        {/* Boss Profile Section at the very end */}
        <BossProfileSection 
          onOpenCreate={() => setIsCreateOpen(true)} 
          onOpenDonate={() => setIsDonateOpen(true)}
        />

      </main>

      {/* Floating Action Button for Mobile & Scroll to Top */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="Lên đầu trang"
            className="w-11 h-11 rounded-full bg-slate-900/90 hover:bg-slate-800 text-amber-400 border border-slate-700/80 shadow-xl flex items-center justify-center transition-all active:scale-95 cursor-pointer backdrop-blur-md"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        <button
          onClick={() => setIsCreateOpen(true)}
          className="sm:hidden flex items-center gap-2 px-4 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow-[0_4px_25px_rgba(254,237,1,0.5)] active:scale-95 transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 fill-current" />
          <span>Góp Ý</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="mt-8 border-t border-slate-900 bg-slate-950/90 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          
          <div className="flex items-center gap-3">
            <BoxAvatar size="sm" showBorder glow />
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-1.5 justify-center sm:justify-start">
                <span>BOX TỰ KỶ AOV</span>
                <span className="text-amber-400">✨</span>
              </div>
              <p className="text-xs text-slate-500">
                Hộp thư góp ý ẩn danh & tâm sự thành viên • Boss: Trần Tài
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400">
            <button
              onClick={() => setIsDonateOpen(true)}
              className="text-rose-400 hover:text-rose-300 transition-colors font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>❤️ Donate Boss</span>
            </button>
            <span>•</span>
            <span className="text-amber-400/90 font-medium">
              Không Luật Lệ • Tự Do &amp; Vui Vẻ
            </span>
            <span>•</span>
            <button
              onClick={() => setIsShareOpen(true)}
              className="hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" /> Link Web 24/7
            </button>
            <span>•</span>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="hover:text-amber-400 transition-colors cursor-pointer"
            >
              {isAdmin ? 'Quản trị viên' : 'Admin'}
            </button>
          </div>

        </div>
      </footer>

      {/* Modals */}
      <CreateFeedbackModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreateFeedback}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        isAdmin={isAdmin}
        onLogin={handleAdminLogin}
        onLogout={handleAdminLogout}
      />

      {/* Donate Boss Modal */}
      <DonateModal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
        isAdmin={isAdmin}
        onOpenAdmin={() => {
          setIsDonateOpen(false);
          setIsAdminOpen(true);
        }}
      />

      {/* Share 24/7 Web Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        appUrl={getPublicAppUrl()}
      />

      {/* Admin Confirm Delete Modal */}
      <ConfirmDeleteModal
        item={feedbackToDelete}
        isOpen={Boolean(feedbackToDelete)}
        onClose={() => setFeedbackToDelete(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

    </div>
  );
}
