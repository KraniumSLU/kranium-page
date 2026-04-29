"use client";

import { useEffect, useRef } from "react";

export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const mouse = {
      x: 0,
      y: 0,
      radius: 140
    };

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    // 🔷 CONTROLE DE INVERSÃO
    let invert = false;

    const interval = setInterval(() => {
      invert = !invert;
    }, 2000);

    const particles = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      size: Math.random() * 2.5 + 1.5,
      color: Math.random() > 0.5 ? "#3b82f6" : "#ef4444"
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {

          if (!invert) {
            // 🔷 REPULSÃO
            p.x -= dx * 0.025;
            p.y -= dy * 0.025;
          } else {
            // 🔷 ATRAÇÃO
            p.x += dx * 0.025;
            p.y += dy * 0.025;
          }

        }

        // movimento natural
        p.x += p.vx;
        p.y += p.vy;

        // desenho
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      clearInterval(interval); // 🔴 importante evitar memory leak
    };
  }, []);

  return (
    <canvas className="fixed inset-0 z-0 opacity-40" ref={canvasRef} />
  );
}