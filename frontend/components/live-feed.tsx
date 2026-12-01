'use client'

import { Video, Maximize2 } from 'lucide-react'

export function LiveFeed() {
  return (
    <div className="metallic-surface relative overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
        <div className="flex items-center gap-2">
          <Video className="size-4 text-primary" />
          <span className="font-heading text-sm font-semibold">
            Live Detection Feed
          </span>

          <span className="ml-2 rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            CAM-04 · LIVE
          </span>
        </div>

        <span className="flex items-center gap-2 text-xs text-destructive">
          <span className="size-2 rounded-full bg-destructive animate-pulse" />
          REC
        </span>
      </div>

      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <img
          src="http://127.0.0.1:8000/video_feed"
          alt="Live Camera Feed"
          className="h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-3 rounded-lg border border-primary/20" />

        <span className="absolute bottom-3 left-3 rounded bg-background/70 px-2 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur">
          
        </span>

        <Maximize2 className="absolute bottom-3 right-3 size-4 text-muted-foreground" />
      </div>
    </div>
  )
}