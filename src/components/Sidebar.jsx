import React from 'react';

const NAV_ITEMS = [
  { id: 'computers', label: 'Все компьютеры' },
  { id: 'rooms', label: 'Аудитории' },
  { id: 'journal', label: 'Журнал обслуживания' },
  { id: 'reports', label: 'Отчеты' },
  { id: 'settings', label: 'Настройки' },
];

export default function Sidebar({ activeSection, onSelectSection, adminName }) {
  return (
    <aside className="w-full md:w-[240px] md:min-w-[240px] bg-white border-b md:border-b-0 md:border-r border-[#CBD5E1] flex flex-col">
      <div className="px-4 py-4 border-b border-[#CBD5E1] flex items-center gap-2.5">
        <div className="w-8 h-8 rounded bg-[#2563EB] text-white font-bold text-xs flex items-center justify-center shrink-0">
          ПК
        </div>
        <div>
          <div className="text-[15px] font-bold text-[#0F172A] leading-tight">УчетПК</div>
          <div className="text-[11px] text-[#64748B]">Университет • ИТ-отдел</div>
        </div>
      </div>

      <nav className="p-2 flex flex-row md:flex-col flex-wrap gap-1 flex-1" aria-label="Основная навигация">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`px-3 py-2 rounded text-left text-[13px] border transition-colors ${
                isActive
                  ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8] font-semibold'
                  : 'bg-transparent border-transparent text-[#334155] hover:bg-[#F2F4F7]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="hidden md:block px-4 py-3 border-t border-[#CBD5E1] text-[11px] text-[#64748B]">
        <div className="text-[12px] font-semibold text-[#334155]">{adminName}</div>
        <div>Системный администратор</div>
      </div>
    </aside>
  );
}
