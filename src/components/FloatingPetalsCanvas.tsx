import { useEffect, useRef } from 'react';

interface FloatingPetalsCanvasProps {
  /** Subtle ambient mode for main page vs richer celebration mode during envelope opening */
  intensity?: 'subtle' | 'celebration';
  className?: string;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

const PETAL_COLORS = [
  'rgba(229, 178, 170, 0.72)', // Muted blush
  'rgba(242, 209, 198, 0.68)', // Soft rose ivory
  'rgba(182, 92, 102, 0.56)',  // Dusty burgundy petal
  'rgba(223, 194, 125, 0.62)', // Champagne marigold shimmer
];

/**
 * Lightweight 60fps canvas rendering drifting flower petals and champagne gold
 * particles. Automatically disables animation when prefers-reduced-motion is set.
 */
export function FloatingPetalsCanvas({
  intensity = 'subtle',
  className = '',
}: FloatingPetalsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const petalCount = intensity === 'celebration' ? 28 : 14;
    const sparkCount = intensity === 'celebration' ? 42 : 20;

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: 0.35 + Math.random() * 0.55,
      size: 5 + Math.random() * 7,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.022,
      swayAmp: 0.4 + Math.random() * 0.85,
      swaySpeed: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.4 + Math.random() * 0.45,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    }));

    const sparks: Spark[] = Array.from({ length: sparkCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.15 - Math.random() * 0.25,
      radius: 1 + Math.random() * 2.1,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame = 0;

    const draw = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw drifting gold dust particles
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(frame * 0.025 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 194, 125, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      // Draw organic tear-drop flower petals
      for (const p of petals) {
        p.phase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -24;
        if (p.x < -24) p.x = width + 24;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, 0.72 + 0.25 * Math.cos(p.phase * 1.4));
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.4, p.size * 0.8, p.size * 0.85, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.85, -p.size * 0.9, -p.size * 0.4, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-20 ${className}`}
    />
  );
}
