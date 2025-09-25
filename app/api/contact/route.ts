// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { name, email, msg } = await req.json()
  // TODO: integrar com Resend, Mailgun, Slack webhook, etc.
  console.log('Novo contato:', { name, email, msg })
  return NextResponse.json({ ok: true })
}