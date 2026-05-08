export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  const { system, messages } = req.body;

  if (!system || !messages) {
    return res.status(400).json({ error: 'Missing system or messages' });
  }

  try {
    const apiKey = process.env.GROQ_API_KEY;

    // Build Groq messages array from conversation history
    const groqMessages = [{ role: 'system', content: system }];

    for (const msg of messages) {
      if (msg.role === 'user') {
        if (Array.isArray(msg.content)) {
          // Handle image + text content
          const parts = [];
          for (const item of msg.content) {
            if (item.type === 'text') {
              parts.push({ type: 'text', text: item.text });
            } else if (item.type === 'image') {
              parts.push({
                type: 'image_url',
                image_url: {
                  url: `data:${item.source.media_type};base64,${item.source.data}`
                }
              });
            }
          }
          groqMessages.push({ role: 'user', content: parts });
        } else {
          groqMessages.push({ role: 'user', content: msg.content });
        }
      } else if (msg.role === 'assistant') {
        groqMessages.push({ role: 'assistant', content: msg.content });
      }
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct',
        messages: groqMessages,
        max_tokens: 1000,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Groq error:', err);
      return res.status(500).json({ error: 'Groq API error' });
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || '';

    // Normalize to same format frontend expects
    return res.status(200).json({
      content: [{ type: 'text', text }]
    });

  } catch (err) {
    console.error('Handler error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
