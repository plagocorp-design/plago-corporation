import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, MessageCircle, Mail, Phone, Search, Filter,
  CheckCircle, Clock, Send, UserPlus, Download, ChevronDown,
  FileText, MoreVertical, Eye, Star, Upload
} from 'lucide-react';
import { collection, getDocs, updateDoc, doc, query, orderBy, where, limit, writeBatch } from 'firebase/firestore';
import { db } from '../firebase';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { exportarContactosCSV } from '../lib/exportarCSV';

interface CRMContact {
  id: string;
  nombre: string;
  whatsapp: string;
  email: string;
  telefono: string;
  tipo: string;
  fuente: string;
  estado: string;
  notas: string;
  ultimoContacto: any;
  creadoEn: any;
}

const ESTADOS = [
  { value: 'nuevo', label: 'Nuevo', color: 'text-gray-400', bg: 'bg-gray-500/20 border-gray-500/30' },
  { value: 'contactado', label: 'Contactado', color: 'text-blue-400', bg: 'bg-blue-500/20 border-blue-500/30' },
  { value: 'interesado', label: 'Interesado', color: 'text-yellow-400', bg: 'bg-yellow-500/20 border-yellow-500/30' },
  { value: 'convertido', label: 'Convertido', color: 'text-green-400', bg: 'bg-green-500/20 border-green-500/30' },
  { value: 'descartado', label: 'Descartado', color: 'text-red-400', bg: 'bg-red-500/20 border-red-500/30' },
];

const MENSAJES_PLANTILLA = [
  { label: 'Presentación', texto: 'Hola {nombre}, somos Plago Corporation, agencia de marketing digital y desarrollo web en Colombia. Te escribimos porque creemos que podemos ayudar a tu negocio a crecer en internet. ¿Te gustaría que te contemos más?' },
  { label: 'Servicios', texto: 'Hola {nombre}, en Plago Corporation ofrecemos servicios de diseño web, branding, SEO, automatización de WhatsApp y software a medida. ¿Alguno de estos te interesa para tu negocio?' },
  { label: 'Oferta especial', texto: 'Hola {nombre}, tenemos una oferta especial para empresas como la tuya: diagnóstico digital GRATIS. Revisamos tu página web, redes sociales y presencia en Google. ¿Te interesa?' },
  { label: 'Seguimiento', texto: 'Hola {nombre}, ¿cómo va todo? Queríamos saber si tuviste la oportunidad de revisar nuestra propuesta. Estamos aquí para ayudarte.' },
];

const AdminCRM: React.FC = () => {
  const navigate = useNavigate();
  const [contactos, setContactos] = useState<CRMContact[]>([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [contactoSeleccionado, setContactoSeleccionado] = useState<CRMContact | null>(null);
  const [showPlantillas, setShowPlantillas] = useState(false);
  const [showNotas, setShowNotas] = useState(false);
  const [notasEdit, setNotasEdit] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [mensajeExito, setMensajeExito] = useState('');
  const [importando, setImportando] = useState(false);
  const [progresoImport, setProgresoImport] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    cargarContactos();
  }, []);

  const cargarContactos = async () => {
    try {
      const q = query(collection(db, 'crm_contacts'), orderBy('creadoEn', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as CRMContact));
      setContactos(data);
    } catch (err) {
      console.error('Error cargando contactos:', err);
    } finally {
      setLoading(false);
    }
  };

  const contactosFiltrados = contactos.filter(c => {
    const coincideBusqueda =
      c.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.email?.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.whatsapp?.includes(busqueda) ||
      c.notas?.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === 'todos' || c.estado === filtroEstado;
    return coincideBusqueda && coincideEstado;
  });

  const cambiarEstado = async (contacto: CRMContact, nuevoEstado: string) => {
    try {
      await updateDoc(doc(db, 'crm_contacts', contacto.id), {
        estado: nuevoEstado,
        actualizadoEn: new Date(),
      });
      setContactos(prev => prev.map(c => c.id === contacto.id ? { ...c, estado: nuevoEstado } : c));
      if (contactoSeleccionado?.id === contacto.id) {
        setContactoSeleccionado({ ...contacto, estado: nuevoEstado });
      }
    } catch (err) {
      console.error('Error cambiando estado:', err);
    }
  };

  const guardarNotas = async () => {
    if (!contactoSeleccionado) return;
    try {
      await updateDoc(doc(db, 'crm_contacts', contactoSeleccionado.id), {
        notas: notasEdit,
        actualizadoEn: new Date(),
      });
      setContactos(prev => prev.map(c => c.id === contactoSeleccionado.id ? { ...c, notas: notasEdit } : c));
      setContactoSeleccionado({ ...contactoSeleccionado, notas: notasEdit });
      setShowNotas(false);
    } catch (err) {
      console.error('Error guardando notas:', err);
    }
  };

  const enviarWhatsApp = (contacto: CRMContact, mensaje?: string) => {
    const telefono = (contacto.whatsapp || '').replace(/\D/g, '');
    if (!telefono) return;
    const texto = mensaje || `Hola ${contacto.nombre}, somos Plago Corporation. ¿En qué podemos ayudarte?`;
    window.open(`https://wa.me/57${telefono}?text=${encodeURIComponent(texto)}`, '_blank');
    marcarContactado(contacto);
  };

  const enviarEmail = (contacto: CRMContact) => {
    if (!contacto.email) return;
    const asunto = `Plago Corporation - ${contacto.nombre}`;
    const cuerpo = `Hola ${contacto.nombre},\n\nSomos Plago Corporation, agencia de marketing digital y desarrollo web en Colombia.\n\nCreemos que podemos ayudar a tu negocio a crecer en internet.\n\n¿Te gustaría que te contemos más?\n\nSaludos,\nDavid Jaimes\nPlago Corporation\nhttps://plago.co`;
    window.open(`mailto:${contacto.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`, '_blank');
    marcarContactado(contacto);
  };

  const marcarContactado = async (contacto: CRMContact) => {
    if (contacto.estado !== 'nuevo') return;
    try {
      await updateDoc(doc(db, 'crm_contacts', contacto.id), {
        estado: 'contactado',
        ultimoContacto: new Date(),
        actualizadoEn: new Date(),
      });
      setContactos(prev => prev.map(c => c.id === contacto.id ? { ...c, estado: 'contactado', ultimoContacto: new Date() } : c));
    } catch (err) {
      console.error('Error marcando contactado:', err);
    }
  };

  const getEstado = (estado: string) => ESTADOS.find(e => e.value === estado) || ESTADOS[0];

  const importarCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportando(true);
    setProgresoImport('Leyendo archivo...');

    try {
      const text = await file.text();
      const lines = text.split('\n').filter(l => l.trim());
      const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim());

      let importados = 0;
      let errores = 0;

      for (let i = 1; i < lines.length; i++) {
        const values: string[] = [];
        let current = '';
        let inQuotes = false;

        for (const char of lines[i]) {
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

        if (values.length < 3) continue;

        const row: Record<string, string> = {};
        headers.forEach((h, idx) => { row[h] = values[idx] || ''; });

        const nombre = row['Nombre'] || '';
        if (!nombre) continue;

        const whatsapp = (row['WhatsApp'] || '').replace(/\D/g, '');
        const email = row['Email'] || '';
        const telefono = row['Teléfono principal'] || '';
        const tipo = row['Tipo'] || '';
        const fuente = row['Fuente'] || '';

        try {
          const batch = writeBatch(db);
          batch.set(doc(collection(db, 'crm_contacts')), {
            nombre,
            whatsapp,
            email,
            telefono,
            tipo,
            fuente,
            estado: 'nuevo',
            notas: '',
            ultimoContacto: null,
            creadoEn: new Date(),
            actualizadoEn: new Date(),
          });
          await batch.commit();
          importados++;
          setProgresoImport(`Importando... ${importados} de ~${lines.length - 1}`);
        } catch (err) {
          console.error(`Error importando ${nombre}:`, err);
          errores++;
        }
      }

      setProgresoImport(`✅ Importados: ${importados} | Errores: ${errores}`);
      setTimeout(() => {
        setProgresoImport('');
        cargarContactos();
      }, 3000);
    } catch (err) {
      setProgresoImport('❌ Error leyendo archivo CSV');
    } finally {
      setImportando(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const stats = {
    total: contactos.length,
    nuevos: contactos.filter(c => c.estado === 'nuevo').length,
    contactados: contactos.filter(c => c.estado === 'contactado').length,
    interesados: contactos.filter(c => c.estado === 'interesado').length,
    convertidos: contactos.filter(c => c.estado === 'convertido').length,
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo title={`CRM WhatsApp | ${SITE.shortName}`} description="Gestión de contactos y WhatsApp" path="/admin/crm" />

      {/* Header */}
      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/admin')} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl font-black uppercase flex items-center gap-2">
                  <MessageCircle className="text-green-500" /> CRM WhatsApp
                </h1>
                <p className="text-gray-500 text-sm">{stats.total} contactos · {stats.nuevos} nuevos</p>
              </div>
            </div>
            <div className="flex gap-2">
              <input ref={fileInputRef} type="file" accept=".csv" onChange={importarCSV} className="hidden" />
              <button onClick={() => fileInputRef.current?.click()} disabled={importando}
                className="flex items-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-500 disabled:opacity-50 transition-colors">
                <Upload size={14} /> {importando ? 'Importando...' : 'Importar CSV'}
              </button>
              <button onClick={() => exportarContactosCSV(contactosFiltrados)}
                className="flex items-center gap-1 px-3 py-2 border border-white/10 rounded-lg text-sm hover:border-neon-red/50 transition-colors">
                <Download size={14} /> CSV
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-6 py-4">
        {progresoImport && (
          <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm text-center">
            {progresoImport}
          </div>
        )}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {ESTADOS.map(e => (
            <button
              key={e.value}
              onClick={() => setFiltroEstado(filtroEstado === e.value ? 'todos' : e.value)}
              className={`p-3 rounded-xl border text-center transition-all ${
                filtroEstado === e.value ? e.bg + ' border-opacity-100' : 'border-white/10 bg-neutral-900/50 hover:border-white/20'
              }`}
            >
              <div className={`text-2xl font-black ${e.color}`}>
                {contactos.filter(c => c.estado === e.value).length}
              </div>
              <div className="text-xs text-gray-500">{e.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Contenido principal */}
      <div className="container mx-auto px-6 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de contactos */}
          <div className="lg:col-span-2 space-y-3">
            {/* Búsqueda */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" placeholder="Buscar por nombre, email, teléfono..." value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-green-500/50" />
              </div>
            </div>

            {loading ? (
              <div className="text-center py-12 text-gray-500">Cargando contactos...</div>
            ) : contactosFiltrados.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                {contactos.length === 0 ? 'No hay contactos importados. Importa el CSV primero.' : 'No hay contactos con ese filtro'}
              </div>
            ) : (
              contactosFiltrados.map((contacto) => {
                const estado = getEstado(contacto.estado);
                return (
                  <div key={contacto.id}
                    onClick={() => { setContactoSeleccionado(contacto); setNotasEdit(contacto.notas || ''); }}
                    className={`bg-neutral-900/50 border rounded-xl p-4 cursor-pointer hover:border-green-500/30 transition-colors ${
                      contactoSeleccionado?.id === contacto.id ? 'border-green-500' : 'border-white/10'
                    }`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-sm truncate">{contacto.nombre}</h3>
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${estado.bg} ${estado.color}`}>
                            {estado.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          {contacto.email && <span className="flex items-center gap-1"><Mail size={10} /> {contacto.email}</span>}
                          {contacto.whatsapp && <span className="flex items-center gap-1"><Phone size={10} /> {contacto.whatsapp}</span>}
                        </div>
                        {contacto.notas && (
                          <p className="text-xs text-gray-400 mt-1 truncate">{contacto.notas}</p>
                        )}
                      </div>
                      <div className="flex gap-1 shrink-0">
                        {contacto.whatsapp && (
                          <button onClick={(e) => { e.stopPropagation(); enviarWhatsApp(contacto); }}
                            className="p-2 bg-[#25D366]/20 rounded-lg hover:bg-[#25D366]/30 transition-colors"
                            title="Enviar WhatsApp">
                            <MessageCircle size={14} className="text-[#25D366]" />
                          </button>
                        )}
                        {contacto.email && (
                          <button onClick={(e) => { e.stopPropagation(); enviarEmail(contacto); }}
                            className="p-2 bg-blue-500/20 rounded-lg hover:bg-blue-500/30 transition-colors"
                            title="Enviar Email">
                            <Mail size={14} className="text-blue-400" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Panel de detalle */}
          <div className="space-y-4">
            {contactoSeleccionado ? (
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6 sticky top-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-lg">{contactoSeleccionado.nombre}</h2>
                  <div className={`text-xs font-bold uppercase px-2 py-1 rounded-full border ${getEstado(contactoSeleccionado.estado).bg} ${getEstado(contactoSeleccionado.estado).color}`}>
                    {getEstado(contactoSeleccionado.estado).label}
                  </div>
                </div>

                {/* Cambiar estado */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">ESTADO</p>
                  <div className="flex flex-wrap gap-1">
                    {ESTADOS.map(e => (
                      <button key={e.value}
                        onClick={() => cambiarEstado(contactoSeleccionado, e.value)}
                        className={`text-[10px] font-bold uppercase px-2 py-1 rounded border transition-colors ${
                          contactoSeleccionado.estado === e.value ? e.bg : 'border-white/10 text-gray-500 hover:border-white/20'
                        }`}>
                        {e.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-3 text-sm mb-4">
                  {contactoSeleccionado.email && (
                    <div>
                      <p className="text-gray-500 text-xs">EMAIL</p>
                      <a href={`mailto:${contactoSeleccionado.email}`} className="text-green-500 hover:underline">{contactoSeleccionado.email}</a>
                    </div>
                  )}
                  {contactoSeleccionado.whatsapp && (
                    <div>
                      <p className="text-gray-500 text-xs">WHATSAPP</p>
                      <span className="text-white">{contactoSeleccionado.whatsapp}</span>
                    </div>
                  )}
                  {contactoSeleccionado.tipo && (
                    <div>
                      <p className="text-gray-500 text-xs">TIPO</p>
                      <span>{contactoSeleccionado.tipo}</span>
                    </div>
                  )}
                  {contactoSeleccionado.fuente && (
                    <div>
                      <p className="text-gray-500 text-xs">FUENTE</p>
                      <span className="text-xs">{contactoSeleccionado.fuente}</span>
                    </div>
                  )}
                </div>

                {/* Notas */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-500 text-xs">NOTAS</p>
                    <button onClick={() => setShowNotas(!showNotas)}
                      className="text-green-500 text-xs hover:underline">
                      {showNotas ? 'Cancelar' : 'Editar'}
                    </button>
                  </div>
                  {showNotas ? (
                    <div>
                      <textarea
                        value={notasEdit}
                        onChange={(e) => setNotasEdit(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm h-24 resize-none focus:outline-none focus:border-green-500/50"
                        placeholder="Notas sobre este contacto..."
                      />
                      <button onClick={guardarNotas}
                        className="mt-2 w-full py-2 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-500">
                        Guardar notas
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400">{contactoSeleccionado.notas || 'Sin notas'}</p>
                  )}
                </div>

                {/* Acciones */}
                <div className="space-y-2">
                  {/* Plantillas de mensaje */}
                  <div className="relative">
                    <button onClick={() => setShowPlantillas(!showPlantillas)}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-[#25D366] rounded-lg text-sm font-bold hover:brightness-110 transition-all">
                      <MessageCircle size={16} /> Enviar WhatsApp
                      <ChevronDown size={14} />
                    </button>
                    {showPlantillas && (
                      <div className="absolute bottom-full left-0 right-0 mb-2 bg-neutral-800 border border-white/10 rounded-lg overflow-hidden z-10">
                        {MENSAJES_PLANTILLA.map((plantilla, idx) => (
                          <button key={idx}
                            onClick={() => {
                              const msg = plantilla.texto.replace('{nombre}', contactoSeleccionado.nombre);
                              enviarWhatsApp(contactoSeleccionado, msg);
                              setShowPlantillas(false);
                            }}
                            className="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                            <p className="text-sm font-bold">{plantilla.label}</p>
                            <p className="text-xs text-gray-500 truncate">{plantilla.texto.substring(0, 60)}...</p>
                          </button>
                        ))}
                        <button
                          onClick={() => { enviarWhatsApp(contactoSeleccionado); setShowPlantillas(false); }}
                          className="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors text-gray-400">
                          <p className="text-sm">Mensaje personalizado</p>
                        </button>
                      </div>
                    )}
                  </div>

                  {contactoSeleccionado.email && (
                    <button onClick={() => enviarEmail(contactoSeleccionado)}
                      className="w-full flex items-center justify-center gap-2 py-3 border border-blue-500/30 text-blue-400 rounded-lg text-sm font-bold hover:bg-blue-500/10 transition-all">
                      <Mail size={16} /> Enviar Email
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-12 text-center text-gray-500">
                <MessageCircle size={48} className="mx-auto mb-4 opacity-30" />
                <p>Selecciona un contacto para ver los detalles</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {mensajeExito && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg z-50">
          {mensajeExito}
        </div>
      )}
    </div>
  );
};

export default AdminCRM;
