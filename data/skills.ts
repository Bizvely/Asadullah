import { Code2, Database, Layers3, ShieldCheck } from "lucide-react";
import type { TechIconKey } from "../components/TechChip";

// slugs = লোগোর নাম (cdn.simpleicons.org), icon = লোগো না থাকলে বা লোড না হলে যে আইকন দেখাবে
export type Skill = { name: string; slugs?: string[]; icon?: TechIconKey };

export const skillGroups: { title: string; icon: typeof Code2; accent: string; items: Skill[] }[] = [
  {
    title: "Frontend", icon: Code2, accent: "#2563eb",
    items: [
      { name: "React", slugs: ["react"] },
      { name: "Next.js", slugs: ["nextdotjs"] },
      { name: "TypeScript", slugs: ["typescript"] },
      { name: "JavaScript", slugs: ["javascript"] },
      { name: "Tailwind CSS", slugs: ["tailwindcss"] },
      { name: "HTML5 & CSS3", slugs: ["html5", "css3"] },
      { name: "Responsive UI", icon: "mobile" },
    ],
  },
  {
    title: "Backend & APIs", icon: Layers3, accent: "#7c3aed",
    items: [
      { name: "Node.js", slugs: ["nodedotjs"] },
      { name: "Express.js", slugs: ["express"] },
      { name: "REST APIs", icon: "network" },
      { name: "JWT authentication", slugs: ["jsonwebtokens"] },
      { name: "HTTP-only cookies", icon: "cookie" },
      { name: "Zod validation", slugs: ["zod"] },
      { name: "Rate limiting", icon: "gauge" },
    ],
  },
  {
    title: "Database & Security", icon: ShieldCheck, accent: "#059669",
    items: [
      { name: "Supabase", slugs: ["supabase"] },
      { name: "PostgreSQL", slugs: ["postgresql"] },
      { name: "RLS", icon: "lock" },
      { name: "MongoDB", slugs: ["mongodb"] },
      { name: "Mongoose", slugs: ["mongoose"] },
      { name: "bcrypt", icon: "key" },
      { name: "API security fundamentals", icon: "shield" },
    ],
  },
  {
    title: "Cloud & Workflow", icon: Database, accent: "#ea580c",
    items: [
      { name: "Docker", slugs: ["docker"] },
      { name: "Cloudflare", slugs: ["cloudflare"] },
      { name: "Vercel", slugs: ["vercel"] },
      { name: "Render", slugs: ["render"] },
      { name: "MongoDB Atlas", slugs: ["mongodb"] },
      { name: "Cloudinary", slugs: ["cloudinary"] },
      { name: "GitHub", slugs: ["github"] },
      { name: "Claude & Gemini", slugs: ["claude", "googlegemini"], icon: "sparkles" },
    ],
  },
];
