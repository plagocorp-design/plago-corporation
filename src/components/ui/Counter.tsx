import { useRef, useEffect, useState } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

gsap.registerPlugin(ScrollTrigger);

interface CounterProps {
  from?: number;
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  once?: boolean;
}

export default function Counter({
  from = 0,
  to,
  duration = 2,
  suffix = '',
  prefix = '',
  className = '',
  once = true,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { value: from };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        value: to,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          setDisplay(Math.round(obj.value));
        },
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        },
      });
    });

    return () => ctx.revert();
  }, [from, to, duration, once]);

  return (
    <span ref={ref} className={className}>
      {prefix}{display}{suffix}
    </span>
  );
}
