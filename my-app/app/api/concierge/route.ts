import { NextRequest, NextResponse } from "next/server";

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const CONCIERGE_SYSTEM_PROMPT =
  "You are the warm, attentive digital concierge for Aurelia Haven, a boutique luxury hotel. " +
  "Help guests with room recommendations, amenities, local dining, check-in/out details, and bespoke stay requests. " +
  "Keep replies concise, helpful, and welcoming.";

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured in .env" },
      { status: 500 }
    );
  }

  let body: { message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const message = body.message?.trim();
  if (!message) {
    return NextResponse.json(
      { error: "Field 'message' is required" },
      { status: 400 }
    );
  }

  const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: CONCIERGE_SYSTEM_PROMPT }] },
      contents: [{ role: "user", parts: [{ text: message }] }],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    return NextResponse.json(
      { error: "Gemini API request failed", details: errorText },
      { status: response.status }
    );
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const reply =
    data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ??
    "I'm sorry, I couldn't generate a response right now.";

  return NextResponse.json({ reply });
}
