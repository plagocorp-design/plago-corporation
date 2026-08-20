import React, { useState, useEffect } from 'react';
import { Inbox, Mail, MailOpen, Search, RefreshCw, Trash2, Reply, ArrowLeft, Paperclip, Clock } from 'lucide-react';
import { collection, getDocs, query, orderBy, doc, updateDoc, deleteDoc, limit } from 'firebase/firestore';
import { db } from '../firebase';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';

interface InboxEmail {
  id: string;
  from: string;
  to: string[];
  cc?: string[];
  subject: string;
  body: string;
  textBody?: string;
  attachments?: { id: string; filename: string; contentType: string }[];
  emailId?: string;
  read: boolean;
  replied: boolean;
  createdAt: any;
}

const AdminInbox: React.FC = () => {
  const [emails, setEmails] = useState<InboxEmail[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<InboxEmail | null>(null);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => { cargarEmails(); }, []);

  const cargarEmails = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'inbox_emails'), orderBy('createdAt', 'desc'), limit(100));
      const snap = await getDocs(q);
      setEmails(snap.docs.map(d => ({ id: d.id, ...d.data() } as InboxEmail)));
    } catch (err) {
      console.error('Error cargando inbox:', err);
    } finally {
      setLoading(false);
    }
  };

  const marcarLeido = async (email: InboxEmail) => {
    if (!email.read) {
      await updateDoc(doc(db, 'inbox_emails', email.id), { read: true });
      setEmails(prev => prev.map(e => e.id === email.id ? { ...e, read: true } : e));
    }
    setSelected(email);
  };

  const marcarRevertido = async (email: InboxEmail) => {
    await updateDoc(doc(db, 'inbox_emails', email.id), { replied: !email.replied });
    setEmails(prev => prev.map(e => e.id === email.id ? { ...e, replied: !e.replied } : e));
    if (selected?.id === email.id) setSelected({ ...email, replied: !email.replied });
  };

  const eliminarEmail = async (email: InboxEmail) => {
    if (!confirm('¿Eliminar este correo?')) return;
    await deleteDoc(doc(db, 'inbox_emails', email.id));
    setEmails(prev => prev.filter(e => e.id !== email.id));
    if (selected?.id === email.id) setSelected(null);
  };

  const filtrados = emails.filter(e => {
    if (!busqueda) return true;
    const q = busqueda.toLowerCase();
    return [e.from, e.subject, e.to?.join(' ')].some(v => v?.toLowerCase().includes(q));
  });

  const noLeidos = emails.filter(e => !e.read).length;

  const formatearFecha = (fecha: any) => {
    if (!fecha) return '';
    const date = fecha?.toDate ? fecha.toDate() : new Date(fecha);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const dias = Math.floor(diff / 86400000);
    if (dias === 0) return date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
    if (dias === 1) return 'Ayer';
    if (dias < 7) return date.toLocaleDateString('es-CO', { weekday: 'short' });
    return date.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
  };

  const extraerEmail = (from: string): string => {
    const match = from.match(/<(.+?)>/);
    return match ? match[1] : from;
  };

  const extraerNombre = (from: string): string => {
    const match = from.match(/^"?([^"<]+)"?\s*</);
    return match ? match[1].trim() : from.split('@')[0];
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo title={`Bandeja de Entrada | ${SITE.shortName}`} description="Correos recibidos" path="/admin/inbox" />

      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Inbox size={20} className="text-blue-500" />
              <div>
                <h1 className="text-xl font-black uppercase">Bandeja de Entrada</h1>
                <p className="text-gray-500 text-sm">
                  {noLeidos > 0 ? `${noLeidos} sin leer` : 'Todo leído'} · {emails.length} correos
                </p>
              </div>
            </div>
            <button onClick={cargarEmails}
              className="flex items-center gap-2 px-3 py-2 bg-neutral-800 rounded-lg text-sm text-gray-400 hover:text-white transition-colors">
              <RefreshCw size={14} /> Actualizar
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" style={{ height: 'calc(100vh - 160px)' }}>

          {/* Lista de emails */}
          <div className="lg:col-span-1 flex flex-col bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
            {/* Búsqueda */}
            <div className="p-3 border-b border-white/10">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input value={busqueda} onChange={e => setBusqueda(e.target.value)}
                  placeholder="Buscar correos..."
                  className="w-full bg-neutral-800 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
              </div>
            </div>

            {/* Lista */}
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="flex items-center justify-center h-32 text-gray-500 text-sm">Cargando...</div>
              ) : filtrados.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 text-gray-500 text-sm">
                  <Inbox size={32} className="mb-2 opacity-30" />
                  {busqueda ? 'Sin resultados' : 'No hay correos recibidos'}
                </div>
              ) : (
                filtrados.map(email => (
                  <div key={email.id} onClick={() => marcarLeido(email)}
                    className={`flex items-start gap-3 p-3 cursor-pointer border-b border-white/5 transition-colors ${
                      selected?.id === email.id ? 'bg-blue-500/10 border-l-2 border-l-blue-500' :
                      !email.read ? 'bg-neutral-800/50 hover:bg-neutral-800' : 'hover:bg-neutral-800/30'
                    }`}>
                    <div className="shrink-0 mt-0.5">
                      {!email.read ? (
                        <Mail size={16} className="text-blue-500" />
                      ) : (
                        <MailOpen size={16} className="text-gray-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm truncate ${!email.read ? 'font-bold text-white' : 'text-gray-300'}`}>
                          {extraerNombre(email.from)}
                        </span>
                        <span className="text-[10px] text-gray-500 shrink-0 ml-2">
                          {formatearFecha(email.createdAt)}
                        </span>
                      </div>
                      <div className={`text-xs truncate ${!email.read ? 'text-gray-300' : 'text-gray-500'}`}>
                        {email.subject}
                      </div>
                      <div className="text-[10px] text-gray-600 truncate mt-0.5">
                        {extraerEmail(email.from)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Detalle del email */}
          <div className="lg:col-span-2 flex flex-col bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
            {selected ? (
              <>
                {/* Header del email */}
                <div className="p-4 border-b border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <button onClick={() => setSelected(null)}
                      className="lg:hidden text-gray-400 hover:text-white mr-2">
                      <ArrowLeft size={18} />
                    </button>
                    <div className="flex-1">
                      <h2 className="text-lg font-bold">{selected.subject}</h2>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => marcarRevertido(selected)}
                        className={`p-2 rounded-lg transition-colors ${selected.replied ? 'bg-green-500/20 text-green-400' : 'bg-neutral-800 text-gray-400 hover:text-white'}`}
                        title={selected.replied ? 'Marcar como sin responder' : 'Marcar como respondido'}>
                        <Reply size={14} />
                      </button>
                      <button onClick={() => eliminarEmail(selected)}
                        className="p-2 rounded-lg bg-neutral-800 text-gray-400 hover:text-red-400 transition-colors"
                        title="Eliminar">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-bold shrink-0">
                      {extraerNombre(selected.from).charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-white">{extraerNombre(selected.from)}</div>
                      <div className="text-xs text-gray-500">{extraerEmail(selected.from)}</div>
                    </div>
                    <div className="text-right text-xs text-gray-500">
                      <div>{selected.to?.join(', ')}</div>
                      <div className="flex items-center gap-1 justify-end mt-0.5">
                        <Clock size={10} />
                        {selected.createdAt?.toDate?.().toLocaleString('es-CO')}
                      </div>
                    </div>
                  </div>

                  {selected.attachments && selected.attachments.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selected.attachments.map(att => (
                        <span key={att.id} className="flex items-center gap-1 px-2 py-1 bg-neutral-800 rounded text-xs text-gray-400">
                          <Paperclip size={10} /> {att.filename}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cuerpo del email */}
                <div className="flex-1 overflow-y-auto p-6">
                  {selected.body ? (
                    <div dangerouslySetInnerHTML={{ __html: selected.body }}
                      className="prose prose-invert prose-sm max-w-none text-gray-300" />
                  ) : selected.textBody ? (
                    <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans">{selected.textBody}</pre>
                  ) : (
                    <p className="text-gray-500 text-sm italic">Sin contenido</p>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <Inbox size={48} className="mb-3 opacity-20" />
                <p className="text-sm">Selecciona un correo para verlo</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminInbox;
