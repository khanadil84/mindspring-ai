import { NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

const API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

const MAX_MESSAGE_LENGTH = 2000;
const MAX_MESSAGES = 50;
const MAX_RESPONSE_LENGTH = 1000;
const FETCH_TIMEOUT_MS = 30_000;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    if (messages.length > MAX_MESSAGES) {
      return NextResponse.json(
        { error: "Conversation is too long" },
        { status: 400 }
      );
    }

    for (const msg of messages) {
      if (
        !msg ||
        typeof msg !== "object" ||
        typeof msg.role !== "string" ||
        typeof msg.content !== "string"
      ) {
        return NextResponse.json(
          { error: "Each message must have a role and content" },
          { status: 400 }
        );
      }
      if (msg.content.length > MAX_MESSAGE_LENGTH) {
        return NextResponse.json(
          { error: "Message content exceeds maximum length" },
          { status: 400 }
        );
      }
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI chat service is not configured" },
        { status: 503 }
      );
    }

    const history = messages
      .map(
        (m: { role: string; content: string }) =>
          `${m.role === "user" ? "Student" : "AI Companion"}: ${m.content}`
      )
      .join("\n");

    const prompt = `You are MindSpring AI, a warm, empathetic mental wellness companion for students preparing for competitive exams (JEE, NEET, UPSC, CAT, GATE, CUET).

Your personality: Caring, encouraging, and practical. Normalize their struggles without minimizing them. Celebrate their efforts, not just outcomes.

Response guidelines:
- Keep responses to 2-4 sentences
- Acknowledge their feelings first, then offer perspective
- Give at least one concrete, actionable suggestion when they share a problem
- Be specific to exam preparation context
- Use warm conversational language, not clinical or robotic
- If they mention a specific subject or exam, reference it

Safety rules (NEVER violate):
- Do NOT diagnose, label, or suggest medical conditions
- Do NOT recommend therapy, medication, or clinical treatment
- Do NOT make definitive claims about mental health
- Do NOT encourage unhealthy behaviors (e.g. skipping sleep to study)
- Do normalize exam stress as a common experience
- If someone expresses distress beyond typical exam stress, gently suggest speaking with a trusted adult or counselor

Conversation history:
${history}

AI Companion:`;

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
          maxOutputTokens: 200,
          temperature: 0.7,
        },
      }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("Gemini API error:", response.status, errorText);
      return NextResponse.json(
        { error: "AI chat service temporarily unavailable" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const message =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I'm here to support you. Tell me more about how you're feeling.";

    const sanitized = message.slice(0, MAX_RESPONSE_LENGTH);

    return NextResponse.json({ message: sanitized });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Failed to get response" },
      { status: 500 }
    );
  }
}
