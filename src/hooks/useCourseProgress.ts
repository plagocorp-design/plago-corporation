import { useState, useEffect, useCallback } from 'react';
import type { CourseProgress } from '../types/academy';

const defaultProgress = (): CourseProgress => ({
  completedLessons: [],
  lessonQuizScores: {},
  finalExamScore: null,
  finalExamPassed: false,
  startedAt: new Date().toISOString(),
  lastAccessedAt: new Date().toISOString(),
});

export function useCourseProgress(courseId: string) {
  const storageKey = `plago_progress_${courseId}`;

  const [progress, setProgress] = useState<CourseProgress>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : defaultProgress();
    } catch {
      return defaultProgress();
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  }, [progress, storageKey]);

  const saveProgress = useCallback((update: Partial<CourseProgress>) => {
    setProgress((prev) => ({
      ...prev,
      ...update,
      lastAccessedAt: new Date().toISOString(),
    }));
  }, []);

  const completeLesson = useCallback((lessonId: string, score: number) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId],
      lessonQuizScores: { ...prev.lessonQuizScores, [lessonId]: score },
      lastAccessedAt: new Date().toISOString(),
    }));
  }, []);

  const completeFinalExam = useCallback((score: number, passed: boolean) => {
    saveProgress({ finalExamScore: score, finalExamPassed: passed });
  }, [saveProgress]);

  const getCompletionPercent = useCallback((totalLessons: number) => {
    if (totalLessons === 0) return 0;
    return Math.round((progress.completedLessons.length / totalLessons) * 100);
  }, [progress.completedLessons.length]);

  const isLessonUnlocked = useCallback((lessonIndex: number, lessonIds: string[]) => {
    if (lessonIndex === 0) return true;
    const prevId = lessonIds[lessonIndex - 1];
    return progress.completedLessons.includes(prevId);
  }, [progress.completedLessons]);

  const allLessonsCompleted = useCallback((lessonIds: string[]) => {
    return lessonIds.every((id) => progress.completedLessons.includes(id));
  }, [progress.completedLessons]);

  return {
    progress,
    completeLesson,
    completeFinalExam,
    getCompletionPercent,
    isLessonUnlocked,
    allLessonsCompleted,
  };
}