import React, { useState } from 'react';
import { CategoryType, PriorityType } from '../types';
import { CATEGORY_INFO, FUNNY_ANONYMOUS_NAMES } from '../initialData';
import { BoxAvatar } from './BoxAvatar';
import { 
  X, 
  Send, 
  Dices, 
  Sparkles, 
  Image as ImageIcon, 
  Lock, 
  Globe, 
  AlertTriangle,
  Lightbulb,
  Heart,
  SmilePlus
} from 'lucide-react';
import { playSendChime } from '../utils/audio';

interface CreateFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    content: string;
    author: string;
    category: CategoryType;
    priority: PriorityType;
    isPrivateToAdmin: boolean;
    imageUrl?: string;
  }) => Promise<void>;
}

export const CreateFeedbackModal: React.FC<CreateFeedbackModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<CategoryType>('rank_custom');
  const [priority, setPriority] = useState<PriorityType>('normal');
  const [isPrivate, setIsPrivate] = useState(false);
  const [author, setAuthor] = useState(() => {
    return FUNNY_ANONYMOUS_NAMES[Math.floor(Math.random() * FUNNY_ANONYMOUS_NAMES.length)];
  });
  const [imageUrl, setImageUrl] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleRandomName = () => {
    const random = FUNNY_ANONYMOUS_NAMES[Math.floor(Math.random() * FUNNY_ANONYMOUS_NAMES.length)];
    setAuthor(random);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Ảnh không được vượt quá 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Vui lòng nhập tiêu đề góp ý');
      return;
    }
    if (!content.trim()) {
      setError('Vui lòng nhập nội dung góp ý chi tiết');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');
      await onSubmit({
        title: title.trim(),
        content: content.trim(),
        author: author.trim() || 'Thành viên giấu tên',
        category,
        priority,
        isPrivateToAdmin: isPrivate,
        imageUrl: imageUrl.trim() || undefined
      });
      playSendChime();
      onClose();
      // Reset form
      setTitle('');
      setContent('');
      setImageUrl('');
      setShowImageInput(false);
      handleRandomName();
    } catch {
      setError('Đã xảy ra lỗi khi gửi. Vui lòng thử lại!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-gradient-to-r from-amber-500/10 via-yellow-500/5 to-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <BoxAvatar size="md" glow showBorder />
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <span>Hộp Thư Góp Ý Ẩn Danh</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-bold">
                  Box Tự Kỷ AOV
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Ý kiến của bạn là động lực để Box phát triển vững mạnh
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Category selection */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Chọn chủ đề góp ý:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(CATEGORY_INFO) as CategoryType[]).map(catKey => {
                const info = CATEGORY_INFO[catKey];
                const isSelected = category === catKey;
                return (
                  <button
                    type="button"
                    key={catKey}
                    onClick={() => setCategory(catKey)}
                    className={`p-2.5 rounded-xl text-left border text-xs font-semibold transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-amber-400/15 border-amber-400 text-amber-300 shadow-sm'
                        : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <span className="font-bold">{info.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Tiêu đề ngắn gọn:
            </label>
            <input
              type="text"
              required
              placeholder="VD: Góp ý luật custom tối T7, phản ánh mic toxic ván rank tối qua..."
              value={title}
              onChange={e => setTitle(e.target.value)}
              maxLength={120}
              className="w-full text-sm px-4 py-2.5 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
            />
          </div>

          {/* Content */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Nội dung chi tiết góp ý / tâm sự:
              </label>
              <span className="text-[11px] text-slate-500">{content.length}/1000</span>
            </div>
            <textarea
              required
              rows={4}
              maxLength={1000}
              placeholder="Chia sẻ tường tận sự việc, đề xuất cách giải quyết, hoặc tâm sự thầm kín của bạn với anh em box..."
              value={content}
              onChange={e => setContent(e.target.value)}
              className="w-full text-sm p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 leading-relaxed"
            />
          </div>

          {/* Pseudonym selection */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Bút danh ẩn danh vui nhộn:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={author}
                onChange={e => setAuthor(e.target.value)}
                maxLength={40}
                className="flex-1 text-sm px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-amber-300 font-semibold focus:outline-none focus:border-amber-400"
              />
              <button
                type="button"
                onClick={handleRandomName}
                title="Đổi tên ẩn danh ngẫu nhiên"
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-colors"
              >
                <Dices className="w-4 h-4 text-amber-400" />
                <span>Đổi tên</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              💡 Bạn có thể tự đặt biệt danh tùy thích hoặc bấm &quot;Đổi tên&quot; để tạo ngẫu nhiên biệt danh hài hước.
            </p>
          </div>

          {/* Priority / Mood */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Mức độ & Cảm xúc:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setPriority('normal')}
                className={`p-2 rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                  priority === 'normal'
                    ? 'bg-amber-400/20 border-amber-400 text-amber-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                <span>Góp ý tích cực</span>
              </button>

              <button
                type="button"
                onClick={() => setPriority('urgent')}
                className={`p-2 rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                  priority === 'urgent'
                    ? 'bg-red-500/20 border-red-500 text-red-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span>Khẩn cấp / Bức xúc</span>
              </button>

              <button
                type="button"
                onClick={() => setPriority('high')}
                className={`p-2 rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                  priority === 'high'
                    ? 'bg-yellow-500/20 border-yellow-500 text-yellow-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <SmilePlus className="w-3.5 h-3.5 text-yellow-400" />
                <span>Quan trọng</span>
              </button>

              <button
                type="button"
                onClick={() => setPriority('low')}
                className={`p-2 rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                  priority === 'low'
                    ? 'bg-pink-500/20 border-pink-500 text-pink-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Heart className="w-3.5 h-3.5 text-pink-400" />
                <span>Tâm sự giao lưu</span>
              </button>
            </div>
          </div>

          {/* Attachment / Image toggle */}
          <div className="space-y-2 pt-1 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setShowImageInput(!showImageInput)}
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1.5 font-semibold"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{showImageInput ? 'Ẩn đính kèm ảnh minh chứng' : '+ Đính kèm ảnh chụp màn hình / bằng chứng'}</span>
            </button>

            {showImageInput && (
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="Dán link ảnh (https://...)"
                    value={imageUrl}
                    onChange={e => setImageUrl(e.target.value)}
                    className="flex-1 text-xs px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-400"
                  />
                  <label className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer border border-slate-700 flex items-center gap-1 shrink-0">
                    <span>Chọn tệp</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>

                {imageUrl && (
                  <div className="relative inline-block rounded-xl overflow-hidden border border-slate-700">
                    <img src={imageUrl} alt="Preview" className="h-24 w-auto object-cover" />
                    <button
                      type="button"
                      onClick={() => setImageUrl('')}
                      className="absolute top-1 right-1 p-1 bg-slate-950/80 rounded-full text-slate-300 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Privacy Toggle: Public vs Secret */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                isPrivate ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'
              }`}>
                {isPrivate ? <Lock className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
              </div>
              <div>
                <div className="text-xs font-bold text-white">
                  {isPrivate ? 'Gửi kín chỉ Ban Quản Trị đọc' : 'Công khai trên Bảng Hộp Thư Box'}
                </div>
                <div className="text-[11px] text-slate-400">
                  {isPrivate
                    ? 'Chỉ Admin/Mod có quyền mới thấy thư này'
                    : 'Các thành viên khác có thể vào đọc và cùng thảo luận'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPrivate(!isPrivate)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                isPrivate ? 'bg-rose-500' : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                  isPrivate ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Bottom actions */}
          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              Đóng lại
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 flex items-center gap-2 shadow-[0_0_20px_rgba(254,237,1,0.25)] active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <span>Đang gửi thư...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 fill-current" />
                  <span>Gửi Góp Ý Ẩn Danh</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
