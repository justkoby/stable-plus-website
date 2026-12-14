import { GoogleGenAI } from '@google/genai'
import { answerLocally, containsPersonalData, knowledgeBrief } from '../shared/assistant.js'

const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 8
const hits = new Map()

function send(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

function localHost(req) {
  const host = String(req.headers.host || '').toLowerCase()
  return /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)
}

function limited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= LIMIT) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  return false
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > 4000) {
        reject(new Error('too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'))
      } catch {
        reject(new Error('invalid json'))
      }
    })
    req.on('error', reject)
  })
}

function safeMessage(error, key) {
  let message = error?.message || 'request failed'
  if (key) message = message.split(key).join('[redacted]')
  return message.slice(0, 180)
}

export function attachAssistantApi(server, env) {
  const enabled = env.ENABLE_GEMINI_DEMO === 'true' && Boolean(env.GEMINI_API_KEY)
  const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite'

  server.middlewares.use('/api/assistant', async (req, res, next) => {
    if (!localHost(req)) {
      send(res, 403, { error: 'forbidden' })
      return
    }

    const path = (req.url || '/').split('?')[0]

    if (req.method === 'GET' && (path === '/status' || path === '/')) {
      send(res, 200, { gemini: enabled, provider: 'local' })
      return
    }

    if (req.method !== 'POST' || (path !== '/' && path !== '')) {
      next()
      return
    }

    if (!enabled) {
      send(res, 403, { error: 'disabled' })
      return
    }

    const ip = req.socket?.remoteAddress || 'local'
    if (limited(ip)) {
      send(res, 429, { error: 'rate' })
      return
    }

    let body
    try {
      body = await readBody(req)
    } catch {
      send(res, 400, { error: 'bad request' })
      return
    }

    const prompt = String(body.prompt || '').trim()
    if (!prompt || containsPersonalData(prompt)) {
      send(res, 400, { error: 'personal' })
      return
    }

    const context = body.context && typeof body.context === 'object'
      ? {
        serviceId: String(body.context.serviceId || ''),
        offeringId: String(body.context.offeringId || ''),
        intent: String(body.context.intent || '').slice(0, 48),
      }
      : {}
    const local = answerLocally(prompt, context)
    const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY })
    try {
      const response = await Promise.race([
        ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction: [
              'You are StableCare, a guided information assistant for Stable Plus Healthcare in Madina, Accra.',
              'Answer only from the business information below. This is a private development demonstration using fictional enquiries.',
              'Do not diagnose, recommend medicines or doses, interpret results, or give personalised treatment advice.',
              'Do not invent prices, statistics, qualifications, certifications, opening hours or availability.',
              'Do not guarantee free services or confirm an appointment.',
              'If a fee or time is unknown, say the team confirms it on WhatsApp.',
              'Keep the answer under 120 words and suggest a practical next step. Write plain sentences only. Do not use markdown, asterisks or bullet symbols.',
              `Guided topic for this turn: ${local.intent || 'general'}. Stay with that topic.`,
              '',
              knowledgeBrief(),
            ].join('\n'),
            temperature: 0.3,
            maxOutputTokens: 400,
          },
        }),
        new Promise((_, reject) => {
          setTimeout(() => reject(new Error('timeout')), 12000)
        }),
      ])
      const text = response.text?.trim()
      if (!text) throw new Error('empty response')
      send(res, 200, { text, provider: 'gemini', actions: local.actions })
    } catch (error) {
      console.error('StableCare demo fallback:', safeMessage(error, env.GEMINI_API_KEY))
      send(res, 502, { error: 'unavailable' })
    }
  })
}
