import { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 60;

function createRadialSprite(radius, innerColor) {
  const size = radius * 2;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  const grd = octx.createRadialGradient(radius, radius, 0, radius, radius, radius);
  grd.addColorStop(0, innerColor);
  grd.addColorStop(1, 'transparent');
  octx.fillStyle = grd;
  octx.fillRect(0, 0, size, size);
  return off;
}

function createParticleSprite(color) {
  const size = 24;
  const half = size / 2;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  octx.shadowBlur = 6;
  octx.shadowColor = color;
  octx.fillStyle = color;
  octx.beginPath();
  octx.arc(half, half, 3, 0, Math.PI * 2);
  octx.fill();
  return off;
}

function buildStaticLayer(W, H) {
  if (W <= 0 || H <= 0) return null;
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const sctx = off.getContext('2d');
  if (!sctx) return null;

  // Dark base
  sctx.fillStyle = '#0F172A';
  sctx.fillRect(0, 0, W, H);

  // Light rays from top
  const rayGrd = sctx.createLinearGradient(W / 2, 0, W / 2, H * 0.5);
  rayGrd.addColorStop(0, 'rgba(37,99,235,0.06)');
  rayGrd.addColorStop(1, 'transparent');
  sctx.fillStyle = rayGrd;
  sctx.fillRect(0, 0, W, H * 0.5);

  // Subtle grid lines
  sctx.strokeStyle = 'rgba(37,99,235,0.03)';
  sctx.lineWidth = 1;
  const gridSize = 80;
  sctx.beginPath();
  for (let x = 0; x < W; x += gridSize) {
    sctx.moveTo(x, 0);
    sctx.lineTo(x, H);
  }
  for (let y = 0; y < H; y += gridSize) {
    sctx.moveTo(0, y);
    sctx.lineTo(W, y);
  }
  sctx.stroke();

  return off;
}

export default function AnimatedBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    let W = window.innerWidth;
    let H = window.innerHeight;
    let staticLayer = null;

    const seedLayout = (nextW, nextH) => {
      if (nextW <= 0 || nextH <= 0) return;
      for (let i = 0; i < particles.length; i++) {
        particles[i].x = Math.random() * nextW;
        particles[i].y = Math.random() * nextH;
      }
      blobs[0].x = nextW * 0.15; blobs[0].y = nextH * 0.3;
      blobs[1].x = nextW * 0.8;  blobs[1].y = nextH * 0.2;
      blobs[2].x = nextW * 0.5;  blobs[2].y = nextH * 0.7;
      blobs[3].x = nextW * 0.9;  blobs[3].y = nextH * 0.7;
      blobs[4].x = nextW * 0.3;  blobs[4].y = nextH * 0.85;
    };

    const resize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (nextW <= 0 || nextH <= 0) return;
      const hadZeroSize = W <= 0 || H <= 0;
      W = canvas.width = nextW;
      H = canvas.height = nextH;
      staticLayer = buildStaticLayer(W, H);
      if (hadZeroSize) {
        seedLayout(W, H);
      }
    };

    if (W > 0 && H > 0) {
      canvas.width = W;
      canvas.height = H;
      staticLayer = buildStaticLayer(W, H);
    }

    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Pre-rendered sprites (eliminates per-frame shadowBlur and gradient allocations)
    const blueParticleSprite = createParticleSprite('#2563EB');
    const cyanParticleSprite = createParticleSprite('#06B6D4');
    const mouseSprite = createRadialSprite(200, 'rgba(37,99,235,0.06)');

    // Particles
    const particles = Array.from({ length: PARTICLE_COUNT }, () => {
      const r = Math.random() * 2 + 0.5;
      const drawSize = r * 8;
      return {
        x: Math.random() * Math.max(W, 1),
        y: Math.random() * Math.max(H, 1),
        drawSize,
        halfSize: drawSize / 2,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4 - 0.1,
        alpha: Math.random() * 0.5 + 0.1,
        sprite: Math.random() > 0.5 ? blueParticleSprite : cyanParticleSprite,
      };
    });

    // Blobs
    const blobs = [
      { x: W * 0.15, y: H * 0.3, r: 300, vx: 0.2, vy: 0.1, sprite: createRadialSprite(300, 'rgba(37,99,235,0.12)') },
      { x: W * 0.8, y: H * 0.2, r: 250, vx: -0.15, vy: 0.2, sprite: createRadialSprite(250, 'rgba(6,182,212,0.10)') },
      { x: W * 0.5, y: H * 0.7, r: 280, vx: 0.1, vy: -0.15, sprite: createRadialSprite(280, 'rgba(20,184,166,0.08)') },
      { x: W * 0.9, y: H * 0.7, r: 200, vx: -0.2, vy: -0.1, sprite: createRadialSprite(200, 'rgba(37,99,235,0.09)') },
      { x: W * 0.3, y: H * 0.85, r: 220, vx: 0.15, vy: 0.12, sprite: createRadialSprite(220, 'rgba(6,182,212,0.07)') },
    ];

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const renderFrame = (animate) => {
      if (W <= 0 || H <= 0 || !staticLayer) {
        resize();
      }
      if (W <= 0 || H <= 0 || !staticLayer || staticLayer.width === 0 || staticLayer.height === 0) {
        return;
      }

      ctx.drawImage(staticLayer, 0, 0);

      if (animate) {
        frame++;
      }

      // Animated blobs / aurora
      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];
        if (animate) {
          b.x += b.vx;
          b.y += b.vy;
          if (b.x < -b.r || b.x > W + b.r) b.vx *= -1;
          if (b.y < -b.r || b.y > H + b.r) b.vy *= -1;
        }
        ctx.drawImage(b.sprite, b.x - b.r, b.y - b.r);
      }

      // Mouse parallax light
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      if (mx > -200 && my > -200) {
        ctx.drawImage(mouseSprite, mx - 200, my - 200);
      }

      // Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = W;
          if (p.x > W) p.x = 0;
          if (p.y < 0) p.y = H;
          if (p.y > H) p.y = 0;
        }

        ctx.globalAlpha = p.alpha * (0.5 + 0.5 * Math.sin(frame * 0.02 + p.x));
        ctx.drawImage(p.sprite, p.x - p.halfSize, p.y - p.halfSize, p.drawSize, p.drawSize);
      }
      ctx.globalAlpha = 1;
    };

    const draw = () => {
      if (!document.hidden) {
        renderFrame(true);
      }
      animRef.current = requestAnimationFrame(draw);
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !prefersReducedMotion && !animRef.current) {
        animRef.current = requestAnimationFrame(draw);
      } else if (document.hidden && animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
    };

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      draw();
      document.addEventListener('visibilitychange', onVisibilityChange);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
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
