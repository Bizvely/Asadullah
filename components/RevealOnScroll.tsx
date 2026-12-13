"use client";

import { useEffect } from "react";

// scroll করে নিচে নামলে সেকশনের কার্ডগুলো ধীরে ধীরে নিচ থেকে ভেসে ওঠে।
// নিরাপদ নিয়ম:
// - শুধু Hero-র নিচের অংশে চলে; পেজ খোলার সময় যা স্ক্রিনে দেখা যায় সেগুলো লুকানো হয় না
// - JavaScript বন্ধ থাকলে বা "reduce motion" চালু থাকলে কিছুই লুকানো হয় না
// - ভেসে ওঠা শেষ হলে ক্লাসগুলো সরিয়ে ফেলা হয়, যাতে hover effect ঠিকমতো চলে

// কোন কোন অংশে effect চলবে (CSS selector)
const TARGETS = [
  ".section-heading",
  ".proof-strip > div",
  ".about-photo",
  ".about-feature",
  ".featured-project",
  ".timeline-item",
  ".skill-card",
  ".education-band > div",
  ".start-form-card",
  ".info-card",
  ".quick-card",
  ".contact-inner",
].join(",");

export default function RevealOnScroll() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const siblingCount = new Map<Element, number>();
    const hidden: HTMLElement[] = [];
    const timers: number[] = [];
    const viewport = window.innerHeight;

    for (const el of nodes) {
      if (el.closest(".hero")) continue;
      // যা এখন স্ক্রিনে আছে বা স্ক্রিনের উপরে পার হয়ে গেছে, সেগুলো লুকাব না
      if (el.getBoundingClientRect().top < viewport * 0.92) continue;

      // একই সারির কার্ডগুলো একটু একটু দেরিতে ওঠে (ধাপে ধাপে)
      const parent = el.parentElement;
      const index = parent ? siblingCount.get(parent) ?? 0 : 0;
      if (parent) siblingCount.set(parent, index + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 90}ms`);
      el.classList.add("reveal");
      hidden.push(el);
    }

    const clear = (el: HTMLElement) => {
      el.classList.remove("reveal", "is-in");
      el.style.removeProperty("--reveal-delay");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.classList.add("is-in");
          const delay = parseInt(el.style.getPropertyValue("--reveal-delay"), 10) || 0;
          // অ্যানিমেশন শেষ হলে ক্লাস সরিয়ে দেওয়া
          timers.push(window.setTimeout(() => clear(el), delay + 1100));
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    hidden.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      hidden.forEach(clear);
    };
  }, []);

  return null;
}
