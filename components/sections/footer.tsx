"use client"

import { Mail, ExternalLink } from "lucide-react"
import { SITE, COMPANY } from "@/lib/constants"
import { personalLinks, companyLinks } from "@/data/links"
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/lib/icons"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="mb-2 font-mono text-sm font-bold group w-fit">
              <span className="text-primary">{`</>`}</span> {SITE.tag}
            </p>
            <p className="text-xs text-muted-foreground font-mono">{SITE.role}</p>
            <p className="mt-1 text-xs text-muted-foreground font-mono">
              {SITE.footerPhrase}
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">{COMPANY.name}</p>
            <div className="flex flex-col gap-1.5">
              <a
                href={companyLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-xs font-mono text-muted-foreground transition-all duration-200 hover:text-foreground w-fit"
              >
                <GithubIcon className="h-3 w-3 transition-colors group-hover:text-primary" />
                GitHub da Empresa
              </a>
              <a
                href={companyLinks.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-xs font-mono text-muted-foreground transition-all duration-200 hover:text-foreground w-fit"
              >
                <ExternalLink className="h-3 w-3 transition-colors group-hover:text-primary" />
                Site
              </a>
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">Links</p>
            <div className="flex flex-col gap-1.5">
              <a href={personalLinks.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-xs font-mono text-muted-foreground transition-all duration-200 hover:text-foreground w-fit">
                <GithubIcon className="h-3 w-3 transition-colors group-hover:text-primary" />
                GitHub Pessoal
              </a>
              <a href={personalLinks.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-xs font-mono text-muted-foreground transition-all duration-200 hover:text-foreground w-fit">
                <LinkedinIcon className="h-3 w-3 transition-colors group-hover:text-primary" />
                LinkedIn
              </a>
              <a href={personalLinks.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-xs font-mono text-muted-foreground transition-all duration-200 hover:text-foreground w-fit">
                <InstagramIcon className="h-3 w-3 transition-colors group-hover:text-primary" />
                Instagram
              </a>
              <a href={personalLinks.email} className="group flex items-center gap-2 text-xs font-mono text-muted-foreground transition-all duration-200 hover:text-foreground w-fit">
                <Mail className="h-3 w-3 transition-colors group-hover:text-primary" />
                Email
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="status-bar">
        <div className="flex items-center gap-3">
          <span>{`</>`}</span>
          <span>{SITE.tag}</span>
          <span className="hidden sm:inline">main*</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">UTF-8</span>
          <span className="hidden sm:inline">TypeScript JSX</span>
          <span>© {currentYear}</span>
        </div>
      </div>
    </footer>
  )
}
