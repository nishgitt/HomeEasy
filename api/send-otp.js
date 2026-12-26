import crypto from 'crypto'

const getSecret = () => process.env.OTP_SECRET || process.env.RESEND_API_KEY || 'homeez-dev-otp'
const hashCode = code => crypto.createHash('sha256').update(String(code)).digest('hex')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})
    const email = String(body.email || '').trim().toLowerCase()
    const name = String(body.name || 'Home EZ user').trim()
    if (!email || !email.includes('@')) {
      return res.status(400).json({ ok: false, error: 'Valid email is required.' })
    }

    const code = String(crypto.randomInt(100000, 999999))
    const exp = Date.now() + 5 * 60 * 1000
    const payload = Buffer.from(JSON.stringify({ email, exp, codeHash: hashCode(code) })).toString('base64url')
    const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url')
    const token = `${payload}.${sig}`

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      return res.status(200).json({
        ok: true,
        sent: false,
        token,
        previewCode: code,
        notice: 'RESEND_API_KEY is not set. Use the demo code below to continue.'
      })
    }

    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        from: 'Home EZ <onboarding@resend.dev>',
        to: [email],
        subject: 'Your Home EZ Sign-In OTP',
        html: `<div style="font-family:Arial,sans-serif;max-width:460px;margin:auto;padding:24px;border:1px solid #e9e6e2;border-radius:10px;color:#1b1a19"><h2 style="margin:0 0 8px;font-size:20px">Home <span style="color:#e63946">EZ</span> Verification</h2><p style="margin:0 0 16px;font-size:14px;color:#555">Hi ${name}, use the code below to finish signing in:</p><div style="font-size:32px;font-weight:800;letter-spacing:6px;padding:14px 18px;background:#faf9f7;border:1px solid #e5e2dd;border-radius:8px;text-align:center">${code}</div><p style="margin:16px 0 0;font-size:12px;color:#777">This code expires in 5 minutes. If you didn’t request this, you can safely ignore this email.</p></div>`
      })
    })

    if (!emailRes.ok) {
      const errData = await emailRes.json().catch(() => ({}))
      return res.status(200).json({
        ok: true,
        sent: false,
        token,
        previewCode: code,
        notice: errData?.message || 'Could not deliver email via Resend sandbox. Use the demo code below to continue.'
      })
    }

    const data = await emailRes.json().catch(() => ({}))
    return res.status(200).json({
      ok: true,
      sent: true,
      id: data?.id || null,
      token
    })
  } catch {
    return res.status(500).json({ ok: false, error: 'Could not generate verification code. Please try again.' })
  }
}
