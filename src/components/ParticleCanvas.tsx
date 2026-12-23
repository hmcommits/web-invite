import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  alpha: number;
  kind: "ember" | "petal";
  hue: string;
}

interface ParticleCanvasProps {
  mode?: "embers" | "petals" | "mixed";
  density?: number;
  className?: string;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  mode = "mixed",
  density = 28,
  className = ""
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const petalColors = ["#E58E26", "#F6B93B", "#C0392B", "#F8D49A"];
    const count = width < 640 ? Math.max(14, Math.floor(density * 0.65)) : density;

    const spawn = (randomY = true): Particle => {
      const kind: "ember" | "petal" =
        mode === "embers"
          ? "ember"
          : mode === "petals"
            ? "petal"
            : Math.random() > 0.42
              ? "ember"
              : "petal";
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : kind === "ember" ? height + 16 : -16,
        vx: (Math.random() - 0.5) * 0.42,
        vy: kind === "ember" ? -(0.22 + Math.random() * 0.45) : 0.45 + Math.random() * 0.7,
        size: kind === "ember" ? 1.5 + Math.random() * 2.4 : 4 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        alpha: 0.25 + Math.random() * 0.45,
        kind,
        hue: petalColors[Math.floor(Math.random() * petalColors.length)]
      };
    };

    const particles: Particle[] = Array.from({ length: count }, () => spawn(true));

    let t = 0;
    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(t + i) * 0.16;
        p.y += p.vy;
        p.rot += p.vRot;

        if ((p.kind === "ember" && p.y < -20) || (p.kind === "petal" && p.y > height + 20)) {
          particles[i] = spawn(false);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.kind === "ember") {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.6);
          g.addColorStop(0, "rgba(255, 232, 168, 1)");
          g.addColorStop(0.45, "rgba(245, 180, 72, 0.55)");
          g.addColorStop(1, "rgba(245, 180, 72, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.hue;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [density, mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
