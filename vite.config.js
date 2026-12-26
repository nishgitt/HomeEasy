import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import chatHandler from './api/chat.js'
import sendOtpHandler from './api/send-otp.js'
import verifyOtpHandler from './api/verify-otp.js'
import authHandler from './api/auth.js'

function mountJsonRoute(server, path, handler) {
  server.middlewares.use(path, (req, res) => {
    let raw = ''
    req.on('data', chunk => { raw += chunk })
    req.on('end', () => {
      try {
        req.body = raw ? JSON.parse(raw) : {}
      } catch {
        req.body = {}
      }
      const wrappedRes = {
        statusCode: 200,
        setHeader(name, value) { res.setHeader(name, value) },
        status(code) { this.statusCode = code; return this },
        json(payload) {
          res.statusCode = this.statusCode
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(payload))
        }
      }
      handler(req, wrappedRes)
    })
  })
}

function localApi(env) {
  return {
    name: 'local-api',
    configureServer(server) {
      if (env.GROQ_API_KEY && !process.env.GROQ_API_KEY) {
        process.env.GROQ_API_KEY = env.GROQ_API_KEY
      }
      if (env.RESEND_API_KEY && !process.env.RESEND_API_KEY) {
        process.env.RESEND_API_KEY = env.RESEND_API_KEY
      }
      if (env.OTP_SECRET && !process.env.OTP_SECRET) {
        process.env.OTP_SECRET = env.OTP_SECRET
      }
      mountJsonRoute(server, '/api/chat', chatHandler)
      mountJsonRoute(server, '/api/send-otp', sendOtpHandler)
      mountJsonRoute(server, '/api/verify-otp', verifyOtpHandler)
      mountJsonRoute(server, '/api/auth', authHandler)
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localApi(env)],
    server: {
      host: true,
      port: 3000,
      allowedHosts: true
    }
  }
})
