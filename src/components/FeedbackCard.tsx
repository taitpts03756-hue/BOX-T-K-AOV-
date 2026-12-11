import React, { useState } from 'react';
import { FeedbackItem, FeedbackStatus } from '../types';
import { CATEGORY_INFO } from '../initialData';
import { 
  Pin, 
  Lock, 
  MessageSquare, 
  CornerDownRight, 
  ShieldCheck, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  Trash2, 
  Edit3,
  Send,
  Eye,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { playPop, playSendChime } from '../utils/audio';

interface FeedbackCardProps {
  item: FeedbackItem;
  isAdmin: boolean;
  onReact: (id: string, type: 'like' | 'heart' | 'clown' | 'angry' | 'fire') => void;
  onAddComment: (id: string, author: string, content: string) => void;
  onUpdateStatus?: (id: string, status: FeedbackStatus) => void;
  onTogglePin?: (id: string) => void;
  onAdminReply?: (id: string, content: string) => void;
  onDelete?: (id: string) => void;
}

export const FeedbackCard: React.FC<FeedbackCardProps> = ({
  item,
  isAdmin,
  onReact,
  onAddComment,
  onUpdateStatus,
  onTogglePin,
  onAdminReply,
  onDelete
}) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');
  const [isReplyingAdmin, setIsReplyingAdmin] = useState(false);
  const [adminReplyText, setAdminReplyText] = useState(item.adminReply?.content || '');
  const [showImageModal, setShowImageModal] = useState(false);
  const [reactingType, setReactingType] = useState<string | null>(null);

  const category = CATEGORY_INFO[item.category] || CATEGORY_INFO.other;

  const handleReactClick = (type: 'like' | 'heart' | 'clown' | 'angry' | 'fire') => {
    playPop();
    setReactingType(type);
    setTimeout(() => setReactingType(null), 400);
    onReact(item.id, type);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    playSendChime();
    onAddComment(item.id, commentAuthor.trim() || 'Thành viên ẩn danh', commentText.trim());
    setCommentText('');
  };

  const handleAdminReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminReplyText.trim() || !onAdminReply) return;
    onAdminReply(item.id, adminReplyText.trim());
    setIsReplyingAdmin(false);
  };

  const formatRelativeTime = (isoString: string) => {
    try {
      const diffMs = Date.now() - new Date(isoString).getTime();
      const minutes = Math.floor(diffMs / (1000 * 60));
      if (minutes < 1) return 'Vừa xong';
      if (minutes < 60) return `${minutes} phút trước`;
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return `${hours} giờ trước`;
      const days = Math.floor(hours / 24);
      return `${days} ngày trước`;
    } catch {
      return 'Gần đây';
    }
  };

  const getStatusBadge = (status: FeedbackStatus) => {
    switch (status) {
      case 'resolved':
        return {
          label: 'Đã giải quyết',
          bg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
          dot: 'bg-emerald-400'
        };
      case 'in_progress':
        return {
          label: 'Đang xử lý',
          bg: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
          dot: 'bg-sky-400'
        };
      case 'reviewed':
        return {
          label: 'Admin đã xem',
          bg: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
          dot: 'bg-indigo-400'
        };
      case 'pending':
      default:
        return {
          label: 'Chờ tiếp nhận',
          bg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
          dot: 'bg-amber-400'
        };
    }
  };

  const statusBadge = getStatusBadge(item.status);

  return (
    <div
      className={`group relative rounded-2xl sm:rounded-3xl bg-slate-900/80 hover:bg-slate-900 border transition-all duration-300 shadow-lg ${
        item.isPinned
          ? 'border-amber-400/60 ring-1 ring-amber-400/25 shadow-amber-500/5'
          : 'border-slate-800/80 hover:border-slate-700'
      } ${item.isPrivateToAdmin ? 'border-dashed border-rose-500/40 bg-rose-950/10' : ''}`}
    >
      {/* Top Banner if pinned or private */}
      {(item.isPinned || item.isPrivateToAdmin) && (
        <div className="px-5 pt-3.5 pb-0 flex items-center justify-between text-xs font-bold">
          {item.isPinned && (
            <div className="inline-flex items-center gap-1.5 text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/30">
              <Pin className="w-3.5 h-3.5 fill-amber-400" />
              <span>Ghim quan trọng từ BQT Box</span>
            </div>
          )}
          {item.isPrivateToAdmin && (
            <div className="inline-flex items-center gap-1.5 text-rose-400 bg-rose-500/15 px-2.5 py-1 rounded-full border border-rose-500/30 ml-auto">
              <Lock className="w-3.5 h-3.5" />
              <span>Thư mật gửi riêng Admin</span>
            </div>
          )}
        </div>
      )}

      <div className="p-4 sm:p-6 space-y-4">
        
        {/* Header: Category & Status */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border ${category.badgeBg}`}
            >
              {category.label}
            </span>

            {/* Urgency tag if urgent */}
            {item.priority === 'urgent' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-extrabold bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse">
                <AlertTriangle className="w-3 h-3" /> Khẩn cấp
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border ${statusBadge.bg}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`}></span>
              {statusBadge.label}
            </span>

            <span className="text-[11px] text-slate-500 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatRelativeTime(item.createdAt)}
            </span>

            {/* Quick Admin Delete Button (ONLY visible when isAdmin is true) */}
            {isAdmin && (
              <button
                onClick={() => onDelete?.(item.id)}
                title="Admin xóa thư này"
                className="p-1 rounded-lg text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/15 transition-colors ml-0.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-bold text-slate-100 group-hover:text-amber-300/90 transition-colors leading-snug">
          {item.title}
        </h3>

        {/* Content body */}
        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line font-normal">
          {item.content}
        </p>

        {/* Attached image preview */}
        {item.imageUrl && (
          <div className="pt-1">
            <div
              onClick={() => setShowImageModal(true)}
              className="relative inline-block rounded-xl overflow-hidden border border-slate-700/60 group/img cursor-pointer max-w-sm max-h-52 bg-slate-950"
            >
              <img
                src={item.imageUrl}
                alt="Minh chứng đính kèm"
                className="w-full h-auto object-cover max-h-52 hover:scale-102 transition-transform duration-200"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1.5 backdrop-blur-[2px]">
                <Eye className="w-4 h-4" /> Phóng to ảnh
              </div>
            </div>
          </div>
        )}

        {/* Author info */}
        <div className="flex items-center justify-between pt-2 text-xs border-t border-slate-800/60">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-6 h-6 rounded-lg bg-amber-400/10 border border-amber-400/20 text-amber-300 flex items-center justify-center text-xs font-bold">
              🎭
            </span>
            <span>Bút danh:</span>
            <span className="font-semibold text-slate-200 bg-slate-800/80 px-2 py-0.5 rounded-lg border border-slate-700/60">
              {item.author}
            </span>
          </div>

          {/* Admin badge if answered */}
          {item.adminReply && (
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20">
              <CheckCircle2 className="w-3 h-3" /> Đã có phản hồi BQT
            </div>
          )}
        </div>

        {/* Admin Official Reply Card (Golden Frame) */}
        {item.adminReply && (
          <div className="rounded-2xl bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-transparent border border-amber-500/30 p-3.5 sm:p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-bold text-amber-300">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>👑 Phản hồi chính thức từ {item.adminReply.repliedBy}</span>
              </div>
              <span className="text-[10px] text-amber-400/70">
                {formatRelativeTime(item.adminReply.repliedAt)}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed whitespace-pre-line pl-5 border-l-2 border-amber-400/60">
              {item.adminReply.content}
            </p>
          </div>
        )}

        {/* Reactions & Comment Bar */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-2.5">
          
          {/* Reaction Buttons */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => handleReactClick('like')}
              title="Đồng ý / Đồng tình"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer border border-slate-700/50 ${
                reactingType === 'like' ? 'scale-125 bg-amber-400/20 text-amber-300' : ''
              }`}
            >
              <span>👍</span>
              <span className="text-[11px]">{item.reactions.like}</span>
            </button>

            <button
              onClick={() => handleReactClick('heart')}
              title="Thả tim / Ủng hộ"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-rose-400 transition-all cursor-pointer border border-slate-700/50 ${
                reactingType === 'heart' ? 'scale-125 bg-rose-500/20 text-rose-300' : ''
              }`}
            >
              <span>❤️</span>
              <span className="text-[11px]">{item.reactions.heart}</span>
            </button>

            <button
              onClick={() => handleReactClick('clown')}
              title="Hài hước / Cười ỉa"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-yellow-400 transition-all cursor-pointer border border-slate-700/50 ${
                reactingType === 'clown' ? 'scale-125 bg-yellow-400/20 text-yellow-300' : ''
              }`}
            >
              <span>🤡</span>
              <span className="text-[11px]">{item.reactions.clown}</span>
            </button>

            <button
              onClick={() => handleReactClick('angry')}
              title="Bức xúc / Đồng cảm cay cú"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-red-400 transition-all cursor-pointer border border-slate-700/50 ${
                reactingType === 'angry' ? 'scale-125 bg-red-500/20 text-red-300' : ''
              }`}
            >
              <span>😡</span>
              <span className="text-[11px]">{item.reactions.angry}</span>
            </button>

            <button
              onClick={() => handleReactClick('fire')}
              title="Cháy quá / Kèo đỉnh"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-amber-400 transition-all cursor-pointer border border-slate-700/50 ${
                reactingType === 'fire' ? 'scale-125 bg-amber-500/20 text-amber-300' : ''
              }`}
            >
              <span>🔥</span>
              <span className="text-[11px]">{item.reactions.fire}</span>
            </button>
          </div>

          {/* Toggle Comments Button */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
            <span>Thảo luận ({item.comments.length})</span>
            {showComments ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

        </div>

        {/* Admin Quick Action Controls */}
        {isAdmin && (
          <div className="pt-3 mt-3 border-t border-amber-500/30 bg-amber-500/5 -mx-4 -mb-4 sm:-mx-6 sm:-mb-6 p-4 sm:p-5 rounded-b-2xl sm:rounded-b-3xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Bàn Tròn Admin:
              </span>

              {/* Status Select */}
              <select
                value={item.status}
                onChange={e => onUpdateStatus?.(item.id, e.target.value as FeedbackStatus)}
                className="text-xs bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200 focus:outline-none focus:border-amber-400"
              >
                <option value="pending">Chờ tiếp nhận</option>
                <option value="reviewed">Admin đã xem</option>
                <option value="in_progress">Đang xử lý</option>
                <option value="resolved">Đã giải quyết</option>
              </select>

              {/* Pin toggle */}
              <button
                onClick={() => onTogglePin?.(item.id)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  item.isPinned
                    ? 'bg-amber-400 text-slate-950 border-amber-400'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-400'
                }`}
              >
                <Pin className="w-3 h-3" />
                <span>{item.isPinned ? 'Bỏ ghim' : 'Ghim'}</span>
              </button>

              {/* Reply toggle */}
              <button
                onClick={() => setIsReplyingAdmin(!isReplyingAdmin)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 transition-colors"
              >
                <Edit3 className="w-3 h-3" />
                <span>{item.adminReply ? 'Sửa phản hồi' : 'Viết phản hồi'}</span>
              </button>
            </div>

            {/* Admin Delete button */}
            <button
              onClick={() => onDelete?.(item.id)}
              title="Admin xóa thư góp ý này"
              className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/20 rounded-lg transition-colors border border-rose-500/30 flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="text-xs font-bold hidden sm:inline">Xóa thư</span>
            </button>
          </div>
        )}

        {/* Admin Reply Form Popup/Drawer */}
        {isAdmin && isReplyingAdmin && (
          <form onSubmit={handleAdminReplySubmit} className="pt-3 space-y-2.5">
            <label className="block text-xs font-bold text-amber-300">
              Phản hồi chính thức của Admin Box Tự Kỷ:
            </label>
            <textarea
              rows={3}
              value={adminReplyText}
              onChange={e => setAdminReplyText(e.target.value)}
              placeholder="Nhập câu trả lời, giải pháp hoặc quyết định của BQT về vấn đề này..."
              className="w-full text-xs p-3 rounded-xl bg-slate-950 border border-amber-500/40 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsReplyingAdmin(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors"
              >
                Lưu phản hồi BQT
              </button>
            </div>
          </form>
        )}

        {/* Collapsible Comments section */}
        {showComments && (
          <div className="pt-3 space-y-3 border-t border-slate-800">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <CornerDownRight className="w-3.5 h-3.5 text-amber-400" />
              <span>Bình luận & Bàn luận ẩn danh ({item.comments.length})</span>
            </h4>

            {/* Comments list */}
            {item.comments.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-1">
                Chưa có bình luận nào. Hãy là người đầu tiên để lại ý kiến!
              </p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {item.comments.map(c => (
                  <div
                    key={c.id}
                    className={`p-2.5 rounded-xl text-xs space-y-1 ${
                      c.isAdmin
                        ? 'bg-amber-500/10 border border-amber-500/30 text-amber-100'
                        : 'bg-slate-950/60 border border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span className={c.isAdmin ? 'text-amber-400 flex items-center gap-1' : 'text-slate-400'}>
                        {c.isAdmin && <ShieldCheck className="w-3 h-3 text-amber-400" />}
                        {c.author}
                      </span>
                      <span className="text-[10px] text-slate-500 font-normal">
                        {formatRelativeTime(c.createdAt)}
                      </span>
                    </div>
                    <p className="leading-relaxed whitespace-pre-line">{c.content}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Add Comment Input Form */}
            <form onSubmit={handleCommentSubmit} className="pt-1 space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Bút danh (tùy chọn)"
                  value={commentAuthor}
                  onChange={e => setCommentAuthor(e.target.value)}
                  className="w-1/3 text-xs px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-400/80"
                />
                <input
                  type="text"
                  placeholder="Viết ý kiến ẩn danh của bạn..."
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  className="flex-1 text-xs px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-400/80"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 disabled:opacity-40 disabled:hover:bg-amber-400 text-slate-950 transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Send className="w-3 h-3 fill-current" />
                  <span>Gửi</span>
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

      {/* Lightbox Image Modal */}
      {showImageModal && item.imageUrl && (
        <div
          onClick={() => setShowImageModal(false)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
            <img src={item.imageUrl} alt="Enlarged" className="max-h-[85vh] w-auto object-contain mx-auto" />
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-slate-950/80 text-white text-xs font-bold border border-slate-700 hover:bg-slate-800"
            >
              Đóng (✕)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
