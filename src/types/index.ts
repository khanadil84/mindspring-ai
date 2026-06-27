export interface AppUser {
  uid: string;
  displayName: string | null;
  photoURL: string | null;
  email: string | null;
}

export interface CheckInData {
  id: string;
  userId: string;
  date: string;
  mood: number;
  energy: number;
  sleep: number;
  studyHours: number;
  journal: string;
  createdAt: number;
}

export interface JournalAnalysis {
  emotionalSummary: string;
  stressLevel: number;
  stressTriggers: string[];
  copingStrategies: string[];
  motivationalMessage: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}
