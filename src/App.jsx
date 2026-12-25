import React, { useState, useEffect, useMemo } from 'react';
import { initialComputers, ROOMS, STATUSES } from './data/computers.js';
import Sidebar from './components/Sidebar.jsx';
import Toolbar from './components/Toolbar.jsx';
import FilterPanel from './components/FilterPanel.jsx';
import ComputerTable from './components/ComputerTable.jsx';
import DetailDrawer from './components/DetailDrawer.jsx';
import ComputerModal from './components/ComputerModal.jsx';

const STORAGE_KEY = 'uchet_pk_computers_v1';
const SETTINGS_KEY = 'uchet_pk_settings_v1';

function loadComputers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return initialComputers;
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return {
    orgName: 'Отдел технического обеспечения учебного процесса',
    adminName: 'Соколов А. В.',
    showBrokenFirst: false,
  };
}

export default function App() {
  const [computers, setComputers] = useState(loadComputers);
  const [settings, setSettings] = useState(loadSettings);

  const [activeSection, setActiveSection] = useState('computers');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [roomFilter, setRoomFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchFilter, setSearchFilter] = useState('');

  const [selectedId, setSelectedId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [returnToDrawer, setReturnToDrawer] = useState(false);

  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(computers));
    } catch {
      // ignore storage errors
    }
  }, [computers]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
  }, [settings]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => setToast(null), 4000);
  };

  const selectedPc = useMemo(
    () => computers.find((c) => c.id === selectedId) || null,
    [computers, selectedId]
  );

  const filteredComputers = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    let list = computers.filter((pc) => {
      if (roomFilter && pc.room !== roomFilter) return false;
      if (statusFilter && pc.status !== statusFilter) return false;
      if (q) {
        const hay = `${pc.invNumber} ${pc.name} ${pc.room} ${pc.cpu}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (settings.showBrokenFirst) {
      const order = {
        'Требует ремонта': 0,
        'На обслуживании': 1,
        'Исправен': 2,
        'Списан': 3,
      };
      list = [...list].sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9));
    }
    return list;
  }, [computers, roomFilter, statusFilter, searchFilter, settings.showBrokenFirst]);

  const stats = useMemo(() => {
    return {
      total: computers.length,
      ok: computers.filter((c) => c.status === 'Исправен').length,
      service: computers.filter((c) => c.status === 'На обслуживании').length,
      broken: computers.filter((c) => c.status === 'Требует ремонта').length,
      writtenOff: computers.filter((c) => c.status === 'Списан').length,
    };
  }, [computers]);

  const journalEntries = useMemo(() => {
    const list = [];
    computers.forEach((pc) => {
      (pc.history || []).forEach((h, idx) => {
        list.push({
          key: `${pc.id}-${idx}-${h.date}`,
          date: h.date,
          pcName: pc.name,
          invNumber: pc.invNumber,
          room: pc.room,
          type: h.type,
          comment: h.comment,
          author: h.author,
        });
      });
    });
    const toNum = (d) => {
      const [dd, mm, yyyy] = (d || '01.01.2000').split('.');
      return Number(`${yyyy}${mm}${dd}`);
    };
    return list.sort((a, b) => toNum(b.date) - toNum(a.date));
  }, [computers]);

  const handleOpenDetails = (id) => {
    setSelectedId(id);
    setDrawerOpen(true);
  };

  const handleOpenAddModal = () => {
    setModalMode('add');
    setReturnToDrawer(false);
    setModalOpen(true);
  };

  const handleOpenEditModal = (id, fromDrawer = false) => {
    setSelectedId(id);
    setModalMode('edit');
    setReturnToDrawer(fromDrawer);
    setModalOpen(true);
  };

  const handleOpenServiceModal = (id) => {
    setSelectedId(id);
    setModalMode('service');
    setReturnToDrawer(true);
    setModalOpen(true);
  };

  const handleSaveModal = (mode, data) => {
    const parseSpecs = (str, fallback) => {
      const parts = str.split('/').map((s) => s.trim());
      return {
        cpu: parts[0] || fallback?.cpu || str,
        ram: parts[1] || fallback?.ram || '16 ГБ DDR4',
        ssd: parts[2] || fallback?.ssd || '512 ГБ NVMe',
      };
    };

    if (mode === 'add') {
      const nextId = computers.reduce((max, c) => Math.max(max, c.id), 0) + 1;
      const parsed = parseSpecs(data.specs);
      const newPc = {
        id: nextId,
        invNumber: data.invNumber,
        name: data.name,
        room: data.room,
        cpu: parsed.cpu,
        ram: parsed.ram,
        ssd: parsed.ssd,
        os: data.os || 'Windows 11 Pro',
        ip: data.ip || '—',
        status: data.status,
        lastService: data.date,
        history: [
          {
            date: data.date,
            type: data.workType,
            comment: data.comment,
            author: data.author,
          },
        ],
      };
      setComputers((prev) => [newPc, ...prev]);
      setSelectedId(newPc.id);
      setModalOpen(false);
      if (data.status === 'Требует ремонта') {
        showToast(
          `ПК ${newPc.name} добавлен. Имитация SMTP: отправлено Email-уведомление о неисправности.`,
          'warn'
        );
      } else {
        showToast(`Компьютер ${newPc.name} успешно добавлен.`);
      }
      return;
    }

    const prevPc = computers.find((c) => c.id === selectedId);
    if (!prevPc) return;

    const statusBecameBroken =
      prevPc.status !== 'Требует ремонта' && data.status === 'Требует ремонта';

    setComputers((prev) =>
      prev.map((pc) => {
        if (pc.id !== selectedId) return pc;

        if (mode === 'edit') {
          const parsed = parseSpecs(data.specs, pc);
          const nextHistory = data.comment
            ? [
                {
                  date: data.date,
                  type: data.workType,
                  comment: data.comment,
                  author: data.author,
                },
                ...(pc.history || []),
              ]
            : pc.history;
          return {
            ...pc,
            invNumber: data.invNumber,
            name: data.name,
            room: data.room,
            status: data.status,
            cpu: parsed.cpu,
            ram: parsed.ram,
            ssd: parsed.ssd,
            os: data.os,
            ip: data.ip,
            lastService: data.comment ? data.date : pc.lastService,
            history: nextHistory,
          };
        }

        return {
          ...pc,
          status: data.status,
          lastService: data.date,
          history: [
            {
              date: data.date,
              type: data.workType,
              comment: data.comment,
              author: data.author,
            },
            ...(pc.history || []),
          ],
        };
      })
    );

    setModalOpen(false);
    if (returnToDrawer) {
      setDrawerOpen(true);
    }

    if (statusBecameBroken) {
      showToast(
        `Статус ${prevPc.name} изменен на «Требует ремонта». Имитация SMTP: отправлено Email-уведомление.`,
        'warn'
      );
    } else if (mode === 'service') {
      showToast(`Запись обслуживания добавлена для ${prevPc.name}.`);
    } else {
      showToast(`Данные компьютера ${prevPc.name} обновлены.`);
    }
  };

  const handleResetDemo = () => {
    setComputers(initialComputers);
    setSelectedId(null);
    setDrawerOpen(false);
    setRoomFilter('');
    setStatusFilter('');
    setSearchFilter('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('Демо-данные восстановлены (12 компьютеров).');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row max-w-[1440px] mx-auto bg-[#F2F4F7] md:border-x border-[#CBD5E1]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        adminName={settings.adminName}
      />

      <main className="flex-1 p-5 min-w-0">
        {activeSection === 'computers' && (
          <section>
            <div className="mb-4">
              <h1 className="text-[20px] font-bold text-[#0F172A]">Все компьютеры</h1>
              <p className="text-[12px] text-[#64748B]">
                Учет техники в учебных аудиториях и лабораториях (замена Excel-таблицы)
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              <div className="bg-white border border-[#CBD5E1] rounded px-3.5 py-2.5">
                <div className="text-[11px] text-[#64748B] mb-1">Всего компьютеров</div>
                <div className="text-[20px] font-bold text-[#0F172A]">{stats.total}</div>
              </div>
              <div className="bg-white border border-[#CBD5E1] rounded px-3.5 py-2.5">
                <div className="text-[11px] text-[#64748B] mb-1">Исправны</div>
                <div className="text-[20px] font-bold text-[#166534]">{stats.ok}</div>
              </div>
              <div className="bg-white border border-[#CBD5E1] rounded px-3.5 py-2.5">
                <div className="text-[11px] text-[#64748B] mb-1">На обслуживании</div>
                <div className="text-[20px] font-bold text-[#92400E]">{stats.service}</div>
              </div>
              <div className="bg-white border border-[#CBD5E1] rounded px-3.5 py-2.5">
                <div className="text-[11px] text-[#64748B] mb-1">Требуют ремонта</div>
                <div className="text-[20px] font-bold text-[#991B1B]">{stats.broken}</div>
              </div>
            </div>

            <Toolbar
              searchValue={searchFilter}
              onSearchChange={setSearchFilter}
              filtersOpen={filtersOpen}
              onToggleFilters={() => setFiltersOpen((prev) => !prev)}
              onAddPc={handleOpenAddModal}
            />

            {filtersOpen && (
              <FilterPanel
                roomFilter={roomFilter}
                statusFilter={statusFilter}
                searchFilter={searchFilter}
                shownCount={filteredComputers.length}
                totalCount={computers.length}
                onApply={({ room, status, search }) => {
                  setRoomFilter(room);
                  setStatusFilter(status);
                  setSearchFilter(search);
                }}
                onReset={() => {
                  setRoomFilter('');
                  setStatusFilter('');
                  setSearchFilter('');
                }}
              />
            )}

            <ComputerTable
              computers={filteredComputers}
              selectedId={drawerOpen ? selectedId : null}
              onSelectRow={handleOpenDetails}
              onOpenDetails={handleOpenDetails}
              onEditPc={(id) => handleOpenEditModal(id, false)}
            />
          </section>
        )}

        {activeSection === 'rooms' && (
          <section>
            <div className="mb-4">
              <h1 className="text-[20px] font-bold text-[#0F172A]">Аудитории</h1>
              <p className="text-[12px] text-[#64748B]">
                Распределение компьютеров по учебным помещениям
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ROOMS.map((room) => {
                const roomPcs = computers.filter((c) => c.room === room);
                return (
                  <div key={room} className="bg-white border border-[#CBD5E1] rounded p-4">
                    <h2 className="text-[15px] font-bold text-[#0F172A] mb-2">{room}</h2>
                    <div className="text-[12px] text-[#475569] space-y-1">
                      <div>
                        Всего ПК: <strong>{roomPcs.length}</strong>
                      </div>
                      <div>
                        Исправны: {roomPcs.filter((c) => c.status === 'Исправен').length}
                      </div>
                      <div>
                        На обслуживании:{' '}
                        {roomPcs.filter((c) => c.status === 'На обслуживании').length}
                      </div>
                      <div>
                        Требуют ремонта:{' '}
                        {roomPcs.filter((c) => c.status === 'Требует ремонта').length}
                      </div>
                      <div>
                        Списаны: {roomPcs.filter((c) => c.status === 'Списан').length}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setRoomFilter(room);
                        setStatusFilter('');
                        setFiltersOpen(true);
                        setActiveSection('computers');
                      }}
                      className="mt-3 px-3 py-1 rounded border border-[#CBD5E1] bg-white text-[12px] text-[#1E293B] hover:bg-[#F8FAFC]"
                    >
                      Показать ПК
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeSection === 'journal' && (
          <section>
            <div className="mb-4">
              <h1 className="text-[20px] font-bold text-[#0F172A]">Журнал обслуживания</h1>
              <p className="text-[12px] text-[#64748B]">
                Все записи о профилактике, ремонте и списании по всем ПК
              </p>
            </div>
            <div className="bg-white border border-[#CBD5E1] rounded overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-[#CBD5E1] text-[12px] text-[#475569]">
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Дата</th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">ПК / Инв. №</th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Аудитория</th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Тип работ</th>
                      <th className="py-2.5 px-3 font-semibold">Комментарий</th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Исполнитель</th>
                    </tr>
                  </thead>
                  <tbody>
                    {journalEntries.map((e) => (
                      <tr key={e.key} className="border-b border-[#E2E8F0] last:border-b-0">
                        <td className="py-2.5 px-3 whitespace-nowrap text-[#334155]">{e.date}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="font-semibold text-[#0F172A]">{e.pcName}</div>
                          <div className="text-[11px] font-mono text-[#64748B]">{e.invNumber}</div>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap text-[#334155]">{e.room}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap text-[#1E293B]">{e.type}</td>
                        <td className="py-2.5 px-3 text-[12px] text-[#334155]">{e.comment}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap text-[#334155]">{e.author}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'reports' && (
          <section>
            <div className="mb-4">
              <h1 className="text-[20px] font-bold text-[#0F172A]">Отчеты</h1>
              <p className="text-[12px] text-[#64748B]">
                Сводка по статусам оборудования и заполненности аудиторий
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-white border border-[#CBD5E1] rounded p-4">
                <h2 className="text-[14px] font-bold text-[#0F172A] mb-3">
                  Распределение по статусам
                </h2>
                <div className="space-y-3">
                  {[
                    ['Исправен', '#16A34A'],
                    ['На обслуживании', '#D97706'],
                    ['Требует ремонта', '#DC2626'],
                    ['Списан', '#64748B'],
                  ].map(([label, color]) => {
                    const count = computers.filter((c) => c.status === label).length;
                    const pct = computers.length ? Math.round((count / computers.length) * 100) : 0;
                    return (
                      <div key={label}>
                        <div className="flex justify-between text-[12px] text-[#334155] mb-1">
                          <span>{label}</span>
                          <span>
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 bg-[#E2E8F0] rounded overflow-hidden">
                          <div
                            className="h-full"
                            style={{ width: `${pct}%`, backgroundColor: color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white border border-[#CBD5E1] rounded p-4">
                <h2 className="text-[14px] font-bold text-[#0F172A] mb-3">
                  Количество ПК по аудиториям
                </h2>
                <div className="space-y-3">
                  {ROOMS.map((room) => {
                    const count = computers.filter((c) => c.room === room).length;
                    const pct = computers.length ? Math.round((count / computers.length) * 100) : 0;
                    return (
                      <div key={room}>
                        <div className="flex justify-between text-[12px] text-[#334155] mb-1">
                          <span>{room}</span>
                          <span>
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 bg-[#E2E8F0] rounded overflow-hidden">
                          <div
                            className="h-full bg-[#2563EB]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'settings' && (
          <section>
            <div className="mb-4">
              <h1 className="text-[20px] font-bold text-[#0F172A]">Настройки</h1>
              <p className="text-[12px] text-[#64748B]">
                Параметры учебного приложения «УчетПК» (сохраняются в localStorage)
              </p>
            </div>
            <div className="bg-white border border-[#CBD5E1] rounded p-4 max-w-[540px] space-y-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="s-org" className="text-[12px] text-[#475569] font-medium">
                  Название подразделения
                </label>
                <input
                  id="s-org"
                  type="text"
                  value={settings.orgName}
                  onChange={(e) => setSettings((s) => ({ ...s, orgName: e.target.value }))}
                  className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="s-admin" className="text-[12px] text-[#475569] font-medium">
                  Ответственный по умолчанию
                </label>
                <input
                  id="s-admin"
                  type="text"
                  value={settings.adminName}
                  onChange={(e) => setSettings((s) => ({ ...s, adminName: e.target.value }))}
                  className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px]"
                />
              </div>
              <label className="flex items-center gap-2 text-[13px] text-[#334155]">
                <input
                  type="checkbox"
                  checked={settings.showBrokenFirst}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, showBrokenFirst: e.target.checked }))
                  }
                />
                <span>Показывать ПК со статусом «Требует ремонта» в начале таблицы</span>
              </label>
              <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => showToast('Настройки сохранены.')}
                  className="px-3.5 py-1.5 rounded border border-[#2563EB] bg-[#2563EB] text-white text-[13px] font-medium hover:bg-[#1D4ED8]"
                >
                  Сохранить настройки
                </button>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="px-3.5 py-1.5 rounded border border-[#CBD5E1] bg-white text-[#1E293B] text-[13px] hover:bg-[#F8FAFC]"
                >
                  Сбросить демо-данные
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      <DetailDrawer
        pc={drawerOpen ? selectedPc : null}
        onClose={() => setDrawerOpen(false)}
        onEdit={() => {
          if (selectedPc) handleOpenEditModal(selectedPc.id, true);
        }}
        onAddService={() => {
          if (selectedPc) handleOpenServiceModal(selectedPc.id);
        }}
      />

      <ComputerModal
        isOpen={modalOpen}
        initialMode={modalMode}
        pc={selectedPc}
        defaultAdmin={settings.adminName}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveModal}
      />

      {toast && (
        <div
          role="status"
          className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded border text-[12px] max-w-[90vw] ${
            toast.type === 'warn'
              ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
              : 'bg-[#166534] border-[#14532D] text-white'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
