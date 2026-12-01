'use client'

import { Radar, Activity, Cpu, Wifi } from 'lucide-react'
import { useEffect, useState } from 'react'

export function DashboardHeader() {
  const [clock, setClock] = useState('--:--:--')

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString('en-GB', { hour12: false }),
      )
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <div className="ring-glow flex size-10 items-center justify-center rounded-xl bg-primary/15">
            <Radar className="size-5 text-primary" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <h1 className="font-heading text-lg font-bold tracking-tight text-glow">
              AutoVision
            </h1>
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              AI Traffic Surveillance
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-6 text-xs text-muted-foreground lg:flex">
          <span className="flex items-center gap-2">
            <Cpu className="size-4 text-primary" aria-hidden="true" />
            YOLOv8 + DeepSORT
          </span>
          <span className="flex items-center gap-2">
            <Wifi className="size-4 text-primary" aria-hidden="true" />
            FastAPI Stream
          </span>
          <span className="flex items-center gap-2">
            <Activity className="size-4 text-accent" aria-hidden="true" />
            PostgreSQL Logging
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
            <span className="size-2 rounded-full bg-primary animate-pulse-dot" />
            LIVE
          </span>
          <span className="hidden font-mono text-sm tabular-nums text-foreground/90 sm:block">
            {clock}
          </span>
        </div>
      </div>
    </header>
  )
}
