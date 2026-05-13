import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  alpha: number;
  targetAlpha: number;
  delay: number;
}

export default function TextHeart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let points: Point[] = [];
    const text = "i love you";
    const fontSize = 14;
    let textWidth = 0;

    const initPoints = () => {
      points = [];
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const scale = Math.min(canvas.width, canvas.height) / 45;

      // Layer Esterno
      for (let t = 0; t < Math.PI * 2; t += 0.06) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
        
        points.push({
          x: centerX + x * scale,
          y: centerY + y * scale,
          alpha: 0,
          targetAlpha: 0.8 + Math.random() * 0.2,
          delay: Math.random() * 1500
        });
      }

      // Layer Interni Ottimizzati
      for (let s = 0.3; s < 1; s += 0.3) {
        for (let t = 0; t < Math.PI * 2; t += 0.12) {
          const x = 16 * Math.pow(Math.sin(t), 3);
          const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
          
          points.push({
            x: centerX + x * scale * s,
            y: centerY + y * scale * s,
            alpha: 0,
            targetAlpha: 0.4 + Math.random() * 0.4,
            delay: Math.random() * 2000
          });
        }
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.font = `${fontSize}px "Fira Code", monospace`;
      textWidth = ctx.measureText(text).width;
      initPoints();
    };

    let start: number | null = null;
    const draw = (time: number) => {
      if (!start) start = time;
      const elapsed = time - start;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px "Fira Code", monospace`;
      const halfWidth = textWidth / 2;
      
      const len = points.length;
      for (let i = 0; i < len; i++) {
        const p = points[i];
        if (elapsed > p.delay && p.alpha < p.targetAlpha) {
          p.alpha += (p.targetAlpha - p.alpha) * 0.03;
        }
        ctx.fillStyle = `rgba(255, 77, 109, ${p.alpha})`;
        ctx.fillText(text, p.x - halfWidth, p.y);
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    // Avvia solo quando il font esterno è stato effettivamente caricato nel browser
    document.fonts.ready.then(() => {
      window.addEventListener('resize', resize);
      resize();
      animationFrameId = requestAnimationFrame(draw);
    });

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none"
    />
  );
}
