import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';

export default function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Only on desktop
    if (window.innerWidth < 768) return;

    let mouseX = 0;
    let mouseY = 0;

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.set(dot, { x: mouseX, y: mouseY });
      gsap.to(ring, { x: mouseX, y: mouseY, duration: 0.4, ease: 'power2.out' });
    };

    const handleMouseEnter = () => {
      gsap.to(ring, { scale: 2.5, borderColor: 'rgba(255, 0, 51, 0.8)', duration: 0.3 });
      gsap.to(dot, { scale: 0, duration: 0.2 });
    };

    const handleMouseLeave = () => {
      gsap.to(ring, { scale: 1, borderColor: 'rgba(255, 255, 255, 0.3)', duration: 0.3 });
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    document.addEventListener('mousemove', moveCursor);

    const interactives = document.querySelectorAll('a, button');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    document.body.style.cursor = 'none';
    interactives.forEach((el) => {
      (el as HTMLElement).style.cursor = 'none';
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      document.body.style.cursor = '';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none hidden md:block">
      <div
        ref={dotRef}
        className="absolute top-0 left-0 w-2 h-2 bg-neon-red rounded-full -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={ringRef}
        className="absolute top-0 left-0 w-8 h-8 border border-white/30 rounded-full -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}
