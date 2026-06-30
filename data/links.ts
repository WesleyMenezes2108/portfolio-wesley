export interface PersonalLinks {
  github: string
  linkedin: string
  email: string
  portfolio: string
  instagram: string
  whatsapp: string
}

export interface CompanyLinks {
  name: string
  github: string
  website: string
  email: string
}

export const personalLinks: PersonalLinks = {
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/SEU_USUARIO",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/in/SEU_PERFIL",
  email: `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || "seuemail@email.com"}`,
  portfolio: process.env.NEXT_PUBLIC_PORTFOLIO_URL || "https://seuportfolio.vercel.app",
  instagram: `https://instagram.com/${(process.env.NEXT_PUBLIC_INSTAGRAM_USERNAME || "SEU_USUARIO").replace("@", "")}`,
  whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511999999999"}`,
}

export const companyLinks: CompanyLinks = {
  name: "WGM Tech Desenvolvimentos",
  github: process.env.NEXT_PUBLIC_COMPANY_GITHUB || "https://github.com/GITHUB_DA_EMPRESA",
  website: process.env.NEXT_PUBLIC_COMPANY_WEBSITE || "https://site-da-empresa.com",
  email: `mailto:${process.env.NEXT_PUBLIC_COMPANY_EMAIL || "contato@empresa.com"}`,
}
