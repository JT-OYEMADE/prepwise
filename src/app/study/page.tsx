"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Message, StudySetup } from "../../types";
import { SetupWizard } from "../../components/shared/SetupWizard";
import { ChatMessage } from "../../components/study/ChatMessage";
import { ChatInput } from "../../components/study/ChatInput";
import { SessionSummary } from "../../components/study/SessionSummary";
import { LoadingSpinner } from "../../components/shared/LoadingSpinner";
import { ToastProvider, useToast } from "../../components/shared/Toast";
import {
  createInitialTutorMessage,
  addAssistantMessage,
  addUserMessage,
} from "../../lib/session";

function StudyPageInner() {
  const [setup, setSetup] = useState<StudySetup | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const { showToast } = useToast();
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, loading]);

  const headerBadge = useMemo(() => {
    if (!setup) return "";
    return `${setup.examBody} · ${setup.subject} · ${setup.topic}`;
  }, [setup]);

  async function handleSend(content: string) {
    if (!setup) return;
    const nextHistory = addUserMessage(messages, content);
    setMessages(nextHistory);
    setLoading(true);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory,
          setup,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = (await res.json()) as { reply: string };
      setMessages((prev) => addAssistantMessage(prev, data.reply));
    } catch (e) {
      console.error(e);
      showToast(
        "Something went wrong talking to Prepwise. Try again.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSetupComplete(s: StudySetup) {
    setSetup(s);
    const initial = createInitialTutorMessage(s);
    setMessages([initial]);
  }

  if (!setup) {
    return (
      <div className="wizard-page">
        <div className="container-sm">
          <SetupWizard mode="study" onComplete={handleSetupComplete} />
        </div>
      </div>
    );
  }

  return (
    <div className="chat-page">
      <div className="chat-topbar">
        <div className="chat-topbar-info">
          <div className="chat-session-badge">
            <span>Session</span>
          </div>
          <div className="chat-topic-label">{headerBadge}</div>
        </div>
        <button
          type="button"
          onClick={() => setShowSummary(true)}
          className="chat-end-btn"
        >
          End Session
        </button>
      </div>

      <div ref={listRef} className="chat-messages">
        {messages.map((m) => (
          <ChatMessage key={m.timestamp + m.role} message={m} />
        ))}
        {loading && (
          <div className="typing-indicator">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
          </div>
        )}
      </div>

      <ChatInput onSend={handleSend} disabled={loading} />

      <SessionSummary
        open={showSummary}
        onClose={() => setShowSummary(false)}
        setup={setup}
      />
    </div>
  );
}

export default function StudyPage() {
  return (
    <ToastProvider>
      <StudyPageInner />
    </ToastProvider>
  );
}
