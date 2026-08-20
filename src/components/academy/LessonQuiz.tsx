import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import type { QuizQuestion } from '../../types/academy';

interface Props {
  questions: QuizQuestion[];
  passingScore: number;
  title?: string;
  onComplete: (score: number, passed: boolean) => void;
}

const LessonQuiz: React.FC<Props> = ({ questions, passingScore, title = 'Prueba de la lección', onComplete }) => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = questions[current];
  const isLast = current === questions.length - 1;

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelected(index);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    setAnswers((prev) => ({ ...prev, [current]: selected }));
    setShowResult(true);
  };

  const handleNext = () => {
    if (isLast) {
      const finalAnswers = { ...answers, [current]: selected! };
      const correct = questions.filter((_, i) => finalAnswers[i] === questions[i].correctIndex).length;
      const score = Math.round((correct / questions.length) * 100);
      const passed = score >= passingScore;
      setFinished(true);
      onComplete(score, passed);
    } else {
      setCurrent((c) => c + 1);
      setSelected(answers[current + 1] ?? null);
      setShowResult(answers[current + 1] !== undefined);
    }
  };

  const handleRetry = () => {
    setCurrent(0);
    setSelected(null);
    setAnswers({});
    setShowResult(false);
    setFinished(false);
  };

  if (finished) {
    const correct = questions.filter((_, i) => answers[i] === questions[i].correctIndex).length;
    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= passingScore;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-2xl border p-8 text-center ${passed ? 'border-green-500/30 bg-green-500/5' : 'border-neon-red/30 bg-neon-red/5'}`}
      >
        {passed ? (
          <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
        ) : (
          <XCircle className="w-16 h-16 text-neon-red mx-auto mb-4" />
        )}
        <h3 className="text-2xl font-black uppercase mb-2">
          {passed ? '¡Aprobado!' : 'Necesitas repasar'}
        </h3>
        <p className="text-gray-400 mb-2">
          Obtuviste <span className="text-white font-bold">{score}%</span> ({correct}/{questions.length} correctas)
        </p>
        <p className="text-gray-500 text-sm mb-6">Mínimo requerido: {passingScore}%</p>
        {!passed && (
          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-bold uppercase hover:border-neon-red/50 transition-all"
          >
            <RotateCcw size={16} />
            Reintentar
          </button>
        )}
      </motion.div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-neutral-900/60 p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-black uppercase">{title}</h3>
        <span className="text-xs text-gray-500 uppercase tracking-widest">
          {current + 1} / {questions.length}
        </span>
      </div>

      <div className="w-full bg-white/5 rounded-full h-1.5 mb-8">
        <div
          className="bg-neon-red h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      <p className="text-white text-lg mb-6 font-medium">{q.question}</p>

      <div className="space-y-3 mb-6">
        {q.options.map((option, i) => {
          let cls = 'border-white/10 bg-white/5 hover:border-neon-red/30';
          if (showResult) {
            if (i === q.correctIndex) cls = 'border-green-500/50 bg-green-500/10';
            else if (i === selected) cls = 'border-neon-red/50 bg-neon-red/10';
          } else if (selected === i) {
            cls = 'border-neon-red/50 bg-neon-red/10';
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={showResult}
              className={`w-full text-left p-4 rounded-xl border transition-all text-sm ${cls}`}
            >
              <span className="text-gray-500 mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>
              {option}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-xl mb-6 text-sm ${selected === q.correctIndex ? 'bg-green-500/10 border border-green-500/20 text-green-300' : 'bg-neon-red/10 border border-neon-red/20 text-red-300'}`}
          >
            {q.explanation}
          </motion.div>
        )}
      </AnimatePresence>

      {!showResult ? (
        <button
          onClick={handleConfirm}
          disabled={selected === null}
          className="w-full py-3 bg-neon-red text-white font-bold uppercase rounded-full disabled:opacity-40 hover:bg-red-700 transition-all"
        >
          Confirmar respuesta
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="w-full py-3 bg-neon-red text-white font-bold uppercase rounded-full hover:bg-red-700 transition-all inline-flex items-center justify-center gap-2"
        >
          {isLast ? 'Ver resultado' : 'Siguiente pregunta'}
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
};

export default LessonQuiz;