import 'server-only'
import nodemailer from 'nodemailer'
import { firm } from '@/lib/content'

export const mailConfigured = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD)

function getTransport() {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return null
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass: pass.replace(/\s+/g, '') },
  })
}

export async function sendOtpEmail(to: string, code: string): Promise<{ sent: boolean; reason?: string }> {
  const transport = getTransport()
  if (!transport) return { sent: false, reason: 'Email service not configured' }
  try {
    await transport.sendMail({
      from: `${firm.name} <${process.env.GMAIL_USER}>`,
      to,
      subject: `Your sign-in code is ${code}`,
      html: `
        <div style="font-family:Arial,sans-serif;color:#0D1B2A;line-height:1.6;max-width:480px">
          <h2 style="margin:0 0 12px">${firm.name}</h2>
          <p>Your one-time sign-in code is:</p>
          <p style="font-size:30px;font-weight:bold;letter-spacing:8px;margin:18px 0">${code}</p>
          <p style="font-size:13px;color:#555">This code expires in 10 minutes. If you did not request this, you can safely ignore this email.</p>
        </div>`,
    })
    return { sent: true }
  } catch (e) {
    return { sent: false, reason: e instanceof Error ? e.message : 'Unknown email error' }
  }
}

// Notification emails deliberately contain no attachment and no document title —
// only a prompt to log in — so confidential details never travel by email.
export async function sendNewDocumentEmail(to: string): Promise<{ sent: boolean; reason?: string }> {
  const transport = getTransport()
  if (!transport) return { sent: false, reason: 'Email service not configured' }
  const portalUrl = `${firm.website}/portal`
  try {
    await transport.sendMail({
      from: `${firm.name} <${process.env.GMAIL_USER}>`,
      to,
      subject: 'A new document is available in your client portal',
      html: `
        <div style="font-family:Arial,sans-serif;color:#0D1B2A;line-height:1.6;max-width:520px">
          <h2 style="margin:0 0 12px">${firm.name}</h2>
          <p>Hello,</p>
          <p>A new document has been added to your secure client portal.</p>
          <p><a href="${portalUrl}" style="display:inline-block;background:#C8973A;color:#0D1B2A;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold">View my documents</a></p>
          <p style="font-size:13px;color:#555">Sign in with this email address — you will receive a one-time code. For your security, we never send documents as email attachments.</p>
          <p style="font-size:13px;color:#555">${firm.fullName}<br/>${firm.phone} · ${firm.email}</p>
        </div>`,
    })
    return { sent: true }
  } catch (e) {
    return { sent: false, reason: e instanceof Error ? e.message : 'Unknown email error' }
  }
}
