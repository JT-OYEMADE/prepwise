"use client";

import { useEffect, useState } from "react";
import type { GradingResult, StudySetup } from "../../types";
import { SetupWizard } from "../../components/shared/SetupWizard";
import { QuestionDisplay } from "../../components/test/QuestionDisplay";
import { TextAnswerInput } from "../../components/test/TextAnswerInput";
import { VoiceAnswerInput } from "../../components/test/VoiceAnswerInput";
import { GradingResult as GradingResultView } from "../../components/test/GradingResult";
import { LoadingSpinner } from "../../components/shared/LoadingSpinner";
import { ToastProvider, useToast } from "../../components/shared/Toast";
import { useRouter } from "next/navigation";

type AnswerMode = "text" | "voice";

function TestPageInner() {
  const [setup, setSetup] = useState<StudySetup | null>(null);
  const [question, setQuestion] = useState<string>("");
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [grading, setGrading] = useState(false);
  const [result, setResult] = useState<GradingResult | null>(null);
  const [answerMode, setAnswerMode] = useState<AnswerMode>("text");
  const { showToast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!setup) return;
    async function fetchQuestion() {
      setLoadingQuestion(true);
      try {
        const res = await fetch("/api/mcq", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ setup, count: 1, openEnded: true }),
        });
        if (!res.ok) throw new Error("Failed");
        const data = (await res.json()) as { question: string };
        setQuestion(data.question);
        setResult(null);
      } catch (e) {
        console.error(e);
        showToast("Could not generate a test question. Try again.", "error");
      } finally {
        setLoadingQuestion(false);
      }
    }
    fetchQuestion();
  }, [setup, showToast]);

  async function handleGrade(answer: string) {
    if (!setup || !question) return;
    setGrading(true);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, answer, setup }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as GradingResult;
      setResult(data);
    } catch (e) {
      console.error(e);
      showToast("Grading failed. Please try again.", "error");
    } finally {
      setGrading(false);
    }
  }

  function handleAnother() {
    if (setup) {
      setResult(null);
      setQuestion("");
      setSetup({ ...setup });
    }
  }

  function handleStudy() {
    router.push("/study");
  }

  if (!setup) {
    return (
      <div className="wizard-page">
        <div className="container-sm">
          <SetupWizard mode="test" onComplete={setSetup} />
        </div>
      </div>
    );
  }

  if (loadingQuestion || !question) {
    return (
      <div className="loading-center">
        <div className="spinner" />
        <div className="loading-text">Preparing an exam-style question…</div>
      </div>
    );
  }

  return (
    <div className="test-page">
      <div className="container-sm">
        <QuestionDisplay question={question} />

        {!result && (
          <div>
            <div className="answer-tabs">
              <button
                type="button"
                onClick={() => setAnswerMode("text")}
                className={`answer-tab ${
                  answerMode === "text" ? "active" : ""
                }`}
              >
                Text answer
              </button>
              <button
                type="button"
                onClick={() => setAnswerMode("voice")}
                className={`answer-tab ${
                  answerMode === "voice" ? "active" : ""
                }`}
              >
                Voice answer
              </button>
            </div>

            {answerMode === "text" ? (
              <TextAnswerInput onSubmit={handleGrade} disabled={grading} />
            ) : (
              <VoiceAnswerInput onSubmit={handleGrade} disabled={grading} />
            )}
          </div>
        )}

        {grading && (
          <div className="loading-center">
            <div className="spinner" />
            <div className="loading-text">Grading your answer…</div>
          </div>
        )}

        {result && (
          <GradingResultView
            result={result}
            onAnother={handleAnother}
            onStudy={handleStudy}
          />
        )}
      </div>
    </div>
  );
}

export default function TestPage() {
  return (
    <ToastProvider>
      <TestPageInner />
    </ToastProvider>
  );
}
