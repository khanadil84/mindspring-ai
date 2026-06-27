"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { memo } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Brain, AlertTriangle, Lightbulb, Heart, Sparkles } from "lucide-react";
import type { JournalAnalysis } from "@/types";

const STRESS_LOW_MAX = 3;
const STRESS_MODERATE_MAX = 6;

function getStressColor(level: number) {
  if (level <= STRESS_LOW_MAX) return "text-green-500";
  if (level <= STRESS_MODERATE_MAX) return "text-yellow-500";
  return "text-red-500";
}

function getStressBadge(level: number) {
  if (level <= STRESS_LOW_MAX) return "Low";
  if (level <= STRESS_MODERATE_MAX) return "Moderate";
  return "High";
}

function getStressVariant(level: number): "default" | "secondary" | "destructive" {
  if (level > STRESS_MODERATE_MAX) return "destructive";
  if (level > STRESS_LOW_MAX) return "secondary";
  return "default";
}

export const AnalysisResult = memo(function AnalysisResult({
  analysis,
  loading,
}: {
  analysis: JournalAnalysis | null;
  loading: boolean;
}) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-72" />
        </CardHeader>
        <CardContent className="space-y-6">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-12 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" aria-hidden="true" />
            No Analysis Yet
          </CardTitle>
          <CardDescription>
            Complete your first daily check-in for Gemini AI to analyze your journal and deliver personalized wellness insights.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" aria-hidden="true" />
          AI Emotional Analysis
        </CardTitle>
        <CardDescription>
          Gemini AI detected these insights from your journal entry
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-lg bg-muted/50 p-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {analysis.emotionalSummary}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <AlertTriangle className={`h-8 w-8 ${getStressColor(analysis.stressLevel)}`} aria-hidden="true" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Stress Level</span>
              <Badge
                variant={getStressVariant(analysis.stressLevel)}
              >
                {getStressBadge(analysis.stressLevel)} ({analysis.stressLevel}/10)
              </Badge>
            </div>
            <div
              className="mt-2 h-2 w-full rounded-full bg-muted"
              role="meter"
              aria-valuenow={analysis.stressLevel}
              aria-valuemin={1}
              aria-valuemax={10}
              aria-label={`Stress level ${analysis.stressLevel} out of 10, ${getStressBadge(analysis.stressLevel).toLowerCase()}`}
            >
              <div
                className={`h-2 rounded-full transition-all ${
                  analysis.stressLevel <= STRESS_LOW_MAX
                    ? "bg-green-500"
                    : analysis.stressLevel <= STRESS_MODERATE_MAX
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${analysis.stressLevel * 10}%` }}
              />
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-medium">
            <AlertTriangle className="h-4 w-4 text-yellow-500" aria-hidden="true" />
            Hidden Stress Triggers Detected
          </h4>
          <div className="flex flex-wrap gap-2">
            {analysis.stressTriggers.map((trigger) => (
              <Badge key={trigger} variant="outline">
                {trigger}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-medium">
            <Lightbulb className="h-4 w-4 text-yellow-500" aria-hidden="true" />
            Adaptive Mindfulness Strategies
          </h4>
          <ul className="space-y-2">
            {analysis.copingStrategies.map((strategy, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {strategy}
              </li>
            ))}
          </ul>
        </div>

        <Separator />

        <div className="rounded-lg bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <Heart className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">
                <Sparkles className="mr-1 inline h-3 w-3 text-primary" aria-hidden="true" />
                MindSpring Says &mdash; You&apos;ve Got This
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {analysis.motivationalMessage}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});
