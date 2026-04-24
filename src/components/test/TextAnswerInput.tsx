"use client";

import { useState } from "react";

interface TextAnswerInputProps {
  onSubmit: (answer: string) => void;
  disabled?: boolean;
}

export function TextAnswerInput({ onSubmit, disabled }: TextAnswerInputProps) {
  const [value, setValue] = useState("");

  const count = value.length;

  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Write your answer here…"
        minLength={0}
        className="text-answer-area"
      />
      <div
        style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem" }}
        className="stat-label"
      >
        <span>Aim for 3–8 sentences.</span>
        <span>{count} characters</span>
      </div>
      <button
        type="button"
        disabled={disabled || count < 20}
        onClick={() => onSubmit(value)}
        className="submit-btn"
      >
        Submit Answer
      </button>
    </div>
  );
}

