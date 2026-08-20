import React from 'react';
import { TrendingUp, Users, Briefcase, Award } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';
import Counter from './ui/Counter';

const stats = [
  { icon: Briefcase, value: 30, suffix: '+', label: 'Proyectos Entregados', color: 'text-neon-red' },
  { icon: Users, value: 25, suffix: '+', label: 'Clientes Activos', color: 'text-green-400' },
  { icon: TrendingUp, value: 6, suffix: '', label: 'Años de Experiencia', color: 'text-blue-400' },
  { icon: Award, value: 9, suffix: '', label: 'Productos Propios', color: 'text-amber-400' },
];

const clientes = [
  'Quillants', 'Hotel Quintas', 'Barber Place', 'NEXA TECS',
  'Encanto Latino', 'Colibrí Nails', 'SoloGorras',
];

const ResultadosSection: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden" id="resultados">
      <div className="container mx-auto px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} animation="fadeUp" delay={i * 0.1}>
              <div className="text-center">
                <stat.icon size={28} className={`${stat.color} mx-auto mb-3`} />
                <div className={`text-4xl md:text-5xl font-black ${stat.color}`}>
                  <Counter from={0} to={stat.value} suffix={stat.suffix} duration={2} />
                </div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Clientes */}
        <ScrollReveal animation="fadeUp" delay={0.3}>
          <div className="text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-6">
              Empresas que confían en nosotros
            </p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {clientes.map((cliente) => (
                <span key={cliente} className="text-gray-400 font-bold text-sm tracking-wide hover:text-white transition-colors">
                  {cliente}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ResultadosSection;
