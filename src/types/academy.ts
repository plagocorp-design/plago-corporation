export type IllustrationKey =
  | 'ai-brain'
  | 'prompt-craft'
  | 'grok-imagine'
  | 'image-gen'
  | 'video-edit'
  | 'social-media'
  | 'calendar'
  | 'office-docs'
  | 'excel-automation'
  | 'workflow'
  | 'security'
  | 'communication';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ContentBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; title?: string; items: string[] }
  | { type: 'prompt'; title: string; text: string }
  | { type: 'tip'; text: string }
  | { type: 'illustration'; key: IllustrationKey }
  | { type: 'code'; text: string };

export interface Lesson {
  id: string;
  moduleNumber: number;
  moduleTitle: string;
  lessonNumber: number;
  title: string;
  durationMinutes: number;
  objectives: string[];
  content: ContentBlock[];
  quiz: QuizQuestion[];
}

export interface CourseModule {
  number: number;
  title: string;
  description: string;
  lessonIds: string[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  instructor: string;
  durationHours: number;
  level: 'Principiante' | 'Intermedio' | 'Avanzado';
  format: 'Autogestionado' | 'En vivo' | 'Híbrido';
  image: string;
  coverImage?: string;
  tags: string[];
  color: string;
  audience: string;
  outcomes: string[];
  modules: CourseModule[];
  lessons: Lesson[];
  finalExam: QuizQuestion[];
  passingScore: number;
}

export interface CourseProgress {
  completedLessons: string[];
  lessonQuizScores: Record<string, number>;
  finalExamScore: number | null;
  finalExamPassed: boolean;
  startedAt: string;
  lastAccessedAt: string;
}