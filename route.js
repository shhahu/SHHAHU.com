// Server-side route for the AI Chemistry Assistant.
//
// This ships with a lightweight rule-based responder so the assistant works
// out of the box with no API key. To connect a real model:
//
// 1. Add ANTHROPIC_API_KEY to a .env.local file (never commit this file).
// 2. Uncomment the fetch block below.
// 3. npm install is all that's needed — no extra SDK required for a raw fetch.

import { NextResponse } from 'next/server';
import { respond } from '../../../lib/assistant';

export async function POST(req) {
  const { message } = await req.json();

  if (!message || typeof message !== 'string') {
    return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (apiKey) {
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 600,
          system:
            'You are the SHHAHU AI Chemistry Assistant. Answer chemistry questions precisely — balance equations, explain mechanisms, and show calculation steps. Keep answers concise.',
          messages: [{ role: 'user', content: message }],
        }),
      });
      const data = await r.json();
      const text = data?.content?.map((b) => b.text || '').join('\n') || 'No response.';
      return NextResponse.json({ reply: text, source: 'model' });
    } catch (err) {
      // fall through to the rule-based responder on any error
    }
  }

  return NextResponse.json({ reply: respond(message), source: 'rules' });
}
