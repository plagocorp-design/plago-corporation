import React, { useEffect, useRef } from 'react';
import { ChevronRight, ArrowDown } from 'lucide-react';
import { gsap } from '../lib/gsap';
import GlitchText from './ui/GlitchText';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  // 3D parallax on mouse move
  useEffect(() => {
    const section = sectionRef.current;
    const content = heroContentRef.current;
    if (!section || !content) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(content, {
        rotateY: x * 6,
        rotateX: -y * 6,
        duration: 0.8,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(content, {
        rotateY: 0,
        rotateX: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.5)',
      });
    };

    section.addEventListener('mousemove', handleMouseMove);
    section.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Epic entrance animation - using gsap.fromTo for reliability
  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Scanline sweep
      const scanline = document.querySelector('.scanline');
      if (scanline) {
        gsap.set(scanline, { y: '-100%' });
        tl.to(scanline, { y: '100%', duration: 1.2, ease: 'power2.inOut' });
      }

      // Badge
      const badge = document.querySelector('.hero-badge');
      if (badge) {
        gsap.set(badge, { opacity: 0, y: -40, scale: 0.5, rotation: -5 });
        tl.to(badge, {
          opacity: 1, y: 0, scale: 1, rotation: 0,
          duration: 0.8, ease: 'back.out(2)',
        }, '-=0.6');
      }

      // Title words
      const words = document.querySelectorAll('.hero-word');
      if (words.length > 0) {
        gsap.set(words, { opacity: 0, y: 120, rotateX: -90 });
        tl.to(words, {
          opacity: 1, y: 0, rotateX: 0,
          stagger: 0.06, duration: 1, ease: 'back.out(1.5)',
          transformOrigin: 'bottom center',
        }, '-=0.4');
      }

      // Red dot
      const redDot = document.querySelector('.red-dot');
      if (redDot) {
        gsap.set(redDot, { scale: 0 });
        tl.to(redDot, {
          scale: 1, duration: 0.4, ease: 'back.out(4)',
        }, '-=0.3');
      }

      // Subtitle
      const subtitle = document.querySelector('.hero-subtitle');
      if (subtitle) {
        gsap.set(subtitle, { opacity: 0, y: 20, filter: 'blur(10px)' });
        tl.to(subtitle, {
          opacity: 1, y: 0, filter: 'blur(0px)',
          duration: 0.8,
        }, '-=0.5');
      }

      // CTA buttons
      const ctas = document.querySelectorAll('.hero-cta');
      if (ctas.length > 0) {
        gsap.set(ctas, { opacity: 0, y: 40, scale: 0.8 });
        tl.to(ctas, {
          opacity: 1, y: 0, scale: 1,
          stagger: 0.12, duration: 0.7, ease: 'back.out(2)',
        }, '-=0.4');
      }

      // Arrow
      const arrow = document.querySelector('.hero-arrow');
      if (arrow) {
        gsap.set(arrow, { opacity: 0, y: -30 });
        tl.to(arrow, {
          opacity: 1, y: 0, duration: 0.5, ease: 'bounce.out',
        }, '-=0.2');

        // Continuous floating
        gsap.to(arrow, {
          y: 10, duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut',
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const particleCount = width > 768 ? 120 : 60;
    const connectionDistance = 180;
    const mouseRadius = 250;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseSize: number;
      pulseAngle: number;
      pulseSpeed: number;
      density: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.baseSize = Math.random() * 2.5 + 0.5;
        this.size = this.baseSize;
        this.pulseAngle = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.015 + Math.random() * 0.025;
        this.density = Math.random() * 40 + 1;
      }

      update() {
        const dx = mouseRef.current.x - this.x;
        const dy = mouseRef.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;

        if (distance < mouseRadius) {
          const force = (mouseRadius - distance) / mouseRadius;
          this.x += (dx / distance) * force * this.density * 0.06;
          this.y += (dy / distance) * force * this.density * 0.06;
        }

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.pulseAngle += this.pulseSpeed;
        this.size = this.baseSize + Math.sin(this.pulseAngle) * 0.6;
      }

      draw() {
        if (!ctx) return;
        const alpha = 0.5 + Math.sin(this.pulseAngle) * 0.35;
        ctx.fillStyle = `rgba(255, 0, 51, ${alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0.1, this.size), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    let animationId = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 0, 51, ${0.25 * (1 - distance / connectionDistance)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    mouseRef.current = { x: -500, y: -500 };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    init();
    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20"
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full opacity-40 z-0 pointer-events-none"
      />

      {/* Scanline sweep effect */}
      <div className="scanline absolute inset-0 z-30 pointer-events-none bg-gradient-to-b from-transparent via-neon-red/20 to-transparent h-[200%]" />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-0" />

      {/* Hero content with 3D perspective */}
      <div
        ref={heroContentRef}
        className="container mx-auto px-6 relative z-10 text-center py-12"
        style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
      >
        <div className="hero-badge mb-8">
          <div className="inline-block mb-6 px-5 py-2 border border-neon-red/50 bg-neon-red/10 rounded-full backdrop-blur-sm">
            <span className="text-neon-red text-xs font-bold tracking-[0.3em] uppercase">
              Digital Evolution
            </span>
          </div>

          <h1
            className="text-5xl md:text-7xl lg:text-[7rem] font-black mb-8 leading-[0.95] uppercase tracking-tighter"
            style={{ perspective: '600px' }}
          >
            <span className="hero-word inline-block mr-[0.25em]">Impulsamos</span>
            <span className="hero-word inline-block mr-[0.25em]">marcas</span>
            <span className="hero-word inline-block mr-[0.25em]">al</span>
            <br className="hidden md:block" />
            <span className="hero-word inline-block mr-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mt-2 md:mt-0">
              <GlitchText text="siguiente" auto={true} interval={5000} />
            </span>
            <span className="hero-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
              <GlitchText text="nivel" auto={true} interval={7000} />
            </span>
            <span className="red-dot text-neon-red">.</span>
          </h1>
        </div>

        <p className="hero-subtitle text-gray-400 text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Estrategia, diseño y tecnología para hacer crecer tu negocio en la era del caos digital.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="#contact"
            className="hero-cta group relative px-12 py-5 bg-neon-red text-white font-bold uppercase tracking-wider overflow-hidden hover:shadow-[0_0_40px_rgba(255,0,51,0.4)] transition-all duration-300 w-full sm:w-auto text-center rounded-full"
          >
            <div className="absolute inset-0 w-full h-full bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
            <span className="relative z-10">Solicitar Asesoría</span>
          </a>
          <a
            href="#services"
            className="hero-cta group flex items-center justify-center gap-2 px-12 py-5 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 w-full sm:w-auto text-center rounded-full hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          >
            Ver Servicios <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Floating arrow */}
      <div className="hero-arrow absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hidden md:block z-10">
        <ArrowDown size={28} />
      </div>
    </section>
  );
};

export default Hero;
