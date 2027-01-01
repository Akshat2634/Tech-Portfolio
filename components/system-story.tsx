"use client"

import { useRef } from "react"
import {
  Target,
  BrainCircuit,
  Zap,
  Network,
  Braces,
  Users,
  Check,
  ArrowDown,
  ArrowUpRight,
} from "lucide-react"
import { MotionToggle, usePortfolioMotion } from "./motion-preferences"

const chapters = [
  {
    label: "WORKFLOW",
    title: "Close the tab. Work continues.",
    description:
      "I run the agent in the background and save its events in Redis Streams. When you reconnect, the chat picks up where you left off.",
    stack: "Redis Streams · Server-sent events",
  },
  {
    label: "TOOLS",
    title: "How does it pick a tool?",
    description:
      "I combine keyword and vector search to rank tools for each task. The agent only sees tools you have permission to use.",
    stack: "BM25 · FAISS · Reciprocal rank fusion",
  },
  {
    label: "APPROVAL",
    title: "One approval, one action.",
    description:
      "I tie each Teams approval to one tool call. If a task needs three approvals, the agent waits for all three decisions.",
    stack: "Adaptive Cards · Distributed locks",
  },
]

function SystemSculpture() {
  return (
    <div className="film-art" aria-hidden="true">
      <div className="film-horizon" />
      <div className="film-aura" />
      <div className="film-engine">
        <div className="film-plane plane-action">
          <div className="plane-chrome">
            <span>03 / APPROVAL</span>
            <Braces size={18} />
          </div>
          <div className="plane-tool-row">
            <span>
              <Braces size={26} />
              Request
            </span>
            <i />
            <span>
              <Check size={26} />
              Review
            </span>
          </div>
          <div className="plane-result">
            <Check size={13} />
            <span>Match the request to the action</span>
          </div>
          <div className="plane-result">
            <Check size={13} />
            <span>Resume after all decisions arrive</span>
          </div>
          <div className="plane-edge">REQUEST / REVIEW / RESUME</div>
        </div>
        <div className="film-plane plane-agents">
          <div className="plane-chrome">
            <span>02 / TOOLS</span>
            <Network size={18} />
          </div>
          <svg className="plane-circuit" viewBox="0 0 340 340" fill="none">
            <path d="M35 110H110V170H230V110H305M35 230H110V170H230V230H305M170 50V290" />
            <circle cx="35" cy="110" r="4" />
            <circle cx="305" cy="110" r="4" />
            <circle cx="35" cy="230" r="4" />
            <circle cx="305" cy="230" r="4" />
          </svg>
          <div className="film-chip">
            <Network size={46} strokeWidth={1} />
            <strong>TOOL SEARCH</strong>
            <span>SEARCH · RANK · LOAD</span>
          </div>
          <span className="agent-coordinate agent-planner">KEYWORD</span>
          <span className="agent-coordinate agent-research">VECTOR</span>
          <span className="agent-coordinate agent-execute">RANKING</span>
          <div className="plane-edge">KEYWORD AND VECTOR SEARCH</div>
        </div>
        <div className="film-plane plane-knowledge">
          <div className="plane-chrome">
            <span>01 / WORKFLOW</span>
            <Target size={18} />
          </div>
          <div className="plane-documents">
            {[
              { icon: Target, label: "START" },
              { icon: BrainCircuit, label: "SAVE" },
              { icon: Zap, label: "RESUME" },
            ].map(({ icon: Icon, label }, index) => (
              <div key={index} className={`plane-document document-${index}`}>
                <Icon size={25} strokeWidth={1.2} />
                <strong>{label}</strong>
                <i />
                <i />
              </div>
            ))}
          </div>
          <div className="plane-context">
            <span />
            <strong>RECONNECT WHERE YOU LEFT OFF</strong>
          </div>
          <div className="plane-edge">START / SAVE / RESUME</div>
        </div>
        <div className="film-spine" />
      </div>
      <div className="film-fragment fragment-one">
        <Target size={17} />
        <span>Background run</span>
      </div>
      <div className="film-fragment fragment-two">
        <Users size={17} />
        <span>Saved events</span>
      </div>
      <div className="film-fragment fragment-three">
        <Braces size={17} />
        <span>Tool request</span>
      </div>
      <div className="film-fragment fragment-four">
        <Check size={17} />
        <span>Human approval</span>
      </div>
    </div>
  )
}

export default function SystemStory() {
  const ref = useRef<HTMLElement>(null)
  const copyRefs = useRef<(HTMLElement | null)[]>([])
  const { enabled } = usePortfolioMotion()

  function chooseChapter(index: number) {
    const element = ref.current
    if (!element) return
    if (
      !enabled ||
      !CSS.supports("animation-timeline: view()") ||
      getComputedStyle(element.querySelector(".film-sticky")!).position !==
        "sticky"
    ) {
      copyRefs.current[index]?.scrollIntoView({
        behavior: "instant",
        block: "center",
      })
      return
    }
    const start = element.getBoundingClientRect().top + window.scrollY
    const distance = element.offsetHeight - window.innerHeight
    window.scrollTo({
      top: start + distance * ((index + 0.5) / chapters.length),
      behavior: "smooth",
    })
  }

  return (
    <section
      id="systems"
      ref={ref}
      className="system-film"
      aria-labelledby="systems-heading"
    >
      <h2 id="systems-heading" className="sr-only">
        How I design AI agents
      </h2>
      <div className="film-sticky">
        <div className="film-topline">
          <span>HOW I DESIGN AI AGENTS</span>
          <MotionToggle />
        </div>
        <div className="film-ghost" aria-hidden="true">
          <span>RUN</span>
          <span>FIND</span>
          <span>REVIEW</span>
        </div>
        <SystemSculpture />
        <div className="film-copy-track">
          {chapters.map((chapter, index) => (
            <article
              key={chapter.label}
              ref={(element) => {
                copyRefs.current[index] = element
              }}
              className={`film-copy film-copy-${index}`}
              aria-labelledby={`film-title-${index}`}
            >
              <p className="film-kicker">
                0{index + 1} / {chapter.label}
              </p>
              <h3 id={`film-title-${index}`}>{chapter.title}</h3>
              <p className="film-description">{chapter.description}</p>
              <p className="film-stack">{chapter.stack}</p>
            </article>
          ))}
        </div>
        <div className="film-bottomline">
          <nav className="film-chapters" aria-label="How I design AI agents">
            {chapters.map((chapter, index) => (
              <button
                key={chapter.label}
                aria-label={`Chapter ${index + 1}: ${chapter.label}`}
                onClick={() => chooseChapter(index)}
              >
                <span>0{index + 1}</span>
                {chapter.label}
                <i aria-hidden="true" />
              </button>
            ))}
          </nav>
          <span className="film-scroll-hint">
            <ArrowDown size={13} /> SCROLL THROUGH A TASK
          </span>
          <a href="#contact">
            Let’s connect <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
