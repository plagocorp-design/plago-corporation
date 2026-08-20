import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

gsap.registerPlugin(ScrollTrigger);

const CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

interface TextScrambleProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  trigger?: boolean;
  delay?: number;
  stagger?: number;
}

export default function TextScramble({
  text,
  className = '',
  as: Tag = 'h2',
  trigger = true,
  delay = 0,
  stagger = 0.03,
}: TextScrambleProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const originalChars = text.split('');
    el.textContent = text;

    const scramble = () => {
      let iteration = 0;
      const maxIterations = originalChars.length;

      const interval = setInterval(() => {
        el.textContent = originalChars
          .map((char, i) => {
            if (i < iteration) return originalChars[i];
            if (char === ' ') return ' ';
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('');

        iteration += 1 / 2;
        if (iteration >= maxIterations) {
          el.textContent = text;
          clearInterval(interval);
        }
      }, 30);
    };

    if (trigger) {
      const ctx = gsap.context(() => {
        gsap.delayedCall(delay, scramble);
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          onEnter: scramble,
          once: true,
        });
      });
      return () => ctx.revert();
    } else {
      gsap.delayedCall(delay, scramble);
    }
  }, [text, trigger, delay]);

  return <Tag ref={ref} className={className}>{text}</Tag>;
}
