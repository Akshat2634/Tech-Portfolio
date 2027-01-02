"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowDown, ArrowUpRight, ArrowLeft, ArrowRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { useResumeModal } from "./resume-modal-provider"

const photographs = [
  { src: "/images/portrait-lake.jpeg", alt: "Akshat Sahu by a mountain lake", caption: "By the lake" },
  { src: "/images/profile.jpg", alt: "Akshat Sahu on a forest trail", caption: "On the trail" },
]

function PhotoStack() {
  const [active, setActive] = useState(0)
  const current = photographs[active]
  const next = (active + 1) % photographs.length
  const previous = (active + photographs.length - 1) % photographs.length

  return (
    <figure className="photo-stack" aria-label="Personal photographs">
      <div className="prints">
        <div className="print" aria-hidden="true">
          <span className="photo-frame">
            <Image src={photographs[next].src} alt="" fill sizes="(max-width: 760px) 72vw, 380px" />
          </span>
        </div>
        <button className="print" aria-label="Show next photograph" aria-describedby="photo-position" onClick={() => setActive(next)}>
          <span key={current.src} className="photo-frame">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 760px) 72vw, 380px"
              priority
            />
          </span>
          <span className="caption">{current.caption}</span>
        </button>
      </div>
      <figcaption>
        <button aria-label="Previous photo" onClick={() => setActive(previous)}><ArrowLeft size={18} /></button>
        <span id="photo-position" aria-live="polite" aria-atomic="true">
          <span className="sr-only">{current.alt}, photo </span>
          {active + 1} / {photographs.length}
        </span>
        <button aria-label="Next photo" onClick={() => setActive(next)}><ArrowRight size={18} /></button>
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  const { open, prefetch } = useResumeModal()
  return (
    <section id="home">
      <div className="intro">
        <div className="identity">
          <p className="available"><span />Available for opportunities</p>
          <h1>Akshat Sahu<span aria-hidden="true">.</span></h1>
          <p className="role">AI Engineer at <a href="#experience">Intapp</a></p>
          <p className="intro-text">
            I build Desks, shared workspaces where private equity firms and
            law firms delegate research and reporting to autonomous AI coworkers.
          </p>
          <div className="hero-actions">
            <a className="action" href="#experience">
              My experience <ArrowDown size={17} />
            </a>
            <button
              className="text-action"
              onClick={() => open("hero")}
              onMouseEnter={prefetch}
              onFocus={prefetch}
            >
              <FileText size={18} /> View Resume <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/akshat2634"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={21} />
            </a>
            <a
              href="https://linkedin.com/in/akshat2634"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={21} />
            </a>
            <a href="mailto:akshatsahu2634@gmail.com" aria-label="Email Akshat">
              <Mail size={21} />
            </a>
          </div>
        </div>
        <PhotoStack />
      </div>
      <div className="intro-foot">
        <a href="#about"><ArrowDown size={16} /> Scroll to explore</a>
        <p><MapPin size={15} /> Palo Alto, CA</p>
      </div>
    </section>
  )
}
