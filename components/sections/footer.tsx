"use client"

import { Mail, ExternalLink } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { SITE, COMPANY } from "@/lib/constants"
import { personalLinks, companyLinks } from "@/data/links"
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/lib/icons"

function FooterLink({ href, icon: Icon, label, external }: { href: string; icon: React.ComponentType<{ className?: string }>; label: string; external?: boolean }) {
  const Comp = external ? "a" : "a"
  return (
    <Comp
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-2 text-sm text-muted-foreground transition-all duration-200 hover:text-foreground w-fit"
    >
      <Icon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary" />
      <span className="relative">
        {label}
        <span className="absolute -bottom-px left-0 right-0 h-px bg-primary/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
      </span>
    </Comp>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="mb-2 text-lg font-bold group w-fit">
              <span className="text-primary font-mono transition-all duration-300 group-hover:shadow-[0_0_10px_rgba(124,58,237,0.5)]">{`</>`}</span> {SITE.tag}
            </p>
            <p className="text-sm text-muted-foreground">{SITE.role}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {SITE.footerPhrase}
            </p>
          </div>

          <div>
            <p className="mb-3 font-semibold text-sm font-heading">{COMPANY.name}</p>
            <div className="flex flex-col gap-2">
              <FooterLink href={companyLinks.github} icon={GithubIcon} label="GitHub da Empresa" external />
              <FooterLink href={companyLinks.website} icon={ExternalLink} label="Site" external />
            </div>
          </div>

          <div>
            <p className="mb-3 font-semibold text-sm font-heading">Links</p>
            <div className="flex flex-col gap-2">
              <FooterLink href={personalLinks.github} icon={GithubIcon} label="GitHub Pessoal" external />
              <FooterLink href={personalLinks.linkedin} icon={LinkedinIcon} label="LinkedIn" external />
              <FooterLink href={personalLinks.instagram} icon={InstagramIcon} label="Instagram" external />
              <FooterLink href={personalLinks.email} icon={Mail} label="Email" />
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} {SITE.name} &middot; {COMPANY.name}
        </p>
      </div>
    </footer>
  )
}
