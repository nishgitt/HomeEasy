import crypto from 'crypto'

const getSecret = () => process.env.OTP_SECRET || process.env.RESEND_API_KEY || 'homeez-dev-otp'
const hashCode = code => crypto.createHash('sha256').update(String(code)).digest('hex')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ verified: false, error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})
    const email = String(body.email || '').trim().toLowerCase()
    const code = String(body.code || '').trim()
    const token = String(body.token || '')

    if (!email || !code || !token.includes('.')) {
      return res.status(400).json({ verified: false, error: 'Enter the 6-digit verification code.' })
    }

    const [payload, sig] = token.split('.')
    const expectedSig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url')
    const sigBuf = Buffer.from(sig)
    const expBuf = Buffer.from(expectedSig)
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return res.status(400).json({ verified: false, error: 'Invalid verification session. Please resend the code.' })
    }

    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    if (Date.now() > Number(data.exp)) {
      return res.status(400).json({ verified: false, error: 'This code has expired. Please resend a new one.' })
    }

    if (data.email !== email || data.codeHash !== hashCode(code)) {
      return res.status(400).json({ verified: false, error: 'Incorrect verification code. Please try again.' })
    }

    return res.status(200).json({ verified: true })
  } catch {
    return res.status(400).json({ verified: false, error: 'Could not verify code. Please try again.' })
  }
}
