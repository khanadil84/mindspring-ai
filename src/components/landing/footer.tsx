import { Brain } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Brain className="h-5 w-5 text-primary" aria-hidden="true" />
          MindSpring AI
        </div>
        <p className="text-sm text-muted-foreground">
          AI-powered wellness for students pursuing their dreams.
        </p>
      </div>
    </footer>
  );
}
