import React from 'react';
import { Link } from 'react-router-dom';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog-posts';
import Seo from '../seo/Seo';
import { META_ESTATICAS } from '../seo/meta';

// Estructura y clases replicadas del DOM de https://plago.co/blog
const Blog: React.FC = () => (
  <div className="bg-black min-h-screen text-white font-spartan">
    <Seo
      title={META_ESTATICAS['/blog'].title}
      description={META_ESTATICAS['/blog'].description}
      path="/blog"
    />

    {/* Barra superior */}
    <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 py-4">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={16} />
          <span className="text-sm font-bold uppercase tracking-wide">Volver al sitio</span>
        </Link>
        <Link to="/" className="text-xl font-black tracking-tighter uppercase">
          Plago <span className="text-neon-red">Corp.</span>
        </Link>
      </div>
    </div>

    {/* Hero */}
    <section className="pt-32 pb-20 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)',
        }}
      />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <span className="inline-block text-neon-red font-mono text-xs tracking-[0.3em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-6">
          PLAGO BLOG
        </span>
        <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-6">
          Conocimiento <br />
          <span className="text-neon-red">sin límites.</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Lo que aprendemos construyendo software, marcas y comunidad. IA local, marketing
          digital, branding y tecnología aplicada.
        </p>
      </div>
    </section>

    {/* Listado */}
    <section className="py-16 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.1 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="block bg-neutral-900/40 border border-neon-red/40 p-6 rounded-2xl hover:border-neon-red/70 transition-all duration-300 group h-full flex flex-col"
              >
                <div className="flex items-center gap-4 text-[11px] font-mono text-gray-500 mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={11} /> {post.fecha}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={11} /> {post.readTime}
                  </span>
                  <span className="text-neon-red">{post.categoria}</span>
                </div>

                <h2 className="text-xl font-black uppercase leading-tight mb-3 group-hover:text-neon-red transition-colors">
                  {post.titulo}
                </h2>

                <p className="text-gray-400 text-sm leading-relaxed flex-1">{post.excerpt}</p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-2 mt-5 text-neon-red text-xs font-bold uppercase tracking-widest">
                  Leer artículo
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Newsletter */}
    <section className="py-16 border-t border-white/5">
      <div className="container mx-auto px-6 text-center max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-black uppercase mb-4">
          ¿Quieres recibir lo nuevo primero?
        </h2>
        <p className="text-gray-400 mb-8">
          Aprende con nuestros cursos gratuitos y talleres en vivo de Plago Academy.
        </p>
        <Link
          to="/academy"
          className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all"
        >
          Ir a Plago Academy
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  </div>
);

export default Blog;
