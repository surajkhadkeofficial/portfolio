const MODEL = 'openai/gpt-oss-20b'; // Keep in sync with /functions/api/chat.js
const MAX_MESSAGES = 20;
const MAX_CONTENT_LENGTH = 4000;
const REQUEST_TIMEOUT_MS = 15000;

function sanitizeMessages(messages) {
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
        return null;
    }

    const sanitized = [];
    for (let i = 0; i < messages.length; i++) {
        const msg = messages[i];
        if (!msg || typeof msg !== 'object') return null;

        const { role, content } = msg;
        if (typeof content !== 'string' || content.trim().length === 0 || content.length > MAX_CONTENT_LENGTH) {
            return null;
        }
        if (role === 'system') {
            // Only permit a single leading system prompt.
            if (i !== 0) return null;
        } else if (role !== 'user' && role !== 'assistant') {
            return null;
        }

        sanitized.push({ role, content: content.trim() });
    }

    return sanitized;
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'Chat service is temporarily unavailable' });
    }

    const sanitizedMessages = sanitizeMessages(req.body?.messages);
    if (!sanitizedMessages) {
        return res.status(400).json({ error: 'Invalid messages payload' });
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: MODEL,
                messages: sanitizedMessages,
                temperature: 0.7,
                max_tokens: 300,
            }),
            signal: controller.signal,
        });

        const rawText = await response.text();
        let data = null;
        try {
            data = JSON.parse(rawText);
        } catch {
            data = null;
        }

        if (!response.ok) {
            console.error('Groq API Error:', response.status, data || rawText.slice(0, 300));
            return res.status(response.status >= 500 ? 502 : response.status).json({
                error: data?.error?.message || 'Upstream chat service error',
            });
        }

        if (!data) {
            console.error('Groq API returned non-JSON payload');
            return res.status(502).json({ error: 'Invalid upstream response' });
        }

        return res.status(200).json(data);
    } catch (error) {
        if (error?.name === 'AbortError') {
            return res.status(504).json({ error: 'Chat service timed out' });
        }
        console.error('Chat API Error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        clearTimeout(timeoutId);
    }
}
