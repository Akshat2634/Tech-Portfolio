import { DeviceTheme } from "./mode-toggle"
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="portfolio-footer">
      <div className="container mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <a href="#home" aria-label="Back to top" className="footer-link">
            <span className="footer-name-first">Back to top</span>
            <ArrowUpRight size={18} />
          </a>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-5">
            {["About", "Experience", "Education", "Skills", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-[13px] text-muted-foreground hover:text-primary transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            {[
              { href: "https://github.com/akshat2634", Icon: Github, label: "GitHub", external: true },
              { href: "https://linkedin.com/in/akshat2634", Icon: Linkedin, label: "LinkedIn", external: true },
              { href: "mailto:akshatsahu2634@gmail.com", Icon: Mail, label: "Email", external: false },
            ].map(({ href, Icon, label, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[12px] text-muted-foreground">
            &copy; {currentYear} Akshat Sahu. Built with Next.js and Motion.
          </p>
          <DeviceTheme />
        </div>
      </div>
    </footer>
  )
}
