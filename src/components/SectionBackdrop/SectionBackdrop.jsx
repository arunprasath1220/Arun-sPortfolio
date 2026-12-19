import { useEffect, useRef } from 'react';
import { Laptop, PenTool, Smartphone, Code2, Rocket, Lightbulb, Target, Zap } from 'lucide-react';

// Decorative line-art placed around the edges so the content area stays clean.
// `depth` is how far (px) an icon travels when the cursor moves; the sign sets
// its direction, so near and far objects drift against each other.
const variants = {
  services: [
    { Icon: Laptop, size: 240, depth: 34, className: 'top-8 -left-12 -rotate-[14deg]' },
    { Icon: PenTool, size: 220, depth: -28, className: 'top-4 -right-10 rotate-[18deg]' },
    { Icon: Code2, size: 230, depth: 24, className: '-bottom-10 left-[3%] -rotate-[10deg] hidden md:block' },
    { Icon: Smartphone, size: 190, depth: -38, className: 'bottom-10 right-[5%] rotate-[14deg] hidden md:block' },
  ],
  mindset: [
    { Icon: Rocket, size: 230, depth: 34, className: 'top-6 -left-10 -rotate-[12deg]' },
    { Icon: Lightbulb, size: 220, depth: -28, className: 'top-4 -right-8 rotate-[14deg]' },
    { Icon: Target, size: 230, depth: 24, className: '-bottom-12 left-[2%] rotate-[8deg] hidden md:block' },
    { Icon: Zap, size: 190, depth: -38, className: 'bottom-8 right-[4%] -rotate-[10deg] hidden md:block' },
  ],
};

const dotMask = 'radial-gradient(ellipse at center, #000 25%, transparent 75%)';
const EASE = 0.08; // 0–1: how quickly the motion catches up with the cursor

/**
 * Charcoal backdrop for the dark sections: soft top light, a faded dot grid, faint
 * line-art icons and a vignette. The icons drift with the cursor (parallax), eased
 * with requestAnimationFrame.
 *
 * Place it as the first child of a `relative overflow-hidden` section and put the
 * content in a `relative z-10` wrapper. It listens on its parent section.
 */
const SectionBackdrop = ({ variant = 'services' }) => {
  const icons = variants[variant] ?? variants.services;

  const rootRef = useRef(null);
  const iconRefs = useRef([]);
  const dotRef = useRef(null);

  useEffect(() => {
    const section = rootRef.current?.parentElement;
    if (!section) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    // x/y: parallax offset in [-1, 1].
    const cur = { x: 0, y: 0 };
    const tgt = { x: 0, y: 0 };
    let frame = 0;

    const render = () => {
      iconRefs.current.forEach((el, i) => {
        if (el) el.style.transform = `translate3d(${cur.x * icons[i].depth}px, ${cur.y * icons[i].depth}px, 0)`;
      });
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${cur.x * -10}px, ${cur.y * -10}px, 0)`;
    };

    const tick = () => {
      let moving = false;
      for (const key of Object.keys(cur)) {
        const diff = tgt[key] - cur[key];
        if (Math.abs(diff) > 0.001) {
          cur[key] += diff * EASE;
          moving = true;
        } else {
          cur[key] = tgt[key];
        }
      }
      render();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      tgt.x = (px / rect.width) * 2 - 1;
      tgt.y = (py / rect.height) * 2 - 1;
      start();
    };
    const onLeave = () => {
      tgt.x = 0;
      tgt.y = 0;
      start();
    };

    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [icons]);

  return (
    <div ref={rootRef} aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Soft light from the top */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(255,255,255,0.09), transparent 70%)' }}
      />

      {/* Dot grid that fades out towards the edges */}
      <div
        ref={dotRef}
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: dotMask,
          WebkitMaskImage: dotMask,
        }}
      />

      {/* Faint line-art icons */}
      {icons.map(({ Icon, size, className }, i) => (
        <div
          key={i}
          ref={(el) => {
            iconRefs.current[i] = el;
          }}
          className={`absolute will-change-transform ${className}`}
        >
          <Icon size={size} strokeWidth={1.5} absoluteStrokeWidth className="text-white opacity-[0.09]" />
        </div>
      ))}

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.20) 100%)' }}
      />
    </div>
  );
};

export default SectionBackdrop;
