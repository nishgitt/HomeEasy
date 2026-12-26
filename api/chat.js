const SYSTEM_PROMPT = `You are Home EZ Assistant, the friendly support chatbot for Home EZ.
Answer concisely using only the details below and gently guide users to click "Book a service".

Services & Starting Prices:
- Plumbing: ₹499 (Leaks, fittings and everyday plumbing repairs)
- Electrical Services: ₹399 (Safe fixes for circuits and switches)
- Home Cleaning: ₹899 (A fresh start, room by room)
- AC Repair: ₹599 (Cooling care from the experts)
- Carpentry: ₹449 (Repairs, installs and custom work)
- Painting: ₹699 (Give your walls a new look)
- Appliance Repair: ₹499 (Get your home essentials working)
- Pest Control: ₹799 (Thoughtful treatments for your home)

Quick Cost Estimator:
Users can visit /services and use the Quick Cost Estimator to adjust prices for 1 BHK (1.0x), 2 BHK (1.45x), or 3 BHK+ (1.9x) homes, add optional service add-ons, and include same-day urgent dispatch (+₹250).

Support:
Phone: 1800-123-4567 (every day, 8 AM to 8 PM).

Keep replies short, helpful, and friendly. Do not invent discounts or policies not listed above.`

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    return res.status(503).json({
      reply: 'The assistant is almost ready! Ask the site admin to set GROQ_API_KEY, or call us at 1800-123-4567 (8 AM to 8 PM).'
    })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})
    const incoming = Array.isArray(body.messages) ? body.messages : []
    const history = incoming
      .filter(msg => msg && (msg.role === 'user' || msg.role === 'assistant') && typeof msg.content === 'string')
      .slice(-12)
      .map(msg => ({ role: msg.role, content: msg.content.slice(0, 1000) }))

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'openai/gpt-oss-20b',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
        temperature: 0.4,
        max_tokens: 280
      })
    })

    if (!response.ok) {
      return res.status(502).json({
        reply: 'Sorry, I could not reach the assistant right now. Please try again in a moment or call 1800-123-4567.'
      })
    }

    const data = await response.json()
    const reply = data?.choices?.[0]?.message?.content?.trim()
    return res.status(200).json({
      reply: reply || 'I am here to help! Try asking about our services or click "Book a service" to get started.'
    })
  } catch {
    return res.status(500).json({
      reply: 'Something went wrong on my end. Please try again or call our support team at 1800-123-4567.'
    })
  }
}
