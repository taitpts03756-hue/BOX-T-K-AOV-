import React from 'react';
import { CategoryType, FeedbackStatus } from '../types';
import { CATEGORY_INFO } from '../initialData';
import { Search, SlidersHorizontal, Lock, Flame, Clock, MessageSquare, X } from 'lucide-react';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: CategoryType | 'all';
  onCategoryChange: (cat: CategoryType | 'all') => void;
  selectedStatus: FeedbackStatus | 'all';
  onStatusChange: (status: FeedbackStatus | 'all') => void;
  sortBy: 'latest' | 'popular' | 'comments';
  onSortChange: (sort: 'latest' | 'popular' | 'comments') => void;
  isAdmin: boolean;
  showOnlyPrivate: boolean;
  onToggleOnlyPrivate: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  sortBy,
  onSortChange,
  isAdmin,
  showOnlyPrivate,
  onToggleOnlyPrivate
}) => {
  return (
    <div className="space-y-3.5 mb-6">
      
      {/* Top search & sorting bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Tìm kiếm góp ý, từ khóa hoặc bút danh (VD: Florentino, toxic, custom)..."
            className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/50 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 p-1 rounded-2xl shrink-0 self-end sm:self-auto">
          <button
            onClick={() => onSortChange('latest')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              sortBy === 'latest'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Mới nhất</span>
          </button>

          <button
            onClick={() => onSortChange('popular')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              sortBy === 'popular'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Quan tâm nhiều</span>
          </button>

          <button
            onClick={() => onSortChange('comments')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              sortBy === 'comments'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Sôi nổi</span>
          </button>
        </div>

      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
        <button
          onClick={() => onCategoryChange('all')}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-amber-400 text-slate-950 shadow-sm'
              : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          Tất cả chủ đề
        </button>

        {(Object.keys(CATEGORY_INFO) as CategoryType[]).map(catKey => {
          const info = CATEGORY_INFO[catKey];
          const isSelected = selectedCategory === catKey;
          return (
            <button
              key={catKey}
              onClick={() => onCategoryChange(catKey)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-amber-400 text-slate-950 shadow-sm font-bold'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>{info.label}</span>
            </button>
          );
        })}

        {/* Admin only filter for private mailbox */}
        {isAdmin && (
          <button
            onClick={onToggleOnlyPrivate}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ml-auto ${
              showOnlyPrivate
                ? 'bg-rose-500 text-white shadow-sm'
                : 'bg-rose-500/10 text-rose-300 border border-rose-500/30 hover:bg-rose-500/20'
            }`}
          >
            <Lock className="w-3 h-3" />
            <span>Hòm Thư Mật Admin</span>
          </button>
        )}
      </div>

      {/* Status Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
        <span className="text-slate-500 flex items-center gap-1 text-[11px] uppercase tracking-wider font-bold">
          <SlidersHorizontal className="w-3 h-3" /> Trạng thái:
        </span>

        <button
          onClick={() => onStatusChange('all')}
          className={`px-2.5 py-1 rounded-lg transition-colors ${
            selectedStatus === 'all'
              ? 'bg-slate-200 text-slate-950 font-bold'
              : 'text-slate-400 hover:text-slate-200 bg-slate-900/50'
          }`}
        >
          Tất cả
        </button>

        <button
          onClick={() => onStatusChange('pending')}
          className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
            selectedStatus === 'pending'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200 bg-slate-900/50'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
          Chờ tiếp nhận
        </button>

        <button
          onClick={() => onStatusChange('in_progress')}
          className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
            selectedStatus === 'in_progress'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200 bg-slate-900/50'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
          Đang xử lý
        </button>

        <button
          onClick={() => onStatusChange('resolved')}
          className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
            selectedStatus === 'resolved'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200 bg-slate-900/50'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          Đã giải quyết
        </button>
      </div>

    </div>
  );
};
