"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Heart,
  Activity,
  Moon,
  BookOpen,
  ClipboardCheck,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/stats-cards";
import { AnalysisResult } from "@/components/analysis/analysis-result";
import { useAuth } from "@/contexts/auth-context";
import { getCheckIns, getLatestAnalysis } from "@/lib/storage";
import type { CheckInData, JournalAnalysis } from "@/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [checkIns, setCheckIns] = useState<CheckInData[]>([]);
  const [analysis, setAnalysis] = useState<JournalAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    try {
      const data = getCheckIns(user.uid);
      setCheckIns(data);

      const latest = getLatestAnalysis(user.uid);
      if (latest) {
        setAnalysis({
          emotionalSummary: String(latest.emotionalSummary || ""),
          stressLevel: Number(latest.stressLevel) || 0,
          stressTriggers: Array.isArray(latest.stressTriggers)
            ? latest.stressTriggers.filter((t): t is string => typeof t === "string")
            : [],
          copingStrategies: Array.isArray(latest.copingStrategies)
            ? latest.copingStrategies.filter((s): s is string => typeof s === "string")
            : [],
          motivationalMessage: String(latest.motivationalMessage || ""),
        });
      }
    } catch {
      console.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, [user]);

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const todayCheckIn = useMemo(
    () => checkIns.find((c) => c.date === today),
    [checkIns, today]
  );
  const avgMood = useMemo(
    () =>
      checkIns.length
        ? (checkIns.reduce((a, c) => a + (c.mood || 0), 0) / checkIns.length).toFixed(1)
        : "N/A",
    [checkIns]
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.displayName}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <StatCard key={i} title="" value="" icon={null} loading />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.displayName} &mdash; your AI-powered wellness overview
          </p>
        </div>
        {!todayCheckIn && (
          <Button asChild className="gap-2">
            <Link href="/dashboard/check-in">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              Today&apos;s Check-In
            </Link>
          </Button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Average Mood"
          value={avgMood}
          subtitle={checkIns.length ? `From ${checkIns.length} check-ins` : undefined}
          icon={<Heart className="h-4 w-4 text-red-500" aria-hidden="true" />}
        />
        <StatCard
          title="Current Streak"
          value={todayCheckIn ? "Today" : "No check-in today"}
          icon={<Activity className="h-4 w-4 text-green-500" aria-hidden="true" />}
        />
        <StatCard
          title="Avg Sleep"
          value={
            checkIns.length
              ? `${(
                  checkIns.reduce((a, c) => a + (c.sleep || 0), 0) / checkIns.length
                ).toFixed(1)}h`
              : "N/A"
          }
          icon={<Moon className="h-4 w-4 text-blue-500" aria-hidden="true" />}
        />
        <StatCard
          title="Avg Study"
          value={
            checkIns.length
              ? `${(
                  checkIns.reduce((a, c) => a + (c.studyHours || 0), 0) /
                  checkIns.length
                ).toFixed(1)}h`
              : "N/A"
          }
          icon={<BookOpen className="h-4 w-4 text-orange-500" aria-hidden="true" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {todayCheckIn ? (
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <TrendingUp className="h-5 w-5 text-primary" aria-hidden="true" />
              Today&apos;s AI Check-In
            </h2>
            <div className="rounded-lg border bg-card p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Mood</p>
                  <p className="text-lg font-semibold">{(todayCheckIn.mood ?? 0)}/10</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Energy</p>
                  <p className="text-lg font-semibold">
                    {(todayCheckIn.energy ?? 0)}/10
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Sleep</p>
                  <p className="text-lg font-semibold">
                    {(todayCheckIn.sleep || 0)}h
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Study</p>
                  <p className="text-lg font-semibold">
                    {(todayCheckIn.studyHours || 0)}h
                  </p>
                </div>
              </div>
              {todayCheckIn.journal && (
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground">Journal</p>
                  <p className="mt-1 text-sm italic">
                    &ldquo;{todayCheckIn.journal}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <ClipboardCheck className="mb-2 h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <h3 className="font-medium">No AI check-in today</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Start your daily check-in for Gemini AI to analyze your journal and deliver personalized wellness insights.
            </p>
            <Button asChild className="mt-4" size="sm">
              <Link href="/dashboard/check-in">Start AI Check-In</Link>
            </Button>
          </div>
        )}

        <AnalysisResult analysis={analysis} loading={false} />
      </div>
    </div>
  );
}
