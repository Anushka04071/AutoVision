'use client'

import { Car, Gauge, TriangleAlert, Crosshair } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { getStats } from '@/lib/api/stats'

interface Stat {
  label: string
  value: number
  suffix?: string
  delta: string
  icon: LucideIcon
  tone: 'primary' | 'accent' | 'destructive'
}

const toneMap = {
  primary: 'text-primary bg-primary/12',
  accent: 'text-accent bg-accent/12',
  destructive: 'text-destructive bg-destructive/12',
} as const

function StatCard({ stat }: { stat: Stat }) {
  const Icon = stat.icon

  return (
    <div
      style={{
        background: "#1f2937",
        color: "white",
        padding: "20px",
        borderRadius: "12px",
        border: "1px solid #555",
      }}
    >
      <h3>{stat.label}</h3>

      <h1
        style={{
          fontSize: "42px",
          color: "yellow",
          fontWeight: "bold",
        }}
      >
        {stat.value}
        {stat.suffix}
      </h1>

      <p>{stat.delta}</p>

      <Icon size={28} />
    </div>
  )
}

export function StatCards() {
  const [stats, setStats] = useState<Stat[]>([
    {
      label: 'Vehicles Detected',
      value: 0,
      delta: 'Waiting...',
      icon: Car,
      tone: 'primary',
    },
    {
      label: 'Avg Speed',
      value: 0,
      suffix: ' km/h',
      delta: 'Waiting...',
      icon: Gauge,
      tone: 'primary',
    },
    {
      label: 'Overspeed Alerts',
      value: 0,
      delta: 'Waiting...',
      icon: TriangleAlert,
      tone: 'accent',
    },
    {
      label: 'Active Tracks',
      value: 0,
      delta: 'Waiting...',
      icon: Crosshair,
      tone: 'destructive',
    },
  ])

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getStats()

        console.log("API Response:", data)

        setStats([
          {
            label: 'Vehicles Detected',
            value: Number(data.total_vehicles) || 0,
            delta: 'Live',
            icon: Car,
            tone: 'primary',
          },
          {
            label: 'Avg Speed',
            value: Math.round(Number(data.avg_speed) || 0),
            suffix: ' km/h',
            delta: 'Live',
            icon: Gauge,
            tone: 'primary',
          },
          {
            label: 'Overspeed Alerts',
            value: Number(data.overspeed_count) || 0,
            delta: 'Live',
            icon: TriangleAlert,
            tone: 'accent',
          },
          {
            label: 'Active Tracks',
            value: Number(data.active_tracks) || 0,
            delta: 'Live',
            icon: Crosshair,
            tone: 'destructive',
          },
        ])
      } catch (e) {
        console.error(e)
      }
    }

    load()

    const timer = setInterval(load, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          stat={stat}
        />
      ))}
    </div>
  )
}