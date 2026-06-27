"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckInForm } from "@/components/check-in/check-in-form";
import { AnalysisResult } from "@/components/analysis/analysis-result";
import { useAuth } from "@/contexts/auth-context";
import { saveCheckIn, saveAnalysis } from "@/lib/storage";
import type { JournalAnalysis } from "@/types";

export default function CheckInPage() {
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [analysis, setAnalysis] = useState<JournalAnalysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const submittingRef = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted && headingRef.current) {
      headingRef.current.focus();
    }
  }, [submitted]);

  useEffect(() => {
    if (error && errorRef.current) {
      errorRef.current.focus();
    }
  }, [error]);

  const handleSubmit = async (data: {
    mood: number;
    energy: number;
    sleep: number;
    studyHours: number;
    journal: string;
  }) => {
    if (!user || submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    setAnalyzing(true);
    setError("");

    try {
      const checkInId = saveCheckIn(user.uid, data);

      const response = await fetch("/api/analyze-journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ journal: data.journal }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.error || "Analysis failed");
      }

      const result: JournalAnalysis = await response.json();
      setAnalysis(result);

      saveAnalysis(user.uid, checkInId, result);
      setSubmitted(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
      setAnalyzing(false);
    }
  };

  if (submitted && analysis) {
    return (
      <div className="space-y-6">
        <div>
          <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-bold tracking-tight">Check-In Complete</h1>
          <p className="text-muted-foreground">
            Here&apos;s what Gemini AI found in your journal.
          </p>
        </div>
        <AnalysisResult analysis={analysis} loading={false} />
        <div className="flex gap-4">
          <Button asChild variant="outline">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              Back to Dashboard
            </Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard/companion">Talk to AI Companion</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild aria-label="Back to Dashboard">
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Daily Check-In</h1>
          <p className="text-muted-foreground">
            Gemini AI will analyze your entry for hidden stress triggers and provide personalized wellness guidance.
          </p>
        </div>
      </div>
      {error && (
        <div ref={errorRef} tabIndex={-1} className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400" role="alert">
          {error}
        </div>
      )}
      <CheckInForm onSubmit={handleSubmit} loading={submitting} />
      <AnalysisResult analysis={analysis} loading={analyzing} />
    </div>
  );
}
