"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { WhatsappIcon } from "@/lib/icons"
import { personalLinks } from "@/data/links"
import { cn } from "@/lib/utils"

interface FormData {
  name: string
  company: string
  email: string
  subject: string
  type: string
  description: string
}

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    subject: "",
    type: "",
    description: "",
  })

  const updateField = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.type || !form.description) return
    setSending(true)

    const lines = [
      `*Novo contato pelo portfólio*`,
      ``,
      `*Nome:* ${form.name}`,
      form.company ? `*Empresa:* ${form.company}` : "",
      `*Email:* ${form.email}`,
      form.subject ? `*Assunto:* ${form.subject}` : "",
      `*Tipo:* ${form.type}`,
      ``,
      `*Mensagem:*`,
      form.description,
    ]

    const text = lines.filter(Boolean).join("\n")
    const encoded = encodeURIComponent(text)
    const url = `${personalLinks.whatsapp}?text=${encoded}`

    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer")
      setSending(false)
      setOpen(false)
      setForm({ name: "", company: "", email: "", subject: "", type: "", description: "" })
    }, 600)
  }

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-50">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <motion.button
            aria-label="WhatsApp"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.4, ease: "easeOut" }}
            className={cn(
              "group relative flex h-14 w-14 items-center justify-center rounded-full",
              "bg-[#25D366] text-white shadow-lg transition-all duration-300",
              "hover:scale-110 hover:shadow-[0_0_24px_rgba(37,211,102,0.5)]",
              "cursor-pointer",
            )}
          >
            <WhatsappIcon className="h-7 w-7" />
            <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-foreground/10 backdrop-blur-md px-3 py-1.5 text-sm text-foreground opacity-0 transition-all duration-200 group-hover:opacity-100 md:block">
              Fale comigo
            </span>
          </motion.button>
        </Dialog.Trigger>

        <AnimatePresence>
          {open && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                />
              </Dialog.Overlay>
              <Dialog.Content asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className={cn(
                    "fixed left-1/2 top-1/2 z-50 w-[90vw] max-w-lg -translate-x-1/2 -translate-y-1/2",
                    "rounded-2xl border border-border bg-background p-6 shadow-2xl",
                    "max-h-[90vh] overflow-y-auto",
                  )}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]">
                        <WhatsappIcon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <Dialog.Title className="text-base font-semibold font-heading">
                          Fale comigo
                        </Dialog.Title>
                        <p className="text-xs text-muted-foreground">
                          Respondo em até 24h
                        </p>
                      </div>
                    </div>
                    <Dialog.Close className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                      </svg>
                    </Dialog.Close>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="wa-name" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                          Nome <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="wa-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          placeholder="Seu nome completo"
                          className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label htmlFor="wa-company" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                          Empresa <span className="text-muted-foreground/50">(opcional)</span>
                        </label>
                        <input
                          id="wa-company"
                          type="text"
                          value={form.company}
                          onChange={(e) => updateField("company", e.target.value)}
                          placeholder="Sua empresa"
                          className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="wa-email" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                          Email <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="wa-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          placeholder="seu@email.com"
                          className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label htmlFor="wa-subject" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                          Assunto
                        </label>
                        <input
                          id="wa-subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => updateField("subject", e.target.value)}
                          placeholder="Ex: Landing Page"
                          className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="wa-type" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                        Tipo de contato <span className="text-red-400">*</span>
                      </label>
                      <select
                        id="wa-type"
                        required
                        value={form.type}
                        onChange={(e) => updateField("type", e.target.value)}
                        className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="" disabled>Selecione o tipo</option>
                        <option value="Contratar para serviço">Contratar para serviço</option>
                        <option value="Orçamento">Orçamento</option>
                        <option value="Oferta de trabalho">Oferta de trabalho</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="wa-description" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                        Descrição <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="wa-description"
                        rows={4}
                        required
                        value={form.description}
                        onChange={(e) => updateField("description", e.target.value)}
                        placeholder="Conte um pouco sobre o que você precisa..."
                        className="w-full resize-none rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!form.name || !form.email || !form.type || !form.description || sending}
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all",
                        "bg-[#25D366] text-white hover:bg-[#20bd5a]",
                        "disabled:cursor-not-allowed disabled:opacity-50",
                      )}
                    >
                      {sending ? (
                        <span className="flex items-center gap-2">
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Abrindo WhatsApp...
                        </span>
                      ) : (
                        <>
                          <WhatsappIcon className="h-4 w-4" />
                          Enviar via WhatsApp
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </div>
  )
}
