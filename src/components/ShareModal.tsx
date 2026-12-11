import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Globe, 
  ExternalLink, 
  Smartphone, 
  Sparkles,
  AlertCircle,
  Share2
} from 'lucide-react';
import { BoxAvatar } from './BoxAvatar';
import { SHARED_APP_URL } from '../utils/appUrl';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  appUrl: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, appUrl }) => {
  const [copiedPublic, setCopiedPublic] = useState(false);
  const [copiedCurrent, setCopiedCurrent] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.origin : appUrl;
  const publicUrl = SHARED_APP_URL;

  const handleCopyPublic = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedPublic(true);
    setTimeout(() => setCopiedPublic(false), 2500);
  };

  const handleCopyCurrent = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopiedCurrent(true);
    setTimeout(() => setCopiedCurrent(false), 2500);
  };

  // Generate QR code URL using quickchart / qrserver
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}&color=0c0c0c&bgcolor=feed01`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div 
        className="relative w-full max-w-lg bg-slate-900 border border-amber-400/40 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BoxAvatar size="sm" showBorder glow />
            <div>
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <span>Link Truy Cập Web Box Tự Kỷ</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Online 24/7
                </span>
              </h3>
              <p className="text-xs text-slate-400">Box Tự Kỷ AOV - Ai cũng vào được</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          
          {/* Important Notice regarding Public Activation */}
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1.5 text-xs">
            <div className="flex items-center gap-2 font-bold text-amber-300">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Cách để kích hoạt link cho mọi người ngoài mạng vào 24/7:</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Ở góc trên bên phải màn hình **Google AI Studio** (thanh công cụ trên cùng), hãy bấm vào nút <strong>&quot;Share&quot;</strong> (Chia sẻ) và chọn <strong>Public</strong>. Khi đó Google Cloud sẽ chính thức mở link công khai cho mọi người truy cập không bị lỗi 404!
            </p>
          </div>

          {/* Current Direct URL */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span>Đường dẫn truy cập hiện tại:</span>
              <span className="text-[11px] text-emerald-400 font-normal">Đang hoạt động</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={currentUrl}
                className="flex-1 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700/80 text-amber-300 font-mono select-all focus:outline-none"
              />
              <button
                onClick={handleCopyCurrent}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer shrink-0 ${
                  copiedCurrent
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                }`}
              >
                {copiedCurrent ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedCurrent ? 'Đã chép!' : 'Sao chép'}</span>
              </button>
            </div>
            <div className="pt-0.5">
              <a
                href={currentUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 font-semibold"
              >
                <span>Bấm để mở thử trang web trong tab mới</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* QR Code Section to open on mobile quickly */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="p-2 rounded-2xl bg-amber-400 shrink-0 shadow-lg border-2 border-amber-300">
              <img 
                src={qrUrl} 
                alt="QR Code Vào Web Box Tự Kỷ AOV" 
                className="w-28 h-28 object-contain rounded-lg"
              />
            </div>
            
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-200 flex items-center justify-center sm:justify-start gap-1.5">
                <Smartphone className="w-4 h-4 text-amber-400" />
                <span>Quét mã QR bằng điện thoại</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dùng camera điện thoại hoặc Zalo quét mã QR màu vàng này để mở web tức thì trên điện thoại!
              </p>
            </div>
          </div>

          {/* Close button */}
          <div className="pt-1">
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Đã Hiểu &amp; Đóng Lại
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
