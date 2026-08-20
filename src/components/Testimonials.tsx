import React from 'react';
import FadeIn from './ui/FadeIn';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  // Testimonios transcritos literalmente del DOM de https://plago.co
  const testimonials = [
    {
      text: "Con P-Urban digitalizamos la administración del conjunto en menos de un mes. Las asambleas virtuales ahora tienen quórum legal sin que nadie salga de casa.",
      author: "María Fernanda G.",
      role: "Administradora, Conjunto Residencial Villa Campestre",
    },
    {
      text: "P-Foodie nos liberó de las comisiones abusivas. Ahora controlamos nuestra propia base de datos de clientes y el delivery funciona con nuestra propia flota local.",
      author: "Carlos R.",
      role: "Propietario, Restaurante El Sabor del Barrio",
    },
    {
      text: "TuApoyoSuma+ nos dio el control territorial que necesitábamos. Mapeamos cada mesa, gestionamos testigos en tiempo real y la proyección de votación fue exacta.",
      author: "Dirección de Campaña",
      role: "Candidato a la Alcaldía de Soledad",
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-neon-charcoal relative overflow-hidden">
      {/* Background Grid from Why Us structure */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, rgba(255, 255, 255, 0) 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, rgba(255, 255, 255, 0) 1px)', 
          backgroundSize: '40px 40px' 
        }}
      ></div>
      
      {/* Radial Gradient Glow */}
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-neon-red/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
           <FadeIn>
             <h2 className="text-neon-red font-bold text-sm tracking-[0.3em] uppercase mb-4">Confianza</h2>
             <h3 className="text-3xl md:text-5xl font-black uppercase text-white mb-4">
               Voces del <span className="text-gray-500">Ecosistema</span>
             </h3>
           </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <FadeIn key={idx} delay={idx * 0.2}>
              <div className="group bg-neutral-900/50 backdrop-blur-md border border-white/5 p-8 h-full hover:border-neon-red transition-all duration-500 rounded-2xl hover:shadow-[0_0_40px_rgba(255,0,51,0.15)] hover:-translate-y-2 flex flex-col">
                
                {/* Tech Icon Box Style */}
                <div className="w-12 h-12 bg-black border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-neon-red group-hover:text-white group-hover:border-neon-red transition-colors duration-300">
                  <Quote className="text-neon-red group-hover:text-white w-5 h-5 transition-colors" />
                </div>
                
                <div className="flex-grow">
                  <div className="flex space-x-1 mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                     {[1,2,3,4,5].map(star => (
                       <span key={star} className="text-neon-red text-xs">★</span>
                     ))}
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-200 italic mb-6">"{item.text}"</p>
                </div>
                
                <div className="pt-6 border-t border-white/5 mt-auto flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-black rounded-full border border-white/10 flex items-center justify-center text-xs font-bold text-gray-500 group-hover:text-white group-hover:border-neon-red transition-all mr-3">
                    {item.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm uppercase tracking-wide group-hover:text-neon-red transition-colors">{item.author}</h4>
                    <p className="text-xs text-gray-500 font-mono mt-0.5">{item.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;