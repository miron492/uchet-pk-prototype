import React, { useState, useEffect } from 'react';
import { ROOMS, STATUSES, WORK_TYPES } from '../data/computers.js';

const DATE_REGEX = /^\d{2}\.\d{2}\.\d{4}$/;

function isValidRuDate(str) {
  if (!DATE_REGEX.test(str)) return false;
  const [dd, mm, yyyy] = str.split('.').map(Number);
  if (mm < 1 || mm > 12 || dd < 1 || dd > 31 || yyyy < 2000 || yyyy > 2100) {
    return false;
  }
  const dt = new Date(yyyy, mm - 1, dd);
  return (
    dt.getFullYear() === yyyy &&
    dt.getMonth() === mm - 1 &&
    dt.getDate() === dd
  );
}

function getTodayRu() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export default function ComputerModal({
  isOpen,
  initialMode,
  pc,
  defaultAdmin,
  onClose,
  onSave,
}) {
  const [mode, setMode] = useState(initialMode || 'add');
  const [invNumber, setInvNumber] = useState('');
  const [room, setRoom] = useState(ROOMS[0]);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('Исправен');
  const [specs, setSpecs] = useState('');
  const [os, setOs] = useState('Windows 11 Pro');
  const [ip, setIp] = useState('');
  const [date, setDate] = useState(getTodayRu());
  const [workType, setWorkType] = useState(WORK_TYPES[1]);
  const [comment, setComment] = useState('');
  const [author, setAuthor] = useState(defaultAdmin || 'Соколов А. В.');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const nextMode = initialMode || 'add';
    setMode(nextMode);
    setError('');

    if (nextMode === 'add') {
      setInvNumber('');
      setRoom(ROOMS[0]);
      setName('');
      setStatus('Исправен');
      setSpecs('');
      setOs('Windows 11 Pro');
      setIp('');
      setDate(getTodayRu());
      setWorkType('Первичная постановка на учет');
      setComment('');
      setAuthor(defaultAdmin || 'Соколов А. В.');
    } else if (pc) {
      setInvNumber(pc.invNumber);
      setRoom(pc.room);
      setName(pc.name);
      setStatus(pc.status);
      setSpecs(`${pc.cpu} / ${pc.ram} / ${pc.ssd}`);
      setOs(pc.os || '');
      setIp(pc.ip || '');
      setDate(getTodayRu());
      setWorkType(nextMode === 'service' ? 'Ремонт / диагностика' : 'Плановая профилактика');
      setComment('');
      setAuthor(defaultAdmin || 'Соколов А. В.');
    }
  }, [isOpen, initialMode, pc, defaultAdmin]);

  if (!isOpen) return null;

  const handleModeChange = (nextMode) => {
    if ((nextMode === 'edit' || nextMode === 'service') && !pc) return;
    setMode(nextMode);
    setError('');
    if (nextMode === 'add') {
      setInvNumber('');
      setName('');
      setSpecs('');
      setStatus('Исправен');
      setWorkType('Первичная постановка на учет');
      setComment('');
    } else if (pc) {
      setInvNumber(pc.invNumber);
      setRoom(pc.room);
      setName(pc.name);
      setStatus(pc.status);
      setSpecs(`${pc.cpu} / ${pc.ram} / ${pc.ssd}`);
      setOs(pc.os || '');
      setIp(pc.ip || '');
      setWorkType(nextMode === 'service' ? 'Ремонт / диагностика' : 'Плановая профилактика');
      setComment('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedDate = date.trim();
    const trimmedComment = comment.trim();
    const trimmedAuthor = author.trim() || defaultAdmin || 'Соколов А. В.';

    if (!isValidRuDate(trimmedDate)) {
      setError('Укажите корректную дату обслуживания в формате ДД.ММ.ГГГГ (например, 25.12.2026).');
      return;
    }

    if (mode === 'add') {
      if (!invNumber.trim() || !name.trim() || !specs.trim() || !trimmedComment) {
        setError('Заполните обязательные поля: инвентарный номер, имя ПК, конфигурацию и описание.');
        return;
      }
    } else if (mode === 'edit') {
      if (!invNumber.trim() || !name.trim() || !specs.trim()) {
        setError('Заполните обязательные поля: инвентарный номер, имя ПК и конфигурацию.');
        return;
      }
    } else if (mode === 'service') {
      if (!trimmedComment) {
        setError('Опишите проблему или выполненные работы.');
        return;
      }
    }

    onSave(mode, {
      invNumber: invNumber.trim(),
      room,
      name: name.trim(),
      status,
      specs: specs.trim(),
      os: os.trim(),
      ip: ip.trim(),
      date: trimmedDate,
      workType,
      comment: trimmedComment,
      author: trimmedAuthor,
    });
  };

  const titleText =
    mode === 'add'
      ? 'Добавление нового ПК'
      : mode === 'edit'
      ? `Редактирование ПК: ${pc?.name || ''}`
      : `Добавить обслуживание: ${pc?.name || ''}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#0F172A]/45"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative z-10 w-full max-w-[580px] max-h-[90vh] bg-white border border-[#CBD5E1] rounded flex flex-col overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-[#CBD5E1] bg-[#F8FAFC] flex items-center justify-between gap-2">
          <h2 id="modal-title" className="text-[16px] font-bold text-[#0F172A]">
            {titleText}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            title="Закрыть"
            className="w-7 h-7 rounded border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F1F5F9] text-[18px] leading-none flex items-center justify-center"
          >
            ×
          </button>
        </div>

        <div className="px-4 py-2 border-b border-[#E2E8F0] flex flex-wrap gap-1.5 bg-white">
          {[
            { id: 'add', label: 'Новый ПК', disabled: false },
            { id: 'edit', label: 'Редактировать ПК', disabled: !pc },
            { id: 'service', label: 'Запись обслуживания', disabled: !pc },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              disabled={tab.disabled}
              onClick={() => handleModeChange(tab.id)}
              className={`px-2.5 py-1 rounded text-[12px] border ${
                mode === tab.id
                  ? 'bg-[#2563EB] border-[#2563EB] text-white font-medium'
                  : tab.disabled
                  ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                  : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-4 overflow-y-auto space-y-3">
            {error && (
              <div
                role="alert"
                className="bg-[#FEE2E2] border border-[#FECACA] text-[#991B1B] rounded px-3 py-2 text-[12px]"
              >
                {error}
              </div>
            )}

            {mode !== 'service' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="m-inv" className="text-[12px] text-[#475569] font-medium">
                    Инвентарный номер *
                  </label>
                  <input
                    id="m-inv"
                    type="text"
                    value={invNumber}
                    onChange={(e) => setInvNumber(e.target.value)}
                    placeholder="ИНВ-2026-0301"
                    className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="m-room" className="text-[12px] text-[#475569] font-medium">
                    Аудитория *
                  </label>
                  <select
                    id="m-room"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] bg-white"
                  >
                    {ROOMS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="m-name" className="text-[12px] text-[#475569] font-medium">
                  Имя ПК *
                </label>
                <input
                  id="m-name"
                  type="text"
                  disabled={mode === 'service'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="PC-304-06"
                  className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] disabled:bg-[#F8FAFC] disabled:text-[#64748B]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="m-status" className="text-[12px] text-[#475569] font-medium">
                  Статус *
                </label>
                <select
                  id="m-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] bg-white"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {mode !== 'service' && (
              <>
                <div className="flex flex-col gap-1">
                  <label htmlFor="m-specs" className="text-[12px] text-[#475569] font-medium">
                    Конфигурация (CPU / RAM / SSD) *
                  </label>
                  <input
                    id="m-specs"
                    type="text"
                    value={specs}
                    onChange={(e) => setSpecs(e.target.value)}
                    placeholder="Intel Core i5-12400 / 16 ГБ DDR4 / 512 ГБ NVMe"
                    className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="m-os" className="text-[12px] text-[#475569] font-medium">
                      Операционная система
                    </label>
                    <input
                      id="m-os"
                      type="text"
                      value={os}
                      onChange={(e) => setOs(e.target.value)}
                      placeholder="Windows 11 Pro"
                      className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px]"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="m-ip" className="text-[12px] text-[#475569] font-medium">
                      IP-адрес
                    </label>
                    <input
                      id="m-ip"
                      type="text"
                      value={ip}
                      onChange={(e) => setIp(e.target.value)}
                      placeholder="192.168.34.16"
                      className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px]"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="m-date" className="text-[12px] text-[#475569] font-medium">
                  Дата обслуживания (ДД.ММ.ГГГГ) *
                </label>
                <input
                  id="m-date"
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="25.12.2026"
                  className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="m-type" className="text-[12px] text-[#475569] font-medium">
                  Тип работ
                </label>
                <select
                  id="m-type"
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value)}
                  className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] bg-white"
                >
                  {WORK_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="m-comment" className="text-[12px] text-[#475569] font-medium">
                Описание проблемы / выполненных работ {mode !== 'edit' ? '*' : ''}
              </label>
              <textarea
                id="m-comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Опишите неисправность или проведенные работы..."
                className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] resize-y"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="m-author" className="text-[12px] text-[#475569] font-medium">
                Исполнитель
              </label>
              <input
                id="m-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="border border-[#CBD5E1] rounded px-2.5 py-1.5 text-[13px] sm:w-1/2"
              />
            </div>
          </div>

          <div className="px-4 py-3 border-t border-[#CBD5E1] bg-[#F8FAFC] flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded border border-[#CBD5E1] bg-white text-[13px] text-[#1E293B] hover:bg-[#F8FAFC]"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded border border-[#2563EB] bg-[#2563EB] text-white text-[13px] font-medium hover:bg-[#1D4ED8]"
            >
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
