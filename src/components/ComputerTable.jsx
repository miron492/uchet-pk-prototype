import React from 'react';
import { getStatusBadgeClasses } from '../data/computers.js';

export default function ComputerTable({
  computers,
  selectedId,
  onSelectRow,
  onOpenDetails,
  onEditPc,
}) {
  return (
    <div className="bg-white border border-[#CBD5E1] rounded overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#CBD5E1] text-[12px] text-[#475569]">
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Инв. №</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Имя ПК</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Аудитория</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                Конфигурация (CPU / RAM / SSD)
              </th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Статус</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                Последнее обслуживание
              </th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Действия</th>
            </tr>
          </thead>
          <tbody>
            {computers.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 px-4 text-center text-[#64748B]">
                  По заданным условиям компьютеры не найдены. Попробуйте сбросить фильтры.
                </td>
              </tr>
            ) : (
              computers.map((pc) => {
                const isSelected = selectedId === pc.id;
                return (
                  <tr
                    key={pc.id}
                    onClick={() => onSelectRow(pc.id)}
                    className={`border-b border-[#E2E8F0] last:border-b-0 cursor-pointer ${
                      isSelected ? 'bg-[#EFF6FF]' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <td className="py-2.5 px-3 font-mono text-[12px] text-[#334155] whitespace-nowrap">
                      {pc.invNumber}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-[#0F172A] whitespace-nowrap">
                      {pc.name}
                    </td>
                    <td className="py-2.5 px-3 text-[#334155] whitespace-nowrap">{pc.room}</td>
                    <td className="py-2.5 px-3 text-[12px] text-[#334155]">
                      {pc.cpu} / {pc.ram} / {pc.ssd}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded border text-[11px] font-semibold ${getStatusBadgeClasses(
                          pc.status
                        )}`}
                      >
                        {pc.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#334155] whitespace-nowrap">
                      {pc.lastService}
                    </td>
                    <td
                      className="py-2.5 px-3 whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenDetails(pc.id)}
                          className="px-2 py-1 rounded border border-[#CBD5E1] bg-white text-[12px] text-[#1E293B] hover:bg-[#F8FAFC]"
                        >
                          Детали
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditPc(pc.id)}
                          className="px-2 py-1 rounded border border-[#CBD5E1] bg-white text-[12px] text-[#1E293B] hover:bg-[#F8FAFC]"
                        >
                          Изм.
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
