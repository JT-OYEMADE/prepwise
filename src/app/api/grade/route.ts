import { NextResponse } from "next/server";
import { callTogether, type TogetherMessage } from "../../../lib/together";
import type { GradingResult, StudySetup } from "../../../types";

interface GradeRequestBody {
  question: string;
  answer: string;
  setup: StudySetup;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as GradeRequestBody;
    const { question, answer, setup } = body;

    const systemPrompt = `You are grading a secondary school student's answer for ${setup.examBody} 
${setup.subject} — Topic: ${setup.topic}. Level: ${setup.level}.

Question: ${question}
Student's Answer: ${answer}

Grade the answer fairly and educationally. Return ONLY valid JSON:
{
  "score": 7,
  "maxScore": 10,
  "feedback": "Overall feedback paragraph...",
  "strengths": ["strength 1", "strength 2"],
  "improvements": ["what was missing 1", "what was missing 2"],
  "modelAnswer": "The ideal complete answer..."
}`;

    const messages: TogetherMessage[] = [
      { role: "system", content: systemPrompt },
    ];

    let raw = await callTogether(messages, {
      temperature: 0.2,
      max_tokens: 1024,
    });

    raw = raw.trim();
    if (raw.startsWith("```")) {
      raw = raw
        .replace(/^```[\w-]*\n?/, "")
        .replace(/```$/, "")
        .trim();
    }

    let result: GradingResult | null = null;
    try {
      result = JSON.parse(raw) as GradingResult;
    } catch (e) {
      console.error("Failed to parse grading JSON", e, raw);
      throw e;
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Grade route error", error);
    return NextResponse.json(
      { error: "Failed to grade answer" },
      { status: 500 },
    );
  }
}
