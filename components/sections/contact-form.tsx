"use client"

import { useState, type FormEvent } from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useScrollAnimation, scaleIn } from "@/hooks/use-scroll-animation"

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

type SubmitStatus = "idle" | "loading" | "success" | "error"

export function ContactForm() {
  const { ref, isInView } = useScrollAnimation()
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!form.name.trim()) newErrors.name = "Nome é obrigatório"
    if (!form.email.trim()) {
      newErrors.email = "Email é obrigatório"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email inválido"
    }
    if (!form.subject.trim()) newErrors.subject = "Assunto é obrigatório"
    if (!form.message.trim()) {
      newErrors.message = "Mensagem é obrigatória"
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Mensagem deve ter pelo menos 10 caracteres"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus("loading")
    setErrorMessage("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Erro ao enviar mensagem")
      }

      setStatus("success")
      setForm({ name: "", email: "", subject: "", message: "" })
      setErrors({})

      setTimeout(() => setStatus("idle"), 5000)
    } catch (err) {
      setStatus("error")
      setErrorMessage(
        err instanceof Error ? err.message : "Erro ao enviar mensagem",
      )
    }
  }

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={scaleIn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-12 text-center"
        >
          <Badge variant="development" className="mb-4">
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
            Contato
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Entre em{" "}
            <span className="text-gradient">
              contato
            </span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Tem um projeto em mente? Vamos conversar.
          </p>
        </motion.div>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="card-glass mx-auto max-w-lg rounded-2xl p-10 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 400, damping: 15 }}
            >
              <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-accent" />
            </motion.div>
            <h3 className="mb-2 text-xl font-semibold font-heading">Mensagem enviada!</h3>
            <p className="text-muted-foreground">
              Obrigado pelo contato. Responderei em breve.
            </p>
          </motion.div>
        ) : (
          <motion.form
            variants={scaleIn}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            onSubmit={handleSubmit}
            className="card-glass mx-auto max-w-lg rounded-2xl p-6 sm:p-8"
          >
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-6 flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </motion.div>
            )}

            <div className="mb-4">
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium"
              >
                Nome
              </label>
              <Input
                id="name"
                placeholder="Seu nome"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                disabled={status === "loading"}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400">{errors.name}</p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                disabled={status === "loading"}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="subject"
                className="mb-1.5 block text-sm font-medium"
              >
                Assunto
              </label>
              <Input
                id="subject"
                placeholder="Ex: Projeto de SaaS"
                value={form.subject}
                onChange={(e) => updateField("subject", e.target.value)}
                disabled={status === "loading"}
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium"
              >
                Mensagem
              </label>
              <Textarea
                id="message"
                placeholder="Conte sobre seu projeto ou ideia..."
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                disabled={status === "loading"}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Enviar mensagem
                </>
              )}
            </Button>
          </motion.form>
        )}
      </div>
    </section>
  )
}
