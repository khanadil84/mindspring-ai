"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { getCheckIns } from "@/lib/storage";
import type { CheckInData } from "@/types";

const MOOD_MODERATE_MIN = 4;
const MOOD_HIGH_MIN = 7;

function getMoodBadgeVariant(mood: number): "default" | "secondary" | "destructive" {
  if (mood >= MOOD_HIGH_MIN) return "default";
  if (mood >= MOOD_MODERATE_MIN) return "secondary";
  return "destructive";
}

export default function HistoryPage() {
  const { user } = useAuth();
  const [checkIns, setCheckIns] = useState<CheckInData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    try {
      setCheckIns(getCheckIns(user.uid));
    } catch {
      console.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  }, [user]);

  if (loading) {
    return (
      <div className="space-y-6" aria-live="polite" aria-label="Loading history">
        <div>
          <Skeleton className="h-8 w-32" />
          <Skeleton className="mt-1 h-4 w-48" />
        </div>
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-28 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">History</h1>
        <p className="text-muted-foreground">
          Your complete wellness history with Gemini AI insights from every check-in.
        </p>
      </div>

      {checkIns.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
          <CalendarDays className="mb-2 h-8 w-8 text-muted-foreground" aria-hidden="true" />
          <h3 className="font-medium">No check-ins yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Complete your first AI check-in for Gemini to analyze your journal and start tracking your wellness patterns.
          </p>
          <Button asChild className="mt-4" size="sm">
            <Link href="/dashboard/check-in">Start AI Check-In</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {checkIns.map((checkIn) => (
            <Card key={checkIn.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">
                    {new Date(checkIn.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </CardTitle>
                  <Badge
                    variant={getMoodBadgeVariant(checkIn.mood)}
                  >
                    Mood: {(checkIn.mood ?? 0)}/10
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Energy:</span>{" "}
                    {(checkIn.energy ?? 0)}/10
                  </div>
                  <div>
                    <span className="text-muted-foreground">Sleep:</span>{" "}
                    {(checkIn.sleep || 0)}h
                  </div>
                  <div>
                    <span className="text-muted-foreground">Study:</span>{" "}
                    {(checkIn.studyHours || 0)}h
                  </div>
                </div>
                {checkIn.journal && (
                  <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                    &ldquo;{checkIn.journal}&rdquo;
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
