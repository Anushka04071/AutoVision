'use client'

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { TrendingUp } from 'lucide-react'
import { trafficSeries } from '@/lib/mock-data'

export function TrafficChart() {
  return (
    <div className="metallic-surface rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="size-4 text-primary" aria-hidden="true" />
          <span className="font-heading text-sm font-semibold">
            Traffic Throughput &amp; Overspeed
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary" /> Vehicles
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-accent" /> Overspeed
          </span>
        </div>
      </div>

      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trafficSeries} margin={{ left: -18, right: 8, top: 8 }}>
            <defs>
              <linearGradient id="gVeh" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.55} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gOver" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: 'var(--popover)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                color: 'var(--foreground)',
                fontSize: 12,
              }}
              cursor={{ stroke: 'var(--primary)', strokeOpacity: 0.3 }}
            />
            <Area
              type="monotone"
              dataKey="vehicles"
              stroke="var(--primary)"
              strokeWidth={2}
              fill="url(#gVeh)"
            />
            <Area
              type="monotone"
              dataKey="overspeed"
              stroke="var(--accent)"
              strokeWidth={2}
              fill="url(#gOver)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
