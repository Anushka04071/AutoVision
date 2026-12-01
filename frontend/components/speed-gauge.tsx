'use client'

import { Gauge } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getDashboardData } from '@/lib/api/dashboard'

interface DashboardData {
  current_speed: number
  speed_limit: number
  status: string
  vehicle: string
  overspeed_count: number
  recent_alerts: {
    id: number
    vehicle: string
    speed: number
  }[]
}

export function SpeedGauge() {
  const [data, setData] = useState<DashboardData>({
    current_speed: 0,
    speed_limit: 20,
    status: 'WITHIN LIMIT',
    vehicle: 'None',
    overspeed_count: 0,
    recent_alerts: [],
  })

  useEffect(() => {
    async function load() {
      try {
        const res = await getDashboardData()
        setData(res)
      } catch (err) {
        console.error(err)
      }
    }

    load()

    const timer = setInterval(load, 1000)

    return () => clearInterval(timer)
  }, [])

  const max = Math.max(data.speed_limit * 2, 40)
  const pct = Math.min(data.current_speed / max, 1)
  const over = data.current_speed > data.speed_limit

  return (
    <div className="metallic-surface rounded-2xl p-6">
      <div className="mb-6 flex items-center gap-2">
        <Gauge className="size-5 text-primary" />
        <span className="font-heading text-sm font-semibold">
          Speed Estimation
        </span>
      </div>

      <div className="relative mx-auto h-48 w-48">
        <svg
          viewBox="0 0 120 120"
          className="-rotate-90 h-full w-full"
        >
          <circle
            cx="60"
            cy="60"
            r="48"
            strokeWidth="8"
            className="stroke-muted fill-none"
          />

          <circle
            cx="60"
            cy="60"
            r="48"
            strokeWidth="8"
            strokeDasharray={302}
            strokeDashoffset={302 * (1 - pct)}
            className={`fill-none transition-all duration-500 ${
              over ? 'stroke-red-500' : 'stroke-cyan-400'
            }`}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold">
            {data.current_speed}
          </span>

          <span className="text-sm text-muted-foreground">
            km/h
          </span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          Limit {data.speed_limit} km/h
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            over
              ? 'bg-red-500 text-white'
              : 'bg-green-500 text-white'
          }`}
        >
          {data.status}
        </span>
      </div>

      <div className="mt-4 text-center text-sm text-muted-foreground">
        Vehicle: {data.vehicle}
      </div>
    </div>
  )
}