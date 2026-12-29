// Netlify Function v2 — mirrors /api/chat.js and /functions/api/chat.js.
// Routed at /api/chat via netlify.toml. Set GROQ_API_KEY in Netlify env vars.

const MODEL = 'openai/gpt-oss-20b';
const MAX_MESSAGES = 20;
const MAX_CONTENT_LENGTH = 4000;
const REQUEST_TIMEOUT_MS = 15000;

const json = (body, status = 200, extraHeaders = {}) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json', ...extraHeaders },
    });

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
            if (i !== 0) return null;
        } else if (role !== 'user' && role !== 'assistant') {
            return null;
        }

        sanitized.push({ role, content: content.trim() });
    }

    return sanitized;
}

export default async function handler(request) {
    if (request.method !== 'POST') {
        return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' });
    }

    const apiKey = globalThis.Netlify?.env?.get('GROQ_API_KEY') ?? process.env.GROQ_API_KEY;
    if (!apiKey) {
        return json({ error: 'Chat service is temporarily unavailable' }, 500);
    }

    let body = {};
    try {
        body = (await request.json()) || {};
    } catch {
        return json({ error: 'Invalid JSON payload' }, 400);
    }

    const sanitizedMessages = sanitizeMessages(body.messages);
    if (!sanitizedMessages) {
        return json({ error: 'Invalid messages payload' }, 400);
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
            return json(
                { error: data?.error?.message || 'Upstream chat service error' },
                response.status >= 500 ? 502 : response.status
            );
        }

        if (!data) {
            console.error('Groq API returned non-JSON payload');
            return json({ error: 'Invalid upstream response' }, 502);
        }

        return json(data, 200);
    } catch (error) {
        if (error?.name === 'AbortError') {
            return json({ error: 'Chat service timed out' }, 504);
        }
        console.error('Chat API Error:', error);
        return json({ error: 'Internal Server Error' }, 500);
    } finally {
        clearTimeout(timeoutId);
    }
}
