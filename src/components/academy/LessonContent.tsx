import React from 'react';
import { Lightbulb, Terminal } from 'lucide-react';
import type { ContentBlock } from '../../types/academy';
import CourseIllustration from './CourseIllustration';

interface Props {
  blocks: ContentBlock[];
}

const LessonContent: React.FC<Props> = ({ blocks }) => (
  <div className="space-y-6">
    {blocks.map((block, i) => {
      switch (block.type) {
        case 'heading':
          return (
            <h2 key={i} className="text-2xl font-black uppercase text-white mt-8 first:mt-0">
              {block.text}
            </h2>
          );
        case 'paragraph':
          return (
            <p key={i} className="text-gray-300 leading-relaxed text-base">
              {block.text}
            </p>
          );
        case 'list':
          return (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5">
              {block.title && (
                <p className="text-neon-red font-bold text-sm uppercase mb-3 tracking-wide">{block.title}</p>
              )}
              <ul className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-gray-300 text-sm">
                    <span className="text-neon-red mt-1 shrink-0">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        case 'prompt':
          return (
            <div key={i} className="bg-neutral-900 border border-neon-red/30 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-neon-red/10 border-b border-neon-red/20">
                <Terminal size={14} className="text-neon-red" />
                <span className="text-neon-red text-xs font-bold uppercase tracking-widest">{block.title}</span>
              </div>
              <pre className="p-4 text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">
                {block.text}
              </pre>
            </div>
          );
        case 'tip':
          return (
            <div key={i} className="flex items-start gap-3 bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4">
              <Lightbulb size={18} className="text-yellow-400 shrink-0 mt-0.5" />
              <p className="text-yellow-200/80 text-sm leading-relaxed">{block.text}</p>
            </div>
          );
        case 'illustration':
          return <CourseIllustration key={i} illustrationKey={block.key} className="my-4" />;
        case 'code':
          return (
            <pre key={i} className="bg-black/50 border border-white/10 rounded-xl p-4 text-gray-300 text-sm font-mono overflow-x-auto">
              {block.text}
            </pre>
          );
        default:
          return null;
      }
    })}
  </div>
);

export default LessonContent;