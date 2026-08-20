import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, MapPin, Phone, Star, TrendingUp, Users, Wifi, BarChart3, Calendar, MessageCircle, Search, ShoppingCart, Truck, Zap, Globe, Shield, Database, ArrowUpRight, FileText, DollarSign, Eye, Headphones, Radio, Waves, Server, HardDrive, Cpu, Binary, AlertTriangle, CheckCircle, XCircle, MinusCircle, PlusCircle } from 'lucide-react';

type MockupType = 'booking' | 'dashboard' | 'foodie' | 'callcenter' | 'quotes' | 'scraper';

const MockupApp: React.FC<{ type: MockupType; color: string }> = ({ type, color }) => {
  const colorClass: Record<string, string> = {
    pink: 'from-pink-500/20 border-pink-500/30',
    cyan: 'from-cyan-500/20 border-cyan-500/30',
    orange: 'from-orange-500/20 border-orange-500/30',
    purple: 'from-purple-500/20 border-purple-500/30',
    green: 'from-green-500/20 border-green-500/30',
    red: 'from-red-500/20 border-red-500/30',
  };
  const accentClass: Record<string, string> = {
    pink: 'text-pink-500 bg-pink-500/10',
    cyan: 'text-cyan-500 bg-cyan-500/10',
    orange: 'text-orange-500 bg-orange-500/10',
    purple: 'text-purple-500 bg-purple-500/10',
    green: 'text-green-500 bg-green-500/10',
    red: 'text-red-500 bg-red-500/10',
  };
  const accent = accentClass[color] || accentClass.pink;
  const grad = colorClass[color] || colorClass.pink;

  if (type === 'booking') return <BookingMockup accent={accent} grad={grad} />;
  if (type === 'dashboard') return <DashboardMockup accent={accent} grad={grad} />;
  if (type === 'foodie') return <FoodieMockup accent={accent} grad={grad} />;
  if (type === 'callcenter') return <CallCenterMockup accent={accent} grad={grad} />;
  if (type === 'quotes') return <QuotesMockup accent={accent} grad={grad} />;
  return <ScraperMockup accent={accent} grad={grad} />;
};

/* ─── P-Book: Reservas de citas ─── */
const BookingMockup: React.FC<{ accent: string; grad: string }> = ({ accent, grad }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
    className={`w-full max-w-md mx-auto bg-gradient-to-br ${grad} border rounded-3xl p-6 backdrop-blur-xl shadow-2xl`}>
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Hoy</p>
        <h3 className="text-xl font-black">Mis Reservas</h3>
      </div>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${accent}`}>
        <Calendar size={18} />
      </div>
    </div>
    <div className="space-y-3">
      {[
        { time: '10:00', name: 'Ana García', service: 'Corte + Peinado', status: 'confirmed' },
        { time: '11:30', name: 'Laura Martínez', service: 'Manicure', status: 'confirmed' },
        { time: '14:00', name: 'Sofía Rodríguez', service: 'Colorimetría', status: 'pending' },
        { time: '16:30', name: 'Camila López', service: 'Depilación', status: 'confirmed' },
      ].map((r, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.1 }}
          className="bg-neutral-900/60 border border-white/10 rounded-xl p-4 flex items-center gap-4">
          <div className="text-center min-w-[48px]">
            <p className="text-lg font-black">{r.time}</p>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm truncate">{r.name}</p>
            <p className="text-gray-500 text-xs">{r.service}</p>
          </div>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
            r.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
          }`}>
            {r.status === 'confirmed' ? '✓ Confirmada' : '⏳ Pendiente'}
          </span>
        </motion.div>
      ))}
    </div>
    <div className="mt-6 bg-neutral-800/50 rounded-xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Star size={16} className="text-yellow-500" />
        <span className="text-sm">Reservas hoy</span>
      </div>
      <span className="text-2xl font-black">4</span>
    </div>
  </motion.div>
);

/* ─── P-Urban: Dashboard residencial ─── */
const DashboardMockup: React.FC<{ accent: string; grad: string }> = ({ accent, grad }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
    className={`w-full max-w-md mx-auto bg-gradient-to-br ${grad} border rounded-3xl p-6 backdrop-blur-xl shadow-2xl`}>
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Panel Residencial</p>
        <h3 className="text-xl font-black">Las Palmas</h3>
      </div>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${accent}`}>
        <Building size={18} />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-3 mb-4">
      {[
        { label: 'Residentes', value: '128', icon: Users },
        { label: 'Pagos al día', value: '94%', icon: DollarSign },
        { label: 'Novedades', value: '3', icon: AlertTriangle },
        { label: 'Disponibles', value: '2', icon: CheckCircle },
      ].map((s, i) => (
        <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + i * 0.1 }}
          className="bg-neutral-900/60 border border-white/10 rounded-xl p-3">
          <s.icon size={14} className="text-gray-500 mb-1" />
          <p className="text-lg font-black">{s.value}</p>
          <p className="text-[10px] text-gray-500">{s.label}</p>
        </motion.div>
      ))}
    </div>
    <div className="space-y-2">
      {[
        { apt: '301', type: 'Pago administración', status: 'paid' },
        { apt: '405', type: 'Ascensor averiado', status: 'pending' },
        { apt: '202', type: 'Pago parqueadero', status: 'paid' },
      ].map((n, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 + i * 0.1 }}
          className="bg-neutral-900/60 border border-white/10 rounded-lg px-4 py-2.5 flex items-center justify-between text-sm">
          <span className="font-mono text-gray-500">Apt {n.apt}</span>
          <span className="truncate mx-3">{n.type}</span>
          <span className={`text-[10px] font-bold ${n.status === 'paid' ? 'text-green-400' : 'text-yellow-400'}`}>
            {n.status === 'paid' ? '✓ Pagado' : '⏳ Pendiente'}
          </span>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

/* ─── P-Foodie: Delivery de restaurantes ─── */
const FoodieMockup: React.FC<{ accent: string; grad: string }> = ({ accent, grad }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
    className={`w-full max-w-md mx-auto bg-gradient-to-br ${grad} border rounded-3xl p-6 backdrop-blur-xl shadow-2xl`}>
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Pedidos Activos</p>
        <h3 className="text-xl font-black">Foodie Express</h3>
      </div>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${accent}`}>
        <Truck size={18} />
      </div>
    </div>
    <div className="space-y-3">
      {[
        { id: '#1247', items: '2x Pizza Margarita, 1x Coca-Cola', status: 'delivering', time: '18 min', reparto: 'Carlos' },
        { id: '#1248', items: '1x Hamburguesa, 2x Papas', status: 'preparing', time: '12 min', reparto: '—' },
        { id: '#1249', items: '3x Sushi Roll, 1x Gaseosa', status: 'ready', time: '5 min', reparto: 'Miguel' },
      ].map((o, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.1 }}
          className="bg-neutral-900/60 border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs text-gray-500">Pedido {o.id}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              o.status === 'delivering' ? 'bg-blue-500/20 text-blue-400' :
              o.status === 'preparing' ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-green-500/20 text-green-400'
            }`}>
              {o.status === 'delivering' ? '🚚 En camino' : o.status === 'preparing' ? '👨‍🍳 Preparando' : '✓ Listo'}
            </span>
          </div>
          <p className="text-sm truncate mb-2">{o.items}</p>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center gap-1"><Clock size={10} /> {o.time}</span>
            <span>Repartidor: {o.reparto}</span>
          </div>
        </motion.div>
      ))}
    </div>
    <div className="mt-4 bg-neutral-800/50 rounded-xl p-4 flex items-center justify-between">
      <span className="text-sm text-gray-400">Pedidos hoy</span>
      <span className="text-2xl font-black">34</span>
    </div>
  </motion.div>
);

/* ─── P-Call: Call center VoIP ─── */
const CallCenterMockup: React.FC<{ accent: string; grad: string }> = ({ accent, grad }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
    className={`w-full max-w-md mx-auto bg-gradient-to-br ${grad} border rounded-3xl p-6 backdrop-blur-xl shadow-2xl`}>
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Líneas Activas</p>
        <h3 className="text-xl font-black">P-Call Center</h3>
      </div>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${accent}`}>
        <Headphones size={18} />
      </div>
    </div>
    <div className="grid grid-cols-3 gap-2 mb-4">
      {[
        { label: 'En línea', value: '8', color: 'text-green-400' },
        { label: 'En espera', value: '3', color: 'text-yellow-400' },
        { label: 'Perdidas', value: '1', color: 'text-red-400' },
      ].map((s, i) => (
        <div key={i} className="bg-neutral-900/60 border border-white/10 rounded-xl p-3 text-center">
          <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
          <p className="text-[10px] text-gray-500">{s.label}</p>
        </div>
      ))}
    </div>
    <div className="space-y-2">
      {[
        { agent: 'Andrés', call: '+57 312 456 7890', duration: '4:32', status: 'active' },
        { agent: 'Diana', call: '+57 301 234 5678', duration: '2:15', status: 'active' },
        { agent: 'Carlos', call: 'En espera', duration: '0:45', status: 'waiting' },
      ].map((c, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.1 }}
          className="bg-neutral-900/60 border border-white/10 rounded-lg px-4 py-3 flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${c.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold">{c.agent}</p>
            <p className="text-[10px] text-gray-500 truncate">{c.call}</p>
          </div>
          <span className="text-xs font-mono text-gray-400">{c.duration}</span>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

/* ─── PQuote: Cotizaciones e facturación ─── */
const QuotesMockup: React.FC<{ accent: string; grad: string }> = ({ accent, grad }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
    className={`w-full max-w-md mx-auto bg-gradient-to-br ${grad} border rounded-3xl p-6 backdrop-blur-xl shadow-2xl`}>
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Últimas Cotizaciones</p>
        <h3 className="text-xl font-black">PQuote</h3>
      </div>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${accent}`}>
        <FileText size={18} />
      </div>
    </div>
    <div className="space-y-3">
      {[
        { client: 'Constructora ABC', item: '500 Ladrillos Bloquete', price: '$2.850.000', status: 'approved' },
        { client: 'Distribuidora Norte', item: '200 Tubos PVC 4"', price: '$1.200.000', status: 'pending' },
        { client: 'Taller Mecánico Juan', item: '15 Frenos Delanteros', price: '$890.000', status: 'sent' },
      ].map((q, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.1 }}
          className="bg-neutral-900/60 border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="font-bold text-sm">{q.client}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              q.status === 'approved' ? 'bg-green-500/20 text-green-400' :
              q.status === 'sent' ? 'bg-blue-500/20 text-blue-400' :
              'bg-yellow-500/20 text-yellow-400'
            }`}>
              {q.status === 'approved' ? '✓ Aprobada' : q.status === 'sent' ? '📧 Enviada' : '⏳ Pendiente'}
            </span>
          </div>
          <p className="text-xs text-gray-500 mb-2">{q.item}</p>
          <p className="text-lg font-black">{q.price}</p>
        </motion.div>
      ))}
    </div>
    <div className="mt-4 bg-neutral-800/50 rounded-xl p-4 grid grid-cols-2 gap-4">
      <div>
        <p className="text-[10px] text-gray-500">Aprobadas este mes</p>
        <p className="text-xl font-black text-green-400">$8.4M</p>
      </div>
      <div>
        <p className="text-[10px] text-gray-500">Pendientes</p>
        <p className="text-xl font-black text-yellow-400">$2.1M</p>
      </div>
    </div>
  </motion.div>
);

/* ─── Spider: Scraping de datos ─── */
const ScraperMockup: React.FC<{ accent: string; grad: string }> = ({ accent, grad }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
    className={`w-full max-w-md mx-auto bg-gradient-to-br ${grad} border rounded-3xl p-6 backdrop-blur-xl shadow-2xl`}>
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Extracción Activa</p>
        <h3 className="text-xl font-black">Spider</h3>
      </div>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${accent}`}>
        <Globe size={18} />
      </div>
    </div>
    <div className="bg-neutral-900/60 border border-white/10 rounded-xl p-4 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-sm font-bold text-green-400">Scraping en progreso...</span>
      </div>
      <div className="w-full bg-neutral-800 rounded-full h-2 mb-2">
        <motion.div initial={{ width: 0 }} animate={{ width: '73%' }} transition={{ duration: 2, delay: 0.5 }}
          className="h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500" />
      </div>
      <div className="flex justify-between text-[10px] text-gray-500">
        <span>732 / 1,000 páginas</span>
        <span>~2 min restantes</span>
      </div>
    </div>
    <div className="space-y-2">
      {[
        { source: 'Google Maps', contacts: '347 emails', status: 'done' },
        { source: 'Páginas Amarillas', contacts: '189 teléfonos', status: 'done' },
        { source: 'Directorio Industrial', contacts: '196 emails', status: 'running' },
      ].map((s, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.15 }}
          className="bg-neutral-900/60 border border-white/10 rounded-lg px-4 py-2.5 flex items-center justify-between text-sm">
          <span className="flex items-center gap-2">
            <Database size={12} className="text-gray-500" />
            {s.source}
          </span>
          <span className="text-xs text-gray-400">{s.contacts}</span>
        </motion.div>
      ))}
    </div>
    <div className="mt-4 bg-neutral-800/50 rounded-xl p-4 flex items-center justify-between">
      <span className="text-sm text-gray-400">Total extraídos</span>
      <span className="text-2xl font-black">732</span>
    </div>
  </motion.div>
);

const Building = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01" /><path d="M16 6h.01" /><path d="M12 6h.01" /><path d="M12 10h.01" /><path d="M12 14h.01" /><path d="M16 10h.01" /><path d="M16 14h.01" /><path d="M8 10h.01" /><path d="M8 14h.01" />
  </svg>
);

export default MockupApp;
