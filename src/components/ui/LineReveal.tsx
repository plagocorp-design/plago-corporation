import { useRef, useEffect } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

gsap.registerPlugin(ScrollTrigger);

interface LineRevealProps {
  className?: string;
  color?: string;
}

export default function LineReveal({
  className = '',
  color = '#ff0033',
}: LineRevealProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const paths = svg.querySelectorAll('path');

    const ctx = gsap.context(() => {
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: svg,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      className={`w-full ${className}`}
      viewBox="0 0 1200 200"
      fill="none"
      preserveAspectRatio="none"
    >
      {/* Decorative lines */}
      <path
        d="M0 100 Q 300 20 600 100 T 1200 100"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 120 Q 400 40 800 120 T 1200 80"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M0 80 Q 200 160 600 80 T 1200 120"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.2"
      />
    </svg>
  );
}
