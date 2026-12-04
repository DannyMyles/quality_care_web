"use client"

import { useState } from "react"
import { cn } from "./cn"
import { GalleryGrid } from "./gallery-grid"
import { albums } from "@/content/course-photos"
import { photos as earlier } from "@/content/gallery"

const tabs = [
  { key: "all", label: "All", photos: [...albums.flatMap((a) => a.photos), ...earlier] },
  ...albums.map((a) => ({ key: a.key, label: a.label, photos: a.photos })),
  { key: "more", label: "More moments", photos: earlier },
]

/** The gallery with a row of course filters above it. */
export function GalleryBrowser() {
  const [tab, setTab] = useState("all")
  const current = tabs.find((t) => t.key === tab) ?? tabs[0]
  return (
    <>
      <div className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter photos by course">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            aria-pressed={tab === t.key}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              tab === t.key ? "border-sky-600/40 bg-sky-100 text-sky-800" : "border-line bg-white text-slate hover:bg-sky-100/60",
            )}
          >
            {t.label} <span className="font-normal text-muted">{t.photos.length}</span>
          </button>
        ))}
      </div>
      {/* A fresh grid per filter, so the photo viewer always steps through what is shown. */}
      <GalleryGrid key={current.key} photos={current.photos} />
    </>
  )
}
