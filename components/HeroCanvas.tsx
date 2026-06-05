"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: number;
  alpha: number;
};

const palette = ["#30f4ff", "#ff4fd8", "#b7ff4a", "#ffbd5a"];

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];

    const reset = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const particleCount = Math.round(Math.min(110, Math.max(44, width / 13)));
      particles = Array.from({ length: particleCount }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.22,
        size: 0.6 + Math.random() * 1.8,
        hue: index % palette.length,
        alpha: 0.36 + Math.random() * 0.56
      }));
    };

    const drawCircuit = (time: number) => {
      ctx.save();
      ctx.lineWidth = 1;
      ctx.globalCompositeOperation = "lighter";

      const gap = width < 720 ? 56 : 76;
      for (let x = -gap; x < width + gap; x += gap) {
        const offset = ((time * 0.026 + x) % (gap * 4)) - gap * 2;
        const y = height * 0.18 + ((x * 13) % Math.max(160, height * 0.6));

        ctx.strokeStyle = "rgba(48, 244, 255, 0.28)";
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + gap * 0.7, y);
        ctx.lineTo(x + gap * 0.7, y + gap * 0.45);
        ctx.lineTo(x + gap * 1.45, y + gap * 0.45);
        ctx.stroke();

        ctx.strokeStyle = "rgba(183, 255, 74, 0.52)";
        ctx.shadowColor = "#b7ff4a";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(x + offset, y);
        ctx.lineTo(x + offset + 24, y);
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawBrushstrokes = (time: number) => {
      const strokes = [
        { color: "#ff4fd8", y: 0.32, phase: 0, width: 18 },
        { color: "#30f4ff", y: 0.48, phase: 1.8, width: 13 },
        { color: "#ffbd5a", y: 0.64, phase: 3.2, width: 9 }
      ];

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      strokes.forEach((stroke, index) => {
        const gradient = ctx.createLinearGradient(width * 0.08, 0, width * 0.9, 0);
        gradient.addColorStop(0, "rgba(255,255,255,0)");
        gradient.addColorStop(0.22, `${stroke.color}66`);
        gradient.addColorStop(0.54, `${stroke.color}bb`);
        gradient.addColorStop(0.88, "rgba(255,255,255,0)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = width < 720 ? stroke.width * 0.6 : stroke.width;
        ctx.lineCap = "round";
        ctx.shadowColor = stroke.color;
        ctx.shadowBlur = 22;
        ctx.beginPath();
        const wave = Math.sin(time * 0.0012 + stroke.phase) * 28;
        ctx.moveTo(width * -0.04, height * stroke.y + wave);
        ctx.bezierCurveTo(
          width * 0.28,
          height * (stroke.y - 0.2) + wave * 0.2,
          width * 0.58,
          height * (stroke.y + 0.18) - wave * 0.5,
          width * 1.04,
          height * (stroke.y - 0.04) + index * 24
        );
        ctx.stroke();
      });
      ctx.restore();
    };

    const drawParticles = () => {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = height + 10;
        if (particle.y > height + 10) particle.y = -10;

        ctx.fillStyle = `${palette[particle.hue]}${Math.round(particle.alpha * 255)
          .toString(16)
          .padStart(2, "0")}`;
        ctx.shadowColor = palette[particle.hue];
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    };

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height);

      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, "#050506");
      bg.addColorStop(0.45, "#07100f");
      bg.addColorStop(1, "#12070d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const radial = ctx.createRadialGradient(width * 0.74, height * 0.36, 20, width * 0.74, height * 0.36, width * 0.48);
      radial.addColorStop(0, "rgba(48,244,255,0.34)");
      radial.addColorStop(0.42, "rgba(255,79,216,0.16)");
      radial.addColorStop(1, "rgba(5,5,6,0)");
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      drawCircuit(time);
      drawBrushstrokes(time);
      drawParticles();

      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    reset();
    draw();

    window.addEventListener("resize", reset);

    return () => {
      window.removeEventListener("resize", reset);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
