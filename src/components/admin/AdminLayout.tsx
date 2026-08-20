import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FileText, GraduationCap, Users, MessageCircle,
  Mail, Settings, ExternalLink, ChevronLeft, ChevronRight, Menu, X,
  Globe, LogOut, Inbox
} from 'lucide-react';
import { getAuth, signOut } from 'firebase/auth';
import { app } from '../../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../firebase';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  to: string;
  match: (pathname: string, search: string) => boolean;
  badge?: number;
}

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [colapsado, setColapsado] = useState(false);
  const [movilAbierto, setMovilAbierto] = useState(false);
  const [leadsNoLeidos, setLeadsNoLeidos] = useState(0);
  const [contratosPendientes, setContratosPendientes] = useState(0);

  useEffect(() => {
    setMovilAbierto(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const cargarBadges = async () => {
      try {
        const [leadsSnap, contratosSnap] = await Promise.all([
          getDocs(query(collection(db, 'contact_leads'), orderBy('creadoEn', 'desc'))),
          getDocs(query(collection(db, 'contratos'), orderBy('fechaCreacion', 'desc'))),
        ]);
        setLeadsNoLeidos(leadsSnap.docs.filter(d => !d.data().leido).length);
        setContratosPendientes(contratosSnap.docs.filter(d => d.data().estado === 'pendiente_firma').length);
      } catch {}
    };
    cargarBadges();
  }, []);

  const logout = async () => {
    try {
      await signOut(getAuth(app));
      navigate('/');
    } catch {}
  };

  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard size={18} />,
      to: '/admin',
      match: (p) => p === '/admin' && !p.includes('/admin/'),
    },
    {
      id: 'contratos',
      label: 'Contratos',
      icon: <FileText size={18} />,
      to: '/admin?tab=contratos',
      match: (p, s) => s.includes('tab=contratos'),
      badge: contratosPendientes || undefined,
    },
    {
      id: 'academy',
      label: 'Academy',
      icon: <GraduationCap size={18} />,
      to: '/admin?tab=academy',
      match: (p, s) => s.includes('tab=academy'),
    },
    {
      id: 'contactos',
      label: 'CRM Contactos',
      icon: <Users size={18} />,
      to: '/admin/contactos',
      match: (p) => p.startsWith('/admin/contactos'),
      badge: leadsNoLeidos || undefined,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      icon: <MessageCircle size={18} />,
      to: '/admin/crm',
      match: (p) => p.startsWith('/admin/crm'),
    },
    {
      id: 'inbox',
      label: 'Bandeja Entrada',
      icon: <Inbox size={18} />,
      to: '/admin/inbox',
      match: (p) => p.startsWith('/admin/inbox'),
    },
    {
      id: 'emails',
      label: 'Envío de Correos',
      icon: <Mail size={18} />,
      to: '/admin/emails',
      match: (p) => p.startsWith('/admin/emails'),
    },
    {
      id: 'servicios',
      label: 'Servicios',
      icon: <Settings size={18} />,
      to: '/admin/servicios',
      match: (p) => p.startsWith('/admin/servicios'),
    },
    {
      id: 'config',
      label: 'Configuración',
      icon: <Settings size={18} />,
      to: '/admin/settings',
      match: (p) => p.startsWith('/admin/settings'),
    },
  ];

  const itemActivo = navItems.find(i => i.match(location.pathname, location.search))?.id || 'dashboard';

  const SidebarContent = (
    <div className="flex flex-col h-full">
      <div className={`flex items-center gap-3 px-4 h-16 border-b border-white/10 ${colapsado ? 'justify-center px-2' : ''}`}>
        <button onClick={() => navigate('/')} className="flex items-center gap-2 shrink-0" title="Ver sitio">
          <img src="/images/plago-logo.png" alt="Plago" className="w-8 h-8 object-contain" />
          {!colapsado && (
            <span className="font-black text-sm uppercase tracking-wider">Plago Admin</span>
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {navItems.map(item => {
          const activo = itemActivo === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.to)}
              title={colapsado ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                colapsado ? 'justify-center' : ''
              } ${
                activo
                  ? 'bg-neon-red/15 text-neon-red border border-neon-red/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <span className="shrink-0">{item.icon}</span>
              {!colapsado && (
                <>
                  <span className="flex-1 text-left truncate">{item.label}</span>
                  {item.badge && (
                    <span className="bg-neon-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {colapsado && item.badge && (
                <span className="absolute top-1 right-1 bg-neon-red text-white text-[9px] font-bold px-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className={`border-t border-white/10 py-3 px-2 space-y-1 ${colapsado ? 'px-2' : ''}`}>
        <button
          onClick={() => navigate('/whatsapp')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 ${colapsado ? 'justify-center' : ''}`}
          title="Bandeja WhatsApp"
        >
          <MessageCircle size={18} />
          {!colapsado && <span>Bandeja WhatsApp</span>}
        </button>
        <button
          onClick={() => window.open('/portal', '_blank')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 ${colapsado ? 'justify-center' : ''}`}
          title="Portal Cliente"
        >
          <ExternalLink size={18} />
          {!colapsado && <span>Portal Cliente</span>}
        </button>
        <button
          onClick={() => window.open('/', '_blank')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 ${colapsado ? 'justify-center' : ''}`}
          title="Ver sitio web"
        >
          <Globe size={18} />
          {!colapsado && <span>Ver sitio</span>}
        </button>
        <button
          onClick={logout}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 ${colapsado ? 'justify-center' : ''}`}
          title="Cerrar sesión"
        >
          <LogOut size={18} />
          {!colapsado && <span>Cerrar sesión</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      {/* Sidebar desktop */}
      <aside
        className={`hidden lg:flex flex-col fixed left-0 top-0 bottom-0 bg-neutral-950 border-r border-white/10 z-40 transition-all duration-300 ${
          colapsado ? 'w-16' : 'w-64'
        }`}
      >
        {SidebarContent}
        <button
          onClick={() => setColapsado(!colapsado)}
          className="absolute -right-3 top-1/2 -translate-y-1/2 bg-neutral-900 border border-white/10 rounded-full p-1.5 text-gray-400 hover:text-white hover:border-neon-red/50 transition-colors"
          title={colapsado ? 'Expandir menú' : 'Colapsar menú'}
        >
          {colapsado ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </aside>

      {/* Sidebar móvil */}
      {movilAbierto && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMovilAbierto(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-neutral-950 border-r border-white/10 flex flex-col">
            <button
              onClick={() => setMovilAbierto(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Contenido */}
      <div className={`transition-all duration-300 ${colapsado ? 'lg:pl-16' : 'lg:pl-64'}`}>
        {/* Barra superior móvil */}
        <div className="lg:hidden sticky top-0 z-30 bg-neutral-950 border-b border-white/10 h-14 flex items-center px-4 gap-3">
          <button onClick={() => setMovilAbierto(true)} className="text-gray-400 hover:text-white">
            <Menu size={22} />
          </button>
          <img src="/images/plago-logo.png" alt="Plago" className="w-6 h-6 object-contain" />
          <span className="font-black text-sm uppercase tracking-wider">Plago Admin</span>
        </div>

        <main className="min-h-screen">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
