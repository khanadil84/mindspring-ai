"use client";

import { useState, useRef, useEffect, useCallback, memo } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar } from "@/components/ui/avatar";
import { Brain, Send, Loader2, Bot, User } from "lucide-react";
import type { ChatMessage } from "@/types";

const ChatMessageBubble = memo(function ChatMessageBubble({
  msg,
}: {
  msg: ChatMessage;
}) {
  return (
    <div
      className={`flex gap-3 ${
        msg.role === "user" ? "flex-row-reverse" : ""
      }`}
    >
      <Avatar
        className="h-8 w-8"
        fallback={msg.role === "user" ? "U" : "AI"}
        alt={msg.role === "user" ? "You" : "AI Companion"}
      >
        {msg.role === "assistant" ? (
          <Bot className="h-4 w-4" aria-hidden="true" />
        ) : (
          <User className="h-4 w-4" aria-hidden="true" />
        )}
      </Avatar>
      <div
        className={`max-w-[80%] rounded-lg px-4 py-2 text-sm ${
          msg.role === "user"
            ? "bg-primary text-primary-foreground"
            : "bg-muted"
        }`}
      >
        {msg.content}
      </div>
    </div>
  );
});

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your MindSpring AI companion, powered by Gemini. I'm here to support you through your exam preparation journey. How are you feeling today?",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const prefersReducedMotion = useRef(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef(input);
  const loadingRef = useRef(false);
  const messagesRef = useRef(messages);

  inputRef.current = input;
  messagesRef.current = messages;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotion.current = mq.matches;
    const handler = (e: MediaQueryListEvent) => { prefersReducedMotion.current = e.matches; };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: prefersReducedMotion.current ? "auto" : "smooth" });
  }, [messages]);

  const sendMessage = useCallback(async () => {
    const text = inputRef.current.trim();
    if (!text || loadingRef.current) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    loadingRef.current = true;
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const currentMessages = messagesRef.current;
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...currentMessages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.message,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
          timestamp: Date.now(),
        },
      ]);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    },
    [sendMessage]
  );

  return (
    <div className="flex h-[600px] flex-col rounded-xl border bg-card">
      <div className="flex items-center gap-3 border-b px-4 py-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
          <Brain className="h-5 w-5 text-primary" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-medium">AI Companion</p>
          <p className="text-xs text-muted-foreground">Your continuous AI companion — here 24/7 for exam support</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4" role="region" aria-label="Chat messages" aria-live="polite">
        {messages.map((msg) => (
          <ChatMessageBubble key={msg.timestamp} msg={msg} />
        ))}
        {loading && (
          <div className="flex gap-3" role="status" aria-label="AI Companion is thinking">
            <Avatar className="h-8 w-8" fallback="AI" alt="AI Companion" />
            <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Thinking...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t p-4">
        <div className="flex gap-2">
          <Textarea
            placeholder="Share what's on your mind — Gemini AI is here to help..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={2000}
            className="min-h-[44px] max-h-[120px] resize-none"
            rows={1}
          />
          <Button
            size="icon"
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="shrink-0"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
