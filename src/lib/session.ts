import type { Message, StudySetup } from "../types";

export function createInitialTutorMessage(setup: StudySetup): Message {
  const now = Date.now();

  if (setup.level === "not-sure") {
    return {
      role: "assistant",
      timestamp: now,
      content: `Hi! I'm your Prepwise tutor. Before we dive into ${setup.topic}, let me ask you a couple of quick questions to understand where you're at. First: what parts of ${setup.subject} feel easiest or most familiar to you?`,
    };
  }

  const levelLine =
    setup.level === "beginner"
      ? "We'll start from the basics and build up step by step."
      : setup.level === "intermediate"
        ? "Since you have some foundation, let's deepen your understanding."
        : "Since you're advanced, we'll tackle this at depth with exam-level application.";

  return {
    role: "assistant",
    timestamp: now,
    content: `Hi! I'm your Prepwise tutor. Let's explore ${setup.topic} for ${setup.examBody} ${setup.subject}. ${levelLine} Ready to begin? Let's go! 🚀`,
  };
}

export function addUserMessage(history: Message[], content: string): Message[] {
  return [
    ...history,
    {
      role: "user",
      content,
      timestamp: Date.now(),
    },
  ];
}

export function addAssistantMessage(
  history: Message[],
  content: string,
): Message[] {
  return [
    ...history,
    {
      role: "assistant",
      content,
      timestamp: Date.now(),
    },
  ];
}
