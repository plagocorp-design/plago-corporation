import React, { useEffect, useState } from 'react';
import { ShieldCheck, Users, Download } from 'lucide-react';

// Reconstruido. Uso real en CourseDetail.tsx: {isAdmin && <AdminPanel courseId={courseId} />}
// y en App.tsx como ruta /academy/admin/:courseId.

interface Props {
  courseId: string;
}

interface Registro {
  id: string;
  courseId: string;
  courseTitle?: string;
  nombre?: string;
  email?: string;
  telefono?: string;
  documento?: string;
}

const AdminPanel: React.FC<Props> = ({ courseId }) => {
  const [registros, setRegistros] = useState<Registro[]>([]);

  useEffect(() => {
    try {
      const todas: Registro[] = JSON.parse(localStorage.getItem('academy_registrations') || '[]');
      setRegistros(todas.filter((r) => r.courseId === courseId));
    } catch {
      setRegistros([]);
    }
  }, [courseId]);

  const exportarCsv = () => {
    const cab = ['nombre', 'email', 'telefono', 'documento'];
    const filas = registros.map((r) => cab.map((c) => `"${(r as any)[c] ?? ''}"`).join(','));
    const csv = [cab.join(','), ...filas].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `inscritos-${courseId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-neutral-900/50 border border-neon-red/30 rounded-2xl p-6 mb-8">
      <div className="flex items-center justify-between mb-5">
        <h3 className="flex items-center gap-2 font-black uppercase tracking-wide text-sm">
          <ShieldCheck size={16} className="text-neon-red" />
          Panel de administración
        </h3>
        <button
          onClick={exportarCsv}
          disabled={!registros.length}
          className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 border border-white/15 rounded-full hover:border-neon-red/50 transition-colors disabled:opacity-40"
        >
          <Download size={12} /> CSV
        </button>
      </div>

      <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
        <Users size={14} />
        {registros.length} inscrito{registros.length === 1 ? '' : 's'} en <code className="text-neon-red">{courseId}</code>
      </div>

      {registros.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="text-gray-500 border-b border-white/10">
              <tr>
                <th className="py-2 pr-4">Nombre</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Teléfono</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {registros.map((r) => (
                <tr key={r.id} className="border-b border-white/5">
                  <td className="py-2 pr-4">{r.nombre}</td>
                  <td className="py-2 pr-4">{r.email}</td>
                  <td className="py-2 pr-4">{r.telefono}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
