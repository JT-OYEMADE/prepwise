import { NextResponse } from "next/server";
import { callTogether, type TogetherMessage } from "../../../lib/together";
import type { MCQQuestion, StudySetup } from "../../../types";

interface McqRequestBody {
  setup: StudySetup;
  count: number;
  openEnded?: boolean;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as McqRequestBody;
    const { setup, count, openEnded } = body;

    if (openEnded) {
      const systemPrompt = `Generate one open-ended short-answer question for ${setup.examBody} ${setup.subject}, 
topic: ${setup.topic}, level: ${setup.level}. 
The question should require a 3-8 sentence answer.
Return only the question text, nothing else.`;

      const messages: TogetherMessage[] = [
        { role: "system", content: systemPrompt },
      ];

      const questionText = (await callTogether(messages)).trim();
      return NextResponse.json({ question: questionText });
    }

    const systemPrompt = `Generate ${count} multiple choice questions for a student preparing for 
${setup.examBody} ${setup.subject} on the topic: ${setup.topic}.
Level: ${setup.level}.

Requirements:
- Questions must match the exact style and difficulty of real ${setup.examBody} exam questions
- Each question has exactly 4 options: A, B, C, D
- Only one correct answer per question
- Include a clear, educational explanation for the correct answer
- Vary question types (calculation, definition, application, analysis)

Return ONLY valid JSON — no markdown fences, no preamble:
{
  "questions": [
    {
      "id": "1",
      "question": "...",
      "options": [
        { "label": "A", "text": "..." },
        { "label": "B", "text": "..." },
        { "label": "C", "text": "..." },
        { "label": "D", "text": "..." }
      ],
      "correctAnswer": "A",
      "explanation": "..."
    }
  ]
}`;

    const messages: TogetherMessage[] = [
      { role: "system", content: systemPrompt },
    ];

    let raw = await callTogether(messages, {
      temperature: 0.4,
      max_tokens: 2048,
    });

    // Strip markdown fences if model ignored instructions
    raw = raw.trim();
    if (raw.startsWith("```")) {
      raw = raw
        .replace(/^```[\w-]*\n?/, "")
        .replace(/```$/, "")
        .trim();
    }

    let json: { questions: MCQQuestion[] } | null = null;
    try {
      json = JSON.parse(raw);
    } catch (e) {
      console.error("Failed to parse MCQ JSON", e, raw);
      throw e;
    }

    return NextResponse.json({ questions: json?.questions ?? [] });
  } catch (error) {
    console.error("MCQ route error", error);
    return NextResponse.json(
      { error: "Failed to generate MCQs" },
      { status: 500 },
    );
  }
}
