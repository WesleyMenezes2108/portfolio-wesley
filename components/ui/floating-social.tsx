"use client"

import { WhatsAppForm } from "@/components/ui/whatsapp-form"

export function FloatingSocial() {
  return (
    <div className="fixed right-4 bottom-28 z-40 flex flex-col gap-3">
      <WhatsAppForm />
    </div>
  )
}
