import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  mode?: 'chars' | 'words' | 'lines';
  stagger?: number;
  delay?: number;
  once?: boolean;
}

export default function TextReveal({
  text,
  className = '',
  as: Tag = 'h2',
  mode = 'words',
  stagger = 0.06,
  delay = 0,
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const units = mode === 'chars'
      ? text.split('')
      : mode === 'words'
        ? text.split(' ')
        : text.split('\n');

    el.innerHTML = '';
    const fragments = units.map((unit) => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.overflow = 'hidden';
      span.style.verticalAlign = 'top';

      const inner = document.createElement('span');
      inner.style.display = 'inline-block';
      inner.textContent = unit === '' ? '\u00A0' : unit;
      inner.classList.add('reveal-inner');

      span.appendChild(inner);
      el.appendChild(span);

      if (mode === 'words') {
        el.appendChild(document.createTextNode(' '));
      }

      return inner;
    });

    const ctx = gsap.context(() => {
      gsap.from(fragments, {
        y: '110%',
        opacity: 0,
        duration: 0.7,
        stagger,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        },
      });
    });

    return () => ctx.revert();
  }, [text, mode, stagger, delay, once]);

  return <Tag ref={ref} className={className} />;
}
