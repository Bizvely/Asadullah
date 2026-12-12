"use client";

import { useEffect, useRef } from "react";

// নীল পানির ফোঁটার মতো ঢেউ (live wallpaper স্টাইল)
// - মাউস নাড়ালে বা থামলে হালকা ঢেউ ওঠে, ক্লিক বা টাচ করলে বড় ঢেউ
// - একসাথে সর্বোচ্চ ৪টা ঢেউ থাকে
// - "reduce motion" চালু থাকলে কিছুই চলে না

type Ripple = { x: number; y: number; age: number; maxR: number; power: number };

const MAX_RIPPLES = 4;
const DURATION = 1500; // একটি ঢেউ কত মিলিসেকেন্ড থাকবে

export default function CursorRipples() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (reduce.matches || !canvas || !ctx) return;

    const ripples: Ripple[] = [];
    let width = 0;
    let height = 0;
    let running = false;
    let last = 0;
    let lastX = -999;
    let lastY = -999;
    let lastSpawn = 0;
    let mx = 0;
    let my = 0;
    let moved = false;
    let pauseTimer: number | undefined;
    let touchStart: { x: number; y: number; t: number } | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x: number, y: number, maxR: number, power: number) => {
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({ x, y, age: 0, maxR, power });
      lastSpawn = performance.now();
      start();
    };

    const drawRipple = (r: Ripple) => {
      // ৩টি রিং একটু পরপর ছড়ায়: নীল → ইন্ডিগো → বেগুনি
      const rings = [
        { delay: 0, scale: 1, color: "59,130,246", alpha: 0.75 },
        { delay: 170, scale: 0.78, color: "99,102,241", alpha: 0.55 },
        { delay: 340, scale: 0.56, color: "139,92,246", alpha: 0.4 },
      ];

      rings.forEach((ring, index) => {
        const t = (r.age - ring.delay) / DURATION;
        if (t <= 0 || t >= 1) return;
        const ease = 1 - Math.pow(1 - t, 3);
        const radius = r.maxR * ring.scale * ease;
        const fade = Math.pow(1 - t, 1.6) * r.power;

        // পানির নরম ভেতরের আভা (শুধু প্রথম রিংয়ে)
        if (index === 0) {
          const g = ctx.createRadialGradient(r.x, r.y, radius * 0.55, r.x, r.y, radius);
          g.addColorStop(0, "rgba(96,165,250,0)");
          g.addColorStop(1, `rgba(96,165,250,${(fade * 0.16).toFixed(3)})`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // মূল রিং
        ctx.lineWidth = 2.4 * (1 - t) + 0.8;
        ctx.strokeStyle = `rgba(${ring.color},${(fade * ring.alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        // কাচের মতো সাদা হাইলাইট (ভেতরের দিকে সরু রেখা)
        if (radius > 4) {
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(255,255,255,${(fade * 0.7).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius - 2.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // ফোঁটা পড়ার মুহূর্তে মাঝখানের ছোট বিন্দু
      const impact = r.age / 520;
      if (impact < 1) {
        ctx.fillStyle = `rgba(59,130,246,${((1 - impact) * 0.6 * r.power).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.5 + (1 - impact) * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 40);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.age += dt;
        if (r.age >= DURATION + 340) {
          ripples.splice(i, 1);
          continue;
        }
        drawRipple(r);
      }

      if (ripples.length === 0) {
        running = false;
        ctx.clearRect(0, 0, width, height);
        return;
      }
      requestAnimationFrame(frame);
    };

    function start() {
      if (!running) {
        running = true;
        last = performance.now();
        requestAnimationFrame(frame);
      }
    }

    // মাউস: কিছুটা সরলে ছোট ঢেউ, থামলে একটি ঢেউ
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mx = event.clientX;
      my = event.clientY;
      moved = true;
      const now = performance.now();
      const dist = Math.hypot(mx - lastX, my - lastY);
      if (dist > 130 && now - lastSpawn > 300) {
        lastX = mx;
        lastY = my;
        moved = false;
        spawn(mx, my, 78, 0.8);
      }
      window.clearTimeout(pauseTimer);
      pauseTimer = window.setTimeout(() => {
        if (moved) {
          moved = false;
          lastX = mx;
          lastY = my;
          spawn(mx, my, 96, 0.95);
        }
      }, 380);
    };

    // ক্লিক (মাউস) বা ট্যাপ (টাচ): বড় ঢেউ
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        spawn(event.clientX, event.clientY, 150, 1);
      } else {
        touchStart = { x: event.clientX, y: event.clientY, t: performance.now() };
      }
    };

    // টাচে শুধু সত্যিকারের ট্যাপে ঢেউ (স্ক্রল করার সময় নয়)
    const onUp = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || !touchStart) return;
      const quick = performance.now() - touchStart.t < 450;
      const still = Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y) < 12;
      if (quick && still) spawn(event.clientX, event.clientY, 130, 1);
      touchStart = null;
    };

    const onCancel = () => {
      touchStart = null;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onCancel, { passive: true });

    return () => {
      window.clearTimeout(pauseTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      running = false;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none" }}
    />
  );
}
