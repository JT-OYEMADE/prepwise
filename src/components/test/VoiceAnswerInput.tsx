"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";

declare global {
  interface Window {
    webkitSpeechRecognition?: any;
    SpeechRecognition?: any;
  }
}

interface VoiceAnswerInputProps {
  onSubmit: (answer: string) => void;
  disabled?: boolean;
}

export function VoiceAnswerInput({ onSubmit, disabled }: VoiceAnswerInputProps) {
  const [supported, setSupported] = useState(false);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<any | null>(null);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)
    ) {
      setSupported(true);
      const Recognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new Recognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        const text = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join("");
        setTranscript(text);
      };

      recognition.onerror = () => {
        setRecording(false);
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  function toggleRecording() {
    if (!supported || disabled) return;
    if (!recognitionRef.current) return;

    if (recording) {
      recognitionRef.current.stop();
      setRecording(false);
    } else {
      setTranscript("");
      recognitionRef.current.start();
      setRecording(true);
    }
  }

  function handleSubmit() {
    if (!transcript.trim()) return;
    onSubmit(transcript.trim());
  }

  if (!supported) {
    return (
      <p className="stat-label">
        Voice answering is not supported in this browser. Please use the text
        answer tab instead.
      </p>
    );
  }

  return (
    <div>
      <div className="voice-recorder">
        <button
          type="button"
          onClick={toggleRecording}
          disabled={disabled}
          className={`record-btn ${recording ? "recording" : ""}`}
        >
          {recording ? <Square className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
        </button>
        <p className="record-status">
          {recording ? "Recording… speak clearly into your mic." : "Press to start recording."}
        </p>
        <div className="transcript-preview">
          {transcript || (
            <span className="stat-label">
              Your live transcript will appear here as you speak.
            </span>
          )}
        </div>
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        <button
          type="button"
          disabled={disabled || !transcript.trim()}
          onClick={handleSubmit}
          className="submit-btn"
        >
          Submit Answer
        </button>
        <button
          type="button"
          onClick={() => setTranscript("")}
          className="next-btn"
        >
          Re-record
        </button>
      </div>
    </div>
  );
}
