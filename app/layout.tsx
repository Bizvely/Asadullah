import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import CursorNeurons from "../components/CursorNeurons";
// সেকশন অনুযায়ী CSS: এই ক্রমটা বদলাবেন না (আগের CSS-এর ক্রমই রাখা হয়েছে)
import "../styles/header.css";
import "../styles/hero.css";
import "../styles/hero-animation.css";
import "../styles/proof-strip.css";
import "../styles/common.css";
import "../styles/about.css";
import "../styles/projects.css";
import "../styles/experience.css";
import "../styles/skills.css";
import "../styles/education.css";
import "../styles/start-project.css";
import "../styles/form-fields.css";
import "../styles/footer.css";
// হোভার ও মোশন এফেক্ট: সবার শেষে থাকতে হবে
import "../styles/effects.css";

const title = "Md Asadullah | Full-Stack Web Developer";

const description =
  "Portfolio of Md Asadullah, a full-stack web developer from Barishal, Bangladesh. SaaS, healthcare platforms, business websites and web applications.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://asadullah.bizvely.com"),
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Md Asadullah" }],
  keywords: [
    "Md Asadullah",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Supabase",
    "Healthcare Web Development",
    "SaaS",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://asadullah.bizvely.com",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* মাউসের চারপাশে নীল-বেগুনি নিউরন নেটওয়ার্ক (শুধু মাউসওয়ালা ডিভাইসে চলে) */}
        <CursorNeurons />
      </body>
    </html>
  );
}
