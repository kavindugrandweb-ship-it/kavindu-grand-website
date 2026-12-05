// POST /api/enquiry  (Next.js route handler, runs on the server only)
//
// Sends the enquiry by EMAIL ONLY, through Resend. Nothing here touches WhatsApp.
// Secrets stay on the server: RESEND_API_KEY is never exposed to the browser.
//
// Environment variables (see .env.example):
//   RESEND_API_KEY        required, from https://resend.com
//   ENQUIRY_TO_EMAIL      required, the inbox that receives enquiries (comma separated for several)
//   ENQUIRY_FROM_EMAIL    optional, a sender on a domain verified in Resend
//   ENQUIRY_DRY_RUN       optional, "true" logs the enquiry instead of sending (for testing)
import { validateEnquiry } from '../../../shared/enquiryValidation.js'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const MIN_FILL_MS = 2000
const hits = new Map() // best-effort per-instance rate limit

const send = (status, body, headers = {}) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ').trim()

function toWhatsAppNumber(phone) {
  const raw = String(phone || '').trim()
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  if (raw.startsWith('+')) return digits
  if (digits.startsWith('00')) return digits.slice(2)
  if (digits.startsWith('0') && digits.length === 10) return `94${digits.slice(1)}`
  return digits
}

function buildEnquiryHtml(data, rows) {
  const detailRows = rows
    .map(([label, value]) => {
      const display =
        label === 'Email'
          ? `<a href="mailto:${esc(value)}" style="color:#8E0D14;text-decoration:none;font-weight:600;">${esc(value)}</a>`
          : label === 'Phone'
            ? `<a href="tel:${esc(String(value).replace(/\s+/g, ''))}" style="color:#0B0B0D;text-decoration:none;font-weight:600;">${esc(value)}</a>`
            : `<span style="color:#0B0B0D;font-weight:600;">${esc(value)}</span>`
      return `<tr>
        <td style="padding:13px 0;border-bottom:1px solid #EAE2CE;width:165px;vertical-align:top;font-size:11px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#7A5F12;">${esc(label)}</td>
        <td style="padding:13px 0;border-bottom:1px solid #EAE2CE;vertical-align:top;font-size:14px;line-height:1.5;">${display}</td>
      </tr>`
    })
    .join('')

  const summary = [data.type, data.date || 'Date flexible', data.guests ? `${data.guests} guests` : null]
    .filter(Boolean)
    .map(esc)
    .join(' &nbsp;&bull;&nbsp; ')

  const messageHtml = data.message
    ? esc(data.message)
    : '<span style="color:#7A5F12;font-style:italic;">No additional message provided.</span>'

  const replySubject = encodeURIComponent(`Re: Your enquiry with Kavindu Grand${data.type ? ` (${data.type})` : ''}`)
  const telHref = `tel:${esc(String(data.phone).replace(/[^\d+]/g, ''))}`
  const waNum = toWhatsAppNumber(data.phone)
  const waText = encodeURIComponent(
    `Hello ${data.name}, thank you for contacting Kavindu Grand Banquet Hall regarding your ${data.type}${data.date ? ` on ${data.date}` : ''}.`
  )

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background-color:#EFE8D6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#0B0B0D;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#EFE8D6;padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#FBF8F1;border:1px solid #DFD3B4;">
          <!-- Header -->
          <tr>
            <td style="background-color:#2A0409;padding:34px 36px 28px;border-bottom:3px solid #D4AF37;text-align:center;">
              <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#D4AF37;">Kavindu Grand Banquet Hall</p>
              <h1 style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:400;line-height:1.2;color:#F8F4EA;">New Website Enquiry</h1>
              <p style="margin:0;font-size:13px;line-height:1.5;color:#EBD58A;">${summary}</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:30px 36px 12px;">
              <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#4B443B;">
                You have received a new celebration enquiry from <strong style="color:#0B0B0D;">${esc(data.name)}</strong>.
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #EAE2CE;">
                ${detailRows}
              </table>
            </td>
          </tr>
          <!-- Message -->
          <tr>
            <td style="padding:18px 36px 8px;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#7A5F12;">Guest Message</p>
              <div style="background-color:#F8F4EA;border-left:3px solid #8E0D14;padding:16px 18px;font-size:14px;line-height:1.65;color:#0B0B0D;white-space:pre-wrap;">${messageHtml}</div>
            </td>
          </tr>
          <!-- CTA -->
          <tr>
            <td style="padding:26px 36px 34px;text-align:center;">
              <p style="margin:0 0 14px;font-size:11px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#7A5F12;">Quick Contact</p>
              <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">
                <tr>
                  <td style="padding:4px 5px;">
                    <a href="mailto:${esc(data.email)}?subject=${replySubject}" style="display:inline-block;background-color:#8E0D14;color:#F8F4EA;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:13px 20px;border:1px solid #8E0D14;">
                      Reply Email
                    </a>
                  </td>
                  ${waNum ? `<td style="padding:4px 5px;">
                    <a href="https://wa.me/${esc(waNum)}?text=${waText}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#166534;color:#F8F4EA;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:13px 20px;border:1px solid #166534;">
                      WhatsApp
                    </a>
                  </td>` : ''}
                  <td style="padding:4px 5px;">
                    <a href="${telHref}" style="display:inline-block;background-color:#2A0409;color:#EBD58A;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:13px 20px;border:1px solid #D4AF37;">
                      Call Guest
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:#F8F4EA;padding:18px 36px;border-top:1px solid #EAE2CE;text-align:center;">
              <p style="margin:0;font-size:12px;line-height:1.6;color:#7A5F12;">
                Sent via the Kavindu Grand website enquiry form &bull; Reply directly to this email to respond to ${esc(data.name)}.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k)
  return list.length > MAX_PER_WINDOW
}

export async function GET() {
  return send(405, { ok: false, message: 'Method not allowed.' }, { Allow: 'POST' })
}

export async function POST(request) {
  // Same-origin only: blocks other sites from posting to this endpoint from a browser.
  const origin = request.headers.get('origin')
  if (origin) {
    try { if (new URL(origin).host !== request.headers.get('host')) return send(403, { ok: false, message: 'Request not allowed.' }) } catch { return send(403, { ok: false, message: 'Request not allowed.' }) }
  }

  let body
  try {
    const raw = await request.text()
    if (raw.length > 20000) throw new Error('too large')
    body = raw ? JSON.parse(raw) : {}
  } catch { return send(400, { ok: false, message: 'We could not read your enquiry. Please try again.' }) }
  if (!body || typeof body !== 'object') return send(400, { ok: false, message: 'We could not read your enquiry. Please try again.' })

  const ip = String(request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown').split(',')[0].trim()
  if (limited(ip)) return send(429, { ok: false, message: 'You have sent several enquiries in a short time. Please wait a few minutes and try again.' })

  // Honeypot: bots fill the hidden field. Pretend success so they learn nothing.
  if (body.website) return send(200, { ok: true })
  if (Number(body.elapsed) < MIN_FILL_MS) return send(429, { ok: false, message: 'That was very quick. Please check your details and send again.' })

  const { ok, errors, data } = validateEnquiry(body)
  if (!ok) return send(400, { ok: false, errors, message: 'Please check the highlighted fields.' })

  const subject = oneLine(`New enquiry: ${data.type}${data.date ? ' on ' + data.date : ''} from ${data.name}`).slice(0, 180)
  const rows = [
    ['Name', data.name], ['Email', data.email], ['Phone', data.phone], ['Event type', data.type],
    ['Preferred date', data.date || 'Not decided yet'], ['Expected guests', data.guests || 'Not sure yet'],
    ...(data.package ? [['Package of interest', data.package]] : []),
  ]
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nMessage:\n${data.message || '(none)'}\n`
  const html = buildEnquiryHtml(data, rows)

  if (process.env.ENQUIRY_DRY_RUN === 'true') {
    console.log('[enquiry:dry-run]', subject, '\n' + text)
    return send(200, { ok: true, dryRun: true })
  }

  const key = process.env.RESEND_API_KEY
  const to = (process.env.ENQUIRY_TO_EMAIL || '').split(',').map((s) => s.trim()).filter(Boolean)
  if (!key || !to.length) {
    console.error('[enquiry] RESEND_API_KEY or ENQUIRY_TO_EMAIL is not set')
    return send(503, { ok: false, message: 'Online enquiries are not switched on yet.' })
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || 'Kavindu Grand Website <onboarding@resend.dev>',
        to,
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    })
    if (!r.ok) { console.error('[enquiry] Resend error', r.status, await r.text().catch(() => '')); return send(502, { ok: false, message: 'We could not send your enquiry just now.' }) }
    return send(200, { ok: true })
  } catch (e) {
    console.error('[enquiry] send failed', e)
    return send(502, { ok: false, message: 'We could not send your enquiry just now.' })
  }
}
