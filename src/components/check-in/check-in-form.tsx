"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface CheckInFormProps {
  onSubmit: (data: {
    mood: number;
    energy: number;
    sleep: number;
    studyHours: number;
    journal: string;
  }) => Promise<void>;
  loading: boolean;
}

const moodLabels = [
  "Very Low",
  "Low",
  "Slightly Low",
  "Neutral",
  "Okay",
  "Good",
  "Great",
  "Happy",
  "Very Happy",
  "Excellent",
];

export function CheckInForm({ onSubmit, loading }: CheckInFormProps) {
  const [mood, setMood] = useState(5);
  const [energy, setEnergy] = useState(5);
  const [sleep, setSleep] = useState(7);
  const [studyHours, setStudyHours] = useState(6);
  const [journal, setJournal] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({ mood, energy, sleep, studyHours, journal });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>How are you feeling today?</CardTitle>
          <CardDescription>
            Your daily check-in helps Gemini AI understand your emotional patterns and detect stress triggers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="mood-slider">Mood</Label>
              <span className="text-sm font-medium text-muted-foreground" aria-live="polite">
                {moodLabels[mood - 1] ?? "Unknown"}
              </span>
            </div>
            <Slider
              id="mood-slider"
              value={[mood]}
              onValueChange={([v]) => setMood(v)}
              min={1}
              max={10}
              step={1}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="energy-slider">Energy Level</Label>
              <span className="text-sm font-medium text-muted-foreground">
                {energy}/10
              </span>
            </div>
            <Slider
              id="energy-slider"
              value={[energy]}
              onValueChange={([v]) => setEnergy(v)}
              min={1}
              max={10}
              step={1}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="sleep-slider">Sleep (hours)</Label>
              <span className="text-sm font-medium text-muted-foreground">
                {sleep}h
              </span>
            </div>
            <Slider
              id="sleep-slider"
              value={[sleep]}
              onValueChange={([v]) => setSleep(v)}
              min={0}
              max={12}
              step={0.5}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0h</span>
              <span>12h</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="study-hours">Study Hours</Label>
            <Input
              id="study-hours"
              type="number"
              min={0}
              max={24}
              step={0.5}
              value={studyHours}
              onChange={(e) => {
                const val = Number(e.target.value);
                setStudyHours(Number.isNaN(val) ? 0 : val);
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="journal-entry">Journal Entry</Label>
            <p className="text-xs text-muted-foreground">
              Write about how you&apos;re feeling about your studies, what&apos;s stressing you, or anything on your mind. Gemini AI will analyze your entry for hidden stress triggers and provide personalized support.
            </p>
            <Textarea
              id="journal-entry"
              placeholder="Today I felt..."
              className="min-h-[150px]"
              value={journal}
              onChange={(e) => setJournal(e.target.value)}
              maxLength={2000}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                Gemini is analyzing your journal...
              </>
            ) : (
              "Analyze with Gemini AI"
            )}
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
