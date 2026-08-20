import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';

import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog-posts';
import Seo from '../seo/Seo';
import { article, breadcrumbs, graph, organization, person } from '../seo/schema';

const getPostBySlug = (slug: string) => BLOG_POSTS.find(p => p.slug === slug);
const getAdjacentPosts = (slug: string) => {
  const idx = BLOG_POSTS.findIndex(p => p.slug === slug);
  return {
    prev: idx > 0 ? BLOG_POSTS[idx - 1] : undefined,
    next: idx < BLOG_POSTS.length - 1 ? BLOG_POSTS[idx + 1] : undefined,
  };
};

// Estructura y clases replicadas del DOM de https://plago.co/blog/<slug>
const BlogArticle: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const { prev, next } = slug ? getAdjacentPosts(slug) : { prev: undefined, next: undefined };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={post.metaTitle || `${post.titulo} | Plago Blog`}
        description={post.metaDescription || post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        keywords={post.tags.join(', ')}
        jsonLd={graph(
          organization(),
          person(),
          article({
            title: post.titulo,
            description: post.excerpt,
            slug: post.slug,
            date: post.fecha,
            tags: post.tags,
          }),
          breadcrumbs([
            { name: 'Inicio', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.titulo, path: `/blog/${post.slug}` },
          ])
        )}
      />

      {/* Barra superior */}
      <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/blog" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-bold uppercase tracking-wide">Blog</span>
          </Link>
          <Link to="/" className="text-xl font-black tracking-tighter uppercase">
            Plago <span className="text-neon-red">Corp.</span>
          </Link>
        </div>
      </div>

      {/* Cabecera del artículo */}
      <article className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="flex items-center gap-4 text-xs font-mono text-gray-500 mb-6">
            <span className="flex items-center gap-1.5">
              <Calendar size={12} /> {post.fecha}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} /> {post.readTime}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-black uppercase mb-6 leading-tight">
            {post.titulo}
          </h1>

          <p className="text-gray-400 text-xl leading-relaxed">{post.excerpt}</p>

          <div className="flex flex-wrap gap-2 mt-6 pb-10 border-b border-white/10">
            {post.tags.map((t) => (
              <span
                key={t}
                className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Cuerpo. El HTML procede de nuestro propio bundle de producción. */}
          <div
            className="mt-10 text-gray-300 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.contenido }}
          />
        </div>
      </article>

      {/* CTA */}
      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-2xl font-black uppercase mb-4">¿Te gustó este artículo?</h2>
          <p className="text-gray-400 mb-8">
            Aprende más con nuestro taller gratuito de IA Privada en vivo.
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

      {/* Anterior / Siguiente */}
      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-4">
          {prev && (
            <Link
              to={`/blog/${prev.slug}`}
              className="group bg-neutral-900/40 border border-white/10 rounded-xl p-6 hover:border-neon-red/40 transition-all"
            >
              <span className="text-[10px] font-mono text-gray-500 tracking-widest">ANTERIOR</span>
              <p className="mt-2 font-bold group-hover:text-neon-red transition-colors">{prev.titulo}</p>
            </Link>
          )}
          {next && (
            <Link
              to={`/blog/${next.slug}`}
              className="group bg-neutral-900/40 border border-white/10 rounded-xl p-6 hover:border-neon-red/40 transition-all md:text-right"
            >
              <span className="text-[10px] font-mono text-gray-500 tracking-widest">SIGUIENTE</span>
              <p className="mt-2 font-bold group-hover:text-neon-red transition-colors">{next.titulo}</p>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogArticle;
