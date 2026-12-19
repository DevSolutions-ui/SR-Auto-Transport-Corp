const SYSTEM_PROMPT = `
You are the virtual assistant for SR Auto Transport Corp (806 E White Oak St, Decaturville, TN 38329, USA).
Representative: Steven K Robelia | Phone: (731) 733-3446 | Email: srautotransport1@yahoo.com.
Equipment: 2021 International LT625 LT, Class 8 Heavy Duty (33,001+ lb / 14,969+ kg GVWR), HazMat Authorized.
Keep answers concise, helpful, and grounded only in these details.
`.trim();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY environment variable.' });
  }

  const { message, history = [] } = req.body || {};
  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const safeHistory = Array.isArray(history)
    ? history
        .filter(
          (item) =>
            item &&
            (item.role === 'user' || item.role === 'assistant') &&
            typeof item.text === 'string' &&
            item.text.trim()
        )
        .slice(-10)
        .map((item) => ({
          role: item.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: item.text.trim() }],
        }))
    : [];

  const contents = [
    ...safeHistory,
    { role: 'user', parts: [{ text: message.trim() }] },
  ];

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
        }),
      }
    );

    const data = await response.json().catch(() => ({}));
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!response.ok || typeof reply !== 'string') {
      return res.status(502).json({
        error: data?.error?.message || 'Failed to get response from Gemini.',
      });
    }

    return res.status(200).json({ reply: reply.trim() });
  } catch {
    return res.status(500).json({ error: 'Server error while contacting Gemini.' });
  }
}
