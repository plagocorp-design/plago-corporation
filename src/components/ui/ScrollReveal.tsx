import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scale' | 'rotate' | 'splitText';
  delay?: number;
  duration?: number;
  stagger?: number;
  once?: boolean;
}

export default function ScrollReveal({
  children,
  className = '',
  animation = 'fadeUp',
  delay = 0,
  duration = 0.8,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      duration,
      delay,
      ease: 'power3.out',
    };

    switch (animation) {
      case 'fadeUp':
        fromVars.y = 60;
        break;
      case 'fadeLeft':
        fromVars.x = -80;
        break;
      case 'fadeRight':
        fromVars.x = 80;
        break;
      case 'scale':
        fromVars.scale = 0.85;
        break;
      case 'rotate':
        fromVars.rotation = -8;
        fromVars.scale = 0.95;
        break;
      case 'splitText':
        fromVars.y = 40;
        fromVars.opacity = 0;
        break;
    }

    const ctx = gsap.context(() => {
      gsap.from(el, {
        ...fromVars,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        },
      });
    });

    return () => ctx.revert();
  }, [animation, delay, duration, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
