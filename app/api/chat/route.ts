import { NextResponse } from 'next/server';
export const runtime = 'nodejs';

const apiKey = process.env.GROQ_API_KEY;

export async function POST(req: Request) {
  try {
    if (!apiKey) {
      return NextResponse.json(
        { reply: 'AI is not configured yet. Please email us for a quick response.' },
        { status: 200 }
      );
    }

    const body = await req.json();
    const message = String(body?.message || '').trim();
    if (!message) {
      return NextResponse.json({ reply: 'Please share your question so I can help.' }, { status: 200 });
    }

    const systemPrompt =
      "You are a helpful AI assistant for US Digital Marketing Services (established 2020 by Utkarsh Singh). Explain services, answer FAQs, suggest pricing plans in INR (Starter ₹25,000, Pro ₹30,000, Business ₹40,000, Elite ₹50,000, Enterprise ₹60,000), and help convert leads. Be professional, concise, and persuasive. Always encourage them to book a consultation or fill out the contact form.";

    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.6,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message },
        ],
      }),
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();
      console.error('Groq error:', errorText);
      return NextResponse.json(
        { reply: 'Sorry, the assistant is temporarily unavailable. Please email us directly.' },
        { status: 200 }
      );
    }

    const data = await groqResponse.json();
    const reply = data?.choices?.[0]?.message?.content;
    return NextResponse.json({ reply: reply || "I'm sorry, I couldn't process that request." });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { reply: 'Sorry, the assistant is temporarily unavailable. Please email us directly.' },
      { status: 200 }
    );
  }
}
