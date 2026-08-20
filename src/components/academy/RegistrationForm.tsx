import React, { useState } from 'react';
import { X, Send, CheckCircle, Loader } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';

interface Props {
  courseId: string;
  courseTitle: string;
  onClose: () => void;
}

const RegistrationForm: React.FC<Props> = ({ courseId, courseTitle, onClose }) => {
  const [estado, setEstado] = useState<'idle' | 'enviando' | 'ok'>('idle');
  const [datos, setDatos] = useState({ nombre: '', email: '', telefono: '', documento: '' });

  const set = (k: keyof typeof datos) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setDatos((d) => ({ ...d, [k]: e.target.value }));

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setEstado('enviando');
    try {
      const docRef = await addDoc(collection(db, 'academy_registrations'), {
        courseId,
        courseTitle,
        ...datos,
        creadoEn: serverTimestamp(),
      });
      // Guardar ID localmente para el progreso del curso
      localStorage.setItem(`academy_registration_${courseId}`, docRef.id);
      setEstado('ok');
    } catch (error) {
      console.error('Error guardando inscripción:', error);
      // Fallback a localStorage si Firestore falla
      try {
        const guardadas = JSON.parse(localStorage.getItem('academy_registrations') || '[]');
        const id = `${courseId}-${Date.now()}`;
        guardadas.push({ id, courseId, courseTitle, ...datos, creadoEn: new Date().toISOString() });
        localStorage.setItem('academy_registrations', JSON.stringify(guardadas));
        localStorage.setItem(`academy_registration_${courseId}`, id);
        setEstado('ok');
      } catch {
        setEstado('idle');
      }
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-neon-red font-mono text-[10px] tracking-[0.2em] mb-1">INSCRIPCIÓN</p>
          <h3 className="text-2xl font-black uppercase leading-tight">{courseTitle}</h3>
        </div>
        <button onClick={onClose} aria-label="Cerrar" className="text-gray-500 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      {estado === 'ok' ? (
        <div className="text-center py-10 space-y-4">
          <CheckCircle size={48} className="text-green-500 mx-auto" />
          <h4 className="text-xl font-black uppercase">¡Inscripción registrada!</h4>
          <p className="text-gray-400 text-sm">Ya puedes empezar el curso cuando quieras.</p>
          <button
            onClick={onClose}
            className="mt-4 px-8 py-3 bg-neon-red text-white font-bold uppercase text-xs tracking-widest rounded-full hover:shadow-neon transition-all"
          >
            Continuar
          </button>
        </div>
      ) : (
        <form onSubmit={enviar} className="space-y-5">
          {([
            ['nombre', 'Nombre completo', 'text'],
            ['email', 'Correo electrónico', 'email'],
            ['telefono', 'Teléfono / WhatsApp', 'tel'],
            ['documento', 'Documento de identidad', 'text'],
          ] as const).map(([k, label, type]) => (
            <div key={k}>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                {label}
              </label>
              <input
                required
                type={type}
                value={datos[k]}
                onChange={set(k)}
                className="w-full bg-transparent border-b border-gray-700 py-2.5 text-white focus:outline-none focus:border-neon-red transition-colors font-mono text-sm"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={estado === 'enviando'}
            className="w-full py-4 bg-neon-red text-white font-black uppercase tracking-widest text-xs rounded-lg flex items-center justify-center gap-2 hover:shadow-neon-strong transition-all disabled:opacity-60"
          >
            {estado === 'enviando' ? (
              <>
                Procesando… <Loader size={14} className="animate-spin" />
              </>
            ) : (
              <>
                Inscribirme <Send size={14} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default RegistrationForm;
