import React, { useEffect, useRef } from 'react';
import { useGame } from '../../context/GameContext';

interface GameBackgroundProps {
  particleDensity?: 'low' | 'medium' | 'high';
  showMathSymbols?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
}

interface MathSymbol {
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
}

const MATH_HYPOTHESIS_FORMULAS = [
  'H₀: μ₁ = μ₂',
  'H₁: μ₁ ≠ μ₂',
  'z = (x̄ - μ₀) / (σ / √n)',
  't = (x̄ - μ) / (s / √n)',
  'χ² = Σ(O - E)² / E',
  'P(A|B) = P(B|A)P(A) / P(B)',
  'α = 0.05',
  'p-value < α ➔ Reject H₀',
  'F = s₁² / s₂²',
  'σ² = Σ(x - μ)² / N',
  's² = Σ(x - x̄)² / (n - 1)',
  'y = β₀ + β₁x + ε',
  'R² = SSR / SST',
  'E(X) = Σ x·P(x)',
  'Z = (X - μ) / σ',
  'CI = x̄ ± z*(σ / √n)',
  'f(x) = (1/σ√2π)e^(-½z²)',
  'H₀: p = p₀',
  'Power = 1 - β',
  'DF = n - 1',
  'Cov(X,Y)',
  'μ = Σx / N',
  'IQR = Q₃ - Q₁'
];

export const GameBackground: React.FC<GameBackgroundProps> = ({
  particleDensity = 'medium',
  showMathSymbols = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { state } = useGame();
  const theme = state.theme || 'red';
  const isNavy = theme === 'navy';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / width - 0.5) * 40,
        y: (e.clientY / height - 0.5) * 40,
      };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Particle Count Configuration (Optimized for 60FPS)
    const countMap = { low: 18, medium: 30, high: 45 };
    const particleCount = countMap[particleDensity];
    const symbolCount = showMathSymbols ? 16 : 0;

    // Color Palette Selection Based on Theme
    const colors = isNavy 
      ? ['#00E5FF', '#3B82F6', '#8B5CF6', '#38BDF8', '#1D4ED8']
      : ['#FF1A1A', '#C00000', '#8B0000', '#FF3333', '#A81C1C'];

    // Initialize Particles
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.6 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    }));

    // Initialize Floating Math Hypothesis Formulas
    const symbols: MathSymbol[] = Array.from({ length: symbolCount }, () => ({
      text: MATH_HYPOTHESIS_FORMULAS[Math.floor(Math.random() * MATH_HYPOTHESIS_FORMULAS.length)],
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3 - 0.1, // slow upward float
      size: Math.random() * 4 + 13,
      alpha: Math.random() * 0.4 + 0.15,
      rotation: (Math.random() - 0.5) * 0.15,
      vRot: (Math.random() - 0.5) * 0.0015,
    }));

    const maxDistSq = 130 * 130; // 16900

    // Render Loop (Optimized for zero-lag 60fps)
    const render = () => {
      // Clear canvas with deep theme background
      ctx.fillStyle = isNavy ? '#030617' : '#050000';
      ctx.fillRect(0, 0, width, height);

      // Ambient Radial Glow
      const glowGradient = ctx.createRadialGradient(
        width / 2 + mouseRef.current.x,
        height / 2 + mouseRef.current.y,
        80,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.75
      );
      if (isNavy) {
        glowGradient.addColorStop(0, 'rgba(0, 229, 255, 0.10)');
        glowGradient.addColorStop(0.4, 'rgba(59, 130, 246, 0.05)');
        glowGradient.addColorStop(1, 'rgba(3, 6, 23, 0.98)');
      } else {
        glowGradient.addColorStop(0, 'rgba(255, 26, 26, 0.08)');
        glowGradient.addColorStop(0.4, 'rgba(139, 0, 0, 0.05)');
        glowGradient.addColorStop(1, 'rgba(5, 0, 0, 0.98)');
      }
      ctx.fillStyle = glowGradient;
      ctx.fillRect(0, 0, width, height);

      // Sci-Fi Grid Lines
      ctx.strokeStyle = isNavy ? 'rgba(0, 229, 255, 0.04)' : 'rgba(192, 0, 0, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 70;
      const offsetX = (mouseRef.current.x * 0.15) % gridSize;
      const offsetY = (mouseRef.current.y * 0.15) % gridSize;

      ctx.beginPath();
      for (let x = offsetX; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Draw Connections (Fast squared distance check, no shadowBlur)
      let linesDrawn = 0;
      const strokePrefix = isNavy ? 'rgba(0, 229, 255,' : 'rgba(255, 26, 26,';
      for (let i = 0; i < particles.length && linesDrawn < 35; i++) {
        for (let j = i + 1; j < particles.length && linesDrawn < 35; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            ctx.strokeStyle = `${strokePrefix} ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            linesDrawn++;
          }
        }
      }

      // Update & Draw Particles (Shadow-free fast render)
      particles.forEach((p) => {
        p.x += p.vx + mouseRef.current.x * 0.0015;
        p.y += p.vy + mouseRef.current.y * 0.0015;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.006;
        p.alpha = Math.max(0.15, Math.min(0.75, p.alpha));

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Update & Draw Math Hypothesis Formulas
      const textFill = isNavy ? '#00E5FF' : '#FF3333';
      symbols.forEach((s) => {
        s.x += s.vx + mouseRef.current.x * 0.001;
        s.y += s.vy + mouseRef.current.y * 0.001;
        s.rotation += s.vRot;

        if (s.x < -30) s.x = width + 30;
        if (s.x > width + 30) s.x = -30;
        if (s.y < -30) s.y = height + 30;
        if (s.y > height + 30) s.y = -30;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        ctx.font = `${s.size}px 'Fira Code', 'Orbitron', monospace`;
        ctx.fillStyle = textFill;
        ctx.globalAlpha = s.alpha;
        ctx.fillText(s.text, 0, 0);
        ctx.restore();
      });

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleDensity, showMathSymbols, isNavy]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Scanline Overlay Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-40 pointer-events-none" />
    </div>
  );
};
