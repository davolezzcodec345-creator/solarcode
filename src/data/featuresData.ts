import { Sparkles, Users, Rocket } from "lucide-react";

export interface Feature {
  icon: any;
  title: string;
  description: string;
}

export const featuresData: Feature[] = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description: "Generate frontend, backend, and database schemas from natural language. No boilerplate, no setup.",
  },
  {
    icon: Users,
    title: "Real-Time Collaboration",
    description: "See cursors, leave comments, make changes together. No more Figma → Slack → GitHub dance.",
  },
  {
    icon: Rocket,
    title: "Instant Deployment",
    description: "One-click deploy to production. No DevOps knowledge required. HTTPS, CDN, and monitoring included.",
  },
];