interface QuestionDisplayProps {
  question: string;
}

export function QuestionDisplay({ question }: QuestionDisplayProps) {
  return (
    <div className="test-question-card">
      <div className="test-question-eyebrow">Exam-style question</div>
      <p className="test-question-text">{question}</p>
      <p className="hero-subtitle" style={{ fontSize: "0.9rem", marginTop: "12px" }}>
        Answer in 3–8 sentences, explaining your reasoning clearly like you would in
        the real exam.
      </p>
    </div>
  );
}

