import React, { useState, useEffect } from 'react';
import { ROOMS, STATUSES } from '../data/computers.js';

export default function FilterPanel({
  roomFilter,
  statusFilter,
  searchFilter,
  onApply,
  onReset,
  shownCount,
  totalCount,
}) {
  const [draftRoom, setDraftRoom] = useState(roomFilter);
  const [draftStatus, setDraftStatus] = useState(statusFilter);
  const [draftSearch, setDraftSearch] = useState(searchFilter);

  useEffect(() => {
    setDraftRoom(roomFilter);
    setDraftStatus(statusFilter);
    setDraftSearch(searchFilter);
  }, [roomFilter, statusFilter, searchFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply({ room: draftRoom, status: draftStatus, search: draftSearch });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#CBD5E1] rounded p-3.5 mb-3"
    >
      <div className="text-[12px] font-semibold text-[#334155] mb-2.5">
        Фильтры и поиск по таблице компьютеров
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.2fr_auto] gap-2.5 items-end">
        <div className="flex flex-col gap-1">
          <label htmlFor="filter-room" className="text-[12px] text-[#475569] font-medium">
            Аудитория
          </label>
          <select
            id="filter-room"
            value={draftRoom}
            onChange={(e) => setDraftRoom(e.target.value)}
            className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#93C5FD] focus:border-[#2563EB]"
          >
            <option value="">Все аудитории</option>
            {ROOMS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="filter-status" className="text-[12px] text-[#475569] font-medium">
            Статус
          </label>
          <select
            id="filter-status"
            value={draftStatus}
            onChange={(e) => setDraftStatus(e.target.value)}
            className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#93C5FD] focus:border-[#2563EB]"
          >
            <option value="">Любой статус</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="filter-search" className="text-[12px] text-[#475569] font-medium">
            Инв. номер или имя ПК
          </label>
          <input
            id="filter-search"
            type="text"
            value={draftSearch}
            onChange={(e) => setDraftSearch(e.target.value)}
            placeholder="Например: PC-304 или 0102"
            className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#93C5FD] focus:border-[#2563EB]"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onReset}
            className="px-3 py-1.5 rounded border border-[#CBD5E1] bg-white text-[#1E293B] text-[13px] hover:bg-[#F8FAFC]"
          >
            Сбросить
          </button>
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded border border-[#2563EB] bg-[#2563EB] text-white text-[13px] font-medium hover:bg-[#1D4ED8]"
          >
            Применить
          </button>
        </div>
      </div>

      <div className="mt-2.5 pt-2 border-t border-[#E2E8F0] flex flex-wrap justify-between gap-2 text-[12px] text-[#475569]">
        <span>
          Показано: <strong>{shownCount}</strong> из <strong>{totalCount}</strong>
        </span>
        <span>Нажмите на строку таблицы, чтобы открыть карточку ПК</span>
      </div>
    </form>
  );
}
