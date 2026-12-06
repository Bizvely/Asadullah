"use client";

import { useEffect, useRef, useState } from "react";
import {
  Code2,
  Cookie,
  Gauge,
  KeyRound,
  Lock,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

// যে টেকনোলজির নিজস্ব লোগো নেই (যেমন RLS, bcrypt), সেগুলোর জন্য এই আইকন
// লোগো লোড না হলেও এই আইকনই দেখাবে, তাই চিপ কখনো ফাঁকা থাকবে না
const fallbackIcons = {
  code: Code2,
  cookie: Cookie,
  gauge: Gauge,
  key: KeyRound,
  lock: Lock,
  network: Network,
  shield: ShieldCheck,
  mobile: Smartphone,
  sparkles: Sparkles,
};

export type TechIconKey = keyof typeof fallbackIcons;

type TechChipProps = {
  name: string;
  // Simple Icons-এর লোগো স্লাগ (যেমন "react", "supabase")
  slugs?: string[];
  // লোগো না থাকলে বা লোড না হলে যে আইকন দেখাবে
  icon?: TechIconKey;
};

function BrandLogo({
  slug,
  Fallback,
}: {
  slug: string;
  Fallback: (typeof fallbackIcons)[TechIconKey];
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // পেজ হাইড্রেট হওয়ার আগেই ছবি ফেইল করলে সেটা ধরার জন্য
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  if (failed) {
    return <Fallback size={18} aria-hidden="true" className="tech-fallback" />;
  }

  return (
    <img
      ref={imgRef}
      src={`https://cdn.simpleicons.org/${slug}`}
      alt=""
      width={18}
      height={18}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className="tech-logo"
      onError={() => setFailed(true)}
    />
  );
}

export default function TechChip({ name, slugs, icon = "code" }: TechChipProps) {
  const Fallback = fallbackIcons[icon] ?? Code2;

  return (
    <span className="tech-chip">
      <span className="tech-logos" aria-hidden="true">
        {slugs && slugs.length > 0 ? (
          slugs.map((slug) => <BrandLogo key={slug} slug={slug} Fallback={Fallback} />)
        ) : (
          <Fallback size={18} className="tech-fallback" />
        )}
      </span>
      {name}
    </span>
  );
}
