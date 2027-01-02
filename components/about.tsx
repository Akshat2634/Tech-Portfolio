"use client"

import { useRef, useEffect, useState } from "react"
import { ease } from "@/lib/animations"
import { motion, useInView } from "motion/react"
import { usePortfolioMotion } from "./motion-preferences"
import { BrainCircuit, Code, Database, Layers } from "lucide-react"

const stats = [
  { value: 26,  suffix: "",   label: "Built-in agent skills",     decimals: 0 },
  { value: 80,  suffix: "+",  label: "Enterprise integrations",   decimals: 0 },
  { value: 10,  suffix: "k+", label: "Documents indexed",         decimals: 0 },
  { value: 200, suffix: "+",  label: "Test cases per client",     decimals: 0 },
]

const whatIDo = [
  { icon: Layers,       label: "Autonomous agents and human approvals" },
  { icon: BrainCircuit, label: "Long-term memory and personalization" },
  { icon: Database,     label: "Entity resolution and hybrid retrieval" },
  { icon: Code,         label: "Tool discovery and LLM evaluation" },
]

function useCountUp(target: number, decimals: number, shouldStart: boolean, duration = 1800, delay = 0) {
  const [value, setValue] = useState(0)
  const { enabled, ready } = usePortfolioMotion()
  const completed = useRef(false)

  useEffect(() => {
    if (!ready) return
    if (!enabled) {
      completed.current = true
      setValue(target)
      return
    }
    if (!shouldStart || completed.current) return
    let frame = 0
    const timeout = setTimeout(() => {
      const startTime = performance.now()
      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        setValue(parseFloat(((1 - Math.pow(1 - progress, 3)) * target).toFixed(decimals)))
        if (progress < 1) frame = requestAnimationFrame(step)
        else completed.current = true
      }
      frame = requestAnimationFrame(step)
    }, delay)
    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(frame)
    }
  }, [shouldStart, target, duration, delay, decimals, enabled, ready])

  return value
}

function StatCard({
  value,
  suffix,
  label,
  decimals,
  index,
  isInView,

}: {
  value: number
  suffix: string
  label: string
  decimals: number
  index: number
  isInView: boolean

}) {
  const count = useCountUp(value, decimals, isInView, 1200, index * 100)
  const displayValue = decimals > 0 ? count.toFixed(decimals) : count.toString()

  return (
    <motion.div
      className="counter"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease }}
    >
      <div className="flex items-baseline gap-0.5">
        <span className="stat-number">
          {displayValue}
        </span>
        {suffix && (
          <span className="text-2xl md:text-3xl font-semibold text-primary">{suffix}</span>
        )}
      </div>
      <div className="text-[15px] font-semibold text-muted-foreground mt-2">
        {label}
      </div>
    </motion.div>
  )
}

export default function About() {
  const statsRef = useRef<HTMLDivElement>(null)
  const statsInView = useInView(statsRef, { once: true, margin: "-36px" })

  return (
    <section id="about" className="chapter">
      <div className="about-grid">
        <h2 className="chapter-title">About me</h2>
        <div className="bio">
          <p>
            At Intapp, I build the systems behind Desks. Imagine an analyst
            assigns a client report to an AI coworker and closes the tab.
            The coworker can read the attached files, remember how the analyst
            likes reports formatted, and draft one for review. If a step needs
            approval, it saves its progress and waits. The analyst can come
            back hours later and approve that one action.
          </p>
          <p className="mt-5">
            As the founding AI engineer at FuturePath AI, I built search and evaluation
            systems for agents that handled 100+ tickets a day in pharma and finance.
            Our tests checked which sources supported each answer, which tools the
            agent called, and whether it finished the task.
          </p>
          <ul>
            {whatIDo.map(({ icon: Icon, label }) => (
              <li key={label}><Icon size={18} aria-hidden="true" />{label}</li>
            ))}
          </ul>
        </div>
      </div>

      <div ref={statsRef} className="milestones">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            decimals={stat.decimals}
            index={index}
            isInView={statsInView}
          />
        ))}
      </div>
    </section>
  )
}
