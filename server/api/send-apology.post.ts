import { Resend } from 'resend'

// --- 1. CONFIGURATION & HELPERS ---

// In-memory rate limiter
// For a single instance/container, this Map works perfectly.
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour
const MAX_ATTEMPTS = 5
const ipRequestCounts = new Map<string, { count: number; expires: number }>()

// HTML Escaping to prevent XSS injection in your email client
const escapeHtml = (unsafe: string) => {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export default defineEventHandler(async (event) => {
  // --- 2. SECURITY CHECKS ---

  // Check API Key existence
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('❌ Missing RESEND_API_KEY')
    throw createError({ statusCode: 500, statusMessage: 'Server Config Error' })
  }

  // Rate Limiting
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const now = Date.now()
  const record = ipRequestCounts.get(ip)

  if (record) {
    if (now > record.expires) {
      // Reset expired record
      ipRequestCounts.set(ip, { count: 1, expires: now + RATE_LIMIT_WINDOW })
    } else if (record.count >= MAX_ATTEMPTS) {
      // Block request
      throw createError({
        statusCode: 429,
        statusMessage: 'You are doing that too much. Please wait an hour.',
      })
    } else {
      record.count++
    }
  } else {
    // New visitor
    ipRequestCounts.set(ip, { count: 1, expires: now + RATE_LIMIT_WINDOW })
  }

  // Cleanup memory occasionally
  if (ipRequestCounts.size > 1000) ipRequestCounts.clear()

  // --- 3. INPUT VALIDATION ---

  const rawBody = await readBody(event)

  // Create a clean object (Type Safety & Trimming)
  const body = {
    email: String(rawBody.email || '').trim(),
    message: String(rawBody.message || '').trim(),
    website_url: rawBody.website_url, // Honeypot 1
    confirm_email: rawBody.confirm_email, // Honeypot 2
  }

  // A. Honeypot Check (Bot Trap)
  // If these fields are filled, it's a bot. Silently return success to fool them.
  if (body.website_url || body.confirm_email) {
    return { success: true }
  }

  // B. Required Fields
  if (!body.email || !body.message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and Message are required.',
    })
  }

  // C. Length Limits
  if (body.message.length > 5000) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Message is too long.',
    })
  }
  if (body.email.length > 100) {
    throw createError({ statusCode: 400, statusMessage: 'Email is too long.' })
  }

  // D. Email Format Check
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  if (!emailRegex.test(body.email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid email address.',
    })
  }

  // --- 4. SENDING EMAIL ---

  const safeEmail = escapeHtml(body.email)
  const safeMessage = escapeHtml(body.message)

  // Initialize Resend here (safe from startup crashes)
  const resend = new Resend(apiKey)

  try {
    const data = await resend.emails.send({
      from: 'Portfolio <portfolio@taylr.dev>',
      to: 'imsorry@taylr.dev',
      headers: {
        'Reply-To': body.email, // Allows you to reply to the user directly
      },
      subject: '🚨 New Apology (Site Destruction Incident)',
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; max-width: 600px;">
          <h2 style="color: #ef4444; margin-top: 0;">Someone broke the site.</h2>
          <p><strong>Culprit:</strong> ${safeEmail}</p>
          <p><strong>IP:</strong> ${ip}</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p><strong>Apology:</strong></p>
          <blockquote style="background: #f3f4f6; padding: 15px; border-left: 4px solid #ef4444; margin: 0;">
            ${safeMessage.replace(/\n/g, '<br>')}
          </blockquote>
        </div>
      `,
    })

    if (data.error) {
      console.error('Resend API Error:', data.error)
      throw createError({
        statusCode: 400,
        statusMessage: 'Email provider rejected request',
      })
    }

    return { success: true }
  } catch (error) {
    console.error('Server Error:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
    })
  }
})
