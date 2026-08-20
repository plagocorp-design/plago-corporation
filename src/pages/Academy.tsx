import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { BookOpen, Calendar, User, ArrowRight, GraduationCap, Library, Flag, ExternalLink } from 'lucide-react';
import WaitlistForm from '../components/academy/WaitlistForm';
import Seo from '../seo/Seo';
import { META_ESTATICAS } from '../seo/meta';

const Academy: React.FC = () => {
  // Catálogo transcrito del DOM de https://plago.co/academy.
  // Los ids son los que usa el sitio publicado; src/data/courses los resuelve
  // por alias hacia los datos generados.
  const courses = [
    {
      id: 'ia-emprendedores',
      title: 'IA para Emprendedores',
      subtitle: 'Crea contenido viral con Grok Imagine, prompts y herramientas de IA.',
      instructor: 'David Jaimes',
      date: '18 horas · 5 módulos · 17 lecciones',
      platform: 'Autogestionado',
      image: '🚀',
      tags: ['Emprendedores', 'Contenido', 'Grok Imagine'],
      color: 'border-neon-red/50 hover:border-neon-red',
      description:
        'Crea contenido viral con Grok Imagine, prompts y herramientas de IA. Nivel: Principiante.',
    },
    {
      id: 'ia-oficinistas',
      title: 'IA para Oficinistas',
      subtitle: 'Optimiza tu trabajo diario: documentos, Excel, correos y procesos con IA.',
      instructor: 'David Jaimes',
      date: '18 horas · 5 módulos · 17 lecciones',
      platform: 'Autogestionado',
      image: '💼',
      tags: ['Oficina', 'Productividad', 'Excel'],
      color: 'border-neon-red/50 hover:border-neon-red',
      description:
        'Optimiza tu trabajo diario: documentos, Excel, correos y procesos con IA. Nivel: Principiante.',
    },
  ];

  return (
    <>
      <Seo
        title={META_ESTATICAS['/academy'].title}
        description={META_ESTATICAS['/academy'].description}
        path="/academy"
        keywords="cursos gratis de IA, curso inteligencia artificial Colombia, Plago Academy, certificado IA"
      />

      <div className="bg-black min-h-screen text-white font-spartan">
        {/* Header */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="text-2xl font-black tracking-tighter uppercase">
            Plago <span className="text-neon-red">Corp.</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/academy" className="text-neon-red font-bold text-sm uppercase tracking-widest">
              Academy
            </Link>
              <Link to="/" className="text-gray-400 hover:text-white text-sm uppercase tracking-widest transition-colors">
              Volver al sitio
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none"
               style={{ backgroundImage: 'linear-gradient(rgba(255,0,51,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,51,0.3) 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-neon-red w-8 h-8" />
              <span className="text-neon-red font-bold text-sm tracking-[0.3em] uppercase">Plago Academy</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase mb-6 leading-tight">
              Aprende sin <br />
                <span className="text-neon-red">límites.</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mb-8">
              Cursos y talleres prácticos creados por David Jaimes para potenciar tu conocimiento digital.
              Sin complicaciones, directo al grano.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400">
                🎯 Práctico 100%
              </span>
                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400">
                🧠 Para todos los niveles
              </span>
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400">
                💻 En vivo por Meet
              </span>
            </div>
          </motion.div>
        </div>
      </section>
  
      {/* Courses */}
      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-black uppercase mb-12 text-center">
            Cursos <span className="text-gray-500">Disponibles</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {courses.map((course) => (
                <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Link to={`/academy/curso/${course.id}`}>
                  <div className={`bg-neutral-900/60 backdrop-blur-sm border ${course.color} p-6 rounded-2xl hover:shadow-[0_0_30px_rgba(255,0,51,0.15)] transition-all duration-300 group h-full flex flex-col`}>
                    <div className="text-5xl mb-4">{course.image}</div>
                      <div className="flex flex-wrap gap-2 mb-3">
                      {course.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase bg-neon-red/10 text-neon-red px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-2 uppercase group-hover:text-neon-red transition-colors">
                      {course.title}
                    </h3>
                      <p className="text-gray-400 text-sm mb-4 flex-grow">{course.subtitle}</p>
                    <div className="space-y-2 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-neon-red" />
                        <span>{course.instructor}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-neon-red" />
                        <span>{course.date}</span>
                      </div>
                      </div>
                    <div className="flex items-center gap-2 text-neon-red font-bold text-sm group-hover:translate-x-2 transition-transform">
                      <span>Inscribirme</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          </div>
      </section>

      {/* Resources */}
      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <Library className="w-10 h-10 text-neon-red mx-auto mb-4" />
          <h2 className="text-2xl font-black uppercase mb-3">Recursos del Curso</h2>
          <p className="text-gray-400 mb-6">Términos técnicos explicados de forma simple. Referencia rápida para consultar antes y durante el taller.</p>
          <Link
              to="/academy/banco"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-bold uppercase tracking-wide hover:border-neon-red/50 hover:text-neon-red transition-all"
          >
            <BookOpen size={16} />
            Abrir Banco de Conocimiento
          </Link>
        </div>
      </section>

      {/* About Academy */}
        <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <BookOpen className="w-12 h-12 text-neon-red mx-auto mb-6" />
          <h2 className="text-3xl font-black uppercase mb-6">¿Por qué Plago Academy?</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            Nace de la necesidad real de simplificar el acceso al conocimiento digital. 
            Muchas personas quieren aprender sobre inteligencia artificial, desarrollo y tecnología, 
            pero se pierden en la cantidad de información dispersa. Aquí hacemos la tarea difícil 
            de investigar, probar y equivocarnos para que tú tengas el conocimiento listo para aplicar.
          </p>
  
          {/* Campaña #SinLímites */}
          <div className="bg-neutral-900/50 border border-neon-red/20 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Flag className="text-neon-red w-4 h-4" />
              <span className="text-neon-red font-bold text-xs uppercase tracking-[0.3em]">#SinLímites</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Plago Academy es parte del <strong className="text-white">Eje 4: Fontibón CreaTIvo</strong> del plan de gobierno
              de David Jaimes para la JAL de Fontibón. Formar jóvenes en IA, programación y marketing digital
                no es solo un taller — es una apuesta por la juventud de la localidad.
            </p>
            <a
              href="https://soydavidjaimes.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-neon-red text-sm font-bold uppercase tracking-wide hover:underline"
            >
              Conoce la campaña #SinLímites
              <ExternalLink size={14} />
              </a>
          </div>

          <p className="text-gray-500 text-sm">
            Creado por David Jaimes — CEO de Plago Corporation.
          </p>
        </div>
      </section>

      {/* Waitlist */}
        <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6">
          <WaitlistForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="container mx-auto px-6 text-center text-gray-600 text-xs uppercase tracking-widest">
          &copy; 2026 Plago Academy — Una iniciativa de Plago Corporation
          </div>
      </footer>
    </div>
    </>
  );
};

export default Academy;
