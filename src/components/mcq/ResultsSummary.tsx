"use client";

import type { MCQQuestion, MCQResult } from "@/types";
import { useRouter } from "next/navigation";

interface ResultsSummaryProps {
  questions: MCQQuestion[];
  results: MCQResult[];
}

export function ResultsSummary({ questions, results }: ResultsSummaryProps) {
  const router = useRouter();
  const correctCount = results.filter((r) => r.isCorrect).length;
  const total = results.length || questions.length || 0;
  const scorePct = total ? Math.round((correctCount / total) * 100) : 0;

  let label = "Keep Practicing 💪";
  if (scorePct >= 80) label = "Excellent! 🎉";
  else if (scorePct >= 50) label = "Good Progress! 🔥";

  return (
    <div className="mcq-page container-sm">
      <div className="results-card">
        <div className="results-score">
          {correctCount} / {total}
        </div>
        <div className="results-label">{label}</div>
        <button
          type="button"
          onClick={() => router.push("/study")}
          className="mcq-generate-btn"
        >
          Study weak topics
        </button>
      </div>

      <div
        className="results-card"
        style={{ marginTop: "24px", textAlign: "left" }}
      >
        <p className="stat-label" style={{ marginBottom: "12px" }}>
          Question review
        </p>
        <div
          className="space-y-2"
          style={{ maxHeight: "260px", overflowY: "auto" }}
        >
          {questions.map((q, idx) => {
            const res = results.find((r) => r.questionId === q.id);
            const isCorrect = res?.isCorrect;
            return (
              <details key={q.id} className="topic-card">
                <summary className="flex cursor-pointer items-center justify-between text-xs text-text">
                  <span className="mr-2">
                    Q{idx + 1}.{" "}
                    <span style={{ color: isCorrect ? "#4ade80" : "#f87171" }}>
                      {isCorrect ? "Correct" : "Incorrect"}
                    </span>
                  </span>
                  <span className="text-[0.7rem] text-muted">
                    {res ? `${res.timeTaken}s` : ""}
                  </span>
                </summary>
                <div className="mt-2 space-y-1">
                  <p>{q.question}</p>
                  <p>
                    <span className="font-semibold text-text">Correct:</span>{" "}
                    {q.correctAnswer}
                  </p>
                  {res && (
                    <p>
                      <span className="font-semibold text-text">
                        You chose:
                      </span>{" "}
                      {res.selectedAnswer}
                    </p>
                  )}
                  <p className="mt-1">
                    <span className="font-semibold text-text">Why:</span>{" "}
                    {q.explanation}
                  </p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}
