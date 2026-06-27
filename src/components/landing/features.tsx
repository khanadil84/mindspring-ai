import {
  Brain,
  BarChart3,
  MessageCircle,
  Heart,
  Moon,
  Target,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "AI Journal Understanding",
    description:
      "Gemini AI reads between the lines of your journal entries to understand your emotional state and uncover patterns you might miss.",
  },
  {
    icon: BarChart3,
    title: "Wellness Tracking",
    description:
      "Track your mood, energy, sleep, and study hours with clear metrics that reveal how your habits affect your well-being.",
  },
  {
    icon: MessageCircle,
    title: "Continuous AI Companion",
    description:
      "Chat with an empathetic AI companion available 24/7. Get personalized support, mindfulness tips, and motivation whenever you need it.",
  },
  {
    icon: Heart,
    title: "Personalized Wellness Guidance",
    description:
      "Receive coping strategies and encouragement tailored to your unique emotional state and exam preparation stage.",
  },
  {
    icon: Moon,
    title: "Hidden Stress Detection",
    description:
      "Gemini identifies stress triggers hidden in your writing and helps you address them before they affect your performance.",
  },
  {
    icon: Target,
    title: "Exam-Focused Assistance",
    description:
      "Designed specifically for JEE, NEET, UPSC, CAT, GATE, and CUET aspirants — your success companion for the journey.",
  },
];

export function Features() {
  return (
    <section id="features" className="px-6 pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need to
            <br />
            <span className="text-primary">Thrive Under Pressure</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            AI-powered tools that understand your emotions, detect hidden stress,
            and guide you through exam preparation.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="border-0 bg-muted/50 transition-colors hover:bg-muted/80"
            >
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
