import React, { useState } from 'react';
import { 
  X, 
  QrCode, 
  Download, 
  Copy, 
  Check, 
  Crown,
  Smartphone
} from 'lucide-react';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAdmin?: boolean;
  onOpenAdmin?: () => void;
}

export const DonateModal: React.FC<DonateModalProps> = ({ 
  isOpen, 
  onClose
}) => {
  const [copiedName, setCopiedName] = useState(false);
  const qrSrc = '/boss-qr.jpg';

  if (!isOpen) return null;

  const handleCopyName = () => {
    navigator.clipboard.writeText('TRAN PHAT TAI');
    setCopiedName(true);
    setTimeout(() => setCopiedName(false), 2000);
  };

  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.href = qrSrc;
    link.download = 'QR-Donate-Boss-Tran-Tai.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div 
        className="relative w-full max-w-md bg-slate-900 border border-amber-400/40 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Crown className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-1.5">
                <span>Donate Boss Trần Tài</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
                  MB Bank
                </span>
              </h3>
              <p className="text-xs text-slate-400">Box Tự Kỷ AOV • Quét mã chuyển khoản 24/7</p>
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
          
          {/* Quick Notice to Scan on Phone */}
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-2.5 text-xs text-slate-300">
            <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Mở app ngân hàng (MB, VCB, MoMo...) và chọn <strong>Quét mã QR</strong> để chuyển khoản trực tiếp tại chỗ.</span>
          </div>

          {/* QR Code Presentation Frame (Exact QR image intact) */}
          <div className="relative mx-auto max-w-[290px] rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-400/60 bg-white group">
            <img 
              src={qrSrc} 
              alt="Mã QR Donate Boss Trần Tài" 
              className="w-full h-auto object-contain block select-none"
            />
            
            <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <span className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-sm text-white text-xs font-bold border border-slate-700 flex items-center gap-1.5 shadow">
                <QrCode className="w-3.5 h-3.5 text-amber-400" /> Quét mã chuyển khoản
              </span>
            </div>
          </div>

          {/* Account Details Box */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            
            {/* Account Name */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Chủ tài khoản:</span>
              <div className="flex items-center gap-1.5 font-bold text-amber-300">
                <span>TRAN PHAT TAI</span>
                <button
                  onClick={handleCopyName}
                  title="Sao chép tên chủ tài khoản"
                  className="p-1 hover:text-white rounded cursor-pointer"
                >
                  {copiedName ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-400" />}
                </button>
              </div>
            </div>

            {/* Bank Name */}
            <div className="flex items-center justify-between text-xs border-t border-slate-800/80 pt-2">
              <span className="text-slate-400">Ngân hàng:</span>
              <span className="font-bold text-sky-400 flex items-center gap-1">
                ⭐ MB Bank (Ngân Hàng Quân Đội)
              </span>
            </div>

            {/* Method */}
            <div className="flex items-center justify-between text-xs border-t border-slate-800/80 pt-2">
              <span className="text-slate-400">Phương thức:</span>
              <span className="font-medium text-slate-200">
                Quét Mã QR 24/7 (Mọi App Ngân Hàng &amp; MoMo)
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              onClick={handleDownloadQR}
              className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Tải Mã QR Về Máy</span>
            </button>

            <button
              onClick={onClose}
              className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 text-xs font-extrabold shadow-md flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
            >
              <Check className="w-4 h-4 fill-current" />
              <span>Đóng Lại</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
