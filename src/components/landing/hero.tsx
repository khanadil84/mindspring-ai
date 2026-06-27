"use client";

import Link from "next/link";
import { Brain, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-24 text-center sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_60%,hsl(var(--primary)/.06),transparent)]" />
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
          AI-Powered Student Wellness Companion
        </div>
        <h1 className="bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl">
          Your AI Companion for
          <br />
          <span className="text-primary">Exam Success</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
          MindSpring AI uses Gemini to understand your journal entries, detect hidden stress triggers,
          and deliver personalized wellness guidance throughout your competitive exam journey.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button asChild size="lg" className="gap-2">
            <Link href="/login">
              <Brain className="h-5 w-5" aria-hidden="true" />
              Start Your Wellness Journey
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
          >
            <Link href="#features">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
