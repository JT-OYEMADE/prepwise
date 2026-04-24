"use client";

import { Check, X } from "lucide-react";
import type { MCQOption } from "@/types";

interface OptionButtonProps {
  option: MCQOption;
  selected?: boolean;
  correct?: boolean;
  showResult?: boolean;
  isUserWrongSelection?: boolean;
  onClick: () => void;
}

export function OptionButton({
  option,
  selected,
  correct,
  showResult,
  isUserWrongSelection,
  onClick,
}: OptionButtonProps) {
  let stateClass = "";
  if (!showResult && selected) stateClass = "selected";
  if (showResult && correct) stateClass = "correct";
  if (showResult && isUserWrongSelection) stateClass = "wrong";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`option-btn ${stateClass}`}
    >
      <div className="option-label">{option.label}</div>
      <div className="option-text">{option.text}</div>
      {showResult && correct && <Check className="h-4 w-4 text-success" />}
      {showResult && isUserWrongSelection && (
        <X className="h-4 w-4 text-danger" />
      )}
    </button>
  );
}
