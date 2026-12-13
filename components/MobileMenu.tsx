"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";

type MenuItem = { label: string; href: string };

type MobileMenuProps = {
  items: MenuItem[];
  ctaHref: string;
};

// ফোনের জন্য hamburger মেনু (৬৪০px বা তার ছোট স্ক্রিনে দেখা যায়)
export default function MobileMenu({ items, ctaHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    // Esc চাপলে বন্ধ
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    // মেনুর বাইরে ট্যাপ করলে বন্ধ
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    // স্ক্রিন বড় হয়ে গেলে (যেমন ফোন ঘোরালে) বন্ধ
    const onResize = () => {
      if (window.innerWidth > 640) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="mobile-menu-root" ref={rootRef}>
      <button
        type="button"
        className={`menu-toggle${open ? " is-open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} aria-label="Mobile">
        {items.map((item) => (
          <a key={item.href} className="mobile-item" href={item.href} onClick={() => setOpen(false)}>
            {item.label}
            <ChevronRight size={18} aria-hidden="true" />
          </a>
        ))}
        <a className="mobile-cta" href={ctaHref} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          Let&apos;s talk on WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </nav>
    </div>
  );
}
