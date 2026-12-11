"use client";

import { useEffect, useRef } from "react";

// মাউসের সাথে সাথে চলা নরম রিং + পেছনে ভেসে ওঠা বাবল (পুরো সাইটে)
// টাচ ডিভাইসে এবং "reduce motion" চালু থাকলে এটা কিছুই করে না
const MAX_BUBBLES = 22;

export default function CursorBubbles() {
  const ringRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ring = ringRef.current;
    const layer = layerRef.current;
    if (!fine.matches || reduce.matches || !ring || !layer) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let lastX = 0;
    let lastY = 0;
    let lastTime = 0;
    let running = false;
    let seen = false;
    let active = 0;

    // রিং ধীরে ধীরে মাউসের পেছনে আসে (নরম অনুসরণ)
    const tick = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      ring.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) {
        requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (!running) {
        running = true;
        requestAnimationFrame(tick);
      }
    };

    // একটি বাবল তৈরি: ছোট, স্বচ্ছ, উপরে ভেসে মিলিয়ে যায়
    const spawn = (px: number, py: number, spread = 10) => {
      if (active >= MAX_BUBBLES) return;
      active += 1;
      const size = 8 + Math.random() * 14;
      const bubble = document.createElement("span");
      bubble.className = "cursor-bubble";
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      layer.appendChild(bubble);

      const startX = px + (Math.random() - 0.5) * spread - size / 2;
      const startY = py + (Math.random() - 0.5) * spread - size / 2;
      const driftX = (Math.random() - 0.5) * 50;
      const rise = 50 + Math.random() * 60;

      const animation = bubble.animate(
        [
          { transform: `translate(${startX}px,${startY}px) scale(.3)`, opacity: 0 },
          { transform: `translate(${startX + driftX * 0.4}px,${startY - rise * 0.35}px) scale(.9)`, opacity: 0.85, offset: 0.25 },
          { transform: `translate(${startX + driftX}px,${startY - rise}px) scale(1.15)`, opacity: 0 },
        ],
        { duration: 900 + Math.random() * 600, easing: "ease-out", fill: "forwards" }
      );
      animation.onfinish = () => {
        bubble.remove();
        active -= 1;
      };
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;

      if (!seen) {
        seen = true;
        x = targetX;
        y = targetY;
        lastX = targetX;
        lastY = targetY;
        ring.classList.add("is-visible");
      }
      start();

      // কিছুটা দূরত্ব ও সময় পার হলে নতুন বাবল
      const now = performance.now();
      const distance = Math.hypot(targetX - lastX, targetY - lastY);
      if (distance > 34 && now - lastTime > 45) {
        spawn(targetX, targetY);
        lastX = targetX;
        lastY = targetY;
        lastTime = now;
      }

      // বাটন, লিংক বা ফর্মের উপর গেলে রিং বড় হবে
      const target = event.target as Element | null;
      const interactive = target?.closest?.("a, button, select, input, textarea, label");
      ring.classList.toggle("is-active", Boolean(interactive));
    };

    // ক্লিক করলে কয়েকটি বাবল একসাথে ছড়িয়ে পড়বে
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      ring.classList.add("is-pressed");
      for (let i = 0; i < 6; i += 1) spawn(event.clientX, event.clientY, 28);
    };
    const onUp = () => ring.classList.remove("is-pressed");

    const onLeave = () => ring.classList.remove("is-visible");
    const onEnter = () => {
      if (seen) ring.classList.add("is-visible");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      layer.replaceChildren();
    };
  }, []);

  return (
    <div className="cursor-bubbles" aria-hidden="true">
      <div className="cursor-layer" ref={layerRef} />
      <div className="cursor-ring" ref={ringRef} />
    </div>
  );
}
