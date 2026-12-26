import crypto from 'crypto'
import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')

function isReadOnlyFs() {
  return Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME)
}

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, '[]', 'utf8')
  }
}

function readUsers() {
  try {
    ensureStore()
    const raw = fs.readFileSync(USERS_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeUsers(users) {
  ensureStore()
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8')
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex')
  return { salt, hash }
}

function verifyPassword(password, salt, storedHash) {
  const candidate = crypto.scryptSync(String(password), salt, 64)
  const expected = Buffer.from(storedHash, 'hex')
  return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected)
}

function publicUser(user) {
  const { passwordHash, salt, password, ...safe } = user
  return safe
}

export default async function handler(req, res) {
  if (isReadOnlyFs()) {
    return res.status(503).json({ ok: false, fallback: true, error: 'Local file storage unavailable on serverless.' })
  }
  if (req.method === 'GET') {
    const users = readUsers().map(publicUser)
    return res.status(200).json({ ok: true, users })
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})
    const action = String(body.action || '').trim().toLowerCase()
    const email = String(body.email || '').trim().toLowerCase()
    const password = String(body.password || '')

    if (!email || !email.includes('@')) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' })
    }

    const users = readUsers()

    if (action === 'register') {
      const name = String(body.name || '').trim()
      if (!name) {
        return res.status(400).json({ ok: false, error: 'Please enter your name.' })
      }
      if (password.length < 6) {
        return res.status(400).json({ ok: false, error: 'Use a password with at least 6 characters.' })
      }
      if (users.some(u => u.email.toLowerCase() === email)) {
        return res.status(409).json({ ok: false, error: 'This email already has an account.' })
      }

      const role = body.role === 'Provider' ? 'Provider' : 'Customer'
      const { salt, hash } = hashPassword(password)
      const user = {
        id: `user-${Date.now()}`,
        name,
        email,
        phone: String(body.phone || '').trim(),
        role,
        category: role === 'Provider' ? String(body.category || 'Plumbing') : '',
        approved: role !== 'Provider',
        salt,
        passwordHash: hash,
        createdAt: new Date().toISOString()
      }

      users.push(user)
      writeUsers(users)
      return res.status(201).json({ ok: true, user: publicUser(user) })
    }

    if (action === 'login') {
      const found = users.find(u => u.email.toLowerCase() === email)
      if (!found) {
        return res.status(404).json({ ok: false, error: 'Account not found. Please register first.' })
      }
      if (!verifyPassword(password, found.salt, found.passwordHash)) {
        return res.status(401).json({ ok: false, error: 'Incorrect password. Please try again.' })
      }
      return res.status(200).json({ ok: true, user: publicUser(found) })
    }

    if (action === 'reset-password') {
      if (password.length < 6) {
        return res.status(400).json({ ok: false, error: 'Use a password with at least 6 characters.' })
      }
      const idx = users.findIndex(u => u.email.toLowerCase() === email)
      if (idx === -1) {
        return res.status(404).json({ ok: false, error: 'Account not found for this email.' })
      }
      const { salt, hash } = hashPassword(password)
      users[idx] = { ...users[idx], salt, passwordHash: hash }
      writeUsers(users)
      return res.status(200).json({ ok: true, user: publicUser(users[idx]) })
    }

    return res.status(400).json({ ok: false, error: 'Invalid auth action.' })
  } catch {
    return res.status(500).json({ ok: false, error: 'Could not process account request.' })
  }
}
