import type { CheckInData, JournalAnalysis } from "@/types";

const CHECKINS_KEY = "mindspring_checkins";
const ANALYSES_KEY = "mindspring_analyses";

function getData<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setData<T>(key: string, data: T[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    console.warn("Storage is full or unavailable. Data not saved.");
  }
}

function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function saveCheckIn(
  userId: string,
  data: Omit<CheckInData, "id" | "userId" | "date" | "createdAt">
): string {
  const checkIns = getData<CheckInData>(CHECKINS_KEY);
  const id = generateId();
  checkIns.unshift({
    id,
    userId,
    date: new Date().toISOString().split("T")[0],
    createdAt: Date.now(),
    ...data,
  });
  setData(CHECKINS_KEY, checkIns);
  return id;
}

export function getCheckIns(userId: string): CheckInData[] {
  return getData<CheckInData>(CHECKINS_KEY).filter((c) => c.userId === userId);
}

export function saveAnalysis(
  userId: string,
  checkInId: string,
  analysis: JournalAnalysis
): void {
  const analyses = getData<Record<string, unknown>>(ANALYSES_KEY);
  analyses.unshift({
    userId,
    checkInId,
    ...analysis,
    createdAt: Date.now(),
  });
  setData(ANALYSES_KEY, analyses);
}

export function getLatestAnalysis(
  userId: string
): Record<string, unknown> | null {
  return getData<Record<string, unknown>>(ANALYSES_KEY).find((a) => a.userId === userId) ?? null;
}
