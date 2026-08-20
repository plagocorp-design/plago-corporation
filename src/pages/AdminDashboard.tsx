import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard, FileText, CheckSquare, Clock,
  AlertCircle, Plus, Search, Filter, ArrowRight,
  Calendar, DollarSign, Users, Settings, MessageSquare, MessageCircle, Mail,
  TrendingUp, BarChart3, Target, Download, Trash2,
  GraduationCap, ChevronRight, Eye
} from 'lucide-react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { obtenerContratos, eliminarContrato as eliminarContratoDB } from '../lib/contratos';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import {
  Contrato, ESTADOS_CONTRATO, ESTADOS_TAREA
} from '../types/admin';
import { exportarContratosCSV } from '../lib/exportarCSV';

type TabAdmin = 'dashboard' | 'contratos' | 'academy' | 'contactos' | 'servicios' | 'config';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tabUrl = (searchParams.get('tab') || 'dashboard') as TabAdmin;
  const [tabActiva, setTabActiva] = useState<TabAdmin>(tabUrl);
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [inscripciones, setInscripciones] = useState<any[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todos');

  useEffect(() => {
    cargarContratos();
    cargarLeads();
    cargarInscripciones();
  }, []);

  const cargarContratos = async () => {
    try {
      const todos = await obtenerContratos();
      setContratos(todos);
    } catch (e) {
      console.error('Error cargando contratos:', e);
    }
  };

  const cargarLeads = async () => {
    try {
      const q = query(collection(db, 'contact_leads'), orderBy('creadoEn', 'desc'));
      const snapshot = await getDocs(q);
      setLeads(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch {}
  };

  const cargarInscripciones = async () => {
    try {
      const q = query(collection(db, 'academy_registrations'), orderBy('creadoEn', 'desc'));
      const snapshot = await getDocs(q);
      setInscripciones(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch {
      // Fallback a localStorage si Firestore falla
      try {
        const local = JSON.parse(localStorage.getItem('academy_registrations') || '[]');
        setInscripciones(local);
      } catch {}
    }
  };

  const eliminarContrato = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este contrato? Esta acción no se puede deshacer.')) return;
    try {
      await eliminarContratoDB(id);
      setContratos(prev => prev.filter(c => c.id !== id));
    } catch (e) {
      console.error('Error eliminando contrato:', e);
    }
  };

  // Métricas
  const totalContratos = contratos.length;
  const contratosActivos = contratos.filter(c => ['firmado', 'en_progreso'].includes(c.estado)).length;
  const contratosPendientes = contratos.filter(c => c.estado === 'pendiente_firma').length;
  const contratosCompletados = contratos.filter(c => c.estado === 'completado').length;
  const ingresosTotales = contratos.filter(c => c.estado !== 'cancelado').reduce((sum, c) => sum + c.servicio.precioTotal, 0);
  const ingresosCobrados = contratos.filter(c => c.estado === 'completado').reduce((sum, c) => sum + c.servicio.precioTotal, 0);
  const todasLasTareas = contratos.flatMap(c => c.tareas || []);
  const tareasPendientes = todasLasTareas.filter(t => ['pendiente', 'en_progreso'].includes(t.estado)).length;
  const tareasVencidas = todasLasTareas.filter(t => t.estado !== 'entregada' && new Date(t.fechaLimite) < new Date()).length;
  const leadsNoLeidos = leads.filter(l => !l.leido).length;

  // Pipeline
  const pipeline = Object.entries(ESTADOS_CONTRATO).map(([key, { label, color }]) => ({
    estado: key,
    label,
    color,
    count: contratos.filter(c => c.estado === key).length,
    valor: contratos.filter(c => c.estado === key).reduce((sum, c) => sum + c.servicio.precioTotal, 0),
  }));

  // Ingresos por servicio
  const ingresosPorServicio = contratos
    .filter(c => c.estado !== 'cancelado')
    .reduce((acc, c) => {
      const tipo = c.servicio.tipo;
      acc[tipo] = (acc[tipo] || 0) + c.servicio.precioTotal;
      return acc;
    }, {} as Record<string, number>);

  const serviciosOrdenados = Object.entries(ingresosPorServicio)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  // Contratos recientes
  const contratosRecientes = [...contratos]
    .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime())
    .slice(0, 5);

  const contratosFiltrados = contratos.filter(c => {
    const coincideBusqueda =
      c.cliente.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.numeroContrato.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.servicio.tipo.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === 'todos' || c.estado === filtroEstado;
    return coincideBusqueda && coincideEstado;
  });

  // Inscripciones por curso
  const inscripcionesPorCurso = inscripciones.reduce((acc, ins) => {
    const courseId = ins.courseId || 'sin-curso';
    const courseTitle = ins.courseTitle || courseId;
    if (!acc[courseId]) acc[courseId] = { title: courseTitle, count: 0, students: [] };
    acc[courseId].count++;
    acc[courseId].students.push(ins);
    return acc;
  }, {} as Record<string, { title: string; count: number; students: any[] }>);

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency', currency: 'COP', minimumFractionDigits: 0,
    }).format(precio);
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={`Panel de Administración | ${SITE.shortName}`}
        description="Gestión de contratos, tareas, contactos y servicios"
        path="/admin"
      />

      {/* Header */}
      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-black uppercase flex items-center gap-2">
                <LayoutDashboard className="text-neon-red" size={22} />
                Panel de Administración
              </h1>
              <p className="text-gray-500 text-xs mt-1">{SITE.name} — Gestión centralizada</p>
            </div>
            <Link to="/admin/contrato/nuevo"
              className="flex items-center gap-2 bg-neon-red px-4 py-2 rounded-lg text-sm font-bold hover:bg-neon-red/80 transition-colors">
              <Plus size={14} /> Nuevo Contrato
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">

        {/* ═══════════ TAB: DASHBOARD ═══════════ */}
        {tabActiva === 'dashboard' && (
          <>
            {/* KPIs principales */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                  <DollarSign size={14} /> Ingresos
                </div>
                <div className="text-xl font-black text-green-400">{formatearPrecio(ingresosTotales)}</div>
                <div className="text-[10px] text-gray-500 mt-1">Cobrados: {formatearPrecio(ingresosCobrados)}</div>
              </div>
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                  <FileText size={14} /> Contratos
                </div>
                <div className="text-xl font-black">{totalContratos}</div>
                <div className="text-[10px] text-gray-500 mt-1">{contratosActivos} activos · {contratosCompletados} completados</div>
              </div>
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                  <GraduationCap size={14} /> Estudiantes
                </div>
                <div className="text-xl font-black text-blue-400">{inscripciones.length}</div>
                <div className="text-[10px] text-gray-500 mt-1">{Object.keys(inscripcionesPorCurso).length} cursos</div>
              </div>
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                  <MessageSquare size={14} /> Leads
                </div>
                <div className="text-xl font-black text-amber-400">{leads.length}</div>
                <div className="text-[10px] text-gray-500 mt-1">{leadsNoLeidos} sin leer</div>
              </div>
            </div>

            {/* Pipeline + Top Servicios */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-5">
                <h3 className="font-bold mb-3 flex items-center gap-2 text-sm">
                  <BarChart3 size={16} className="text-neon-red" />
                  Pipeline de Contratos
                </h3>
                <div className="space-y-2">
                  {pipeline.filter(p => p.count > 0).map(({ estado, label, color, count, valor }) => (
                    <div key={estado} className="flex items-center gap-3">
                      <div className="w-20">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${color}`}>{label}</span>
                      </div>
                      <div className="flex-1">
                        <div className="h-2 bg-black/50 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${color}`}
                            style={{ width: `${totalContratos > 0 ? (count / totalContratos) * 100 : 0}%` }} />
                        </div>
                      </div>
                      <span className="text-xs font-bold w-8 text-right">{count}</span>
                      <span className="text-[10px] text-gray-400 w-24 text-right">{formatearPrecio(valor)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-5">
                <h3 className="font-bold mb-3 flex items-center gap-2 text-sm">
                  <Target size={16} className="text-neon-red" />
                  Ingresos por Servicio
                </h3>
                <div className="space-y-2">
                  {serviciosOrdenados.length === 0 ? (
                    <p className="text-gray-500 text-xs text-center py-4">Sin datos</p>
                  ) : serviciosOrdenados.map(([servicio, valor], idx) => {
                    const maxValor = serviciosOrdenados[0][1];
                    const porcentaje = maxValor > 0 ? (valor / maxValor) * 100 : 0;
                    return (
                      <div key={servicio} className="flex items-center gap-3">
                        <span className="text-xs text-gray-500 w-4">{idx + 1}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-medium">{servicio}</span>
                            <span className="text-[10px] text-gray-400">{formatearPrecio(valor)}</span>
                          </div>
                          <div className="h-1.5 bg-black/50 rounded-full overflow-hidden">
                            <div className="h-full bg-neon-red/70 rounded-full" style={{ width: `${porcentaje}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Accesos rápidos */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Link to="/admin/contrato/nuevo" className="bg-neon-red/10 border border-neon-red/30 rounded-xl p-4 hover:border-neon-red/50 transition-colors">
                <Plus size={18} className="text-neon-red mb-2" />
                <h3 className="font-bold text-sm">Nuevo Contrato</h3>
                <p className="text-[10px] text-gray-500">Crear contrato</p>
              </Link>
              <Link to="/admin/contactos" className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 hover:border-neon-red/50 transition-colors">
                <MessageSquare size={18} className="text-neon-red mb-2" />
                <h3 className="font-bold text-sm">Contactos</h3>
                <p className="text-[10px] text-gray-500">{leads.length} leads</p>
              </Link>
              <Link to="/admin/crm" className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 hover:border-green-500/30 transition-colors">
                <MessageCircle size={18} className="text-green-500 mb-2" />
                <h3 className="font-bold text-sm">CRM WhatsApp</h3>
                <p className="text-[10px] text-gray-500">Gestión de contactos</p>
              </Link>
              <a href="/whatsapp" target="_blank" className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 hover:border-green-500/30 transition-colors">
                <MessageCircle size={18} className="text-[#25D366] mb-2" />
                <h3 className="font-bold text-sm">WhatsApp Inbox</h3>
                <p className="text-[10px] text-gray-500">Bandeja de mensajes</p>
              </a>
              <Link to="/admin/emails" className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 hover:border-blue-500/30 transition-colors">
                <Mail size={18} className="text-blue-500 mb-2" />
                <h3 className="font-bold text-sm">Enviar Correos</h3>
                <p className="text-[10px] text-gray-500">Email marketing</p>
              </Link>
              <button onClick={() => setTabActiva('academy')} className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 hover:border-neon-red/50 transition-colors text-left">
                <GraduationCap size={18} className="text-blue-400 mb-2" />
                <h3 className="font-bold text-sm">Academy</h3>
                <p className="text-[10px] text-gray-500">{inscripciones.length} inscritos</p>
              </button>
              <a href="/portal" target="_blank" className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 hover:border-neon-red/50 transition-colors">
                <Users size={18} className="text-gray-400 mb-2" />
                <h3 className="font-bold text-sm">Portal Cliente</h3>
                <p className="text-[10px] text-gray-500">Vista del cliente</p>
              </a>
            </div>
          </>
        )}

        {/* ═══════════ TAB: CONTRATOS ═══════════ */}
        {tabActiva === 'contratos' && (
          <>
            {/* Filtros */}
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 mb-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input type="text" placeholder="Buscar por cliente, contrato o servicio..."
                    value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
                </div>
                <div className="flex items-center gap-2">
                  <Filter size={14} className="text-gray-500" />
                  <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}
                    className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-neon-red/50">
                    <option value="todos">Todos los estados</option>
                    {Object.entries(ESTADOS_CONTRATO).map(([key, { label }]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                  <button onClick={() => exportarContratosCSV(contratosFiltrados)}
                    className="flex items-center gap-1 px-3 py-2 border border-white/10 rounded-lg text-sm hover:border-neon-red/50 transition-colors">
                    <Download size={14} /> CSV
                  </button>
                </div>
              </div>
            </div>

            {/* Lista de contratos */}
            <div className="space-y-3">
              {contratosFiltrados.length === 0 ? (
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-12 text-center">
                  <FileText size={40} className="mx-auto text-gray-600 mb-3" />
                  <h3 className="font-bold mb-2">No hay contratos</h3>
                  <p className="text-gray-400 text-sm mb-4">Crea tu primer contrato para comenzar</p>
                  <Link to="/admin/contrato/nuevo" className="inline-flex items-center gap-2 bg-neon-red text-white px-4 py-2 rounded-lg font-bold text-sm">
                    <Plus size={16} /> Crear Contrato
                  </Link>
                </div>
              ) : (
                contratosFiltrados.map((contrato) => {
                  const estadoInfo = ESTADOS_CONTRATO[contrato.estado];
                  const tareasContrato = contrato.tareas || [];
                  const tareasCompletadas = tareasContrato.filter(t => t.estado === 'entregada').length;
                  const totalTareas = tareasContrato.length;
                  const progreso = totalTareas > 0 ? (tareasCompletadas / totalTareas) * 100 : 0;

                  return (
                    <div key={contrato.id}
                      className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 hover:border-neon-red/50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/admin/contrato/${contrato.id}`)}>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${estadoInfo.color}`}>
                              {estadoInfo.label}
                            </span>
                            <span className="text-gray-500 text-[10px] font-mono">{contrato.numeroContrato}</span>
                          </div>
                          <h3 className="font-bold text-sm truncate">{contrato.cliente.nombre || 'Sin nombre'}</h3>
                          <p className="text-gray-400 text-xs truncate">
                            {contrato.servicio.tipo}{contrato.servicio.plan ? ` — ${contrato.servicio.plan}` : ''}
                            {' · '}{formatearPrecio(contrato.servicio.precioTotal)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-center">
                            <div className="text-xs font-bold">{Math.round(progreso)}%</div>
                            <div className="w-16 h-1 bg-black/50 rounded-full overflow-hidden mt-1">
                              <div className="h-full bg-neon-red rounded-full" style={{ width: `${progreso}%` }} />
                            </div>
                          </div>
                          <div className="text-[10px] text-gray-500">
                            <Calendar size={10} className="inline mr-1" />{contrato.fechaInicio || '—'}
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); eliminarContrato(contrato.id); }}
                            className="text-gray-600 hover:text-red-500 p-1" title="Eliminar">
                            <Trash2 size={14} />
                          </button>
                          <ChevronRight size={14} className="text-gray-600" />
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* ═══════════ TAB: ACADEMY ═══════════ */}
        {tabActiva === 'academy' && (
          <AcademyTab inscripciones={inscripciones} inscripcionesPorCurso={inscripcionesPorCurso} />
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   TAB ACADEMY — Gestión de cursos y estudiantes
   ═══════════════════════════════════════════ */
const AcademyTab: React.FC<{
  inscripciones: any[];
  inscripcionesPorCurso: Record<string, { title: string; count: number; students: any[] }>;
}> = ({ inscripciones, inscripcionesPorCurso }) => {
  const [cursoSeleccionado, setCursoSeleccionado] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [exportando, setExportando] = useState(false);

  const cursos = Object.entries(inscripcionesPorCurso);
  const totalEstudiantes = inscripciones.length;

  const estudiantesFiltrados = inscripciones.filter(ins => {
    const texto = `${ins.nombre || ''} ${ins.email || ''} ${ins.telefono || ''}`.toLowerCase();
    return texto.includes(busqueda.toLowerCase());
  });

  const estudiantesCurso = cursoSeleccionado
    ? inscripcionesPorCurso[cursoSeleccionado]?.students || []
    : estudiantesFiltrados;

  const exportarCSV = () => {
    setExportando(true);
    const headers = ['Nombre', 'Email', 'Teléfono', 'Curso', 'Documento'];
    const rows = estudiantesCurso.map(ins => [
      ins.nombre || '',
      ins.email || '',
      ins.telefono || '',
      ins.courseTitle || ins.courseId || '',
      ins.documento || '',
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `academy-${cursoSeleccionado || 'todos'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExportando(false);
  };

  return (
    <>
      {/* KPIs de Academy */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
            <GraduationCap size={14} /> Total Estudiantes
          </div>
          <div className="text-2xl font-black text-blue-400">{totalEstudiantes}</div>
        </div>
        <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
            <FileText size={14} /> Cursos Activos
          </div>
          <div className="text-2xl font-black">{cursos.length}</div>
        </div>
        <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
            <TrendingUp size={14} /> Promedio por Curso
          </div>
          <div className="text-2xl font-black text-green-400">
            {cursos.length > 0 ? Math.round(totalEstudiantes / cursos.length) : 0}
          </div>
        </div>
      </div>

      {/* Lista de cursos */}
      <div className="mb-6">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <GraduationCap size={16} className="text-blue-400" />
          Cursos ({cursos.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <button
            onClick={() => setCursoSeleccionado(null)}
            className={`border rounded-xl p-4 text-left transition-all ${
              !cursoSeleccionado
                ? 'bg-neon-red/10 border-neon-red/30'
                : 'bg-neutral-900/50 border-white/10 hover:border-white/30'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-sm">Todos los cursos</span>
              <span className="text-lg font-black text-neon-red">{totalEstudiantes}</span>
            </div>
            <p className="text-[10px] text-gray-500">{cursos.length} cursos con inscritos</p>
          </button>
          {cursos.map(([courseId, data]) => (
            <button
              key={courseId}
              onClick={() => setCursoSeleccionado(courseId)}
              className={`border rounded-xl p-4 text-left transition-all ${
                cursoSeleccionado === courseId
                  ? 'bg-neon-red/10 border-neon-red/30'
                  : 'bg-neutral-900/50 border-white/10 hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm truncate">{data.title}</span>
                <span className="text-lg font-black text-blue-400">{data.count}</span>
              </div>
              <p className="text-[10px] text-gray-500">{data.count} estudiante(s) insrito(s)</p>
            </button>
          ))}
        </div>
      </div>

      {/* Tabla de estudiantes */}
      <div className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-sm">
              Estudiantes{cursoSeleccionado ? ` — ${inscripcionesPorCurso[cursoSeleccionado]?.title}` : ''}
            </h3>
            <span className="text-xs text-gray-500">({estudiantesCurso.length})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" placeholder="Buscar..."
                value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:border-neon-red/50 w-48" />
            </div>
            <button onClick={exportarCSV} disabled={exportando}
              className="flex items-center gap-1 px-3 py-1.5 border border-white/10 rounded-lg text-xs hover:border-neon-red/50 transition-colors">
              <Download size={12} /> CSV
            </button>
          </div>
        </div>

        {estudiantesCurso.length === 0 ? (
          <div className="p-12 text-center">
            <GraduationCap size={40} className="mx-auto text-gray-600 mb-3" />
            <h3 className="font-bold mb-2">Sin inscritos</h3>
            <p className="text-gray-400 text-sm">
              {busqueda ? 'No se encontraron resultados' : 'Aún no hay estudiantes inscritos en este curso'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-gray-500 border-b border-white/10">
                  <th className="px-4 py-3 font-medium">Nombre</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Teléfono</th>
                  <th className="px-4 py-3 font-medium">Curso</th>
                  <th className="px-4 py-3 font-medium">Documento</th>
                  <th className="px-4 py-3 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {estudiantesCurso.map((ins) => (
                  <tr key={ins.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-medium text-white">{ins.nombre || '—'}</td>
                    <td className="px-4 py-3 text-gray-400">{ins.email || '—'}</td>
                    <td className="px-4 py-3 text-gray-400">{ins.telefono || '—'}</td>
                    <td className="px-4 py-3">
                      <span className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded text-[10px] font-bold">
                        {ins.courseTitle || ins.courseId || '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 font-mono">{ins.documento || '—'}</td>
                    <td className="px-4 py-3">
                      {ins.email && (
                        <a href={`mailto:${ins.email}`}
                          className="text-neon-red hover:underline text-[10px] font-bold">
                          Enviar email
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminDashboard;
