import { NextRequest, NextResponse } from "next/server";
import { geminiModel } from "@/lib/gemini";
import { QuizAnswers, AuraResult } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const answers: QuizAnswers = await req.json();

    const prompt = `
You are a professional personality analyst. Based on these quiz answers, generate a "professional aura" profile.

Quiz answers: ${JSON.stringify(answers)}

Respond with ONLY valid JSON, no markdown, no backticks, matching exactly this shape:
{
  "archetype": "string, a catchy 2-4 word professional archetype name",
  "description": "string, 1-2 sentences describing this person's professional identity",
  "traits": ["array of exactly 3 short trait words"],
  "colorPalette": {
    "primary": "hex color code",
    "secondary": "hex color code",
    "glow": "hex color code"
  },
  "animationStyle": "one of: calm, energetic, sharp, flowing"
}

Pick colors that emotionally match the archetype (e.g. energetic = warm/bright, calm = cool/soft).
`;

    const result = await geminiModel.generateContent(prompt);
    const text = result.response.text();

    const cleaned = text.replace(/```json|```/g, "").trim();
    const parsed: AuraResult = JSON.parse(cleaned);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("generate-aura error:", error);
    return NextResponse.json(
      { error: "Failed to generate aura" },
      { status: 500 }
    );
  }
}