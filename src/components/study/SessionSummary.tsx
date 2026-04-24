"use client";

import { useRouter } from "next/navigation";
import type { StudySetup } from "@/types";

interface SessionSummaryProps {
  open: boolean;
  onClose: () => void;
  setup: StudySetup;
}

export function SessionSummary({ open, onClose, setup }: SessionSummaryProps) {
  const router = useRouter();

  if (!open) return null;

  function goTo(path: string) {
    router.push(path);
    onClose();
  }

  return (
    <div className="grade-card" style={{ position: "fixed", inset: 0 }}>
      <div className="container-sm">
        <h2 className="wizard-title">
          Session summary for {setup.subject}
        </h2>
        <p className="wizard-subtitle" style={{ marginBottom: "20px" }}>
          Great work studying <strong>{setup.topic}</strong>. Ready to test
          yourself or explore another topic?
        </p>
        <div className="grade-section strengths">
          <div className="grade-section-title">Suggested next steps</div>
          <ul className="grade-list">
            <li>Answer exam-style MCQs to check quick recall.</li>
            <li>Try a short written or voice test for exam-like practice.</li>
            <li>Come back to the tutor whenever you get stuck.</li>
          </ul>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <button
            type="button"
            onClick={() => goTo("/mcq")}
            className="submit-btn"
          >
            Practice MCQs on this topic
          </button>
          <button
            type="button"
            onClick={() => goTo("/test")}
            className="next-btn"
          >
            Take a short test
          </button>
          <button
            type="button"
            onClick={onClose}
            className="wizard-back"
          >
            Study another topic
          </button>
        </div>
      </div>
    </div>
  );
}

