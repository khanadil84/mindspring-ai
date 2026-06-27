import { NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

const API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

const MAX_JOURNAL_LENGTH = 2000;
const FETCH_TIMEOUT_MS = 30_000;

function validateAnalysisShape(data: unknown): data is Record<string, unknown> {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.emotionalSummary === "string" &&
    typeof d.stressLevel === "number" &&
    Array.isArray(d.stressTriggers) &&
    d.stressTriggers.every((t: unknown) => typeof t === "string") &&
    Array.isArray(d.copingStrategies) &&
    d.copingStrategies.every((s: unknown) => typeof s === "string") &&
    typeof d.motivationalMessage === "string"
  );
}

export async function POST(req: Request) {
  try {
    const { journal } = await req.json();

    if (!journal || typeof journal !== "string" || !journal.trim()) {
      return NextResponse.json(
        { error: "Journal entry is required" },
        { status: 400 }
      );
    }

    if (journal.length > MAX_JOURNAL_LENGTH) {
      return NextResponse.json(
        { error: `Journal entry must be under ${MAX_JOURNAL_LENGTH} characters` },
        { status: 400 }
      );
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI analysis is not configured" },
        { status: 503 }
      );
    }

    const prompt = `You are a caring mental wellness AI for students preparing for competitive exams (JEE, NEET, UPSC, CAT, GATE, CUET). Analyze the journal entry below. Return ONLY valid JSON (no markdown, no code fences) with these exact fields:
{
  "emotionalSummary": "2-3 sentence analysis connecting the student's feelings to their exam journey. Mention any emotional patterns visible in their writing and how their state may affect studies.",
  "stressLevel": number between 1-10 based on stress indicators in their writing,
  "stressTriggers": ["array of 2-4 specific triggers - be precise about what is causing stress (e.g. 'pressure to meet daily study targets' not just 'studies')"],
  "copingStrategies": ["array of 2-4 practical actions that fit into an exam prep routine. At least one must take 5 minutes or less. Be specific (e.g. 'Try a 5-minute breathing exercise between study sessions' not 'manage stress')."],
  "motivationalMessage": "1-2 warm, encouraging sentences that acknowledge their effort and remind them their well-being matters as much as scores. Be specific to what they shared."
}

CRITICAL SAFETY RULES:
- Do NOT diagnose, label, or suggest medical conditions
- Do NOT recommend therapy, medication, or clinical treatment
- Do NOT make definitive claims about mental health
- Do normalize exam stress as a common experience
- Do remind them it is okay to seek help from trusted adults

Journal entry: "${journal}"`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          maxOutputTokens: 500,
          temperature: 0.4,
        },
      }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("Gemini API error:", response.status, errorText);
      return NextResponse.json(
        { error: "AI analysis service temporarily unavailable" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const cleaned = text.replace(/```(json)?/g, "").trim();
    const parsed = JSON.parse(cleaned);

    if (!validateAnalysisShape(parsed)) {
      return NextResponse.json(
        { error: "Received an unexpected response format" },
        { status: 502 }
      );
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze journal" },
      { status: 500 }
    );
  }
}
