"use client"

import { useState, useEffect } from "react"
import { Menu, X, ChevronRight, Folder, File, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SITE } from "@/lib/constants"
import { personalLinks } from "@/data/links"
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/lib/icons"
import { useActiveSection } from "@/hooks/use-active-section"

const navLinks = [
  { label: "Início", href: "#hero", file: "hero.tsx", icon: "tsx" },
  { label: "Sobre", href: "#about", file: "about.mdx", icon: "mdx" },
  { label: "Skills", href: "#skills", file: "skills.json", icon: "json" },
  { label: "Projetos", href: "#projects", file: "projects/", icon: "folder" },
  { label: "WGM Tech", href: "#company", file: "company.md", icon: "md" },
  { label: "Contato", href: "#contact", file: "contact.sh", icon: "sh" },
]

const fileIcons: Record<string, string> = {
  tsx: "text-blue-400",
  mdx: "text-orange-400",
  json: "text-yellow-400",
  md: "text-sky-400",
  sh: "text-green-400",
  folder: "text-muted-foreground",
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [activeSection])

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled ? "bg-editor-bg/95 backdrop-blur-xl border-b border-border" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-11 items-center px-2 sm:px-4">
        <a
          href="#hero"
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-foreground hover:text-primary transition-colors shrink-0"
        >
          <span className="text-primary">{`</>`}</span>
          <span>{SITE.tag}</span>
        </a>

        <div className="mx-2 h-5 w-px bg-border" />

        <div className="hidden md:flex items-stretch h-full overflow-x-auto scrollbar-none">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "")
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border-b-2 transition-all duration-200 shrink-0",
                  isActive
                    ? "border-primary text-foreground bg-editor-tab-active"
                    : "border-transparent text-muted-foreground hover:text-foreground bg-editor-tab-inactive/50",
                )}
              >
                {link.icon === "folder" ? (
                  <Folder className="h-3 w-3 text-muted-foreground" />
                ) : (
                  <File className={cn("h-3 w-3", fileIcons[link.icon] || "text-muted-foreground")} />
                )}
                {link.file}
              </a>
            )
          })}
        </div>

        <div className="ml-auto hidden md:flex items-center gap-3 px-3">
          <a
            href={personalLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-all duration-200 hover:text-primary"
            aria-label="GitHub"
          >
            <GithubIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={personalLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-all duration-200 hover:text-primary"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={personalLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-all duration-200 hover:text-primary"
            aria-label="Instagram"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={personalLinks.email}
            className="text-muted-foreground transition-all duration-200 hover:text-primary"
            aria-label="Email"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden ml-auto p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden transition-all duration-300",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      >
        <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
        <aside className="absolute left-0 top-11 bottom-0 w-64 bg-editor-sidebar border-r border-border overflow-y-auto">
          <div className="p-3">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 px-2">
              EXPLORER
            </p>
            <div className="space-y-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "")
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center gap-2 px-2 py-1.5 text-xs font-mono rounded transition-all",
                      isActive
                        ? "text-foreground bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
                    )}
                  >
                    <ChevronRight className={cn("h-3 w-3", isActive ? "text-primary" : "text-muted-foreground")} />
                    {link.icon === "folder" ? (
                      <Folder className="h-3 w-3 text-muted-foreground" />
                    ) : (
                      <File className={cn("h-3 w-3", fileIcons[link.icon] || "text-muted-foreground")} />
                    )}
                    {link.file}
                  </a>
                )
              })}
            </div>
          </div>
          <div className="border-t border-border p-3 mt-4">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 px-2">
              LINKS
            </p>
            <div className="flex gap-3 px-2">
              <a href={personalLinks.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
                <GithubIcon className="h-4 w-4" />
              </a>
              <a href={personalLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a href={personalLinks.email} className="text-muted-foreground hover:text-primary transition-colors" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </header>
  )
}
