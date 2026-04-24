"use client";

import type { MCQQuestion, MCQResult } from "@/types";
import { OptionButton } from "./OptionButton";

interface QuestionCardProps {
  question: MCQQuestion;
  currentIndex: number;
  total: number;
  elapsedSeconds: number;
  selectedAnswer?: MCQResult["selectedAnswer"] | null;
  onSelect: (label: MCQResult["selectedAnswer"]) => void;
  onSubmit: () => void;
  onNext: () => void;
  showResult: boolean;
}

export function QuestionCard({
  question,
  currentIndex,
  total,
  elapsedSeconds,
  selectedAnswer,
  onSelect,
  onSubmit,
  onNext,
  showResult,
}: QuestionCardProps) {
  const minutes = Math.floor(elapsedSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (elapsedSeconds % 60).toString().padStart(2, "0");

  return (
    <div>
      <div className="quiz-meta">
        <span className="quiz-counter">
          Question {currentIndex + 1} of {total}
        </span>
        <span className="quiz-timer">
          Time {minutes}:{seconds}
        </span>
      </div>
      <div className="quiz-progress-bar">
        <div
          className="quiz-progress-fill"
          style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
        />
      </div>

      <div className="question-card">
        <p className="question-text">{question.question}</p>

        <div className="options-list">
          {question.options.map((opt) => (
            <OptionButton
              key={opt.label}
              option={opt}
              selected={selectedAnswer === opt.label}
              correct={showResult && question.correctAnswer === opt.label}
              showResult={showResult}
              isUserWrongSelection={
                showResult &&
                selectedAnswer === opt.label &&
                opt.label !== question.correctAnswer
              }
              onClick={() => {
                if (!showResult) onSelect(opt.label);
              }}
            />
          ))}
        </div>

        {!showResult && (
          <button
            type="button"
            disabled={!selectedAnswer}
            onClick={onSubmit}
            className="check-btn"
          >
            Check Answer
          </button>
        )}

        {showResult && (
          <>
            <div
              className={`explanation-card ${
                selectedAnswer === question.correctAnswer ? "correct" : "wrong"
              }`}
            >
              <div className="explanation-header">
                {selectedAnswer === question.correctAnswer
                  ? "Correct"
                  : "Why this is correct"}
              </div>
              {question.explanation}
            </div>
            <button type="button" onClick={onNext} className="next-btn">
              Next Question →
            </button>
          </>
        )}
      </div>
    </div>
  );
}
