'use client'

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { Boxes } from 'lucide-react'
import { classificationData } from '@/lib/mock-data'

const COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
]

export function ClassificationChart() {
  const total = classificationData.reduce((s, d) => s + d.value, 0)

  return (
    <div className="metallic-surface rounded-2xl p-5">
      <div className="flex items-center gap-2">
        <Boxes className="size-4 text-primary" aria-hidden="true" />
        <span className="font-heading text-sm font-semibold">
          Vehicle Classification
        </span>
      </div>

      <div className="mt-2 flex items-center gap-4">
        <div className="relative h-44 w-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={classificationData}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                stroke="var(--card)"
                strokeWidth={2}
              >
                {classificationData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--popover)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  color: 'var(--foreground)',
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-heading text-xl font-bold tabular-nums">
              {total.toLocaleString()}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Total
            </span>
          </div>
        </div>

        <ul className="flex-1 space-y-2">
          {classificationData.map((d, i) => (
            <li key={d.name} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-muted-foreground">
                <span
                  className="size-2.5 rounded-sm"
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                {d.name}
              </span>
              <span className="font-mono tabular-nums">
                {d.value.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
