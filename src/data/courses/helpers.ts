import type { ContentBlock, QuizQuestion } from '../../types/academy';

export const h = (text: string): ContentBlock => ({ type: 'heading', text });
export const p = (text: string): ContentBlock => ({ type: 'paragraph', text });
export const list = (items: string[], title?: string): ContentBlock => ({ type: 'list', items, title });
export const prompt = (title: string, text: string): ContentBlock => ({ type: 'prompt', title, text });
export const tip = (text: string): ContentBlock => ({ type: 'tip', text });
export const ill = (key: ContentBlock extends { type: 'illustration'; key: infer K } ? K : never): ContentBlock =>
  ({ type: 'illustration', key }) as ContentBlock;

export const q = (
  id: string,
  question: string,
  options: string[],
  correctIndex: number,
  explanation: string
): QuizQuestion => ({ id, question, options, correctIndex, explanation });

export const standardLessonQuiz = (
  prefix: string,
  questions: [string, string[], number, string][]
): QuizQuestion[] =>
  questions.map(([question, options, correctIndex, explanation], i) =>
    q(`${prefix}-q${i + 1}`, question, options, correctIndex, explanation)
  );