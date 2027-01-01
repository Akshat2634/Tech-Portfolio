"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { ModeToggle } from "./mode-toggle"
import { useResumeModal } from "./resume-modal-provider"

const links = ["About", "Experience", "Education", "Skills", "Contact"]

export default function Navbar() {
  const [expanded, setExpanded] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")
  const { open, prefetch } = useResumeModal()
  const menu = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const reversed = [...links].reverse()
    function update() {
      setScrolled(window.scrollY > 36)
      const current = reversed.find(link => {
        const section = document.getElementById(link.toLowerCase())
        return section && section.getBoundingClientRect().top <= 110
      })
      setActive(current ?? "")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <header
      className={scrolled || expanded ? "site-header solid" : "site-header"}
      onKeyDown={event => {
        if (event.key === "Escape" && expanded) {
          setExpanded(false)
          menu.current?.focus()
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
      }}
    >
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label="Akshat Sahu, home" onClick={() => setExpanded(false)}>
          Akshat Sahu
        </a>
        <button ref={menu} className="menu-button" aria-label="Toggle menu" aria-controls="navigation"
          aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={expanded ? "expanded" : ""}>
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} aria-current={active === link ? "location" : undefined}
              onClick={() => setExpanded(false)}>{link}</a>
          ))}
          <button
            aria-label="View resume"
            className="resume-link"
            onMouseEnter={prefetch}
            onFocus={prefetch}
            onClick={() => {
              setExpanded(false)
              open(menu.current?.offsetWidth ? "navbar_mobile" : "navbar_desktop")
            }}
          >
            Resume <ArrowUpRight size={18} />
          </button>
        </nav>
        <ModeToggle />
      </div>
    </header>
  )
}
