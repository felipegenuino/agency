// app/contact/page.tsx
'use client'
import * as Dialog from '@radix-ui/react-dialog'
import { useState } from 'react'

export default function Page() {
  const [open, setOpen] = useState(false)
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
    setOpen(true)
    e.currentTarget.reset()
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-semibold">Contato</h1>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
        <input name="name" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3" placeholder="Seu nome" required />
        <input name="email" type="email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3" placeholder="Email" required />
        <textarea name="msg" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 min-h-40" placeholder="Conte sobre seu projeto" required />
        <button className="px-5 py-3 rounded-xl bg-violet-600 text-white">Enviar</button>
      </form>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/70" />
          <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 w-[90vw] max-w-md">
            <Dialog.Title className="text-lg font-medium">Obrigado!</Dialog.Title>
            <Dialog.Description className="text-sm text-neutral-400 mt-2">Recebemos sua mensagem e retornaremos em breve.</Dialog.Description>
            <button className="mt-6 px-4 py-2 rounded-xl border border-white/10" onClick={() => setOpen(false)}>Fechar</button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}