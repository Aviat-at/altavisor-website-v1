'use client';
import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  baseX: number;
  baseY: number;
}

const CONNECTION_DISTANCE = 120;
const CELL_SIZE = CONNECTION_DISTANCE;
const MOUSE_REPEL_RADIUS = 100;
const MOUSE_REPEL_FORCE = 60;
const RETURN_SPEED = 0.04;
const DAMPING = 0.88;

export default function MouseParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const particles = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);
  const themeMode = useRef<'light' | 'dark'>('dark');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Read current theme from data-theme attribute and observe changes
    const readMode = () => {
      themeMode.current = (document.documentElement.getAttribute('data-theme') ?? 'dark') as 'light' | 'dark';
    };
    readMode();

    const observer = new MutationObserver(readMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 110 : 220;

    const initParticles = () => {
      particles.current = Array.from({ length: PARTICLE_COUNT }, () => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        return {
          x, y,
          baseX: x, baseY: y,
          vx: 0, vy: 0,
          radius: Math.random() * 1.8 + 0.4,
          alpha: Math.random() * 0.5 + 0.15,
        };
      });
    };

    const particleRgb = () => themeMode.current === 'light' ? '184, 79, 45' : '240, 182, 110';

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
      if (reducedMotion) drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const rgb = particleRgb();
      for (const p of particles.current) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha * 0.5})`;
        ctx.fill();
      }
    };

    const buildGrid = (): Map<string, Particle[]> => {
      const grid = new Map<string, Particle[]>();
      for (const p of particles.current) {
        const cx = Math.floor(p.x / CELL_SIZE);
        const cy = Math.floor(p.y / CELL_SIZE);
        const key = `${cx},${cy}`;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key)!.push(p);
      }
      return grid;
    };

    const onMouseMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    const onMouseLeave = () => { mouse.current = { x: -9999, y: -9999 }; };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouse.current.x;
      const my = mouse.current.y;
      const rgb = particleRgb();

      for (const p of particles.current) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_REPEL_RADIUS) {
          const force = (MOUSE_REPEL_RADIUS - dist) / MOUSE_REPEL_RADIUS;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * force * MOUSE_REPEL_FORCE;
          p.vy += Math.sin(angle) * force * MOUSE_REPEL_FORCE;
        }

        p.vx += (p.baseX - p.x) * RETURN_SPEED;
        p.vy += (p.baseY - p.y) * RETURN_SPEED;
        p.vx *= DAMPING;
        p.vy *= DAMPING;
        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.fill();
      }

      // O(n) spatial grid connections — only check particles in adjacent cells
      const grid = buildGrid();
      const checked = new Set<string>();

      for (const p of particles.current) {
        const cx = Math.floor(p.x / CELL_SIZE);
        const cy = Math.floor(p.y / CELL_SIZE);

        for (let nx = cx - 1; nx <= cx + 1; nx++) {
          for (let ny = cy - 1; ny <= cy + 1; ny++) {
            const neighbors = grid.get(`${nx},${ny}`);
            if (!neighbors) continue;

            for (const q of neighbors) {
              const pairKey = p < q ? `${particles.current.indexOf(p)}-${particles.current.indexOf(q)}` : `${particles.current.indexOf(q)}-${particles.current.indexOf(p)}`;
              if (checked.has(pairKey) || p === q) continue;
              checked.add(pairKey);

              const dx = p.x - q.x;
              const dy = p.y - q.y;
              const dist = Math.sqrt(dx * dx + dy * dy);

              if (dist < CONNECTION_DISTANCE) {
                const opacity = (1 - dist / CONNECTION_DISTANCE) * 0.18;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.strokeStyle = `rgba(${rgb}, ${opacity})`;
                ctx.lineWidth = 0.6;
                ctx.stroke();
              }
            }
          }
        }
      }

      if (mx > 0 && my > 0) {
        const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, MOUSE_REPEL_RADIUS);
        gradient.addColorStop(0, `rgba(${rgb}, 0.06)`);
        gradient.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.beginPath();
        ctx.arc(mx, my, MOUSE_REPEL_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);

    if (reducedMotion) {
      drawStatic();
    } else {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseleave', onMouseLeave);
      draw();
    }

    return () => {
      cancelAnimationFrame(animRef.current);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
      />
    </Box>
  );
}
