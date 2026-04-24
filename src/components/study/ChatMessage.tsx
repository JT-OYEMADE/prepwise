"use client";

import type { Message } from "../../types";

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  const time = new Date(message.timestamp);
  const timeLabel = time.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (isUser) {
    return (
      <div className="message-row user">
        <div className="message-avatar user-avatar">U</div>
        <div>
          <div className="message-bubble">{message.content}</div>
          <div className="message-time">{timeLabel}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="message-row ai">
      <div className="message-avatar">P</div>
      <div>
        <div className="message-bubble">{message.content}</div>
        <div className="message-time">{timeLabel}</div>
      </div>
    </div>
  );
}
