import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap';

interface GlitchTextProps {
  text: string;
  className?: string;
  auto?: boolean;
  interval?: number;
}

const CHARS = '!<>-_\\/[]{}—=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export default function GlitchText({
  text,
  className = '',
  auto = true,
  interval = 4000,
}: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const triggerGlitch = () => {
    if (isGlitching) return;
    setIsGlitching(true);

    let iteration = 0;
    const maxIterations = text.length * 2;

    const scrambleInterval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, i) => {
            if (i < iteration / 2) return text[i];
            if (char === ' ') return ' ';
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      iteration++;
      if (iteration >= maxIterations) {
        clearInterval(scrambleInterval);
        setDisplayText(text);
        setIsGlitching(false);
      }
    }, 25);

    // CSS glitch flash
    if (containerRef.current) {
      const el = containerRef.current;
      gsap.timeline()
        .to(el, { skewX: 5, duration: 0.05 })
        .to(el, { skewX: -3, duration: 0.05 })
        .to(el, { skewX: 0, duration: 0.05 })
        .to(el, { filter: 'hue-rotate(90deg)', duration: 0.05 })
        .to(el, { filter: 'hue-rotate(0deg)', duration: 0.05 });
    }
  };

  useEffect(() => {
    if (!auto) return;
    const loop = () => {
      triggerGlitch();
      timeoutRef.current = setTimeout(loop, interval + Math.random() * 2000);
    };
    timeoutRef.current = setTimeout(loop, interval);
    return () => clearTimeout(timeoutRef.current);
  }, [auto, interval, text]);

  return (
    <span
      ref={containerRef}
      className={`inline-block relative ${className}`}
      onMouseEnter={triggerGlitch}
    >
      {/* Main text */}
      <span className="relative z-10">{displayText}</span>

      {/* Glitch layers (visible during glitch) */}
      {isGlitching && (
        <>
          <span
            className="absolute inset-0 text-neon-red opacity-70 z-20"
            style={{
              clipPath: `inset(${Math.random() * 40}% 0 ${Math.random() * 40}% 0)`,
              transform: `translate(${Math.random() * 4 - 2}px, ${Math.random() * 2 - 1}px)`,
            }}
            aria-hidden
          >
            {displayText}
          </span>
          <span
            className="absolute inset-0 text-cyan-400 opacity-50 z-20"
            style={{
              clipPath: `inset(${Math.random() * 40}% 0 ${Math.random() * 40}% 0)`,
              transform: `translate(${Math.random() * -4 + 2}px, ${Math.random() * -2 + 1}px)`,
            }}
            aria-hidden
          >
            {displayText}
          </span>
        </>
      )}
    </span>
  );
}
