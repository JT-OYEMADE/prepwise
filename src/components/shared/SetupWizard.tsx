"use client";

import { useState, useMemo } from "react";
import type { LearningLevel, StudySetup } from "../../types";
import {
  examBodies,
  subjectsByExam,
  topicsBySubject,
} from "../../lib/examData";

interface SetupWizardProps {
  onComplete: (setup: StudySetup) => void;
  mode: "study" | "mcq" | "test";
}

const levelOptions: {
  id: LearningLevel;
  label: string;
  description: string;
}[] = [
  {
    id: "beginner",
    label: "Beginner",
    description: "Just starting out, need basics explained",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    description: "Know some concepts, want to go deeper",
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "Confident, want challenging practice",
  },
  {
    id: "not-sure",
    label: "I'm not sure",
    description: "Let the AI figure out my level",
  },
];

export function SetupWizard({ onComplete, mode }: SetupWizardProps) {
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState<LearningLevel | null>(null);
  const [examBody, setExamBody] = useState<string | null>(null);
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [customTopic, setCustomTopic] = useState("");

  const subjects = useMemo(
    () => (examBody ? subjectsByExam[examBody] ?? [] : []),
    [examBody],
  );

  const topicSuggestions = useMemo(
    () => (subject ? topicsBySubject[subject] ?? [] : []),
    [subject],
  );

  const maxStep = 4;
  const canContinue =
    (step === 1 && !!level) ||
    (step === 2 && !!examBody) ||
    (step === 3 && !!subject) ||
    (step === 4 && (!!topic || !!customTopic.trim()));

  function handleNext() {
    if (step === maxStep && level && examBody) {
      const finalTopic = customTopic.trim() || topic;
      onComplete({
        level,
        examBody: examBody as any,
        subject,
        topic: finalTopic,
      });
      return;
    }
    if (step < maxStep) setStep((s) => s + 1);
  }

  function handleBack() {
    if (step > 1) {
      setStep((s) => s - 1);
    } else {
      // Go back home if on first step
      window.location.href = "/";
    }
  }

  return (
    <div className="container-sm">
      <div className="wizard-header">
        <div className="wizard-step-label">
          {mode === "study"
            ? "Study setup"
            : mode === "mcq"
              ? "MCQ practice setup"
              : "Test mode setup"}
        </div>
        <h2 className="wizard-title">
          {step === 1 && "Which best describes your level?"}
          {step === 2 && "Which exam are you preparing for?"}
          {step === 3 && "What subject are you working on?"}
          {step === 4 && "What topic do you want to focus on?"}
        </h2>
        <p className="wizard-subtitle">
          Step {step} of {maxStep}
        </p>
      </div>

      <div className="wizard-progress">
        {Array.from({ length: maxStep }).map((_, idx) => (
          <div
            key={idx}
            className={
              "progress-dot " +
              (idx + 1 === step ? "active" : idx + 1 < step ? "done" : "")
            }
          />
        ))}
      </div>

      {step === 1 && (
        <div>
          <p className="wizard-subtitle" style={{ marginBottom: "20px" }}>
            This helps Prepwise tune explanations and questions to your current
            strength.
          </p>
          <div className="level-grid">
            {levelOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLevel(opt.id)}
                className={"level-card " + (level === opt.id ? "selected" : "")}
              >
                <div className="level-card-icon">🎯</div>
                <div className="level-card-title">{opt.label}</div>
                <div className="level-card-desc">{opt.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <p className="wizard-subtitle" style={{ marginBottom: "20px" }}>
            You can change this later if you prepare for multiple exams.
          </p>
          <div className="exam-grid">
            {examBodies.map((exam) => (
              <button
                key={exam.id}
                type="button"
                onClick={() => {
                  setExamBody(exam.id);
                  setSubject("");
                }}
                className={
                  "exam-card " + (examBody === exam.id ? "selected" : "")
                }
              >
                <div className="exam-card-flag">{exam.flag}</div>
                <div className="exam-card-name">{exam.id}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <p className="wizard-subtitle" style={{ marginBottom: "20px" }}>
            Prepwise will adapt explanations and questions to this subject.
          </p>
          {subjects.length > 0 ? (
            <div className="subject-grid">
              {subjects.map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setSubject(subj)}
                  className={
                    "subject-pill " + (subject === subj ? "selected" : "")
                  }
                >
                  {subj}
                </button>
              ))}
            </div>
          ) : (
            <p className="wizard-subtitle">
              Select an exam first to see available subjects.
            </p>
          )}
        </div>
      )}

      {step === 4 && (
        <div>
          <p className="wizard-subtitle" style={{ marginBottom: "20px" }}>
            Choose a topic or type your own for a custom session.
          </p>
          {topicSuggestions.length > 0 && (
            <div className="topic-grid">
              {topicSuggestions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTopic(t);
                    setCustomTopic("");
                  }}
                  className={
                    "topic-card " +
                    (topic === t && !customTopic ? "selected" : "")
                  }
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          <div className="topic-input-wrap">
            <div className="topic-input-label">Or type your own topic…</div>
            <input
              value={customTopic}
              onChange={(e) => {
                setCustomTopic(e.target.value);
                if (e.target.value) setTopic("");
              }}
              placeholder="e.g. Solving quadratic equations with factorisation"
              className="topic-input"
            />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={handleNext}
        disabled={!canContinue}
        className="wizard-continue"
      >
        {step === maxStep ? "Start →" : "Continue →"}
      </button>

      <button
        type="button"
        onClick={handleBack}
        // disabled={step === 1}
        className="wizard-back"
      >
        ← Back
      </button>
    </div>
  );
}
