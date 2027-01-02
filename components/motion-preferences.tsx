"use client"

import { createContext, useContext, useEffect, useRef, useState } from "react"
import { MotionConfig } from "motion/react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"
import { Pause, Play } from "lucide-react"

const MotionContext = createContext({
  enabled: false,
  ready: false,
  systemReduced: false,
  toggle: () => {},
})

export function MotionPreferences({ children }: { children: React.ReactNode }) {
  const surface = useRef<HTMLDivElement>(null)
  const [systemReduced, setSystemReduced] = useState(false)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  // Match the server on the first client render, then apply browser preferences.
  const enabled = !paused && !systemReduced
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setSystemReduced(preference.matches)
    sync()
    preference.addEventListener("change", sync)
    setPaused(localStorage.getItem("portfolio-motion") === "paused")
    setReady(true)
    return () => preference.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (!ready || !enabled || !surface.current) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    // The résumé is portaled outside this surface. Keep its scrolling native.
    const scroll = new Lenis({
      eventsTarget: surface.current,
      autoRaf: true,
      lerp: 0.24,
      prevent: node => node.matches("textarea, nav.expanded"),
    })
    // Give anchors, chapter controls and keyboard navigation immediate priority.
    const interrupt = () => scroll.reset()
    window.addEventListener("pointerdown", interrupt, true)
    window.addEventListener("keydown", interrupt, true)
    window.addEventListener("popstate", interrupt)
    return () => {
      window.removeEventListener("pointerdown", interrupt, true)
      window.removeEventListener("keydown", interrupt, true)
      window.removeEventListener("popstate", interrupt)
      scroll.destroy()
    }
  }, [ready, enabled])
  function toggle() {
    setPaused((previous) => {
      localStorage.setItem("portfolio-motion", previous ? "playing" : "paused")
      return !previous
    })
  }
  return (
    <MotionContext.Provider value={{ enabled, ready, systemReduced, toggle }}>
      <MotionConfig reducedMotion={enabled ? "user" : "always"}>
        <div ref={surface} data-motion={enabled ? "on" : "off"}>{children}</div>
      </MotionConfig>
    </MotionContext.Provider>
  )
}

export function usePortfolioMotion() {
  return useContext(MotionContext)
}

export function MotionToggle() {
  const { enabled, ready, systemReduced, toggle } = usePortfolioMotion()
  return (
    <button
      className="motion-toggle"
      onClick={toggle}
      disabled={!ready || systemReduced}
      aria-label={
        systemReduced
          ? "Motion reduced by system preference"
          : enabled
            ? "Pause animations"
            : "Enable animations"
      }
      aria-pressed={!enabled}
    >
      {enabled ? <Pause size={13} /> : <Play size={13} />}
      <span>{enabled ? "Motion on" : "Motion off"}</span>
    </button>
  )
}
