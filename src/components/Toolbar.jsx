import React from 'react';

export default function Toolbar({
  searchValue,
  onSearchChange,
  filtersOpen,
  onToggleFilters,
  onAddPc,
}) {
  return (
    <div className="bg-white border border-[#CBD5E1] rounded min-h-[64px] px-3 py-2 flex flex-wrap items-center justify-between gap-2.5 mb-3">
      <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[220px]">
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Поиск по инв. № или имени ПК..."
          className="w-full sm:w-[280px] border border-[#CBD5E1] rounded px-3 py-1.5 text-[13px] text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#93C5FD] focus:border-[#2563EB]"
        />
        <button
          type="button"
          onClick={onToggleFilters}
          className={`px-3 py-1.5 rounded text-[13px] border ${
            filtersOpen
              ? 'bg-[#EFF6FF] border-[#2563EB] text-[#1D4ED8] font-medium'
              : 'bg-white border-[#CBD5E1] text-[#1E293B] hover:bg-[#F8FAFC]'
          }`}
        >
          Фильтры
        </button>
      </div>

      <button
        type="button"
        onClick={onAddPc}
        className="px-3.5 py-1.5 rounded bg-[#2563EB] hover:bg-[#1D4ED8] border border-[#2563EB] text-white text-[13px] font-medium whitespace-nowrap"
      >
        + Добавить ПК
      </button>
    </div>
  );
}
