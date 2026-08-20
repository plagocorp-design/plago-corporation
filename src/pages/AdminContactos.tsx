import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, Mail, Phone, MessageSquare, Search, Download, Upload,
  Plus, Trash2, X, CheckCircle, Briefcase, Globe, Tag, FileText,
  TrendingUp, Star, Filter
} from 'lucide-react';
import {
  collection, getDocs, updateDoc, doc, addDoc, deleteDoc,
  query, orderBy, serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import {
  clasificarContacto, VERTICALES, TIPOS_CONTACTO,
  getScoreColor, getScoreBg, PrioridadColors, DataQualityColors,
  type ContactClassification, type Vertical, type ServicioPotencial,
} from '../lib/contactClassifier';

export interface CRMContact {
  id: string;
  nombre: string;
  email?: string;
  telefono?: string;
  whatsapp?: string;
  empresa?: string;
  tipo?: string;
  servicio?: string;
  mensaje?: string;
  otrosTelefonos?: string;
  sitioWeb?: string;
  fuente?: string;
  estado?: string;
  notas?: string;
  leido?: boolean;
  respondido?: boolean;
  fecha?: string;
  vecesContactado?: number;
  ultimaCampania?: string;
  ultimoEnvioAt?: any;
  creadoEn?: any;
  esLead?: boolean;
  // Clasificación automática
  tipo_contacto?: string;
  vertical?: string;
  servicio_potencial?: string;
  data_quality?: string;
  lead_score?: number;
  prioridad?: string;
  tags?: string[];
  motivo_score?: string;
}

import { SERVICIOS_DISPONIBLES } from '../data/servicios-disponibles';
export { SERVICIOS_DISPONIBLES };

const ESTADOS = ['nuevo', 'contactado', 'interesado', 'convertido', 'descartado'];

const COLOR_ESTADO: Record<string, string> = {
  nuevo: 'bg-white/10 text-gray-400',
  contactado: 'bg-blue-500/20 text-blue-400',
  interesado: 'bg-yellow-500/20 text-yellow-400',
  convertido: 'bg-green-500/20 text-green-400',
  descartado: 'bg-red-500/20 text-red-400',
};

const AdminContactos: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const [contactos, setContactos] = useState<CRMContact[]>([]);
  const [leads, setLeads] = useState<CRMContact[]>([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [filtroServicio, setFiltroServicio] = useState('todos');
  const [filtroVertical, setFiltroVertical] = useState('todos');
  const [filtroPrioridad, setFiltroPrioridad] = useState('todos');
  const [filtroScore, setFiltroScore] = useState('todos');
  const [soloLeads, setSoloLeads] = useState(false);
  const [seleccionado, setSeleccionado] = useState<CRMContact | null>(null);
  const [subiendo, setSubiendo] = useState(false);
  const [resultadoImport, setResultadoImport] = useState<{ exitosos: number; duplicados: number; errores: number } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [nuevoContacto, setNuevoContacto] = useState({
    nombre: '', empresa: '', email: '', telefono: '', whatsapp: '',
    tipo: 'Empresa', servicio: '', sitioWeb: '', mensaje: ''
  });

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [crmSnap, leadsSnap] = await Promise.all([
        getDocs(query(collection(db, 'crm_contacts'), orderBy('creadoEn', 'desc'))),
        getDocs(query(collection(db, 'contact_leads'), orderBy('creadoEn', 'desc'))),
      ]);
      setContactos(crmSnap.docs.map(d => ({ id: d.id, ...d.data() } as CRMContact)));
      setLeads(leadsSnap.docs.map(d => ({
        id: d.id,
        nombre: d.data().nombre || 'Sin nombre',
        email: d.data().email || '',
        telefono: d.data().telefono || '',
        mensaje: d.data().mensaje || '',
        servicio: d.data().mision || '',
        fuente: 'Formulario web',
        estado: d.data().respondido ? 'contactado' : 'nuevo',
        leido: d.data().leido,
        respondido: d.data().respondido,
        creadoEn: d.data().creadoEn,
        esLead: true,
      } as CRMContact)));
    } catch (err) {
      console.error('Error cargando datos:', err);
    } finally {
      setLoading(false);
    }
  };

  /* ─── PARSER CSV FLEXIBLE ─── */
  const normalizar = (s: string) => s.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .trim();

  const parseCSV = (text: string): CRMContact[] => {
    const lines = text.replace(/\r/g, '').split('\n');
    let headerIndex = -1;
    for (let i = 0; i < Math.min(15, lines.length); i++) {
      const lower = normalizar(lines[i]);
      if (lower.includes('nombre') && (lower.includes('email') || lower.includes('whatsapp') || lower.includes('telefono'))) {
        headerIndex = i;
        break;
      }
      if (lower.startsWith('#') && lower.includes('nombre')) { headerIndex = i; break; }
    }
    if (headerIndex === -1) return [];

    const headers = lines[headerIndex].split(',').map(h => normalizar(h.replace(/^"|"$/g, '')));

    const colIndex = (name: string) => headers.findIndex(h => h.includes(name));
    const cNombre = colIndex('nombre');
    const cEmail = colIndex('email');
    const cWhatsapp = colIndex('whatsapp');
    const cTelefono = colIndex('telefono principal') >= 0 ? colIndex('telefono principal') : colIndex('telefono');
    const cTipo = colIndex('tipo');
    const cOtros = colIndex('otros');
    const cWeb = colIndex('sitio web');
    const cFuente = colIndex('fuente');
    const cEmpresa = colIndex('empresa');
    const cServicio = colIndex('servicio');
    const cMensaje = colIndex('mensaje');
    const cFecha = colIndex('fecha');
    const cLeido = colIndex('leido');
    const cRespondido = colIndex('respondido');

    const contacts: CRMContact[] = [];

    for (let i = headerIndex + 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const values: string[] = [];
      let current = '';
      let inQuotes = false;
      for (let j = 0; j < line.length; j++) {
        const char = line[j];
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          values.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      values.push(current.trim());

      const get = (idx: number) => (idx >= 0 && idx < values.length ? values[idx].replace(/^"|"$/g, '').trim() : '');

      const nombre = get(cNombre);
      if (!nombre) continue;

      const whatsapp = get(cWhatsapp);
      const telefono = get(cTelefono) || whatsapp;
      const leido = normalizar(get(cLeido));
      const respondido = normalizar(get(cRespondido));

      contacts.push({
        id: '',
        nombre,
        email: get(cEmail),
        telefono,
        whatsapp,
        tipo: get(cTipo),
        otrosTelefonos: get(cOtros),
        sitioWeb: get(cWeb),
        fuente: get(cFuente) || 'CSV',
        empresa: get(cEmpresa),
        servicio: get(cServicio),
        mensaje: get(cMensaje),
        fecha: get(cFecha),
        leido: leido ? ['si', 's', 'true', '1', 'x', 'yes'].includes(leido) : undefined,
        respondido: respondido ? ['si', 's', 'true', '1', 'x', 'yes'].includes(respondido) : undefined,
        estado: 'nuevo',
        notas: '',
      });
    }
    return contacts;
  };

  const handleCSVUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSubiendo(true);
    setResultadoImport(null);

    try {
      const text = await file.text();
      const parsed = parseCSV(text);

      if (parsed.length === 0) {
        setResultadoImport({ exitosos: 0, duplicados: 0, errores: 1 });
        setSubiendo(false);
        return;
      }

      const existentes = new Set<string>();
      [...contactos, ...leads].forEach(c => {
        const key = `${(c.nombre || '').toLowerCase().trim()}|${(c.email || '').toLowerCase().trim()}`;
        if (key !== '|') existentes.add(key);
      });

      let exitosos = 0;
      let duplicados = 0;
      let errores = 0;

      for (const contact of parsed) {
        const key = `${contact.nombre.toLowerCase().trim()}|${(contact.email || '').toLowerCase().trim()}`;
        if (existentes.has(key)) {
          duplicados++;
          continue;
        }
        try {
          const clasificacion = clasificarContacto({
            nombre: contact.nombre,
            email: contact.email,
            telefono: contact.telefono,
            whatsapp: contact.whatsapp,
            empresa: contact.empresa,
            servicio: contact.servicio,
            mensaje: contact.mensaje,
            tipo: contact.tipo,
          });
          await addDoc(collection(db, 'crm_contacts'), {
            nombre: contact.nombre,
            email: contact.email || '',
            telefono: contact.telefono || '',
            whatsapp: contact.whatsapp || '',
            empresa: contact.empresa || '',
            tipo: contact.tipo || 'Empresa',
            servicio: contact.servicio || '',
            mensaje: contact.mensaje || '',
            otrosTelefonos: contact.otrosTelefonos || '',
            sitioWeb: contact.sitioWeb || '',
            fuente: contact.fuente || 'CSV',
            estado: 'nuevo',
            notas: '',
            leido: contact.leido ?? false,
            respondido: contact.respondido ?? false,
            vecesContactado: 0,
            creadoEn: serverTimestamp(),
            // Clasificación automática
            tipo_contacto: clasificacion.tipo_contacto,
            vertical: clasificacion.vertical,
            servicio_potencial: clasificacion.servicio_potencial,
            data_quality: clasificacion.data_quality,
            lead_score: clasificacion.lead_score,
            prioridad: clasificacion.prioridad,
            tags: clasificacion.tags,
            motivo_score: clasificacion.motivo_score,
          });
          exitosos++;
          existentes.add(key);
        } catch (err) {
          console.error('Error guardando contacto:', err);
          errores++;
        }
      }

      setResultadoImport({ exitosos, duplicados, errores });
      await cargarDatos();
    } catch (err) {
      console.error('Error procesando CSV:', err);
      setResultadoImport({ exitosos: 0, duplicados: 0, errores: 1 });
    } finally {
      setSubiendo(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleJSONUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSubiendo(true);
    setResultadoImport(null);

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const items = data.items || data;

      if (!Array.isArray(items) || items.length === 0) {
        setResultadoImport({ exitosos: 0, duplicados: 0, errores: 1 });
        setSubiendo(false);
        return;
      }

      const existentes = new Set<string>();
      [...contactos, ...leads].forEach(c => {
        const key = (c.email || '').toLowerCase().trim();
        if (key) existentes.add(key);
      });

      let exitosos = 0;
      let duplicados = 0;
      let errores = 0;

      for (const item of items) {
        const email = (item.email || '').toLowerCase().trim();
        if (!email) { errores++; continue; }
        if (existentes.has(email)) { duplicados++; continue; }

        try {
          const clasificacion = clasificarContacto({
            nombre: item.name || '',
            email,
            telefono: item.phone || '',
            whatsapp: item.whatsapp || '',
            empresa: item.name || '',
            servicio: '',
            mensaje: item.description || '',
          });
          await addDoc(collection(db, 'crm_contacts'), {
            nombre: (item.name || '').trim(),
            email,
            telefono: (item.phone || '').trim(),
            whatsapp: (item.whatsapp || '').trim(),
            empresa: (item.name || '').trim(),
            servicio: '',
            mensaje: (item.description || '').trim(),
            fuente: 'scraping_json',
            estado: 'nuevo',
            notas: '',
            esLead: false,
            leido: false,
            respondido: false,
            vecesContactado: 0,
            creadoEn: serverTimestamp(),
            tipo_contacto: clasificacion.tipo_contacto,
            vertical: clasificacion.vertical,
            servicio_potencial: clasificacion.servicio_potencial,
            data_quality: clasificacion.data_quality,
            lead_score: clasificacion.lead_score,
            prioridad: clasificacion.prioridad,
            tags: clasificacion.tags,
            motivo_score: clasificacion.motivo_score,
          });
          exitosos++;
          existentes.add(email);
        } catch (err) {
          console.error('Error guardando contacto:', err);
          errores++;
        }
      }

      setResultadoImport({ exitosos, duplicados, errores });
      await cargarDatos();
    } catch (err) {
      console.error('Error procesando JSON:', err);
      setResultadoImport({ exitosos: 0, duplicados: 0, errores: 1 });
    } finally {
      setSubiendo(false);
      if (jsonInputRef.current) jsonInputRef.current.value = '';
    }
  };

  /* ─── CREAR CONTACTO MANUAL ─── */
  const handleAddContact = async () => {
    if (!nuevoContacto.nombre.trim()) return;
    try {
      const clasificacion = clasificarContacto({
        nombre: nuevoContacto.nombre,
        email: nuevoContacto.email,
        telefono: nuevoContacto.telefono,
        whatsapp: nuevoContacto.whatsapp,
        empresa: nuevoContacto.empresa,
        servicio: nuevoContacto.servicio,
        mensaje: nuevoContacto.mensaje,
      });
      await addDoc(collection(db, 'crm_contacts'), {
        nombre: nuevoContacto.nombre.trim(),
        empresa: nuevoContacto.empresa.trim(),
        email: nuevoContacto.email.trim(),
        telefono: nuevoContacto.telefono.trim(),
        whatsapp: nuevoContacto.whatsapp.trim() || nuevoContacto.telefono.trim(),
        tipo: nuevoContacto.tipo,
        servicio: nuevoContacto.servicio,
        sitioWeb: nuevoContacto.sitioWeb.trim(),
        mensaje: nuevoContacto.mensaje.trim(),
        fuente: 'Manual',
        estado: 'nuevo',
        notas: '',
        leido: false,
        respondido: false,
        vecesContactado: 0,
        creadoEn: serverTimestamp(),
        // Clasificación automática
        tipo_contacto: clasificacion.tipo_contacto,
        vertical: clasificacion.vertical,
        servicio_potencial: clasificacion.servicio_potencial,
        data_quality: clasificacion.data_quality,
        lead_score: clasificacion.lead_score,
        prioridad: clasificacion.prioridad,
        tags: clasificacion.tags,
        motivo_score: clasificacion.motivo_score,
      });
      setNuevoContacto({ nombre: '', empresa: '', email: '', telefono: '', whatsapp: '', tipo: 'Empresa', servicio: '', sitioWeb: '', mensaje: '' });
      setShowForm(false);
      await cargarDatos();
    } catch (err) {
      console.error('Error agregando contacto:', err);
      alert('Error al crear el contacto');
    }
  };

  /* ─── ACCIONES ─── */
  const actualizarCampo = async (contacto: CRMContact, campo: string, valor: any) => {
    const coleccion = contacto.esLead ? 'contact_leads' : 'crm_contacts';
    try {
      await updateDoc(doc(db, coleccion, contacto.id), { [campo]: valor });
      setSeleccionado(prev => prev ? { ...prev, [campo]: valor } : null);
      setContactos(prev => prev.map(c => c.id === contacto.id ? { ...c, [campo]: valor } : c));
      setLeads(prev => prev.map(c => c.id === contacto.id ? { ...c, [campo]: valor } : c));
    } catch (err) {
      console.error('Error actualizando:', err);
    }
  };

  const eliminarContacto = async (contacto: CRMContact) => {
    if (!confirm('¿Eliminar este contacto?')) return;
    try {
      await deleteDoc(doc(db, contacto.esLead ? 'contact_leads' : 'crm_contacts', contacto.id));
      setContactos(prev => prev.filter(c => c.id !== contacto.id));
      setLeads(prev => prev.filter(c => c.id !== contacto.id));
      if (seleccionado?.id === contacto.id) setSeleccionado(null);
    } catch (err) {
      console.error('Error eliminando:', err);
    }
  };

  /* ─── FILTROS ─── */
  const todos = soloLeads ? leads : contactos;

  const filtrados = todos.filter(c => {
    const q = busqueda.toLowerCase();
    const coincide = !q || [
      c.nombre, c.email, c.empresa, c.telefono, c.whatsapp, c.servicio, c.mensaje
    ].some(v => v?.toLowerCase().includes(q));
    const estadoOk = filtroEstado === 'todos' || (c.estado || 'nuevo') === filtroEstado;
    const servicioOk = filtroServicio === 'todos' || (c.servicio || '') === filtroServicio;
    const verticalOk = filtroVertical === 'todos' || (c.vertical || '') === filtroVertical;
    const prioridadOk = filtroPrioridad === 'todos' || (c.prioridad || '') === filtroPrioridad;
    const scoreOk = filtroScore === 'todos'
      || (filtroScore === 'alta' && (c.lead_score || 0) >= 65)
      || (filtroScore === 'media' && (c.lead_score || 0) >= 40 && (c.lead_score || 0) < 65)
      || (filtroScore === 'baja' && (c.lead_score || 0) < 40);
    return coincide && estadoOk && servicioOk && verticalOk && prioridadOk && scoreOk;
  });

  const contar = (estado: string) => todos.filter(c => (c.estado || 'nuevo') === estado).length;
  const porServicio = (servicio: string) => todos.filter(c => (c.servicio || '') === servicio).length;

  const exportarCSV = () => {
    const headers = ['Nombre', 'Empresa', 'Email', 'Teléfono', 'WhatsApp', 'Tipo', 'Servicio', 'Vertical', 'Servicio Potencial', 'Lead Score', 'Prioridad', 'Data Quality', 'Mensaje', 'Estado', 'Leído', 'Respondido', 'Fuente', 'Sitio Web'];
    const rows = filtrados.map(c => [
      c.nombre || '', c.empresa || '', c.email || '', c.telefono || '', c.whatsapp || '',
      c.tipo || '', c.servicio || '', c.vertical || '', c.servicio_potencial || '',
      c.lead_score ?? '', c.prioridad || '', c.data_quality || '',
      c.mensaje || '', c.estado || 'nuevo',
      c.leido ? 'Sí' : 'No', c.respondido ? 'Sí' : 'No', c.fuente || '', c.sitioWeb || ''
    ]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'contactos-plago.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatearFecha = (fecha: any) => {
    if (!fecha) return '—';
    if (fecha?.toDate) return fecha.toDate().toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
    return String(fecha);
  };

  const waNumero = (c: CRMContact) => {
    const raw = (c.whatsapp || c.telefono || '').replace(/\D/g, '');
    if (!raw) return null;
    return raw.length === 10 ? `57${raw}` : raw;
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo title={`CRM Contactos | ${SITE.shortName}`} description="Gestión de contactos CRM" path="/admin/contactos" />

      {/* Header */}
      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-black uppercase flex items-center gap-2">
                <Users className="text-neon-red" /> CRM Contactos
              </h1>
              <p className="text-gray-500 text-sm">{contactos.length} contactos CRM · {leads.length} leads web · {contar('nuevo')} nuevos</p>
            </div>
            <div className="flex gap-2">
              <input ref={fileInputRef} type="file" accept=".csv" onChange={handleCSVUpload} className="hidden" />
              <input ref={jsonInputRef} type="file" accept=".json" onChange={handleJSONUpload} className="hidden" />
              <button onClick={() => fileInputRef.current?.click()} disabled={subiendo}
                className="flex items-center gap-2 px-4 py-2 bg-neon-red rounded-lg text-sm font-bold hover:bg-neon-red/80 disabled:opacity-50">
                <Upload size={14} /> {subiendo ? 'Subiendo...' : 'Subir CSV'}
              </button>
              <button onClick={() => jsonInputRef.current?.click()} disabled={subiendo}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg text-sm font-bold hover:bg-blue-500 disabled:opacity-50">
                <Upload size={14} /> {subiendo ? 'Importando...' : 'Importar JSON'}
              </button>
              <button onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50">
                <Plus size={14} /> Nuevo Contacto
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Resultado importación */}
        {resultadoImport && (
          <div className={`mb-6 p-4 rounded-xl border ${resultadoImport.errores > 0 && resultadoImport.exitosos === 0 ? 'bg-red-500/10 border-red-500/30' : 'bg-green-500/10 border-green-500/30'}`}>
            <p className="text-sm">
              {resultadoImport.exitosos > 0 && <span className="text-green-400">✓ {resultadoImport.exitosos} importados</span>}
              {resultadoImport.duplicados > 0 && <span className="text-yellow-400 ml-4">⊘ {resultadoImport.duplicados} duplicados (omitidos)</span>}
              {resultadoImport.errores > 0 && <span className="text-red-400 ml-4">✗ {resultadoImport.errores} errores</span>}
              {resultadoImport.exitosos === 0 && resultadoImport.errores === 1 && <span className="text-red-400">No se encontró formato válido. Revisa que el CSV tenga columnas: Nombre, Email/WhatsApp</span>}
            </p>
          </div>
        )}

        {/* Formulario nuevo contacto */}
        {showForm && (
          <div className="mb-6 bg-neutral-900/50 border border-neon-red/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Nuevo Contacto CRM</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white"><X size={18} /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input placeholder="Nombre *" value={nuevoContacto.nombre}
                onChange={e => setNuevoContacto(p => ({ ...p, nombre: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm" />
              <input placeholder="Empresa / Negocio" value={nuevoContacto.empresa}
                onChange={e => setNuevoContacto(p => ({ ...p, empresa: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm" />
              <input placeholder="Email" type="email" value={nuevoContacto.email}
                onChange={e => setNuevoContacto(p => ({ ...p, email: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm" />
              <input placeholder="Teléfono" value={nuevoContacto.telefono}
                onChange={e => setNuevoContacto(p => ({ ...p, telefono: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm" />
              <input placeholder="WhatsApp" value={nuevoContacto.whatsapp}
                onChange={e => setNuevoContacto(p => ({ ...p, whatsapp: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm" />
              <select value={nuevoContacto.tipo}
                onChange={e => setNuevoContacto(p => ({ ...p, tipo: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm">
                <option>Empresa</option>
                <option>Persona</option>
                <option>Conjunto residencial</option>
                <option>Salón / Barbería</option>
                <option>Restaurante</option>
              </select>
              <select value={nuevoContacto.servicio}
                onChange={e => setNuevoContacto(p => ({ ...p, servicio: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm">
                <option value="">Programa que le interesa...</option>
                {SERVICIOS_DISPONIBLES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <input placeholder="Sitio web" value={nuevoContacto.sitioWeb}
                onChange={e => setNuevoContacto(p => ({ ...p, sitioWeb: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm" />
              <input placeholder="Mensaje / Nota inicial" value={nuevoContacto.mensaje}
                onChange={e => setNuevoContacto(p => ({ ...p, mensaje: e.target.value }))}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm md:col-span-3" />
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={handleAddContact} disabled={!nuevoContacto.nombre.trim()}
                className="px-6 py-2 bg-neon-red rounded-lg text-sm font-bold hover:bg-neon-red/80 disabled:opacity-50">
                Guardar Contacto
              </button>
              <button onClick={() => setShowForm(false)} className="px-6 py-2 border border-white/20 rounded-lg text-sm">
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* KPIs rápidos */}
        <div className="grid grid-cols-2 md:grid-cols-7 gap-3 mb-6">
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-black text-neon-red">{todos.length}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Total</div>
          </div>
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-black text-gray-300">{contar('nuevo')}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Nuevos</div>
          </div>
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-black text-blue-400">{contar('contactado')}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Contactados</div>
          </div>
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-black text-yellow-400">{contar('interesado')}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Interesados</div>
          </div>
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-black text-green-400">{contar('convertido')}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Convertidos</div>
          </div>
          <div className="bg-neutral-900/50 border border-red-500/30 rounded-xl p-3 text-center">
            <div className="text-2xl font-black text-red-400">{todos.filter(c => c.prioridad === 'Alta').length}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Alta Prioridad</div>
          </div>
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
            <div className="text-2xl font-black text-green-400">{todos.filter(c => (c.lead_score || 0) >= 65).length}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Score 65+</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap gap-3 mb-4">
              <div className="flex-1 relative min-w-[200px]">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" placeholder="Buscar por nombre, empresa, email, teléfono..." value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
              </div>
              <select value={filtroPrioridad} onChange={(e) => setFiltroPrioridad(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="todos">Prioridad: todas</option>
                <option value="Alta">Alta ({todos.filter(c => c.prioridad === 'Alta').length})</option>
                <option value="Media">Media ({todos.filter(c => c.prioridad === 'Media').length})</option>
                <option value="Baja">Baja ({todos.filter(c => c.prioridad === 'Baja').length})</option>
              </select>
              <select value={filtroScore} onChange={(e) => setFiltroScore(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="todos">Score: todos</option>
                <option value="alta">65+ ({todos.filter(c => (c.lead_score || 0) >= 65).length})</option>
                <option value="media">40-64 ({todos.filter(c => (c.lead_score || 0) >= 40 && (c.lead_score || 0) < 65).length})</option>
                <option value="baja">0-39 ({todos.filter(c => (c.lead_score || 0) < 40).length})</option>
              </select>
              <select value={filtroVertical} onChange={(e) => setFiltroVertical(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="todos">Vertical: todas</option>
                {VERTICALES.filter(v => todos.some(c => c.vertical === v)).map(v =>
                  <option key={v} value={v}>{v} ({todos.filter(c => c.vertical === v).length})</option>)}
              </select>
              <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="todos">Estado: todos</option>
                {ESTADOS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)} ({contar(s)})</option>)}
              </select>
              <select value={filtroServicio} onChange={(e) => setFiltroServicio(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="todos">Programa: todos</option>
                {SERVICIOS_DISPONIBLES.filter(s => porServicio(s) > 0).map(s =>
                  <option key={s} value={s}>{s} ({porServicio(s)})</option>)}
              </select>
              <button onClick={exportarCSV}
                className="flex items-center gap-1 px-3 py-2 border border-white/10 rounded-lg text-sm hover:border-neon-red/50 transition-colors">
                <Download size={14} /> CSV
              </button>
              <button onClick={() => setSoloLeads(!soloLeads)}
                className={`flex items-center gap-1 px-3 py-2 border rounded-lg text-sm transition-colors ${soloLeads ? 'border-blue-500/50 bg-blue-500/10 text-blue-400' : 'border-white/10 hover:border-neon-red/50'}`}>
                {soloLeads ? 'Ver CRM' : 'Ver leads web'} ({leads.length})
              </button>
            </div>

            {loading ? (
              <div className="text-center py-12 text-gray-500">Cargando contactos...</div>
            ) : filtrados.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <FileText size={48} className="mx-auto mb-4 opacity-30" />
                <p>{soloLeads ? 'No hay leads del formulario' : 'No hay contactos. Sube tu CSV o crea uno manualmente.'}</p>
              </div>
            ) : (
              filtrados.map((c) => {
                const num = waNumero(c);
                const score = c.lead_score || 0;
                return (
                  <div key={c.id}
                    onClick={() => setSeleccionado(c)}
                    className={`bg-neutral-900/50 border rounded-xl p-4 cursor-pointer hover:border-neon-red/50 transition-colors ${
                      seleccionado?.id === c.id ? 'border-neon-red' : 'border-white/10'
                    }`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="font-bold text-sm truncate">{c.nombre}</h3>
                          {c.empresa && <span className="text-xs text-gray-400 truncate">— {c.empresa}</span>}
                          {c.prioridad === 'Alta' && (
                            <span className="text-[10px] px-1.5 py-0.5 bg-red-500/20 text-red-400 rounded font-bold">ALTA</span>
                          )}
                          {c.esLead ? (
                            <span className="text-[10px] px-1.5 py-0.5 bg-blue-500/20 text-blue-400 rounded">Web</span>
                          ) : (
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${COLOR_ESTADO[c.estado || 'nuevo']}`}>
                              {c.estado || 'nuevo'}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
                          {c.email && <span className="flex items-center gap-1"><Mail size={10} /> {c.email}</span>}
                          {num && <span className="flex items-center gap-1"><MessageSquare size={10} /> {c.whatsapp || c.telefono}</span>}
                          {c.servicio && (
                            <span className="flex items-center gap-1 text-neon-red"><Tag size={10} /> {c.servicio}</span>
                          )}
                          {c.vertical && c.vertical !== 'Otro' && (
                            <span className="text-[10px] text-gray-500">{c.vertical}</span>
                          )}
                        </div>
                        {c.mensaje && <p className="text-xs text-gray-400 truncate mt-1">{c.mensaje}</p>}
                      </div>
                      <div className="text-right shrink-0 flex flex-col items-end gap-1">
                        <div className={`text-lg font-black ${getScoreColor(score)}`}>
                          {score}
                        </div>
                        <span className="text-[10px] text-gray-600">{formatearFecha(c.creadoEn)}</span>
                        {c.respondido && <CheckCircle size={14} className="text-green-500" />}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Detalle */}
          <div className="space-y-4">
            {seleccionado ? (
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6 sticky top-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-lg">Detalle</h2>
                  <button onClick={() => eliminarContacto(seleccionado)} className="text-red-400 hover:text-red-300">
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Score y Prioridad */}
                <div className="flex items-center gap-3 mb-4 p-3 bg-black/40 rounded-lg border border-white/5">
                  <div className={`text-3xl font-black ${getScoreColor(seleccionado.lead_score || 0)}`}>
                    {seleccionado.lead_score || 0}
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider">Lead Score</div>
                    <div className={`text-xs font-bold ${PrioridadColors[seleccionado.prioridad as keyof typeof PrioridadColors] || ''} inline-block px-2 py-0.5 rounded mt-0.5`}>
                      {seleccionado.prioridad || 'Sin clasificar'}
                    </div>
                  </div>
                  {seleccionado.data_quality && (
                    <div className={`text-[10px] px-2 py-1 rounded ${DataQualityColors[seleccionado.data_quality as keyof typeof DataQualityColors] || ''}`}>
                      Datos: {seleccionado.data_quality}
                    </div>
                  )}
                </div>

                {/* Clasificación — editable */}
                <div className="mb-4 p-3 bg-black/40 rounded-lg border border-white/5 space-y-3">
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Clasificación</div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-gray-500 block mb-1">Vertical</label>
                      <select value={seleccionado.vertical || 'Otro'}
                        onChange={(e) => actualizarCampo(seleccionado, 'vertical', e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1.5 text-xs">
                        {VERTICALES.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 block mb-1">Servicio potencial</label>
                      <select value={seleccionado.servicio_potencial || 'Sin servicio claro'}
                        onChange={(e) => actualizarCampo(seleccionado, 'servicio_potencial', e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1.5 text-xs">
                        {SERVICIOS_DISPONIBLES.map(s => <option key={s} value={s}>{s}</option>)}
                        <option value="Sin servicio claro">Sin servicio claro</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 block mb-1">Prioridad</label>
                      <select value={seleccionado.prioridad || 'Media'}
                        onChange={(e) => actualizarCampo(seleccionado, 'prioridad', e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1.5 text-xs">
                        <option value="Alta">Alta</option>
                        <option value="Media">Media</option>
                        <option value="Baja">Baja</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 block mb-1">Tipo</label>
                      <select value={seleccionado.tipo_contacto || 'Empresa'}
                        onChange={(e) => actualizarCampo(seleccionado, 'tipo_contacto', e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1.5 text-xs">
                        {TIPOS_CONTACTO.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  {seleccionado.motivo_score && (
                    <div className="text-[10px] text-gray-500">
                      Score: <span className={getScoreColor(seleccionado.lead_score || 0)}>{seleccionado.lead_score || 0}</span>
                      {' · '}{seleccionado.motivo_score}
                    </div>
                  )}
                </div>

                {/* Tags */}
                {seleccionado.tags && seleccionado.tags.length > 0 && (
                  <div className="mb-4">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Tags</div>
                    <div className="flex flex-wrap gap-1">
                      {seleccionado.tags.slice(0, 8).map(tag => (
                        <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-white/5 text-gray-400 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs">NOMBRE</p>
                    <p className="font-bold">{seleccionado.nombre}</p>
                  </div>
                  {seleccionado.empresa && (
                    <div>
                      <p className="text-gray-500 text-xs">EMPRESA</p>
                      <p className="flex items-center gap-1"><Briefcase size={12} /> {seleccionado.empresa}</p>
                    </div>
                  )}
                  {seleccionado.email && (
                    <div>
                      <p className="text-gray-500 text-xs">EMAIL</p>
                      <a href={`mailto:${seleccionado.email}`} className="text-neon-red hover:underline break-all">{seleccionado.email}</a>
                    </div>
                  )}
                  {waNumero(seleccionado) && (
                    <div>
                      <p className="text-gray-500 text-xs">WHATSAPP / TELÉFONO</p>
                      <a href={`https://wa.me/${waNumero(seleccionado)}`} target="_blank" rel="noopener" className="text-neon-red hover:underline">{seleccionado.whatsapp || seleccionado.telefono}</a>
                    </div>
                  )}
                  <div>
                    <p className="text-gray-500 text-xs">PROGRAMA / SERVICIO DE INTERÉS</p>
                    <select value={seleccionado.servicio || ''}
                      onChange={(e) => actualizarCampo(seleccionado, 'servicio', e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm mt-1">
                      <option value="">Sin asignar</option>
                      {SERVICIOS_DISPONIBLES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">ESTADO</p>
                    <select value={seleccionado.estado || 'nuevo'}
                      onChange={(e) => actualizarCampo(seleccionado, 'estado', e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm mt-1">
                      {ESTADOS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                    </select>
                  </div>
                  <div className="flex gap-3">
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input type="checkbox" checked={!!seleccionado.leido}
                        onChange={(e) => actualizarCampo(seleccionado, 'leido', e.target.checked)} className="accent-red-600" />
                      Leído
                    </label>
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input type="checkbox" checked={!!seleccionado.respondido}
                        onChange={(e) => actualizarCampo(seleccionado, 'respondido', e.target.checked)} className="accent-red-600" />
                      Respondido
                    </label>
                  </div>
                  {seleccionado.vecesContactado !== undefined && (
                    <div>
                      <p className="text-gray-500 text-xs">VECES CONTACTADO</p>
                      <p>{seleccionado.vecesContactado} {seleccionado.ultimaCampania ? `· Última: ${seleccionado.ultimaCampania}` : ''}</p>
                    </div>
                  )}
                  {seleccionado.sitioWeb && (
                    <div>
                      <p className="text-gray-500 text-xs">SITIO WEB</p>
                      <a href={seleccionado.sitioWeb} target="_blank" rel="noopener" className="text-neon-red hover:underline text-xs flex items-center gap-1">
                        <Globe size={12} /> {seleccionado.sitioWeb}
                      </a>
                    </div>
                  )}
                  {seleccionado.fuente && (
                    <div>
                      <p className="text-gray-500 text-xs">FUENTE</p>
                      <p className="text-xs">{seleccionado.fuente}</p>
                    </div>
                  )}
                  {(seleccionado.mensaje || seleccionado.notas) && (
                    <div>
                      <p className="text-gray-500 text-xs">MENSAJE / NOTAS</p>
                      <p className="text-gray-300 text-xs whitespace-pre-wrap bg-black/40 rounded-lg p-3 border border-white/5">
                        {seleccionado.mensaje || seleccionado.notas}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-6">
                  {seleccionado.email && (
                    <a href={`mailto:${seleccionado.email}`}
                      className="flex-1 flex items-center justify-center gap-2 py-2 border border-white/20 rounded-lg text-sm hover:border-neon-red/50">
                      <Mail size={14} /> Email
                    </a>
                  )}
                  {waNumero(seleccionado) && (
                    <a href={`https://wa.me/${waNumero(seleccionado)}?text=${encodeURIComponent(`Hola ${seleccionado.nombre}, somos Plago Corporation. ${seleccionado.servicio ? `Te escribimos por nuestro programa ${seleccionado.servicio}. ` : ''}¿Te gustaría conocer cómo podemos ayudar a tu negocio?`)}`}
                      target="_blank" rel="noopener"
                      className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#25D366] rounded-lg text-sm font-bold hover:brightness-110">
                      <MessageSquare size={14} /> WhatsApp
                    </a>
                  )}
                </div>
                {seleccionado.email && (
                  <button
                    onClick={() => navigate(`/admin/emails?servicio=${encodeURIComponent(seleccionado.servicio || '')}`)}
                    className="mt-2 w-full flex items-center justify-center gap-2 py-2 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-500/10">
                    <Mail size={14} /> Enviar campaña de correos
                  </button>
                )}
              </div>
            ) : (
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-12 text-center text-gray-500">
                <Users size={48} className="mx-auto mb-4 opacity-30" />
                <p>Selecciona un contacto para ver y tipificar su información</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminContactos;
