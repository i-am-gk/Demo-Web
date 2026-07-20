import { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 60;
const BLOB_COUNT = 5;

export default function AnimatedBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W = window.innerWidth;
    let H = window.innerHeight;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    });

    // Particles
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4 - 0.1,
      alpha: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '#2563EB' : '#06B6D4',
    }));

    // Blobs
    const blobs = [
      { x: W * 0.15, y: H * 0.3, r: 300, color: 'rgba(37,99,235,0.12)', vx: 0.2, vy: 0.1 },
      { x: W * 0.8, y: H * 0.2, r: 250, color: 'rgba(6,182,212,0.10)', vx: -0.15, vy: 0.2 },
      { x: W * 0.5, y: H * 0.7, r: 280, color: 'rgba(20,184,166,0.08)', vx: 0.1, vy: -0.15 },
      { x: W * 0.9, y: H * 0.7, r: 200, color: 'rgba(37,99,235,0.09)', vx: -0.2, vy: -0.1 },
      { x: W * 0.3, y: H * 0.85, r: 220, color: 'rgba(6,182,212,0.07)', vx: 0.15, vy: 0.12 },
    ];

    let frame = 0;
    const draw = () => {
      animRef.current = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, W, H);

      // Dark base
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, W, H);

      // Noise overlay (subtle)
      frame++;

      // Animated blobs / aurora
      blobs.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < -b.r || b.x > W + b.r) b.vx *= -1;
        if (b.y < -b.r || b.y > H + b.r) b.vy *= -1;

        const grd = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        grd.addColorStop(0, b.color);
        grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Mouse parallax light
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mouseGrd = ctx.createRadialGradient(mx, my, 0, mx, my, 200);
      mouseGrd.addColorStop(0, 'rgba(37,99,235,0.06)');
      mouseGrd.addColorStop(1, 'transparent');
      ctx.fillStyle = mouseGrd;
      ctx.fillRect(0, 0, W, H);

      // Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.save();
        ctx.globalAlpha = p.alpha * (0.5 + 0.5 * Math.sin(frame * 0.02 + p.x));
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Light rays from top
      const rayGrd = ctx.createLinearGradient(W / 2, 0, W / 2, H * 0.5);
      rayGrd.addColorStop(0, 'rgba(37,99,235,0.06)');
      rayGrd.addColorStop(1, 'transparent');
      ctx.fillStyle = rayGrd;
      ctx.fillRect(0, 0, W, H * 0.5);

      // Grid lines subtle
      ctx.strokeStyle = 'rgba(37,99,235,0.03)';
      ctx.lineWidth = 1;
      const gridSize = 80;
      for (let x = 0; x < W; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
