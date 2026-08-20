import React from 'react';
import { X, Award, Printer } from 'lucide-react';

// Reconstruido. Props tomadas de la llamada real en CourseDetail.tsx:
//   <CourseCertificate userName courseTitle instructor date onClose />

interface Props {
  userName: string;
  courseTitle: string;
  instructor: string;
  date: string;
  onClose: () => void;
}

const CourseCertificate: React.FC<Props> = ({ userName, courseTitle, instructor, date, onClose }) => (
  <div className="p-8">
    <div className="flex justify-between items-start mb-6">
      <p className="text-neon-red font-mono text-[10px] tracking-[0.2em]">CERTIFICADO</p>
      <button onClick={onClose} aria-label="Cerrar" className="text-gray-500 hover:text-white transition-colors">
        <X size={20} />
      </button>
    </div>

    <div className="border-2 border-neon-red/40 rounded-2xl p-10 text-center bg-gradient-to-b from-neon-red/5 to-transparent print:border-black">
      <Award size={48} className="text-neon-red mx-auto mb-6" />

      <p className="text-[10px] font-mono tracking-[0.3em] text-gray-500 mb-6">PLAGO ACADEMY</p>

      <p className="text-gray-400 text-sm mb-2">Se certifica que</p>
      <h3 className="text-3xl font-black uppercase mb-6">{userName}</h3>

      <p className="text-gray-400 text-sm mb-2">completó satisfactoriamente el curso</p>
      <h4 className="text-xl font-bold text-neon-red uppercase mb-8">{courseTitle}</h4>

      <div className="flex justify-center gap-12 text-xs font-mono text-gray-500 pt-6 border-t border-white/10">
        <div>
          <p className="text-white font-bold">{instructor}</p>
          <p className="mt-1">INSTRUCTOR</p>
        </div>
        <div>
          <p className="text-white font-bold">{date}</p>
          <p className="mt-1">FECHA</p>
        </div>
      </div>
    </div>

    <button
      onClick={() => window.print()}
      className="mt-6 w-full py-3.5 bg-neon-red text-white font-black uppercase tracking-widest text-xs rounded-lg flex items-center justify-center gap-2 hover:shadow-neon-strong transition-all print:hidden"
    >
      <Printer size={14} /> Descargar / Imprimir
    </button>
  </div>
);

export default CourseCertificate;
