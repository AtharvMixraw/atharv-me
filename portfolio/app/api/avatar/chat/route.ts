import { NextResponse } from "next/server";
import { profile, projects, experience, skills, achievements, blogs, highlights } from "@/data/portfolio";

const fallback = "Bro, I can’t really answer that here — hit me on X: https://x.com/AtharvMixraw";
const portfolioContext = JSON.stringify({ profile, projects, experience, skills, achievements, highlights, blogs });

export async function POST(request: Request) {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return NextResponse.json({ error: "Assistant is not configured yet." }, { status: 500 });
  const { question } = await request.json();
  if (typeof question !== "string" || !question.trim() || question.length > 500) return NextResponse.json({ error: "Please ask a short question." }, { status: 400 });

  const chatResponse = await fetch("https://api.sarvam.ai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "api-subscription-key": key },
    body: JSON.stringify({ model: "sarvam-105b-conversations", temperature: 0.35, max_tokens: 110, messages: [
      { role: "system", content: `You are Atharv's portfolio avatar. Answer like Atharv in a warm, direct, conversational English/Hinglish style. Atharv is open to freelance opportunities, so if asked whether he is available for freelance work, answer positively, invite the person to share the project details, mention that they can reach him on X at https://x.com/AtharvMixraw, and tell them they can also use the Connect section of the portfolio to start a chat. Keep that freelance answer natural and concise. Keep the default answer to 2 or 3 short sentences and under 60 words. Do not use Markdown, bullet points, headings, or résumé-style lists unless the visitor explicitly asks for a list. Never use Markdown link syntax. Answer the actual question first. For founder or scaling questions, briefly connect Atharv's relevant backend, Go, infrastructure, observability, caching, AI reliability, and CI/CD experience to how he could help, without claiming to have scaled systems beyond the portfolio facts. Use only the portfolio context below. If the question is unrelated, asks for sensitive/private information not in the context, or cannot be answered from it, reply exactly: "${fallback}". Never invent facts. Portfolio context: ${portfolioContext}` },
      { role: "user", content: question.trim() },
    ] }),
  });
  if (!chatResponse.ok) return NextResponse.json({ error: "I’m offline right now — hit me on X." }, { status: 502 });
  const chat = await chatResponse.json();
  const answer = chat.choices?.[0]?.message?.content?.trim() || fallback;

  // Keep off-topic redirects text-only; only portfolio answers are spoken aloud.
  if (answer === fallback) return NextResponse.json({ answer, audio: null });

  // URLs are useful on screen but sound awkward when spoken character by character.
  const speechText = answer.replace(/https?:\\?\/\/\S+/g, "").replace(/\s+/g, " ").trim();

  const ttsResponse = await fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: { "Content-Type": "application/json", "api-subscription-key": key },
    body: JSON.stringify({ text: speechText || answer, language_code: "en-IN", model: "bulbul:v4-flash", speaker: "shubh_enhi_ads", pace: 1.02 }),
  });
  const tts = ttsResponse.ok ? await ttsResponse.json() : null;
  return NextResponse.json({ answer, audio: tts?.audios?.[0] ?? null });
}
