import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

// Reconstruido. Uso real en Academy.tsx: <WaitlistForm /> (sin props).

const WaitlistForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const lista = JSON.parse(localStorage.getItem('academy_waitlist') || '[]');
      lista.push({ email, fecha: new Date().toISOString() });
      localStorage.setItem('academy_waitlist', JSON.stringify(lista));
    } catch {
      /* noop */
    }
    setOk(true);
    setEmail('');
  };

  if (ok) {
    return (
      <div className="flex items-center justify-center gap-3 py-4 text-green-400">
        <CheckCircle size={18} />
        <span className="text-sm font-bold uppercase tracking-wide">Te avisamos cuando abramos cupos</span>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@correo.com"
        className="flex-1 bg-black/40 border border-white/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-neon-red transition-colors"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-neon-red text-white font-bold uppercase text-xs tracking-widest rounded-full flex items-center justify-center gap-2 hover:shadow-neon transition-all"
      >
        Avisarme <Send size={14} />
      </button>
    </form>
  );
};

export default WaitlistForm;
