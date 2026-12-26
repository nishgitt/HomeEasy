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
    const channel = body.channel === 'phone' ? 'phone' : 'email'
    const rawTarget = String(body.target || body.email || body.phone || '').trim()
    const target = channel === 'email' ? rawTarget.toLowerCase() : rawTarget.replace(/\s+/g, '')
    const name = String(body.name || 'Home EZ user').trim()

    if (channel === 'email' && (!target || !target.includes('@'))) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' })
    }
    if (channel === 'phone' && target.replace(/\D/g, '').length < 8) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid phone number.' })
    }

    const code = String(crypto.randomInt(100000, 999999))
    const exp = Date.now() + 10 * 60 * 1000
    const payload = Buffer.from(JSON.stringify({ target, channel, exp, codeHash: hashCode(code) })).toString('base64url')
    const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url')
    const token = `${payload}.${sig}`

    console.log(`[Home EZ OTP] ${channel} target=${target} code=${code} (expires in 10 min)`)

    if (channel === 'phone') {
      return res.status(200).json({
        ok: true,
        sent: false,
        channel,
        token,
        previewCode: code,
        notice: 'SMS gateway is not configured yet. Use this dev OTP code:'
      })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      return res.status(200).json({
        ok: true,
        sent: false,
        channel,
        token,
        previewCode: code,
        notice: 'RESEND_API_KEY is not set. Use this dev OTP code:'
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
        to: [target],
        subject: 'Your Home EZ Verification Code',
        html: `<div style="font-family:Arial,sans-serif;max-width:460px;margin:auto;padding:24px;border:1px solid #e9e6e2;border-radius:10px;color:#1b1a19"><h2 style="margin:0 0 8px;font-size:20px">Home <span style="color:#e63946">EZ</span> Verification</h2><p style="margin:0 0 16px;font-size:14px;color:#555">Hi ${name}, use the code below to verify your account:</p><div style="font-size:32px;font-weight:800;letter-spacing:6px;padding:14px 18px;background:#faf9f7;border:1px solid #e5e2dd;border-radius:8px;text-align:center">${code}</div><p style="margin:16px 0 0;font-size:12px;color:#777">This code expires in 10 minutes. If you didn’t request this, you can safely ignore this email.</p></div>`
      })
    })

    if (!emailRes.ok) {
      const errData = await emailRes.json().catch(() => ({}))
      return res.status(200).json({
        ok: true,
        sent: false,
        channel,
        token,
        previewCode: code,
        notice: errData?.message || 'Resend sandbox could not deliver to this email. Use this dev OTP code:'
      })
    }

    const data = await emailRes.json().catch(() => ({}))
    return res.status(200).json({
      ok: true,
      sent: true,
      channel,
      id: data?.id || null,
      token
    })
  } catch {
    return res.status(500).json({ ok: false, error: 'Could not generate verification code. Please try again.' })
  }
}
