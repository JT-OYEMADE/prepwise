"use client";

import { useEffect, useState } from "react";
import type { MCQQuestion, MCQResult, StudySetup } from "../../types";
import { SetupWizard } from "../../components/shared/SetupWizard";
import { LoadingSpinner } from "../../components/shared/LoadingSpinner";
import { ToastProvider, useToast } from "../../components/shared/Toast";
import { QuestionCard } from "@/components/mcq/QuestionCard";
import { ResultsSummary } from "@/components/mcq/ResultsSummary";

function McqPageInner() {
  const [setup, setSetup] = useState<StudySetup | null>(null);
  const [questionCount, setQuestionCount] = useState<number | null>(null);
  const [questions, setQuestions] = useState<MCQQuestion[]>([]);
  const [results, setResults] = useState<MCQResult[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<MCQResult["selectedAnswer"] | null>(
    null,
  );
  const [showResult, setShowResult] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (!setup || !questionCount || questions.length > 0) return;
    let interval: NodeJS.Timeout | null = null;

    async function generate() {
      setLoading(true);
      try {
        const res = await fetch("/api/mcq", {
          method: "POST",
          headers: { "Cont`ent-Type": "application/json" },
          body: JSON.stringify({ setup, count: questionCount }),
        });
        if (!res.ok) throw new Error("Failed");
        const data = (await res.json()) as { questions: MCQQuestion[] };
        setQuestions(data.questions);
        setElapsed(0);
      } catch (e) {
        console.error(e);
        showToast("Could not generate MCQs. Please try again.", "error");
      } finally {
        setLoading(false);
      }
    }

    generate();

    interval = setInterval(() => {
      setElapsed((s) => s + 1);
    }, 1000);

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [setup, questionCount, questions.length, showToast]);

  useEffect(() => {
    setElapsed(0);
  }, [currentIndex]);

  function handleSetupComplete(s: StudySetup) {
    setSetup(s);
  }

  function handleCountSelect(count: number) {
    setQuestionCount(count);
  }

  function handleSubmitCurrent() {
    if (!questions[currentIndex] || !selected) return;
    const q = questions[currentIndex];
    const isCorrect = selected === q.correctAnswer;
    const result: MCQResult = {
      questionId: q.id,
      selectedAnswer: selected,
      isCorrect,
      timeTaken: elapsed,
    };
    setResults((prev) => [...prev, result]);
    setShowResult(true);
  }

  function handleNextQuestion() {
    setShowResult(false);
    setSelected(null);
    setCurrentIndex((i) => Math.min(i + 1, (questions.length || 1) - 1));
  }

  if (!setup) {
    return (
      <div className="wizard-page">
        <div className="container-sm">
          <SetupWizard mode="mcq" onComplete={handleSetupComplete} />
        </div>
      </div>
    );
  }

  if (!questionCount) {
    return (
      <div className="mcq-page">
        <div className="container-sm">
          <h2 className="wizard-title">How many questions?</h2>
          <p className="wizard-subtitle" style={{ marginBottom: "24px" }}>
            Pick a quick drill or a longer practice set for{" "}
            <strong>{setup.examBody}</strong> {setup.subject.toLowerCase()} —
            topic <strong>{setup.topic}</strong>.
          </p>
          <div className="mcq-count-grid">
            {[10, 20, 30].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => handleCountSelect(count)}
                className="count-card"
              >
                <div className="count-card-number">{count}</div>
                <div className="count-card-label">
                  {count === 10
                    ? "Quick warm-up"
                    : count === 20
                      ? "Standard drill"
                      : "Deep practice"}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (loading || questions.length === 0) {
    return (
      <div className="loading-center">
        <div className="spinner" />
        <div className="loading-text">Generating exam-style questions…</div>
      </div>
    );
  }

  const quizDone = results.length === questions.length && showResult;

  if (quizDone) {
    return <ResultsSummary questions={questions} results={results} />;
  }

  const current = questions[currentIndex];

  return (
    <div className="mcq-page">
      <div className="container-sm">
        <QuestionCard
          question={current}
          currentIndex={currentIndex}
          total={questions.length}
          elapsedSeconds={elapsed}
          selectedAnswer={selected}
          onSelect={setSelected}
          onSubmit={handleSubmitCurrent}
          onNext={handleNextQuestion}
          showResult={showResult}
        />
      </div>
    </div>
  );
}

export default function McqPage() {
  return (
    <ToastProvider>
      <McqPageInner />
    </ToastProvider>
  );
}
