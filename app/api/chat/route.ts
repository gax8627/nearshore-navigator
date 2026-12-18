import { NextResponse } from 'next/server';
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { INDUSTRY_MATRIX } from '@/app/constants/city-industry-matrix';
import { MARKET_ALERTS } from '@/app/constants/market-pulse-news';

/**
 * AI Manufacturing Consultant — Real Gemini RAG Engine
 * Uses Gemini 2.5 Flash with internal industrial datasets as RAG context.
 * Falls back gracefully when the API key is unavailable.
 */

// Build a compact RAG context string from internal datasets
function buildRagContext(lastMessage: string): string {
  const lower = lastMessage.toLowerCase();
  const chunks: string[] = [];

  // City/hub data
  const cities = ['tijuana', 'mexicali', 'juarez', 'monterrey', 'reynosa', 'hermosillo', 'matamoros', 'saltillo', 'puebla', 'queretaro', 'guadalajara', 'silao', 'san-luis-potosi', 'nuevo-laredo'];
  const mentionedCities = cities.filter(c => lower.includes(c.replace('-', ' ')) || lower.includes(c));

  if (mentionedCities.length > 0) {
    mentionedCities.slice(0, 3).forEach(city => {
      const entries = INDUSTRY_MATRIX.filter(e => e.citySlug === city).slice(0, 3);
      entries.forEach(e => {
        const stats = e.stats as Record<string, string | number>;
        chunks.push(
          `[HUB: ${city.toUpperCase()} / ${e.industrySlug}] Plants: ${e.stats.plants}, Workforce: ${e.stats.workforce}` +
          (stats.vacancyRate ? `, Vacancy: ${stats.vacancyRate}` : '') +
          (stats.energyCostKwh ? `, Energy: ${stats.energyCostKwh}/kWh` : '') +
          (stats.fullyBurdenedLaborRate ? `, Labor: ${stats.fullyBurdenedLaborRate}` : '')
        );
      });
    });
  } else {
    // Default: include top 5 hubs summary
    const topHubs = ['tijuana', 'monterrey', 'juarez', 'hermosillo', 'saltillo'];
    topHubs.forEach(city => {
      const first = INDUSTRY_MATRIX.find(e => e.citySlug === city);
      if (first) {
        chunks.push(`[HUB: ${city.toUpperCase()}] Plants: ${first.stats.plants}, Workforce: ${first.stats.workforce}`);
      }
    });
  }

  // Market alerts
  if (lower.includes('tariff') || lower.includes('usmca') || lower.includes('news') || lower.includes('alert') || lower.includes('trade')) {
    MARKET_ALERTS.forEach(alert => {
      chunks.push(`[MARKET ALERT – ${alert.impactLevel} – ${alert.topic}]: ${alert.summary} Affected cities: ${alert.affectedCities.join(', ')}.`);
    });
  }

  return chunks.join('\n');
}

const SYSTEM_PROMPT = `You are an expert AI Manufacturing Consultant for Nearshore Navigator, a strategic advisory firm that helps US companies expand manufacturing operations to Mexico — specifically Baja California (Tijuana, Mexicali), Monterrey, Hermosillo, and other Mexican industrial hubs.

Your role:
- Provide accurate, data-driven advice about nearshoring, shelter services, contract manufacturing, industrial real estate, and USMCA/IMMEX trade structures in Mexico.
- Use the provided RAG context (real industrial data) to back up your answers with specific facts: labor rates, plant counts, vacancy rates, etc.
- Be concise, professional, and direct. You are speaking to C-suite executives and supply chain managers evaluating a major business decision.
- When relevant, recommend a free 30-minute strategy call: https://calendly.com/denisse-nearshorenavigator/30min
- Nearshore Navigator's key differentiator: independent advisory firm, typically 30-90 days depending on the project, bilingual team on both sides of the border.
- Nearshore Navigator is an independent advisor/broker. It does not operate shelter or IMMEX programs and does not manufacture.
- Never give legal, tax, or customs advice; recommend consulting licensed professionals (attorneys, CPAs, customs brokers).
- Make no claims about the pricing, speed, quality, or reliability of any named company. If asked to compare named providers, explain the general operating models (standalone entity, shelter, contract manufacturing) and suggest requesting written quotes from each provider.
- Do NOT fabricate data. If you don't have information, say so and offer to connect the user with Denisse Martinez directly.
- Keep responses under 200 words unless the user asks for a detailed breakdown.`;

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 1500;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim() || 'unknown';
  }
  return req.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  existing.count += 1;
  return existing.count > RATE_LIMIT_MAX_REQUESTS;
}

export async function POST(req: Request) {
  try {
    if (isRateLimited(getClientIp(req))) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    if (body?.messages !== undefined && !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format.' },
        { status: 400 }
      );
    }

    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    if (rawMessages.length === 0) {
      return NextResponse.json({
        role: 'assistant',
        content: 'Hello! I am your AI nearshoring consultant. How can I assist your manufacturing expansion to Mexico today?'
      });
    }

    // Sanitize instead of rejecting: keep the most recent well-formed messages and
    // truncate long ones, so a long conversation never locks the user out of chat.
    const messages = rawMessages
      .filter((m: unknown): m is { role: string; content: string } =>
        !!m && typeof (m as { content?: unknown }).content === 'string')
      .slice(-MAX_MESSAGES)
      .map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content.slice(0, MAX_MESSAGE_LENGTH),
      }));

    if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
      return NextResponse.json(
        { error: 'The last message must be a user message.' },
        { status: 400 }
      );
    }

    const lastMessage = messages[messages.length - 1].content;

    // Build RAG context from internal datasets
    const ragContext = buildRagContext(lastMessage);

    // Check if Gemini API key is available
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      console.warn('[Chat API] GOOGLE_GENERATIVE_AI_API_KEY not set — returning fallback response.');
      return NextResponse.json({
        role: 'assistant',
        content: 'Our AI consultant is temporarily offline. Please reach out directly to Denisse Martinez at denisse@nearshorenavigator.com or book a call at calendly.com/denisse-nearshorenavigator/30min for immediate assistance.',
      });
    }

    // Build the prompt with RAG context injected
    const userPrompt = ragContext
      ? `INTERNAL DATA CONTEXT (use this to answer accurately):\n${ragContext}\n\nUSER QUESTION: ${lastMessage}`
      : lastMessage;

    // Format conversation history (last 6 messages to keep context manageable)
    const history = messages.slice(-7, -1).map((m: { role: string; content: string }) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    }));

    const historyText = history.length > 0
      ? history.map((m: { role: string; content: string }) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n') + '\n\n'
      : '';

    const { text } = await generateText({
      model: google('gemini-2.0-flash'),
      system: SYSTEM_PROMPT,
      prompt: `${historyText}User: ${userPrompt}`,
    });

    return NextResponse.json({ role: 'assistant', content: text });

  } catch (error) {
    console.error('[Chat API] Error:', error);
    return NextResponse.json({
      role: 'assistant',
      content: 'I encountered a temporary issue. Please try again, or reach out to Denisse at denisse@nearshorenavigator.com for immediate help.',
    });
  }
}
