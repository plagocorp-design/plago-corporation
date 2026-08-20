import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';

import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle, Clock,
  Lock, Play, Award, ChevronRight
} from 'lucide-react';
import { getCourseById } from '../data/courses';
import { useCourseProgress } from '../hooks/useCourseProgress';
import LessonContent from '../components/academy/LessonContent';
import LessonQuiz from '../components/academy/LessonQuiz';

type View = 'content' | 'quiz' | 'exam' | 'complete';

const CourseLearn: React.FC = () => {
  const { courseId = '', lessonId } = useParams<{ courseId: string; lessonId?: string }>();
  const course = getCourseById(courseId);
  const [view, setView] = useState<View>('content');

  const {
    progress,
    completeLesson,
    completeFinalExam,
    getCompletionPercent,
    isLessonUnlocked,
    allLessonsCompleted,
  } = useCourseProgress(courseId);

  if (!course || course.lessons.length === 0) {
    return <Navigate to={`/academy/curso/${courseId}`} replace />;
  }

  const lessonIds = course.lessons.map((l) => l.id);
  const currentLesson = lessonId
    ? course.lessons.find((l) => l.id === lessonId)
    : course.lessons[0];

  if (!currentLesson) {
    return <Navigate to={`/academy/curso/${courseId}/aprender`} replace />;
  }

  const lessonIndex = course.lessons.findIndex((l) => l.id === currentLesson.id);
  const nextLesson = course.lessons[lessonIndex + 1];
  const prevLesson = course.lessons[lessonIndex - 1];
  const isCompleted = progress.completedLessons.includes(currentLesson.id);
  const completionPercent = getCompletionPercent(course.lessons.length);
  const canTakeExam = allLessonsCompleted(lessonIds);

  const handleQuizComplete = (score: number, passed: boolean) => {
    if (passed) {
      completeLesson(currentLesson.id, score);
    }
  };

  const handleExamComplete = (score: number, passed: boolean) => {
    completeFinalExam(score, passed);
    if (passed) setView('complete');
  };

  return (
    <>
      <>
        {/* React 19 solo eleva <title> con UN hijo de texto: usar template literal. */}
        <title>{`${currentLesson.title} | ${course.title} — Plago Academy`}</title>
      </>

      <div className="bg-black min-h-screen text-white font-spartan">
        <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10 py-3">
          <div className="container mx-auto px-4 md:px-6 flex justify-between items-center gap-4">
            <Link
              to={`/academy/curso/${courseId}`}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors shrink-0"
            >
              <ArrowLeft size={16} />
              <span className="text-xs uppercase tracking-widest font-bold hidden sm:inline">Curso</span>
            </Link>

            <div className="flex-1 max-w-md">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progreso</span>
                <span>{completionPercent}%</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-1.5">
                <div
                  className="bg-neon-red h-1.5 rounded-full transition-all"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>

            <span className="text-neon-red font-black text-sm uppercase shrink-0 hidden md:block">
              {course.image} Academy
            </span>
          </div>
        </nav>

        <div className="pt-20 pb-8 flex min-h-screen">
          {/* Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0 border-r border-white/5 fixed top-[57px] bottom-0 overflow-y-auto bg-black/50">
            <div className="p-4">
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">Lecciones</p>
              {course.modules.map((mod) => (
                <div key={mod.number} className="mb-4">
                  <p className="text-[10px] text-neon-red font-bold uppercase tracking-wider mb-2 px-2">
                    M{mod.number} — {mod.title}
                  </p>
                  {mod.lessonIds.map((id) => {
                    const lesson = course.lessons.find((l) => l.id === id)!;
                    const idx = lessonIds.indexOf(id);
                    const unlocked = isLessonUnlocked(idx, lessonIds);
                    const done = progress.completedLessons.includes(id);
                    const active = lesson.id === currentLesson.id;

                    return (
                      <Link
                        key={id}
                        to={unlocked ? `/academy/curso/${courseId}/aprender/${id}` : '#'}
                        onClick={(e) => !unlocked && e.preventDefault()}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm mb-1 transition-all ${
                          active ? 'bg-neon-red/20 text-white border border-neon-red/30' :
                          done ? 'text-green-400 hover:bg-white/5' :
                          unlocked ? 'text-gray-400 hover:bg-white/5 hover:text-white' :
                          'text-gray-600 cursor-not-allowed'
                        }`}
                      >
                        {done ? <CheckCircle size={14} className="shrink-0" /> :
                         unlocked ? <Play size={14} className="shrink-0" /> :
                         <Lock size={14} className="shrink-0" />}
                        <span className="truncate">{lesson.lessonNumber}. {lesson.title}</span>
                      </Link>
                    );
                  })}
                </div>
              ))}

              {canTakeExam && (
                <button
                  onClick={() => setView('exam')}
                  className={`w-full flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-bold uppercase mt-4 transition-all ${
                    view === 'exam' ? 'bg-neon-red/20 border border-neon-red/30 text-white' :
                    progress.finalExamPassed ? 'text-green-400 border border-green-500/20' :
                    'text-neon-red border border-neon-red/30 hover:bg-neon-red/10'
                  }`}
                >
                  <Award size={14} />
                  Examen Final
                  {progress.finalExamPassed && <CheckCircle size={14} className="ml-auto" />}
                </button>
              )}
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 lg:ml-72">
            <div className="container mx-auto px-4 md:px-8 py-8 max-w-3xl">
              {view === 'exam' ? (
                <div>
                  <div className="mb-8">
                    <Award className="w-10 h-10 text-neon-red mb-4" />
                    <h1 className="text-3xl font-black uppercase mb-2">Examen Final</h1>
                    <p className="text-gray-400">
                      {course.finalExam.length} preguntas · Mínimo {course.passingScore}% para aprobar
                    </p>
                  </div>
                  <LessonQuiz
                    questions={course.finalExam}
                    passingScore={course.passingScore}
                    title="Examen Final del Curso"
                    onComplete={handleExamComplete}
                  />
                  <button
                    onClick={() => setView('content')}
                    className="mt-6 text-gray-500 text-sm hover:text-white transition-colors"
                  >
                    ← Volver a lecciones
                  </button>
                </div>
              ) : view === 'complete' ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-16"
                >
                  <Award className="w-20 h-20 text-green-400 mx-auto mb-6" />
                  <h1 className="text-4xl font-black uppercase mb-4">
                    ¡Curso <span className="text-green-400">Completado!</span>
                  </h1>
                  <p className="text-gray-400 mb-2">Examen final: {progress.finalExamScore}%</p>
                  <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    Completaste las 18 horas de formación. Solicita tu certificado desde la página del curso.
                  </p>
                  <Link
                    to={`/academy/curso/${courseId}`}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase rounded-full hover:bg-red-700 transition-all"
                  >
                    <Award size={18} />
                    Ir al certificado
                  </Link>
                </motion.div>
              ) : (
                <>
                  <div className="mb-8">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-[10px] font-bold uppercase bg-neon-red/10 text-neon-red px-2 py-1 rounded border border-neon-red/20">
                        Módulo {currentLesson.moduleNumber}
                      </span>
                      <span className="text-[10px] text-gray-500 uppercase">
                        Lección {currentLesson.lessonNumber} de {course.lessons.length}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-gray-500">
                        <Clock size={10} />
                        {currentLesson.durationMinutes} min
                      </span>
                      {isCompleted && (
                        <span className="flex items-center gap-1 text-[10px] text-green-400">
                          <CheckCircle size={10} /> Completada
                        </span>
                      )}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black uppercase mb-4 leading-tight">
                      {currentLesson.title}
                    </h1>
                    <div className="flex flex-wrap gap-2">
                      {currentLesson.objectives.map((obj, i) => (
                        <span key={i} className="text-xs text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                          {obj}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-2 mb-8 border-b border-white/10 pb-0">
                    {(['content', 'quiz'] as View[]).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setView(tab)}
                        className={`px-4 py-2 text-sm font-bold uppercase tracking-wide border-b-2 transition-all -mb-px ${
                          view === tab
                            ? 'border-neon-red text-neon-red'
                            : 'border-transparent text-gray-500 hover:text-white'
                        }`}
                      >
                        {tab === 'content' ? (
                          <span className="flex items-center gap-2"><BookOpen size={14} /> Contenido</span>
                        ) : (
                          <span className="flex items-center gap-2"><CheckCircle size={14} /> Prueba</span>
                        )}
                      </button>
                    ))}
                  </div>

                  {view === 'content' ? (
                    <>
                      <LessonContent blocks={currentLesson.content} />
                      <div className="mt-10 flex justify-between items-center gap-4 pt-8 border-t border-white/10">
                        {prevLesson ? (
                          <Link
                            to={`/academy/curso/${courseId}/aprender/${prevLesson.id}`}
                            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
                          >
                            <ArrowLeft size={16} />
                            Anterior
                          </Link>
                        ) : <div />}
                        <button
                          onClick={() => setView('quiz')}
                          className="flex items-center gap-2 px-6 py-3 bg-neon-red text-white font-bold uppercase text-sm rounded-full hover:bg-red-700 transition-all"
                        >
                          Ir a la prueba
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <LessonQuiz
                        questions={currentLesson.quiz}
                        passingScore={course.passingScore}
                        onComplete={handleQuizComplete}
                      />
                      {isCompleted && nextLesson && (
                        <div className="mt-6 text-center">
                          <Link
                            to={`/academy/curso/${courseId}/aprender/${nextLesson.id}`}
                            onClick={() => setView('content')}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-bold uppercase hover:border-neon-red/50 transition-all"
                          >
                            Siguiente lección
                            <ArrowRight size={16} />
                          </Link>
                        </div>
                      )}
                      {isCompleted && !nextLesson && canTakeExam && (
                        <div className="mt-6 text-center">
                          <button
                            onClick={() => setView('exam')}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase rounded-full hover:bg-red-700 transition-all"
                          >
                            <Award size={18} />
                            Examen Final
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default CourseLearn;