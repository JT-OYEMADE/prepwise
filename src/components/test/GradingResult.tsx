import type { GradingResult } from "../../types";

interface GradingResultProps {
  result: GradingResult;
  onAnother: () => void;
  onStudy: () => void;
}

export function GradingResult({
  result,
  onAnother,
  onStudy,
}: GradingResultProps) {
  const ratio = result.maxScore ? result.score / result.maxScore : 0;
  const score = Math.round(ratio * 10);
  const offset = 283 * (1 - score / 10);

  let color = "#f87171";
  if (score >= 8) color = "#4ade80";
  else if (score >= 5) color = "#fbbf24";

  return (
    <div className="grade-card">
      <div className="grade-score-ring">
        <svg viewBox="0 0 100 100" style={{ transform: "rotate(-90deg)" }}>
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeDasharray="283"
            style={{
              strokeDashoffset: offset,
              transition: "stroke-dashoffset 0.8s ease-out",
            }}
          />
        </svg>
      </div>
      <div className="grade-score-text">{score} / 10</div>
      <div className="grade-feedback">{result.feedback}</div>

      <div className="grade-section strengths">
        <div className="grade-section-title">What you did well</div>
        <ul className="grade-list">
          {result.strengths.map((s, idx) => (
            <li key={idx}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="grade-section improvements">
        <div className="grade-section-title">What to improve</div>
        <ul className="grade-list">
          {result.improvements.map((s, idx) => (
            <li key={idx}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="grade-section model">
        <div className="grade-section-title">Model answer</div>
        <p className="grade-model-answer">{result.modelAnswer}</p>
      </div>

      <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
        <button type="button" onClick={onAnother} className="submit-btn">
          Try another question
        </button>
        <button type="button" onClick={onStudy} className="next-btn">
          Study this topic
        </button>
      </div>
    </div>
  );
}
