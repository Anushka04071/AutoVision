'use client'

import { useEffect, useState } from 'react'
import { Database } from 'lucide-react'
import { getDetections } from '@/lib/api/detections'

interface Detection {
  id: number
  track: number
  vehicle: string
  speed: number
  status: string
}

export function DetectionTable() {
  const [rows, setRows] = useState<Detection[]>([])

  async function load() {
    try {
      const data = await getDetections()
      setRows(data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    load()

    const timer = setInterval(load, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="metallic-surface overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-border/50 px-5 py-3">
        <div className="flex items-center gap-2">
          <Database className="size-4 text-primary" />
          <span className="font-heading text-sm font-semibold">
            Detection Log
          </span>
        </div>

        <span className="font-mono text-[10px] text-muted-foreground">
          PostgreSQL · detections
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Track</th>
              <th className="px-3 py-3">Vehicle</th>
              <th className="px-3 py-3">Speed</th>
              <th className="px-5 py-3 text-right">Status</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((d) => (
              <tr
                key={d.id}
                className="border-b border-border/25 hover:bg-primary/[0.04]"
              >
                <td className="px-5 py-3 font-mono">
                  #{d.track}
                </td>

                <td className="px-3 py-3">
                  {d.vehicle}
                </td>

                <td
                  className={`px-3 py-3 font-mono ${
                    d.status === 'OVERSPEED'
                      ? 'text-red-500 font-bold'
                      : ''
                  }`}
                >
                  {d.speed} km/h
                </td>

                <td className="px-5 py-3 text-right">
                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      d.status === 'OVERSPEED'
                        ? 'bg-red-500/20 text-red-500'
                        : 'bg-green-500/20 text-green-500'
                    }`}
                  >
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}