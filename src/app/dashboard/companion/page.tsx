"use client";

import { ChatInterface } from "@/components/companion/chat-interface";

export default function CompanionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Companion</h1>
        <p className="text-muted-foreground">
          Your continuous AI companion powered by Gemini. Chat about stress, studies, or anything on your mind.
        </p>
      </div>
      <ChatInterface />
    </div>
  );
}
