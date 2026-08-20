import React, { useState, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import {
  Calendar, Clock, User, Video, CheckCircle, BookOpen, ArrowLeft,
  Shield, Library, Award, Play, GraduationCap
} from 'lucide-react';
import RegistrationForm from '../components/academy/RegistrationForm';
import AdminPanel from '../components/academy/AdminPanel';
import CourseCertificate from '../components/academy/CourseCertificate';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { getCourseById } from '../data/courses';
import { useCourseProgress } from '../hooks/useCourseProgress';

const CourseDetail: React.FC = () => {
  const { courseId = '' } = useParams<{ courseId: string }>();
  const course = getCourseById(courseId);
  const [showForm, setShowForm] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [userRegId, setUserRegId] = useState<string | null>(null);
  const [certificateEnabled, setCertificateEnabled] = useState(false);
  const { isAdmin } = useAuth();
  const { progress, getCompletionPercent } = useCourseProgress(courseId);

  useEffect(() => {
    const savedId = localStorage.getItem(`plago_registration_${courseId}`);
    if (savedId) {
      setUserRegId(savedId);
      const unsub = onSnapshot(doc(db, 'academy_registrations', savedId), (docSnap) => {
        if (docSnap.exists()) {
          setCertificateEnabled(!!docSnap.data().certificateEnabled);
        }
      });
      return unsub;
    }
  }, [courseId]);

  if (!course) return <Navigate to="/academy" replace />;

  const isSelfPaced = course.format === 'Autogestionado' && course.lessons.length > 0;
  const completionPercent = getCompletionPercent(course.lessons.length);
  const firstLessonId = course.lessons[0]?.id;

  const displayModules = isSelfPaced
    ? course.modules
    : [
        { number: 1, title: 'Contenido del Taller', description: '', lessonIds: [] },
      ];

  const legacyModules = courseId === 'ia-privada-gratis' ? [
    { title: 'Fundamentos de la IA Local', topics: ['¿Qué es una IA en local y cómo funciona?', 'Diferencias entre IA en la nube vs IA local', '¿Por qué la IA local es el futuro?'] },
    { title: 'Ventajas de la IA Privada', topics: ['Privacidad total: tus datos nunca salen de tu máquina', 'Coste cero: sin suscripciones ni tokens', 'Funciona sin conexión a internet', 'Control total sobre el modelo y los parámetros'] },
    { title: 'Conceptos Clave', topics: ['Pesos abiertos (Open Weights)', 'Parámetros: 3B, 7B, 70B — ¿qué significan?', 'Cuantización: Q4_KM, Q5, Q6, FP16', 'Formato GGUF y contexto (tokens)', 'Requisitos mínimos: 8GB de RAM'] },
    { title: 'Cómo Elegir tu Modelo', topics: ['Rankings de modelos (llm-stats)', 'Filtrar por parámetros según tu máquina', 'Modelos recomendados: Gemma, Qwen, Mistral', 'Probar y comparar resultados'] },
    { title: 'LM Studio — Interfaz Gráfica', topics: ['Descarga e instalación', 'Buscar y descargar modelos', 'Configurar contexto y GPU offload', 'Chat con el modelo y uso de herramientas (tools)'] },
    { title: 'Ollama — Terminal y Servidor', topics: ['Instalación en Windows, Mac y Linux', 'Comandos básicos: ollama run, ollama pull', 'Interfaz gráfica de Ollama', 'Configurar modelo por defecto y contexto'] },
    { title: 'Integración con VS Code', topics: ['Extensión Continue.dev', 'Configurar proveedor Ollama/LM Studio', 'Autodetección de modelos locales', 'Modo chat y modo agente'] },
    { title: 'Integración con Claude Code', topics: ['¿Qué es Claude Code?', 'Conectar con modelos locales vía Ollama', 'Uso de alias para cambiar entre local y nube', 'Capacidades agenticas con IA privada'] },
    { title: 'Conclusiones y Práctica', topics: ['Cuándo usar IA local vs IA en la nube', 'Recomendaciones según tu máquina', 'Próximos pasos y recursos', 'Q&A en vivo'] },
  ] : [];

  return (
    <>
      <>
        {/* React 19 solo eleva <title> con UN hijo de texto: usar template literal. */}
        <title>{`${course.title} | Plago Academy`}</title>
        <meta name="description" content={course.description} />
        <link rel="canonical" href={`https://plago.co/academy/curso/${courseId}`} />
        <meta property="og:title" content={`${course.title} | Plago Academy`} />
        <meta property="og:description" content={course.subtitle} />
        <meta property="og:url" content={`https://plago.co/academy/curso/${courseId}`} />
        {course.coverImage && <meta property="og:image" content={`https://plago.co${course.coverImage}`} />}
      </>

      <div className="bg-black min-h-screen text-white font-spartan">
        <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10 py-4">
          <div className="container mx-auto px-6 flex justify-between items-center">
            <Link to="/academy" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft size={18} />
              <span className="text-sm uppercase tracking-widest font-bold">Academy</span>
            </Link>
            <Link to="/" className="text-xl font-black tracking-tighter uppercase">
              Plago <span className="text-neon-red">Corp.</span>
            </Link>
          </div>
        </nav>

        {isAdmin && <AdminPanel courseId={courseId} />}

        <section className="pt-32 pb-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none"
               style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,0,51,0.2), transparent 50%)' }} />
          <div className="container mx-auto px-6 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-neon-red/10 text-neon-red text-xs font-bold uppercase rounded-full border border-neon-red/20">
                  {isSelfPaced ? 'Curso autogestionado' : 'Taller en vivo'}
                </span>
                <span className="px-3 py-1 bg-white/5 text-gray-400 text-xs font-bold uppercase rounded-full border border-white/10">
                  {course.level}
                </span>
                {isSelfPaced && (
                  <span className="px-3 py-1 bg-white/5 text-gray-400 text-xs font-bold uppercase rounded-full border border-white/10">
                    {course.durationHours} horas · {course.lessons.length} lecciones
                  </span>
                )}
              </div>

              <div className="grid lg:grid-cols-2 gap-10 items-center mb-8">
                <div>
                  <h1 className="text-4xl md:text-5xl font-black uppercase mb-6 leading-tight">
                    {course.title.split(':')[0]}
                    {course.title.includes(':') && (
                      <span className="text-neon-red block text-3xl md:text-4xl mt-2">
                        {course.title.split(':')[1].trim()}
                      </span>
                    )}
                  </h1>
                  <p className="text-gray-400 text-xl max-w-2xl mb-6">{course.subtitle}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {course.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-bold uppercase bg-neon-red/10 text-neon-red px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {course.coverImage && (
                  <div className="relative">
                    <img
                      src={course.coverImage}
                      alt={course.title}
                      className="w-full rounded-2xl border border-white/10 shadow-2xl"
                      loading="eager"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-3xl">
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <Clock className="text-neon-red mb-2" size={20} />
                  <p className="text-xs text-gray-500 uppercase">Duración</p>
                  <p className="font-bold text-sm">{course.durationHours} horas</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <GraduationCap className="text-neon-red mb-2" size={20} />
                  <p className="text-xs text-gray-500 uppercase">Formato</p>
                  <p className="font-bold text-sm">{course.format}</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <Video className="text-neon-red mb-2" size={20} />
                  <p className="text-xs text-gray-500 uppercase">Plataforma</p>
                  <p className="font-bold text-sm">{isSelfPaced ? 'Plago Academy Online' : 'Google Meet'}</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <User className="text-neon-red mb-2" size={20} />
                  <p className="text-xs text-gray-500 uppercase">Instructor</p>
                  <p className="font-bold text-sm">{course.instructor}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                {isSelfPaced && firstLessonId && (
                  <Link
                    to={`/academy/curso/${courseId}/aprender/${firstLessonId}`}
                    className="inline-flex items-center gap-3 px-10 py-4 bg-neon-red text-white font-bold uppercase tracking-wide rounded-full shadow-neon hover:shadow-neon-strong hover:bg-red-700 transition-all"
                  >
                    <Play size={20} />
                    {completionPercent > 0 ? `Continuar (${completionPercent}%)` : 'Comenzar curso'}
                  </Link>
                )}
                <button
                  onClick={() => setShowForm(true)}
                  className={`inline-flex items-center gap-3 px-10 py-4 font-bold uppercase tracking-wide rounded-full transition-all ${
                    isSelfPaced
                      ? 'bg-white/5 border border-white/10 text-white hover:border-neon-red/50'
                      : 'bg-neon-red text-white shadow-neon hover:shadow-neon-strong hover:bg-red-700 animate-pulse'
                  }`}
                >
                  <Shield size={20} />
                  {isSelfPaced ? 'Inscribirme' : 'Inscribirme al Taller'}
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Course content */}
        <section className="py-16 border-t border-white/5">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-3xl font-black uppercase mb-4">
              Contenido del <span className="text-neon-red">Curso</span>
            </h2>
            <p className="text-gray-400 mb-12">
              {isSelfPaced
                ? `${course.modules.length} módulos · ${course.lessons.length} lecciones · Quiz por lección · Examen final`
                : `${legacyModules.length} módulos prácticos para dominar la IA local desde cero.`}
            </p>

            {isSelfPaced ? (
              <div className="space-y-6">
                {course.modules.map((mod) => (
                  <div key={mod.number} className="bg-neutral-900/40 border border-white/5 rounded-xl p-5">
                    <h3 className="font-bold text-lg mb-1 text-neon-red">
                      Módulo {mod.number}: {mod.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-4">{mod.description}</p>
                    <div className="space-y-2">
                      {mod.lessonIds.map((lid) => {
                        const lesson = course.lessons.find((l) => l.id === lid)!;
                        const done = progress.completedLessons.includes(lid);
                        return (
                          <Link
                            key={lid}
                            to={`/academy/curso/${courseId}/aprender/${lid}`}
                            className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all group"
                          >
                            <span className="w-7 h-7 rounded-full bg-neon-red/10 border border-neon-red/30 flex items-center justify-center text-neon-red font-bold text-xs shrink-0">
                              {lesson.lessonNumber}
                            </span>
                            <div className="flex-grow min-w-0">
                              <p className="text-sm font-medium group-hover:text-neon-red transition-colors truncate">
                                {lesson.title}
                              </p>
                              <p className="text-xs text-gray-500">{lesson.durationMinutes} min + quiz</p>
                            </div>
                            {done ? (
                              <CheckCircle size={16} className="text-green-400 shrink-0" />
                            ) : (
                              <Play size={14} className="text-gray-500 group-hover:text-neon-red shrink-0" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {legacyModules.map((mod, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-neutral-900/40 border border-white/5 rounded-xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-neon-red/10 border border-neon-red/30 flex items-center justify-center text-neon-red font-bold text-sm shrink-0">
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-2">{mod.title}</h3>
                        <ul className="space-y-1">
                          {mod.topics.map((topic, t) => (
                            <li key={t} className="flex items-start gap-2 text-gray-400 text-sm">
                              <CheckCircle size={14} className="text-neon-red mt-0.5 shrink-0" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Outcomes */}
        <section className="py-16 border-t border-white/5 bg-neutral-900/20">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-3xl font-black uppercase mb-8 text-center">
              ¿Qué vas a <span className="text-neon-red">lograr?</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {course.outcomes.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl">
                  <CheckCircle className="text-neon-red shrink-0" size={20} />
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {userRegId && certificateEnabled && (
          <section className="py-16 border-t border-white/5 bg-green-500/5">
            <div className="container mx-auto px-6 max-w-4xl text-center">
              <Award className="w-12 h-12 text-green-400 mx-auto mb-6" />
              <h2 className="text-3xl font-black uppercase mb-4">
                Tu Certificado está <span className="text-green-400">Listo</span>
              </h2>
              <button
                onClick={() => setShowCertificate(true)}
                className="inline-flex items-center gap-3 px-10 py-4 bg-green-500 text-white font-bold uppercase tracking-wide rounded-full hover:bg-green-600 transition-all"
              >
                <Award size={20} />
                Descargar Certificado
              </button>
            </div>
          </section>
        )}

        <section className="py-16 border-t border-white/5">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <Library className="w-10 h-10 text-neon-red mx-auto mb-4" />
            <h2 className="text-2xl font-black uppercase mb-3">Recursos</h2>
            <Link
              to="/academy/banco"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-bold uppercase tracking-wide hover:border-neon-red/50 hover:text-neon-red transition-all"
            >
              <BookOpen size={16} />
              Abrir Banco de Conocimiento
            </Link>
          </div>
        </section>

        <section className="py-20 border-t border-white/5">
          <div className="container mx-auto px-6 text-center">
            {isSelfPaced && firstLessonId ? (
              <>
                <GraduationCap className="w-12 h-12 text-neon-red mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">¿Listo para empezar?</h2>
                <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                  18 horas de formación con quiz por lección y examen final. Avanza a tu ritmo.
                </p>
                <Link
                  to={`/academy/curso/${courseId}/aprender/${firstLessonId}`}
                  className="inline-flex items-center gap-3 px-10 py-4 bg-neon-red text-white font-bold uppercase tracking-wide rounded-full shadow-neon hover:shadow-neon-strong hover:bg-red-700 transition-all"
                >
                  <Play size={20} />
                  Comenzar ahora
                </Link>
              </>
            ) : (
              <>
                <BookOpen className="w-12 h-12 text-neon-red mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">¿Listo para tu IA Privada?</h2>
                <button
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center gap-3 px-10 py-4 bg-neon-red text-white font-bold uppercase tracking-wide rounded-full shadow-neon hover:shadow-neon-strong hover:bg-red-700 transition-all"
                >
                  <Shield size={20} />
                  Reservar mi cupo
                </button>
              </>
            )}
          </div>
        </section>

        <footer className="border-t border-white/5 py-8">
          <div className="container mx-auto px-6 text-center text-gray-600 text-xs uppercase tracking-widest">
            &copy; 2026 Plago Academy — Una iniciativa de Plago Corporation
          </div>
        </footer>

        {showForm && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-white/10 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <RegistrationForm
                courseId={courseId}
                courseTitle={course.title}
                onClose={() => setShowForm(false)}
              />
            </div>
          </div>
        )}

        {showCertificate && (
          <div className="fixed inset-0 z-[101] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CourseCertificate
                userName="Participante"
                courseTitle={course.title}
                instructor={course.instructor}
                date="2026"
                onClose={() => setShowCertificate(false)}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CourseDetail;