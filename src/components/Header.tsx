import React, { useState } from 'react';
import { BoxAvatar } from './BoxAvatar';
import { 
  Send, 
  ShieldCheck, 
  Share2, 
  Check, 
  Sparkles, 
  LogOut,
  QrCode,
  HeartHandshake
} from 'lucide-react';

interface HeaderProps {
  onOpenCreate: () => void;
  onOpenAdmin: () => void;
  onOpenDonate: () => void;
  onOpenShare: () => void;
  isAdmin: boolean;
  onAdminLogout: () => void;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCreate,
  onOpenAdmin,
  onOpenDonate,
  onOpenShare,
  isAdmin,
  onAdminLogout,
  totalCount
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/85 border-b border-slate-800/80 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex items-center justify-between gap-3">
          
          {/* Logo & Box Info */}
          <div className="flex items-center gap-3.5">
            <div className="relative group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <BoxAvatar size="md" glow showBorder className="transition-transform group-hover:scale-105" />
              <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-slate-950"></span>
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
                  <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent uppercase">
                    BOX TỰ KỶ AOV
                  </span>
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-400/10 text-amber-300 border border-amber-400/30">
                  <Sparkles className="w-3 h-3 mr-1" /> Liên Quân Mobile
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                <span>Hộp thư góp ý & tâm sự ẩn danh</span>
                <span className="inline-block w-1 h-1 rounded-full bg-slate-600"></span>
                <span className="text-amber-400/90 font-medium">{totalCount} thư gửi</span>
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* Share link button */}
            <button
              onClick={onOpenShare}
              title="Xem link web 24/7 và mã QR để gửi vào Box chat"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors shadow-sm cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Chia sẻ Box</span>
            </button>

            {/* Donate Boss button right next to Chia se Box */}
            <button
              onClick={onOpenDonate}
              title="Donate ủng hộ Boss Trần Tài"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-gradient-to-r from-rose-500/15 via-amber-500/15 to-rose-500/15 hover:from-rose-500/25 hover:to-amber-500/25 text-rose-300 hover:text-rose-200 border border-rose-500/40 hover:border-rose-400/60 transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-rose-400" />
              <span>Donate Boss</span>
            </button>

            {/* Admin toggle */}
            {isAdmin ? (
              <div className="flex items-center gap-1 bg-amber-500/15 border border-amber-500/40 rounded-xl px-2.5 py-1 text-xs text-amber-300">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-bold hidden sm:inline">Admin Mode</span>
                <button
                  onClick={onAdminLogout}
                  title="Thoát quyền Admin"
                  className="ml-1 p-0.5 hover:text-rose-400 transition-colors"
                >
                  <LogOut className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-amber-300 border border-slate-800 hover:border-amber-500/40 transition-colors"
                title="Đăng nhập quản trị viên"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}

            {/* Primary CTA: Write Feedback */}
            <button
              onClick={onOpenCreate}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 shadow-[0_0_20px_rgba(254,237,1,0.25)] hover:shadow-[0_0_25px_rgba(254,237,1,0.4)] active:scale-95 transition-all"
            >
              <Send className="w-3.5 h-3.5 fill-current" />
              <span>Gửi Góp Ý</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
