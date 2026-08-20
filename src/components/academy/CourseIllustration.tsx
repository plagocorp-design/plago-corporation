import React from 'react';
import type { IllustrationKey } from '../../types/academy';

interface Props {
  illustrationKey: IllustrationKey;
  className?: string;
}

const Grid: React.FC = () => (
  <defs>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,0,51,0.15)" strokeWidth="0.5" />
    </pattern>
  </defs>
);

const illustrations: Record<IllustrationKey, React.ReactNode> = {
  'ai-brain': (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <circle cx="200" cy="120" r="70" fill="none" stroke="#ff0033" strokeWidth="2" opacity="0.6" />
      <circle cx="200" cy="120" r="45" fill="#ff0033" opacity="0.1" />
      <path d="M160 100 Q200 60 240 100 Q220 140 200 160 Q180 140 160 100" fill="none" stroke="#ff0033" strokeWidth="2" />
      <circle cx="175" cy="105" r="4" fill="#ff0033" />
      <circle cx="225" cy="105" r="4" fill="#ff0033" />
      <text x="200" y="210" textAnchor="middle" fill="#888" fontSize="11" fontFamily="monospace">INTELIGENCIA ARTIFICIAL</text>
    </svg>
  ),
  'prompt-craft': (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <rect x="60" y="50" width="280" height="140" rx="8" fill="#121212" stroke="#ff0033" strokeWidth="1.5" />
      <text x="80" y="80" fill="#ff0033" fontSize="12" fontFamily="monospace">&gt; PROMPT</text>
      <text x="80" y="105" fill="#ccc" fontSize="11" fontFamily="monospace">Rol: experto en marketing</text>
      <text x="80" y="125" fill="#ccc" fontSize="11" fontFamily="monospace">Tarea: crear 5 hooks virales</text>
      <text x="80" y="145" fill="#ccc" fontSize="11" fontFamily="monospace">Formato: lista numerada</text>
      <text x="80" y="165" fill="#666" fontSize="11" fontFamily="monospace">Restricciones: max 15 palabras</text>
      <rect x="300" y="160" width="30" height="20" rx="4" fill="#ff0033" opacity="0.8" />
    </svg>
  ),
  'grok-imagine': (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <rect x="50" y="40" width="130" height="160" rx="6" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
      <rect x="220" y="40" width="130" height="160" rx="6" fill="#1a1a1a" stroke="#ff0033" strokeWidth="2" />
      <text x="115" y="65" textAnchor="middle" fill="#666" fontSize="10">TEXTO</text>
      <text x="285" y="65" textAnchor="middle" fill="#ff0033" fontSize="10">IMAGEN</text>
      <path d="M180 120 L220 120" stroke="#ff0033" strokeWidth="2" markerEnd="url(#arrow)" />
      <circle cx="115" cy="120" r="25" fill="none" stroke="#555" strokeWidth="1" />
      <rect x="250" y="90" width="70" height="60" rx="4" fill="#ff0033" opacity="0.2" stroke="#ff0033" />
      <text x="200" y="220" textAnchor="middle" fill="#ff0033" fontSize="12" fontWeight="bold">GROK IMAGINE</text>
    </svg>
  ),
  'image-gen': (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={50 + i * 110} y={60} width="90" height="120" rx="6" fill="#1a1a1a" stroke={i === 1 ? '#ff0033' : '#333'} strokeWidth={i === 1 ? 2 : 1} />
      ))}
      <circle cx="145" cy="110" r="20" fill="#ff0033" opacity="0.3" />
      <polygon points="240,150 270,90 300,150" fill="#ff0033" opacity="0.2" />
      <text x="200" y="210" textAnchor="middle" fill="#888" fontSize="11">GENERACIÓN DE IMÁGENES</text>
    </svg>
  ),
  'video-edit': (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <rect x="80" y="70" width="240" height="100" rx="6" fill="#0a0a0a" stroke="#ff0033" strokeWidth="1.5" />
      <polygon points="185,110 185,140 215,125" fill="#ff0033" />
      <rect x="60" y="185" width="40" height="8" rx="2" fill="#ff0033" opacity="0.8" />
      <rect x="110" y="185" width="60" height="8" rx="2" fill="#333" />
      <rect x="180" y="185" width="80" height="8" rx="2" fill="#ff0033" opacity="0.4" />
      <rect x="270" y="185" width="50" height="8" rx="2" fill="#333" />
      <text x="200" y="55" textAnchor="middle" fill="#ff0033" fontSize="11">VIDEO CON IA</text>
    </svg>
  ),
  'social-media': (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <circle cx="120" cy="120" r="40" fill="none" stroke="#ff0033" strokeWidth="2" />
      <rect x="175" y="85" width="50" height="70" rx="8" fill="none" stroke="#ff0033" strokeWidth="2" />
      <path d="M260 80 L300 120 L260 160 Z" fill="none" stroke="#ff0033" strokeWidth="2" />
      <circle cx="330" cy="120" r="35" fill="none" stroke="#ff0033" strokeWidth="1.5" opacity="0.6" />
      <text x="200" y="210" textAnchor="middle" fill="#888" fontSize="11">REDES SOCIALES</text>
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <rect x="100" y="50" width="200" height="150" rx="8" fill="#121212" stroke="#ff0033" strokeWidth="1.5" />
      <rect x="100" y="50" width="200" height="30" rx="8" fill="#ff0033" opacity="0.3" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={115 + (i % 3) * 55} y={95 + Math.floor(i / 3) * 40} width="40" height="30" rx="3" fill={i === 2 ? '#ff0033' : '#222'} opacity={i === 2 ? 0.5 : 1} />
      ))}
      <text x="200" y="220" textAnchor="middle" fill="#888" fontSize="11">CALENDARIO EDITORIAL</text>
    </svg>
  ),
  'office-docs': (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <rect x="120" y="40" width="100" height="130" rx="4" fill="#1a1a1a" stroke="#555" />
      <rect x="180" y="60" width="100" height="130" rx="4" fill="#1a1a1a" stroke="#ff0033" strokeWidth="2" />
      <line x1="200" y1="90" x2="260" y2="90" stroke="#666" strokeWidth="2" />
      <line x1="200" y1="110" x2="250" y2="110" stroke="#666" strokeWidth="2" />
      <line x1="200" y1="130" x2="270" y2="130" stroke="#666" strokeWidth="2" />
      <text x="200" y="210" textAnchor="middle" fill="#888" fontSize="11">DOCUMENTOS DE OFICINA</text>
    </svg>
  ),
  'excel-automation': (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <rect x="80" y="50" width="240" height="140" rx="4" fill="#0a0a0a" stroke="#ff0033" strokeWidth="1.5" />
      {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}-${c}`} x={95 + c * 52} y={70 + r * 28} width="46" height="22" fill={r === 0 || c === 0 ? '#ff0033' : '#1a1a1a'} opacity={r === 0 || c === 0 ? 0.3 : 0.8} stroke="#333" strokeWidth="0.5" />
      )))}
      <text x="200" y="220" textAnchor="middle" fill="#888" fontSize="11">HOJAS DE CÁLCULO</text>
    </svg>
  ),
  workflow: (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <rect x="40" y="100" width="70" height="40" rx="6" fill="#1a1a1a" stroke="#ff0033" />
      <rect x="165" y="100" width="70" height="40" rx="6" fill="#1a1a1a" stroke="#ff0033" />
      <rect x="290" y="100" width="70" height="40" rx="6" fill="#ff0033" opacity="0.3" stroke="#ff0033" />
      <path d="M110 120 L165 120 M235 120 L290 120" stroke="#ff0033" strokeWidth="2" />
      <text x="75" y="125" textAnchor="middle" fill="#ccc" fontSize="9">INPUT</text>
      <text x="200" y="125" textAnchor="middle" fill="#ccc" fontSize="9">IA</text>
      <text x="325" y="125" textAnchor="middle" fill="#ccc" fontSize="9">OUTPUT</text>
    </svg>
  ),
  security: (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <path d="M200 50 L280 85 L280 140 Q280 190 200 210 Q120 190 120 140 L120 85 Z" fill="none" stroke="#ff0033" strokeWidth="2" />
      <rect x="185" y="120" width="30" height="35" rx="4" fill="#ff0033" opacity="0.3" stroke="#ff0033" />
      <circle cx="200" cy="115" r="12" fill="none" stroke="#ff0033" strokeWidth="2" />
      <text x="200" y="230" textAnchor="middle" fill="#888" fontSize="11">SEGURIDAD Y PRIVACIDAD</text>
    </svg>
  ),
  communication: (
    <svg viewBox="0 0 400 240" className="w-full h-auto">
      <Grid />
      <rect width="400" height="240" fill="url(#grid)" />
      <rect x="60" y="80" width="140" height="80" rx="12" fill="#1a1a1a" stroke="#ff0033" strokeWidth="1.5" />
      <rect x="200" y="60" width="140" height="80" rx="12" fill="#ff0033" opacity="0.15" stroke="#ff0033" strokeWidth="1.5" />
      <text x="130" y="125" textAnchor="middle" fill="#888" fontSize="10">TÚ</text>
      <text x="270" y="105" textAnchor="middle" fill="#ff0033" fontSize="10">IA</text>
    </svg>
  ),
};

const CourseIllustration: React.FC<Props> = ({ illustrationKey, className = '' }) => (
  <div className={`rounded-xl border border-white/10 bg-neutral-900/60 overflow-hidden ${className}`}>
    {illustrations[illustrationKey]}
  </div>
);

export default CourseIllustration;