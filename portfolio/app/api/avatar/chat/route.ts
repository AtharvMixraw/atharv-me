import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { profile, projects, experience, skills, achievements, blogs, highlights } from "@/data/portfolio";

const fallback = "Bro, I can’t really answer that here — hit me on X: https://x.com/AtharvMixraw";
const portfolioContext = JSON.stringify({ profile, projects, experience, skills, achievements, highlights, blogs });
const redis = Redis.fromEnv();
const browserRatelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(5, "24 h"),
  analytics: true,
  prefix: "avatar-browser",
});
const ipRatelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(30, "24 h"),
  analytics: true,
  prefix: "avatar-ip",
});

const limitMessage = "I’ve reached my chat limit for this session. You can continue the conversation with me on X: https://x.com/AtharvMixraw";

export async function POST(request: Request) {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return NextResponse.json({ error: "Assistant is not configured yet." }, { status: 500 });
  const { question } = await request.json();
  if (typeof question !== "string" || !question.trim() || question.length > 500) return NextResponse.json({ error: "Please ask a short question." }, { status: 400 });

  const cookieStore = await cookies();
  let visitorId = cookieStore.get("avatar_visitor")?.value;
  if (!visitorId) {
    visitorId = crypto.randomUUID();
    cookieStore.set("avatar_visitor", visitorId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  const ipHash = createHash("sha256").update(ip).digest("hex");
  let browserLimit;
  let ipLimit;
  try {
    [browserLimit, ipLimit] = await Promise.all([
      browserRatelimit.limit(`visitor:${visitorId}`),
      ipRatelimit.limit(`address:${ipHash}`),
    ]);
  } catch (error) {
    console.error("Avatar rate-limit error:", error);
    return NextResponse.json({ error: "The assistant is temporarily unavailable. Please try again in a moment." }, { status: 503 });
  }
  if (!browserLimit.success || !ipLimit.success) {
    return NextResponse.json({ answer: limitMessage, audio: null, limitReached: true });
  }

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
