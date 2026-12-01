'use client'

import { useEffect, useState } from 'react'
import { TriangleAlert } from 'lucide-react'
import { getDashboardData } from '@/lib/api/dashboard'

interface Alert {
  id: number
  vehicle: string
  speed: number
}

interface DashboardData {
  current_speed: number
  speed_limit: number
  status: string
  vehicle: string
  overspeed_count: number
  recent_alerts: Alert[]
}

export function AlertsPanel() {
  const [data, setData] = useState<DashboardData>({
    current_speed: 0,
    speed_limit: 20,
    status: 'WITHIN LIMIT',
    vehicle: '',
    overspeed_count: 0,
    recent_alerts: [],
  })

  useEffect(() => {
    async function load() {
      try {
        const res = await getDashboardData()
        setData(res)
      } catch (err) {
        console.error('Failed to load dashboard data:', err)
      }
    }

    load()

    const timer = setInterval(load, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="metallic-surface flex h-full flex-col rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TriangleAlert
            className="size-4 text-accent"
            aria-hidden="true"
          />

          <span className="font-heading text-sm font-semibold">
            Overspeed Alerts
          </span>
        </div>

        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-medium text-accent">
          {data.overspeed_count} active
        </span>
      </div>

      <ul className="mt-4 flex flex-col gap-3">
        {data.recent_alerts.length === 0 ? (
          <li className="rounded-xl border border-border p-4 text-center text-sm text-muted-foreground">
            No overspeed alerts
          </li>
        ) : (
          data.recent_alerts.map((a) => (
            <li
              key={a.id}
              className="rounded-xl border border-accent/25 bg-accent/[0.06] p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-sm font-semibold">
                    Alert #{a.id}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Vehicle: {a.vehicle}
                  </p>
                </div>

                <span className="rounded-md bg-destructive/15 px-2 py-1 text-xs font-bold text-destructive">
                  +{Math.max(0, a.speed - data.speed_limit)} km/h
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  Limit {data.speed_limit} km/h
                </span>

                <span className="font-mono text-foreground">
                  {a.speed} km/h
                </span>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}