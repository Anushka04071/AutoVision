'use client'

import dynamic from 'next/dynamic'
import { ShieldCheck } from 'lucide-react'
import { DashboardHeader } from '@/components/dashboard-header'
import { StatCards } from '@/components/stat-cards'
import { LiveFeed } from '@/components/live-feed'
import { SpeedGauge } from '@/components/speed-gauge'
import { TrafficChart } from '@/components/traffic-chart'
import { ClassificationChart } from '@/components/classification-chart'
import { AlertsPanel } from '@/components/alerts-panel'
import { DetectionTable } from '@/components/detection-table'

const GalaxyScene = dynamic(
  () => import('@/components/galaxy-scene').then((m) => m.GalaxyScene),
  { ssr: false },
)

export default function Page() {
  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_oklch(0.24_0.05_264)_0%,_var(--background)_55%)]" />

      <DashboardHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 -z-10 opacity-90">
          <GalaxyScene />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/30 via-background/40 to-background" />

        <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
          <div className="max-w-2xl">

            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/40 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
              <ShieldCheck className="size-3.5" />
              Intelligent Traffic Surveillance
            </span>

            {/* Title */}
            <h2 className="mt-5 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              <span className="text-glow">AutoVision Nexus</span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
              Automatically detects vehicles, tracks traffic, measures speed,
              and alerts authorities when vehicles exceed speed limits.
            </p>

          </div>
        </div>
      </section>

      {/* Dashboard */}
      <main className="mx-auto max-w-[1600px] space-y-4 px-4 py-8 md:px-8">

        <StatCards />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LiveFeed />
          </div>

          <div className="flex flex-col gap-4">
            <SpeedGauge />
            <AlertsPanel />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TrafficChart />
          </div>

          <ClassificationChart />
        </div>

        <DetectionTable />

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-border/50 py-6 text-xs text-muted-foreground sm:flex-row">
          <span>AutoVision · AI Traffic Surveillance Platform</span>

          <span className="font-mono">
            Python · FastAPI · PostgreSQL
          </span>
        </footer>

      </main>
    </div>
  )
}