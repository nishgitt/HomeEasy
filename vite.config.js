import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import chatHandler from './api/chat.js'

function localChatApi(env) {
  return {
    name: 'local-chat-api',
    configureServer(server) {
      if (env.GROQ_API_KEY && !process.env.GROQ_API_KEY) {
        process.env.GROQ_API_KEY = env.GROQ_API_KEY
      }
      server.middlewares.use('/api/chat', (req, res) => {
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
          chatHandler(req, wrappedRes)
        })
      })
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localChatApi(env)],
    server: {
      host: true,
      port: 3000,
      allowedHosts: true
    }
  }
})
