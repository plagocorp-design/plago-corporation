import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings, Save, User, Phone, Mail, Building, Database, Upload } from 'lucide-react';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { migrarLocalStorageAFirestore, obtenerContratos } from '../lib/contratos';

interface ConfigData {
  nombre: string;
  cedula: string;
  nit: string;
  empresa: string;
  whatsapp: string;
  email: string;
  direccion: string;
}

const DEFAULT_CONFIG: ConfigData = {
  nombre: 'David Santiago Jaimes Peña',
  cedula: '1065864538-5',
  nit: '1065864538-5',
  empresa: 'Plago Corporation',
  whatsapp: '+57 321 688 6568',
  email: 'plago.corp@gmail.com',
  direccion: 'Bogotá, Colombia',
};

const AdminSettings: React.FC = () => {
  const navigate = useNavigate();
  const [config, setConfig] = useState<ConfigData>(DEFAULT_CONFIG);
  const [guardado, setGuardado] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [migrando, setMigrando] = useState(false);
  const [resultadoMigracion, setResultadoMigracion] = useState('');
  const [contratosFirestore, setContratosFirestore] = useState<number | null>(null);

  useEffect(() => {
    cargarConfig();
    obtenerContratos().then(c => setContratosFirestore(c.length)).catch(() => {});
  }, []);

  const cargarConfig = async () => {
    setCargando(true);
    try {
      const docRef = doc(db, 'admin_settings', 'config');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setConfig(docSnap.data() as ConfigData);
      } else {
        // Fallback: buscar en localStorage y migrar
        const local = localStorage.getItem('plago_config');
        if (local) {
          const localConfig = JSON.parse(local);
          setConfig(localConfig);
          await setDoc(docRef, { ...localConfig, actualizadoEn: serverTimestamp() });
        }
      }
    } catch {
      // Si Firestore falla, usar localStorage
      const local = localStorage.getItem('plago_config');
      if (local) setConfig(JSON.parse(local));
    }
    setCargando(false);
  };

  const handleMigrar = async () => {
    if (!confirm('Esto migrará todos los contratos de localStorage (navegador) a Firestore (nube). ¿Continuar?')) return;
    setMigrando(true);
    setResultadoMigracion('');
    try {
      const resultado = await migrarLocalStorageAFirestore();
      setResultadoMigracion(`Migrados: ${resultado.migrados} | Ya existían: ${resultado.saltados}`);
      const total = await obtenerContratos();
      setContratosFirestore(total.length);
    } catch (e) {
      setResultadoMigracion('Error durante la migración');
      console.error(e);
    }
    setMigrando(false);
  };

  const handleGuardar = async () => {
    try {
      await setDoc(doc(db, 'admin_settings', 'config'), {
        ...config,
        actualizadoEn: serverTimestamp(),
      });
    } catch {
      // Fallback a localStorage si Firestore falla
    }
    localStorage.setItem('plago_config', JSON.stringify(config));
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3000);
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo title={`Configuración | ${SITE.shortName}`} description="Configuración del panel de administración" path="/admin/settings" />

      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/admin')} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-xl font-black uppercase flex items-center gap-2">
                <Settings className="text-neon-red" /> Configuración
              </h1>
            </div>
            <button onClick={handleGuardar}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                guardado ? 'bg-green-500' : 'bg-neon-red hover:bg-neon-red/80'
              }`}>
              <Save size={14} />
              {guardado ? 'Guardado' : 'Guardar'}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 max-w-2xl">
        <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <User size={18} className="text-neon-red" /> Datos del Prestador
          </h2>
          <p className="text-gray-500 text-sm mb-6">Estos datos se usan en los contratos y documentos generados.</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Nombre completo</label>
              <input type="text" value={config.nombre}
                onChange={(e) => setConfig({ ...config, nombre: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Cédula</label>
                <input type="text" value={config.cedula}
                  onChange={(e) => setConfig({ ...config, cedula: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">NIT</label>
                <input type="text" value={config.nit}
                  onChange={(e) => setConfig({ ...config, nit: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Empresa</label>
              <input type="text" value={config.empresa}
                onChange={(e) => setConfig({ ...config, empresa: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">WhatsApp</label>
                <input type="tel" value={config.whatsapp}
                  onChange={(e) => setConfig({ ...config, whatsapp: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email</label>
                <input type="email" value={config.email}
                  onChange={(e) => setConfig({ ...config, email: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Dirección</label>
              <input type="text" value={config.direccion}
                onChange={(e) => setConfig({ ...config, direccion: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-red/50" />
            </div>
          </div>
        </div>

        <div className="mt-6 bg-neutral-900/50 border border-white/10 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Database size={18} className="text-blue-500" /> Migración a Firestore
          </h2>
          <p className="text-gray-500 text-sm mb-4">
            Los contratos ahora se guardan en Firestore (nube) para que los clientes puedan acceder desde cualquier dispositivo.
            Si tienes contratos en localStorage del navegador, migralos aquí.
          </p>
          <div className="flex items-center gap-4 mb-4">
            <p className="text-sm text-gray-400">
              Contratos en Firestore: <span className="text-white font-bold">{contratosFirestore !== null ? contratosFirestore : '...'}</span>
            </p>
            <p className="text-sm text-gray-400">
              Contratos en localStorage: <span className="text-white font-bold">{JSON.parse(localStorage.getItem('plago_contratos') || '[]').length}</span>
            </p>
          </div>
          <button
            onClick={handleMigrar}
            disabled={migrando}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              migrando ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'
            }`}
          >
            <Upload size={14} />
            {migrando ? 'Migrando...' : 'Migrar contratos a Firestore'}
          </button>
          {resultadoMigracion && (
            <p className="mt-3 text-sm text-green-400">{resultadoMigracion}</p>
          )}
        </div>

        <div className="mt-6 bg-neutral-900/50 border border-white/10 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">Cuenta</h2>
          <div className="space-y-2 text-sm">
            <p><span className="text-gray-500">Email autenticado:</span> plago1806@gmail.com</p>
            <p><span className="text-gray-500">Firebase:</span> plagocorpco</p>
            <p><span className="text-gray-500">Plan:</span> Blaze</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;