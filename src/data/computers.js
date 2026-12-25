export const ROOMS = ['Ауд. 304', 'Ауд. 305', 'Лекционная 101'];

export const STATUSES = [
  'Исправен',
  'Требует ремонта',
  'На обслуживании',
  'Списан',
];

export const WORK_TYPES = [
  'Плановая профилактика',
  'Ремонт / диагностика',
  'Замена комплектующих',
  'Установка и обновление ПО',
  'Первичная постановка на учет',
  'Списание оборудования',
];

export const initialComputers = [
  {
    id: 1,
    invNumber: 'ИНВ-2023-0101',
    name: 'PC-304-01',
    room: 'Ауд. 304',
    cpu: 'Intel Core i5-12400',
    ram: '16 ГБ DDR4',
    ssd: '512 ГБ NVMe',
    os: 'Windows 11 Pro',
    ip: '192.168.34.11',
    status: 'Исправен',
    lastService: '12.11.2026',
    history: [
      {
        date: '12.11.2026',
        type: 'Плановая профилактика',
        comment: 'Чистка от пыли, проверка температур и обновление Windows.',
        author: 'Соколов А. В.',
      },
      {
        date: '29.08.2026',
        type: 'Установка и обновление ПО',
        comment: 'Установлены VS Code, Python 3.12 и Git перед началом семестра.',
        author: 'Петрова М. И.',
      },
    ],
  },
  {
    id: 2,
    invNumber: 'ИНВ-2023-0102',
    name: 'PC-304-02',
    room: 'Ауд. 304',
    cpu: 'Intel Core i5-12400',
    ram: '16 ГБ DDR4',
    ssd: '512 ГБ NVMe',
    os: 'Windows 11 Pro',
    ip: '192.168.34.12',
    status: 'Требует ремонта',
    lastService: '03.12.2026',
    history: [
      {
        date: '03.12.2026',
        type: 'Ремонт / диагностика',
        comment: 'Не включается с первого раза, треск вентилятора блока питания. Требуется замена БП 500W.',
        author: 'Соколов А. В.',
      },
      {
        date: '02.09.2026',
        type: 'Плановая профилактика',
        comment: 'Проверка периферии и сетевого кабеля.',
        author: 'Кузнецов Д. С.',
      },
    ],
  },
  {
    id: 3,
    invNumber: 'ИНВ-2023-0103',
    name: 'PC-304-03',
    room: 'Ауд. 304',
    cpu: 'Intel Core i5-12400',
    ram: '16 ГБ DDR4',
    ssd: '512 ГБ NVMe',
    os: 'Ubuntu 24.04 LTS',
    ip: '192.168.34.13',
    status: 'Исправен',
    lastService: '18.10.2026',
    history: [
      {
        date: '18.10.2026',
        type: 'Установка и обновление ПО',
        comment: 'Обновление пакетов Linux и настройка Docker для лабораторных работ.',
        author: 'Петрова М. И.',
      },
    ],
  },
  {
    id: 4,
    invNumber: 'ИНВ-2023-0104',
    name: 'PC-304-04',
    room: 'Ауд. 304',
    cpu: 'Intel Core i5-12400',
    ram: '16 ГБ DDR4',
    ssd: '512 ГБ NVMe',
    os: 'Windows 11 Pro',
    ip: '192.168.34.14',
    status: 'На обслуживании',
    lastService: '20.12.2026',
    history: [
      {
        date: '20.12.2026',
        type: 'Замена комплектующих',
        comment: 'Замена термопасты на процессоре и проверка стабильности под нагрузкой.',
        author: 'Кузнецов Д. С.',
      },
    ],
  },
  {
    id: 5,
    invNumber: 'ИНВ-2022-0201',
    name: 'PC-305-01',
    room: 'Ауд. 305',
    cpu: 'Intel Core i3-10100',
    ram: '8 ГБ DDR4',
    ssd: '256 ГБ SATA',
    os: 'Windows 10 Pro',
    ip: '192.168.35.11',
    status: 'На обслуживании',
    lastService: '16.12.2026',
    history: [
      {
        date: '16.12.2026',
        type: 'Замена комплектующих',
        comment: 'Апгрейд оперативной памяти с 8 ГБ до 16 ГБ, тестирование MemTest86.',
        author: 'Кузнецов Д. С.',
      },
    ],
  },
  {
    id: 6,
    invNumber: 'ИНВ-2022-0202',
    name: 'PC-305-02',
    room: 'Ауд. 305',
    cpu: 'Intel Core i3-10100',
    ram: '8 ГБ DDR4',
    ssd: '256 ГБ SATA',
    os: 'Windows 10 Pro',
    ip: '192.168.35.12',
    status: 'Требует ремонта',
    lastService: '10.12.2026',
    history: [
      {
        date: '10.12.2026',
        type: 'Ремонт / диагностика',
        comment: 'Синий экран при загрузке ОС, SMART показывает износ SSD (остаток 14%). Требуется замена диска.',
        author: 'Соколов А. В.',
      },
    ],
  },
  {
    id: 7,
    invNumber: 'ИНВ-2022-0203',
    name: 'PC-305-03',
    room: 'Ауд. 305',
    cpu: 'Intel Core i3-10100',
    ram: '8 ГБ DDR4',
    ssd: '256 ГБ SATA',
    os: 'Windows 10 Pro',
    ip: '192.168.35.13',
    status: 'Исправен',
    lastService: '05.11.2026',
    history: [
      {
        date: '05.11.2026',
        type: 'Плановая профилактика',
        comment: 'Проверка диска, обновление антивируса и чистка фильтров корпуса.',
        author: 'Соколов А. В.',
      },
    ],
  },
  {
    id: 8,
    invNumber: 'ИНВ-2019-0045',
    name: 'PC-305-04',
    room: 'Ауд. 305',
    cpu: 'Intel Core i3-8100',
    ram: '8 ГБ DDR4',
    ssd: '240 ГБ SATA',
    os: 'Windows 10 Pro',
    ip: '192.168.35.14',
    status: 'Списан',
    lastService: '01.10.2026',
    history: [
      {
        date: '01.10.2026',
        type: 'Списание оборудования',
        comment: 'Выход из строя материнской платы и критический износ. Ремонт признан нецелесообразным.',
        author: 'Соколов А. В.',
      },
    ],
  },
  {
    id: 9,
    invNumber: 'ИНВ-2024-0011',
    name: 'LECT-101-01',
    room: 'Лекционная 101',
    cpu: 'AMD Ryzen 5 5600G',
    ram: '16 ГБ DDR4',
    ssd: '512 ГБ NVMe',
    os: 'Windows 11 Pro',
    ip: '192.168.10.21',
    status: 'Исправен',
    lastService: '28.11.2026',
    history: [
      {
        date: '28.11.2026',
        type: 'Плановая профилактика',
        comment: 'Проверено подключение к проектору HDMI и микрофону кафедры.',
        author: 'Соколов А. В.',
      },
    ],
  },
  {
    id: 10,
    invNumber: 'ИНВ-2024-0012',
    name: 'LECT-101-02',
    room: 'Лекционная 101',
    cpu: 'AMD Ryzen 5 5600G',
    ram: '16 ГБ DDR4',
    ssd: '512 ГБ NVMe',
    os: 'Windows 11 Pro',
    ip: '192.168.10.22',
    status: 'Исправен',
    lastService: '19.11.2026',
    history: [
      {
        date: '19.11.2026',
        type: 'Установка и обновление ПО',
        comment: 'Обновлены драйверы видеокарты и офисный пакет для презентаций.',
        author: 'Петрова М. И.',
      },
    ],
  },
  {
    id: 11,
    invNumber: 'ИНВ-2021-0098',
    name: 'LECT-101-03',
    room: 'Лекционная 101',
    cpu: 'Intel Core i5-10400',
    ram: '8 ГБ DDR4',
    ssd: '256 ГБ NVMe',
    os: 'Windows 10 Pro',
    ip: '192.168.10.23',
    status: 'Требует ремонта',
    lastService: '14.12.2026',
    history: [
      {
        date: '14.12.2026',
        type: 'Ремонт / диагностика',
        comment: 'Поврежден разъем HDMI на видеовыходе, нестабильно передается картинка на проектор.',
        author: 'Кузнецов Д. С.',
      },
    ],
  },
  {
    id: 12,
    invNumber: 'ИНВ-2018-0019',
    name: 'PC-304-05',
    room: 'Ауд. 304',
    cpu: 'Intel Pentium G5400',
    ram: '4 ГБ DDR4',
    ssd: '120 ГБ SATA',
    os: 'Windows 10 Pro',
    ip: '192.168.34.15',
    status: 'Списан',
    lastService: '15.09.2026',
    history: [
      {
        date: '15.09.2026',
        type: 'Списание оборудования',
        comment: 'Морально устаревшая конфигурация, ПК выведен из учебного процесса.',
        author: 'Соколов А. В.',
      },
    ],
  },
];

export function getStatusBadgeClasses(status) {
  if (status === 'Исправен') {
    return 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]';
  }
  if (status === 'На обслуживании') {
    return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
  }
  if (status === 'Требует ремонта') {
    return 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]';
  }
  return 'bg-[#F1F5F9] text-[#334155] border-[#CBD5E1]';
}
