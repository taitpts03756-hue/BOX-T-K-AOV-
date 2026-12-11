import React from 'react';
import { BoxAvatar } from './BoxAvatar';
import { FeedbackItem } from '../types';
import { CheckCircle2, MessageSquareText, ShieldAlert, Swords, Heart, PlusCircle } from 'lucide-react';

interface StatsBannerProps {
  feedbacks: FeedbackItem[];
  onOpenCreate: () => void;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({ feedbacks, onOpenCreate }) => {
  const total = feedbacks.length;
  const resolved = feedbacks.filter(f => f.status === 'resolved').length;
  const toxic = feedbacks.filter(f => f.category === 'toxic').length;
  const custom = feedbacks.filter(f => f.category === 'rank_custom').length;
  const confessions = feedbacks.filter(f => f.category === 'confession').length;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-900/60 to-slate-950 border border-slate-800 shadow-2xl p-5 sm:p-7 mb-8">
      {/* Decorative ambient lights */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-yellow-500/10 blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Avatar & Intro */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5">
          <div className="relative group cursor-pointer" onClick={onOpenCreate}>
            <BoxAvatar size="xl" glow showBorder className="transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute -bottom-2 inset-x-0 mx-auto w-max px-2 py-0.5 rounded-full bg-slate-950/90 border border-amber-400/50 text-[10px] font-bold text-amber-300 shadow">
              BOX TỰ KỶ AOV
            </div>
          </div>

          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-semibold mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Hộp Thư Mở 24/7 • Bảo Mật 100% Ẩn Danh</span>
            </div>
            
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight leading-tight">
              Tâm Sự & Góp Ý Box Tự Kỷ
            </h2>
            
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
              Bức xúc khi leo rank? Muốn phản ánh toxic, chia lại kèo custom 5v5 hay có ý tưởng tổ chức giải thưởng Quân Huy? Hãy gửi thư vào đây, Ban Quản Trị luôn lắng nghe!
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <button
                onClick={onOpenCreate}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm bg-amber-400 hover:bg-amber-300 text-slate-950 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 fill-current" />
                <span>Viết Góp Ý Ẩn Danh Ngay</span>
              </button>
              <div className="text-xs text-slate-400 py-1 px-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50">
                🔒 Không yêu cầu đăng nhập • Không lộ danh tính
              </div>
            </div>
          </div>
        </div>

        {/* Right: Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5 w-full md:w-auto shrink-0 min-w-[260px]">
          
          <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <MessageSquareText className="w-4 h-4" />
            </div>
            <div>
              <div className="text-lg font-black text-white">{total}</div>
              <div className="text-[11px] text-slate-400">Tổng thư gửi</div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-lg font-black text-white">{resolved}</div>
              <div className="text-[11px] text-slate-400">Đã giải quyết</div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <div className="text-lg font-black text-white">{toxic}</div>
              <div className="text-[11px] text-slate-400">Báo cáo toxic</div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-400 shrink-0">
              <Heart className="w-4 h-4" />
            </div>
            <div>
              <div className="text-lg font-black text-white">{confessions + custom}</div>
              <div className="text-[11px] text-slate-400">Kèo & Tâm sự</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
