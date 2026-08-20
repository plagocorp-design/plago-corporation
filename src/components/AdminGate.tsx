import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Lock, LogOut } from 'lucide-react';

const AdminGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAdmin, user, loading, loginWithGoogle, logout } = useAuth();

  if (loading) {
    return (
      <div className="bg-black min-h-screen text-white font-spartan flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-neon-red border-t-transparent animate-spin" />
      </div>
    );
  }

  if (isAdmin) {
    return (
      <>
        <div className="fixed top-0 right-0 z-50 m-4 flex items-center gap-2">
          <img
            src={user?.photoURL || ''}
            alt="avatar"
            className="w-8 h-8 rounded-full border border-white/20"
            referrerPolicy="no-referrer"
          />
          <button
            onClick={logout}
            className="text-gray-400 hover:text-white transition-colors"
            title="Cerrar sesión"
          >
            <LogOut size={16} />
          </button>
        </div>
        {children}
      </>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white font-spartan flex items-center justify-center px-4">
      <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-8 max-w-sm w-full text-center">
        <Lock size={36} className="mx-auto text-neon-red mb-4" />
        <h1 className="text-xl font-black uppercase mb-2">Panel Admin</h1>
        <p className="text-gray-400 text-sm mb-6">Inicia sesión con tu cuenta de Google autorizada</p>
        <button
          onClick={async () => {
            const ok = await loginWithGoogle();
            if (!ok) alert('Tu cuenta no está autorizada para acceder al panel.');
          }}
          className="w-full flex items-center justify-center gap-3 bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Continuar con Google
        </button>
      </div>
    </div>
  );
};

export default AdminGate;