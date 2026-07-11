export interface CalendarItem {
  label: string
  date: string
}
export interface CalendarCategory {
  label: string
  color: string
  headerBg: string
  items: CalendarItem[]
}
export interface MonthCalendar {
  month: string
  categories: CalendarCategory[]
}

export const calendar: MonthCalendar[] = [
  {
    month: 'July 2026',
    categories: [
      {
        label: 'GST',
        color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        headerBg: 'bg-emerald-600',
        items: [
          { label: 'GSTR-7 — TDS Deductors (Jun 2026)', date: '10 Jul' },
          { label: 'GSTR-8 — TCS Collectors (Jun 2026)', date: '10 Jul' },
          { label: 'GSTR-1 — Monthly Taxpayers (Jun 2026)', date: '11 Jul' },
          { label: 'GSTR-6 — Input Service Distributor', date: '13 Jul' },
          { label: 'GSTR-3B — Monthly Taxpayers (Jun 2026)', date: '20 Jul' },
          { label: 'GSTR-5 / 5A — Non-Resident & OIDAR', date: '20 Jul' },
          { label: 'GSTR-3B — QRMP Scheme (State-wise)', date: '22-24 Jul' },
        ],
      },
      {
        label: 'TDS / TCS',
        color: 'bg-amber-50 text-amber-700 border-amber-200',
        headerBg: 'bg-amber-600',
        items: [
          { label: 'TDS/TCS Deposit — June 2026 Deductions', date: '7 Jul' },
          { label: 'Form 15G/15H — Q1 FY 2026-27 Submission', date: '15 Jul' },
          { label: 'Form 24G — Govt DDOs (Jun 2026)', date: '15 Jul' },
          { label: 'TCS Return — Q1 FY 2026-27 (Form 27EQ)', date: '15 Jul' },
          { label: 'TDS Return — Q1 FY 2026-27 (Form 24Q/26Q)', date: '31 Jul' },
        ],
      },
      {
        label: 'Income Tax',
        color: 'bg-blue-50 text-blue-700 border-blue-200',
        headerBg: 'bg-blue-600',
        items: [
          { label: 'ITR Filing — Non-Audit Cases (AY 2026-27)', date: '31 Jul' },
          { label: 'Advance Tax — First Instalment Follow-up Check', date: '31 Jul' },
        ],
      },
      {
        label: 'ROC / MCA',
        color: 'bg-purple-50 text-purple-700 border-purple-200',
        headerBg: 'bg-purple-600',
        items: [
          { label: 'LLP Form 11 — Annual Return (if not filed)', date: '31 Jul' },
          { label: 'Begin AGM preparation for FY 2025-26', date: 'Ongoing' },
        ],
      },
    ],
  },
  {
    month: 'August 2026',
    categories: [
      {
        label: 'GST',
        color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        headerBg: 'bg-emerald-600',
        items: [
          { label: 'GSTR-7 — TDS Deductors (Jul 2026)', date: '10 Aug' },
          { label: 'GSTR-8 — TCS Collectors (Jul 2026)', date: '10 Aug' },
          { label: 'GSTR-1 — Monthly Taxpayers (Jul 2026)', date: '11 Aug' },
          { label: 'GSTR-6 — Input Service Distributor', date: '13 Aug' },
          { label: 'GSTR-3B — Monthly Taxpayers (Jul 2026)', date: '20 Aug' },
          { label: 'GSTR-3B — QRMP Scheme (State-wise)', date: '22-24 Aug' },
        ],
      },
      {
        label: 'TDS / TCS',
        color: 'bg-amber-50 text-amber-700 border-amber-200',
        headerBg: 'bg-amber-600',
        items: [
          { label: 'TDS/TCS Deposit — July 2026 Deductions', date: '7 Aug' },
          { label: 'TDS Certificate (Form 16A) — Q1 FY 2026-27', date: '15 Aug' },
        ],
      },
      {
        label: 'Income Tax',
        color: 'bg-blue-50 text-blue-700 border-blue-200',
        headerBg: 'bg-blue-600',
        items: [
          { label: 'Review Q2 Advance Tax Workings', date: 'Ongoing' },
        ],
      },
      {
        label: 'ROC / MCA',
        color: 'bg-purple-50 text-purple-700 border-purple-200',
        headerBg: 'bg-purple-600',
        items: [
          { label: 'Finalise financial statements ahead of AGM', date: 'Ongoing' },
          { label: 'Auditor communication for FY 2025-26 audit', date: 'Ongoing' },
        ],
      },
    ],
  },
  {
    month: 'September 2026',
    categories: [
      {
        label: 'GST',
        color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        headerBg: 'bg-emerald-600',
        items: [
          { label: 'GSTR-7 — TDS Deductors (Aug 2026)', date: '10 Sep' },
          { label: 'GSTR-1 — Monthly Taxpayers (Aug 2026)', date: '11 Sep' },
          { label: 'GSTR-3B — Monthly Taxpayers (Aug 2026)', date: '20 Sep' },
          { label: 'GSTR-3B — QRMP Scheme (State-wise)', date: '22-24 Sep' },
          { label: 'Last date to amend/rectify FY 2025-26 GST returns', date: '30 Sep' },
        ],
      },
      {
        label: 'TDS / TCS',
        color: 'bg-amber-50 text-amber-700 border-amber-200',
        headerBg: 'bg-amber-600',
        items: [
          { label: 'TDS/TCS Deposit — August 2026 Deductions', date: '7 Sep' },
          { label: 'Advance Tax — Second Instalment, FY 2026-27', date: '15 Sep' },
        ],
      },
      {
        label: 'Income Tax',
        color: 'bg-blue-50 text-blue-700 border-blue-200',
        headerBg: 'bg-blue-600',
        items: [
          { label: 'Tax Audit Report — AY 2026-27 (Section 44AB)', date: '30 Sep' },
          { label: 'Form 10B / 10BB — Charitable Trusts', date: '30 Sep' },
        ],
      },
      {
        label: 'ROC / MCA',
        color: 'bg-purple-50 text-purple-700 border-purple-200',
        headerBg: 'bg-purple-600',
        items: [
          { label: 'Annual General Meeting — FY 2025-26 (last date)', date: '30 Sep' },
          { label: 'DIR-3 KYC — Annual Director KYC', date: '30 Sep' },
          { label: 'ADT-1 — Auditor Appointment (post-AGM)', date: 'Within 15 days of AGM' },
        ],
      },
    ],
  },
]
