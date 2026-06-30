import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name?.trim()) {
      return NextResponse.json({ error: "Nome é obrigatório" }, { status: 400 })
    }
    if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 })
    }
    if (!subject?.trim()) {
      return NextResponse.json({ error: "Assunto é obrigatório" }, { status: 400 })
    }
    if (!message?.trim() || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Mensagem deve ter pelo menos 10 caracteres" },
        { status: 400 },
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    const contactEmail = process.env.CONTACT_EMAIL

    if (apiKey && contactEmail) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            from: `Portfolio <onboarding@resend.dev>`,
            to: contactEmail,
            replyTo: email,
            subject: `[Portfolio] ${subject}`,
            html: `
              <h2>Novo contato do portfolio</h2>
              <p><strong>Nome:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Assunto:</strong> ${subject}</p>
              <p><strong>Mensagem:</strong></p>
              <p>${message.replace(/\n/g, "<br>")}</p>
            `,
          }),
        })

        if (!res.ok) {
          const err = await res.text()
          console.error("Resend error:", err)
        }
      } catch (err) {
        console.error("Failed to send email:", err)
      }
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    )
  }
}
