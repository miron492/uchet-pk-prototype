import React from 'react';
import { getStatusBadgeClasses } from '../data/computers.js';

export default function DetailDrawer({ pc, onClose, onEdit, onAddService }) {
  if (!pc) return null;

  const specRows = [
    ['Инв. номер', pc.invNumber],
    ['Аудитория', pc.room],
    ['Процессор (CPU)', pc.cpu],
    ['Оперативная память', pc.ram],
    ['Накопитель (SSD)', pc.ssd],
    ['Операционная система', pc.os || '—'],
    ['IP-адрес', pc.ip || '—'],
    ['Последнее обслуживание', pc.lastService],
  ];

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div
        className="fixed inset-0 bg-[#0F172A]/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        aria-label="Детали компьютера"
        className="relative z-50 w-full max-w-[460px] h-full bg-white border-l border-[#CBD5E1] flex flex-col"
      >
        <div className="p-4 border-b border-[#CBD5E1] bg-[#F8FAFC] flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[18px] font-bold text-[#0F172A]">{pc.name}</h2>
              <span
                className={`inline-block px-2 py-0.5 rounded border text-[11px] font-semibold ${getStatusBadgeClasses(
                  pc.status
                )}`}
              >
                {pc.status}
              </span>
            </div>
            <div className="text-[12px] text-[#64748B] mt-0.5">
              {pc.invNumber} • {pc.room}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            title="Закрыть"
            aria-label="Закрыть"
            className="w-7 h-7 rounded border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F1F5F9] text-[18px] leading-none flex items-center justify-center"
          >
            ×
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1 space-y-5">
          <section>
            <h3 className="text-[13px] font-bold text-[#0F172A] pb-1 border-b border-[#E2E8F0] mb-2">
              Характеристики оборудования
            </h3>
            <dl className="border border-[#CBD5E1] rounded overflow-hidden text-[12px]">
              {specRows.map(([label, value], idx) => (
                <div
                  key={label}
                  className={`grid grid-cols-[155px_1fr] ${
                    idx < specRows.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                  }`}
                >
                  <dt className="px-2.5 py-2 bg-[#F8FAFC] text-[#475569] font-medium border-r border-[#E2E8F0]">
                    {label}
                  </dt>
                  <dd className="px-2.5 py-2 text-[#0F172A] break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h3 className="text-[13px] font-bold text-[#0F172A] pb-1 border-b border-[#E2E8F0] mb-2">
              История обслуживания и проблем
            </h3>
            {pc.history && pc.history.length > 0 ? (
              <div className="space-y-2">
                {pc.history.map((item, idx) => (
                  <div
                    key={`${item.date}-${idx}`}
                    className="border border-[#CBD5E1] rounded p-2.5 bg-white"
                  >
                    <div className="flex justify-between items-center gap-2 mb-1">
                      <span className="text-[12px] font-semibold text-[#0F172A]">
                        {item.type}
                      </span>
                      <span className="text-[11px] text-[#64748B] whitespace-nowrap">
                        {item.date}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#334155] mb-1">{item.comment}</p>
                    <div className="text-[11px] text-[#64748B]">
                      Исполнитель: {item.author}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[12px] text-[#64748B]">Записей об обслуживании пока нет.</p>
            )}
          </section>
        </div>

        <div className="px-4 py-3 border-t border-[#CBD5E1] bg-[#F8FAFC] flex justify-end gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="px-3 py-1.5 rounded border border-[#CBD5E1] bg-white text-[13px] text-[#1E293B] hover:bg-[#F8FAFC]"
          >
            Редактировать
          </button>
          <button
            type="button"
            onClick={onAddService}
            className="px-3.5 py-1.5 rounded border border-[#2563EB] bg-[#2563EB] text-white text-[13px] font-medium hover:bg-[#1D4ED8]"
          >
            + Добавить обслуживание
          </button>
        </div>
      </aside>
    </div>
  );
}
