import React, { useState } from 'react';
import { Crown, MessageSquareHeart, Send, ShieldCheck, Flame, ZoomIn, X } from 'lucide-react';

interface BossProfileSectionProps {
  onOpenCreate: () => void;
  onOpenDonate?: () => void;
}

export const BossProfileSection: React.FC<BossProfileSectionProps> = ({ onOpenCreate, onOpenDonate }) => {
  const [showFullImage, setShowFullImage] = useState(false);

  return (
    <section className="mt-14 mb-8 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border border-slate-800 shadow-2xl">
      {/* Subtle background glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="p-5 sm:p-8 lg:p-10 space-y-7">
        
        {/* Section Header Tag */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-amber-400/15 text-amber-300 border border-amber-400/40">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>NGƯỜI ĐỨNG ĐẦU BOX</span>
            </span>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              Box Tự Kỷ AOV • Tự Do &amp; Không Luật Lệ
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 border border-emerald-500/40 text-[11px] font-bold text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Boss Đang Online</span>
          </div>
        </div>

        {/* Cinematic Original Art Banner (Full Panoramic Aspect Ratio, True to Original Image) */}
        <div className="relative group rounded-2xl sm:rounded-3xl overflow-hidden ring-2 ring-amber-400/40 shadow-2xl bg-slate-950">
          <div 
            onClick={() => setShowFullImage(true)}
            className="cursor-pointer relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden"
            title="Bấm để xem ảnh gốc của Boss Trần Tài"
          >
            <img
              src="/boss-tran-tai.jpg"
              alt="Avatar Gốc Boss Trần Tài"
              className="w-full h-full object-cover object-left-center sm:object-center group-hover:scale-102 transition-transform duration-700"
            />
            {/* Subtle gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>

            {/* Top-Right click to zoom button */}
            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-700 text-xs font-semibold text-slate-300 group-hover:text-amber-300 group-hover:border-amber-400/50 transition-colors shadow">
              <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
              <span>Xem ảnh gốc</span>
            </div>

            {/* Bottom Overlay Info on the Art */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-amber-400 text-slate-950 font-black text-[11px] mb-1.5 uppercase shadow">
                  <Crown className="w-3 h-3 fill-current" /> BOSS TRẦN TÀI
                </div>
                <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight drop-shadow-md">
                  Trần Tài (Boss Box Tự Kỷ AOV)
                </h3>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
                {onOpenDonate && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDonate();
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 shadow-lg flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5 text-amber-400" />
                    <span>Donate Boss</span>
                  </button>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCreate();
                  }}
                  className="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 fill-current" />
                  <span>Gửi Thư Riêng Cho Boss</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Message and Highlights Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          
          {/* Boss Message */}
          <div className="lg:col-span-2 p-5 sm:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5 flex flex-col justify-center">
            <div className="text-xs font-bold text-amber-400 flex items-center gap-2">
              <MessageSquareHeart className="w-4 h-4 text-amber-400" />
              <span>Lời ngỏ chính thức từ Boss Trần Tài:</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed italic text-slate-200">
              &ldquo;Box Tự Kỷ AOV được thành lập để anh em có một nơi tự do chơi Liên Quân, leo rank xả stress cùng nhau mà không bị áp đặt hay ràng buộc bởi bất kỳ luật lệ cứng nhắc nào. Thắng thì cùng vui gáy nhiệt tình, thua thì cười xòa ván sau làm lại! Bất cứ điều gì làm anh em chưa hài lòng hoặc cần Boss hỗ trợ, cứ thoải mái ném thư ẩn danh vào đây nhé!&rdquo;
            </p>
          </div>

          {/* Highlights & Principles */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-center">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Tôn chỉ của Boss:
            </div>

            <div className="space-y-2">
              <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-semibold flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Hoàn toàn không có luật lệ</span>
              </div>

              <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-semibold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Bảo mật 100% người gửi thư</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Lightbox Modal for Original Image */}
      {showFullImage && (
        <div 
          onClick={() => setShowFullImage(false)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <div className="relative max-w-5xl w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl">
            <img 
              src="/boss-tran-tai.jpg" 
              alt="Avatar Gốc Boss Trần Tài" 
              className="w-full h-auto max-h-[85vh] object-contain mx-auto"
            />
            <button
              onClick={() => setShowFullImage(false)}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-slate-950/85 text-white text-xs font-bold border border-slate-700 hover:bg-slate-800 flex items-center gap-1.5"
            >
              <X className="w-3.5 h-3.5" />
              <span>Đóng</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
