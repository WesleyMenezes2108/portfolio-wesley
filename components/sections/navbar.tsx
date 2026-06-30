"use client"

import { useState, useEffect } from "react"
import { Menu, X, ChevronRight, File, Search, GitBranch, Puzzle, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import { SITE } from "@/lib/constants"
import { personalLinks } from "@/data/links"
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/lib/icons"
import { useActiveSection } from "@/hooks/use-active-section"

const menuItems = ["File", "Edit", "Selection", "View", "Go", "Terminal", "Help"]

const navLinks = [
  { label: "Início", href: "#hero", file: "hero.tsx", icon: "tsx" },
  { label: "Sobre", href: "#about", file: "about.mdx", icon: "mdx" },
  { label: "Skills", href: "#skills", file: "skills.json", icon: "json" },
  { label: "Projetos", href: "#projects", file: "projects/", icon: "folder" },
  { label: "Contato", href: "#contact", file: "contact.sh", icon: "sh" },
]

const activityItems = [
  { icon: File, label: "Explorer (Ctrl+Shift+E)", id: "hero" },
  { icon: Search, label: "Search (Ctrl+Shift+F)", id: "about" },
  { icon: GitBranch, label: "Source Control (Ctrl+Shift+G)", id: "projects" },
  { icon: Puzzle, label: "Extensions (Ctrl+Shift+X)", id: "skills" },
  { icon: Settings, label: "Settings (Ctrl+,)", id: "contact" },
]

const fileIcons: Record<string, string> = {
  tsx: "text-blue-400",
  mdx: "text-orange-400",
  json: "text-yellow-400",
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

  return (
    <>
      <header className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled ? "bg-editor-bg/95 backdrop-blur-xl" : "bg-transparent",
      )}>
        {/* Menu Bar — static labels only */}
        <div className="hidden md:flex h-7 items-center bg-[#3c3c3c] pl-[52px] pr-2 border-b border-[#2d2d2d] select-none">
          {menuItems.map((item) => (
            <span
              key={item}
              className="px-2.5 py-0.5 text-[11px] font-mono text-[#cccccc] cursor-default"
            >
              {item}
            </span>
          ))}
          <span className="ml-auto text-[10px] font-mono text-[#858585]">
            {SITE.tag}
          </span>
        </div>

        {/* Tab Bar */}
        <div className="flex h-11">
          <nav className="flex flex-1 items-stretch h-full overflow-x-auto scrollbar-none bg-editor-bg">
            <a href="#hero" className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-foreground hover:text-primary transition-colors shrink-0 border-r border-[#2d2d2d] bg-[#333333]">
              <span className="text-primary font-bold">{`</>`}</span>
              <span className="text-[#cccccc]">{SITE.tag}</span>
            </a>

            <div className="flex items-stretch">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "")
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "group relative flex items-center gap-1.5 px-3 sm:px-4 text-xs font-mono border-r border-[#2d2d2d] transition-all duration-150 shrink-0",
                      isActive
                        ? "bg-editor-tab-active text-foreground"
                        : "bg-[#2d2d2d] text-[#858585] hover:bg-[#353535] hover:text-[#cccccc]",
                    )}
                  >
                    <div className={cn(
                      "flex items-center gap-1.5 py-1.5",
                      isActive && "border-b-2 border-primary",
                    )}>
                      {link.icon === "folder" ? (
                        <File className="h-3 w-3 text-muted-foreground" />
                      ) : (
                        <File className={cn("h-3 w-3", isActive ? "text-primary" : fileIcons[link.icon] || "text-muted-foreground")} />
                      )}
                      {link.file}
                      {!isActive && (
                        <span className="ml-1 h-2 w-2 rounded-full border border-[#858585]/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </div>
                    <span className={cn(
                      "ml-1 flex h-3.5 w-3.5 items-center justify-center rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#555555]",
                      isActive && "opacity-100",
                    )}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" className="text-[#858585]">
                        <path d="M7.78 2.22a.75.75 0 0 1 0 1.06L6.06 5l1.72 1.72a.75.75 0 0 1-1.06 1.06L5 6.06 3.28 7.78a.75.75 0 0 1-1.06-1.06L3.94 5 2.22 3.28a.75.75 0 0 1 1.06-1.06L5 3.94l1.72-1.72a.75.75 0 0 1 1.06 0z" />
                      </svg>
                    </span>
                  </a>
                )
              })}
            </div>

            {/* Social Icons */}
            <div className="ml-auto hidden md:flex items-center gap-3 px-3 bg-editor-bg">
              <a href={personalLinks.github} target="_blank" rel="noopener noreferrer" className="text-[#858585] transition-all duration-200 hover:text-primary" aria-label="GitHub">
                <GithubIcon className="h-3.5 w-3.5" />
              </a>
              <a href={personalLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#858585] transition-all duration-200 hover:text-primary" aria-label="LinkedIn">
                <LinkedinIcon className="h-3.5 w-3.5" />
              </a>
              <a href={personalLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-[#858585] transition-all duration-200 hover:text-primary" aria-label="Instagram">
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Mobile Toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden ml-auto p-2 text-[#858585] hover:text-[#cccccc] transition-colors" aria-label="Toggle menu">
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Activity Bar — starts below header */}
      <div className="fixed left-0 top-18 bottom-0 z-40 hidden md:flex w-12 flex-col items-center bg-[#333333] border-r border-[#2d2d2d] py-2">
        <div className="flex flex-col items-center gap-1 flex-1">
          {activityItems.map((item) => {
            const Icon = item.icon
            const isActive = activityItems.findIndex((a) => a.id === activeSection) === activityItems.indexOf(item)
            return (
              <a
                key={item.label}
                href={`#${item.id}`}
                className={cn(
                  "relative flex h-9 w-full items-center justify-center transition-all group",
                  isActive && "before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-6 before:w-[2px] before:rounded-r before:bg-primary",
                )}
                title={item.label}
              >
                <div className={cn(
                  "flex h-9 w-9 items-center justify-center rounded transition-all",
                  isActive
                    ? "text-primary"
                    : "text-[#858585] hover:text-[#cccccc]",
                )}>
                  <Icon className="h-5 w-5" />
                </div>
                {/* Tooltip */}
                <div className="absolute left-full ml-2 px-2 py-1 rounded bg-[#252526] border border-[#454545] shadow-xl whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all text-[11px] font-mono text-[#cccccc] z-50">
                  {item.label}
                </div>
              </a>
            )
          })}
        </div>

        {/* Bottom spacer — accounts for status bar */}
        <div className="h-5" />
      </div>

      {/* Mobile Sidebar */}
      <div className={cn(
        "fixed inset-0 z-40 md:hidden transition-all duration-300",
        mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      )}>
        <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
        <aside className="absolute left-0 top-18 bottom-0 w-64 bg-[#252526] border-r border-[#2d2d2d] overflow-y-auto">
          <div className="p-3">
            <p className="text-[11px] font-mono text-[#858585] uppercase tracking-wider mb-2 px-2">EXPLORER</p>
            <div className="space-y-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "")
                return (
                  <a key={link.href} href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2 px-2 py-1.5 text-xs font-mono rounded transition-all",
                      isActive
                        ? "text-[#cccccc] bg-primary/10"
                        : "text-[#858585] hover:text-[#cccccc] hover:bg-[#353535]",
                    )}
                  >
                    <ChevronRight className={cn("h-3 w-3", isActive ? "text-primary" : "text-[#858585]")} />
                    {link.icon === "folder" ? (
                      <File className="h-3 w-3 text-muted-foreground" />
                    ) : (
                      <File className={cn("h-3 w-3", fileIcons[link.icon] || "text-muted-foreground")} />
                    )}
                    {link.file}
                  </a>
                )
              })}
            </div>
          </div>
          <div className="border-t border-[#2d2d2d] p-3 mt-4">
            <p className="text-[11px] font-mono text-[#858585] uppercase tracking-wider mb-2 px-2">LINKS</p>
            <div className="flex gap-3 px-2">
              <a href={personalLinks.github} target="_blank" rel="noopener noreferrer" className="text-[#858585] hover:text-primary transition-colors" aria-label="GitHub">
                <GithubIcon className="h-4 w-4" />
              </a>
              <a href={personalLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#858585] hover:text-primary transition-colors" aria-label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a href={personalLinks.email} className="text-[#858585] hover:text-primary transition-colors" aria-label="Email">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}
