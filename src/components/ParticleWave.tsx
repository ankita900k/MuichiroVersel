"use client";

import * as React from "react";

export function ParticleWave({
  enabled = true,
  accentHex = "#62c8d4",
  className = "",
}: {
  enabled?: boolean;
  accentHex?: string;
  className?: string;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;
    const onMq = () => {
      reduced = mq.matches;
    };
    mq.addEventListener("change", onMq);

    // Parse hex tint for subtle highlights on cresting particles
    const hex = accentHex.replace("#", "");
    const rTint = parseInt(hex.slice(0, 2), 16) || 98;
    const gTint = parseInt(hex.slice(2, 4), 16) || 200;
    const bTint = parseInt(hex.slice(4, 6), 16) || 212;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.00055;
      ctx.clearRect(0, 0, width, height);

      const cols = width < 640 ? 34 : 58;
      const rows = width < 640 ? 12 : 16;
      const startY = height * 0.44;
      const spreadY = height * 0.56;

      for (let row = 0; row < rows; row++) {
        const rv = row / (rows - 1);
        const perspective = 0.45 + rv * 0.85;
        const baseY = startY + Math.pow(rv, 1.35) * spreadY;

        for (let col = 0; col < cols; col++) {
          const cv = col / (cols - 1);
          const x = (cv - 0.5) * width * 1.15 + width * 0.5;
          const wave1 = Math.sin(cv * 6.5 + t + row * 0.34) * (16 + rv * 24);
          const wave2 = Math.cos(cv * 4.2 - t * 0.85 + row * 0.5) * (9 + rv * 12);
          const y = baseY + wave1 + wave2;

          // Edge & top vignette fade
          const edgeX = Math.sin(cv * Math.PI);
          const crest = (wave1 + wave2) / 50;
          const alpha = Math.max(0, Math.min(0.42, (0.08 + rv * 0.24) * edgeX * (0.7 + crest * 0.45)));
          if (alpha < 0.015) continue;

          const size = Math.max(0.75, (0.9 + rv * 1.15) * perspective);
          if (crest > 0.35 && (row + col) % 3 === 0) {
            ctx.fillStyle = `rgba(${rTint},${gTint},${bTint},${(alpha * 1.15).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
          }
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, [enabled, accentHex]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
