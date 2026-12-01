// Evergreen compliance reminders for the client dashboard. Computes the next
// occurrence of each recurring statutory due date from "today", so it never goes
// stale the way a hand-written month table would. Dates are the standard
// statutory ones and are subject to government extensions.

export interface Deadline {
  label: string
  category: 'GST' | 'TDS' | 'Income Tax' | 'ROC / MCA'
  date: Date
}

interface Rule {
  label: string
  category: Deadline['category']
  day: number
  // months 0-11 the rule applies to; omit for every month
  months?: number[]
}

const rules: Rule[] = [
  { label: 'TDS / TCS deposit for previous month', category: 'TDS', day: 7 },
  { label: 'GSTR-1 — monthly outward supplies', category: 'GST', day: 11 },
  { label: 'GSTR-3B — monthly return & tax payment', category: 'GST', day: 20 },
  { label: 'Advance tax instalment', category: 'Income Tax', day: 15, months: [5, 8, 11, 2] },
  { label: 'TDS return (quarterly)', category: 'TDS', day: 31, months: [6, 9, 0, 4] },
  { label: 'ITR filing — non-audit cases', category: 'Income Tax', day: 31, months: [6] },
  { label: 'Tax audit report', category: 'Income Tax', day: 30, months: [8] },
  { label: 'ITR filing — audit cases', category: 'Income Tax', day: 31, months: [9] },
  { label: 'AGM & DIR-3 KYC (companies)', category: 'ROC / MCA', day: 30, months: [8] },
  { label: 'GSTR-9 — annual GST return', category: 'GST', day: 31, months: [11] },
]

export function getUpcomingDeadlines(from: Date = new Date(), count = 6): Deadline[] {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  const out: Deadline[] = []

  for (const rule of rules) {
    // Look ahead up to 13 months for the first valid occurrence.
    for (let i = 0; i < 13; i++) {
      const d = new Date(today.getFullYear(), today.getMonth() + i, 1)
      if (rule.months && !rule.months.includes(d.getMonth())) continue
      const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
      const due = new Date(d.getFullYear(), d.getMonth(), Math.min(rule.day, lastDay))
      if (due >= today) {
        out.push({ label: rule.label, category: rule.category, date: due })
        break
      }
    }
  }

  return out.sort((a, b) => a.date.getTime() - b.date.getTime()).slice(0, count)
}
