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
    label: "MEMORY",
    title: "Your usual format.",
    description:
      "Ask for a client report in your usual format. The agent can retrieve your layout preferences from a past conversation.",
    stack: "Episodic memory · pgvector · Temporal",
  },
  {
    label: "CONTEXT",
    title: "Your firm’s definitions.",
    description:
      "Who counts as an active client? The agent looks up your firm’s definition and applies it to the report.",
    stack: "Entity resolution · Hybrid search · Ontologies",
  },
  {
    label: "AGENTS",
    title: "A team of specialists.",
    description:
      "One agent can research the client while another reads the files. The lead agent combines their findings into a report.",
    stack: "Parallel execution · Context isolation",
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
            <span>03 / AGENTS</span>
            <Braces size={18} />
          </div>
          <div className="plane-tool-row">
            <span>
              <Braces size={26} />
              Research
            </span>
            <i />
            <span>
              <Check size={26} />
              Read files
            </span>
          </div>
          <div className="plane-result">
            <Check size={13} />
            <span>Combine specialist findings</span>
          </div>
          <div className="plane-result">
            <Check size={13} />
            <span>Return one client report</span>
          </div>
          <div className="plane-edge">DELEGATE / GATHER / COMBINE</div>
        </div>
        <div className="film-plane plane-agents">
          <div className="plane-chrome">
            <span>02 / CONTEXT</span>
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
            <strong>FIRM KNOWLEDGE</strong>
            <span>MATCH · LINK · GROUND</span>
          </div>
          <span className="agent-coordinate agent-planner">ENTITY</span>
          <span className="agent-coordinate agent-research">RULES</span>
          <span className="agent-coordinate agent-execute">METRIC</span>
          <div className="plane-edge">ENTITIES AND BUSINESS RULES</div>
        </div>
        <div className="film-plane plane-knowledge">
          <div className="plane-chrome">
            <span>01 / MEMORY</span>
            <Target size={18} />
          </div>
          <div className="plane-documents">
            {[
              { icon: Target, label: "RECALL" },
              { icon: BrainCircuit, label: "RANK" },
              { icon: Zap, label: "SELECT" },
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
            <strong>RELEVANT PAST WORK</strong>
          </div>
          <div className="plane-edge">RECALL / RANK / SELECT</div>
        </div>
        <div className="film-spine" />
      </div>
      <div className="film-fragment fragment-one">
        <Target size={17} />
        <span>User preferences</span>
      </div>
      <div className="film-fragment fragment-two">
        <Users size={17} />
        <span>Past decisions</span>
      </div>
      <div className="film-fragment fragment-three">
        <Braces size={17} />
        <span>Specialist agents</span>
      </div>
      <div className="film-fragment fragment-four">
        <Check size={17} />
        <span>Client report</span>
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
        How agents update a client report
      </h2>
      <div className="film-sticky">
        <div className="film-topline">
          <span>UPDATING A CLIENT REPORT</span>
          <MotionToggle />
        </div>
        <div className="film-ghost" aria-hidden="true">
          <span>RECALL</span>
          <span>LINK</span>
          <span>BUILD</span>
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
          <nav className="film-chapters" aria-label="How agents update a client report">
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
            <ArrowDown size={13} /> SCROLL TO EXPLORE
          </span>
          <a href="#contact">
            Let’s connect <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
