import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Settings, Edit3, Save, X,
  DollarSign, CheckCircle, Package
} from 'lucide-react';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import { SERVICIOS } from '../types/admin';

interface ServicioCustom {
  id: string;
  nombre: string;
  planes: { nombre: string; precio: number; periodo: string; incluye: string[] }[];
}

const AdminServicios: React.FC = () => {
  const navigate = useNavigate();
  const [servicios, setServicios] = useState<ServicioCustom[]>([]);
  const [editando, setEditando] = useState<string | null>(null);
  const [servicioEdit, setServicioEdit] = useState<ServicioCustom | null>(null);

  useEffect(() => {
    cargarServicios();
  }, []);

  const cargarServicios = async () => {
    try {
      const docSnap = await getDoc(doc(db, 'admin_settings', 'services'));
      if (docSnap.exists()) {
        setServicios(docSnap.data().items || SERVICIOS);
      } else {
        setServicios([...SERVICIOS]);
      }
    } catch {
      const local = localStorage.getItem('plago_servicios_custom');
      if (local) setServicios(JSON.parse(local));
      else setServicios([...SERVICIOS]);
    }
  };

  const guardarServicios = async (nuevos: ServicioCustom[]) => {
    setServicios(nuevos);
    try {
      await setDoc(doc(db, 'admin_settings', 'services'), {
        items: nuevos,
        actualizadoEn: serverTimestamp(),
      });
    } catch {
      // Fallback
    }
    localStorage.setItem('plago_servicios_custom', JSON.stringify(nuevos));
  };

  const iniciarEdicion = (servicio: ServicioCustom) => {
    setEditando(servicio.id);
    setServicioEdit(JSON.parse(JSON.stringify(servicio)));
  };

  const guardarEdicion = () => {
    if (!servicioEdit) return;
    const nuevos = servicios.map(s => s.id === servicioEdit.id ? servicioEdit : s);
    guardarServicios(nuevos);
    setEditando(null);
    setServicioEdit(null);
  };

  const cancelarEdicion = () => {
    setEditando(null);
    setServicioEdit(null);
  };

  const actualizarPlan = (idx: number, campo: string, valor: any) => {
    if (!servicioEdit) return;
    const nuevosPlanes = [...servicioEdit.planes];
    (nuevosPlanes[idx] as any)[campo] = valor;
    setServicioEdit({ ...servicioEdit, planes: nuevosPlanes });
  };

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency', currency: 'COP', minimumFractionDigits: 0,
    }).format(precio);
  };

  const preciosOriginales: Record<string, number> = {};
  SERVICIOS.forEach(s => {
    s.planes.forEach(p => {
      preciosOriginales[`${s.id}-${p.nombre}`] = p.precio;
    });
  });

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo title={`Servicios | ${SITE.shortName}`} description="Gestión de servicios y precios" path="/admin/servicios" />

      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/admin')} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl font-black uppercase flex items-center gap-2">
                  <Settings className="text-neon-red" /> Servicios
                </h1>
                <p className="text-gray-500 text-sm">{servicios.length} servicios · Edita precios y planes</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-4">
        {servicios.map((servicio) => {
          const estaEditando = editando === servicio.id;
          const editData = estaEditando ? servicioEdit! : servicio;

          return (
            <div key={servicio.id} className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <Package size={18} className="text-neon-red" />
                  <h2 className="font-bold">{servicio.nombre}</h2>
                  <span className="text-xs text-gray-500">{servicio.planes.length} planes</span>
                </div>
                <div className="flex gap-2">
                  {estaEditando ? (
                    <>
                      <button onClick={guardarEdicion} className="flex items-center gap-1 px-3 py-1 bg-green-500 rounded text-xs font-bold">
                        <Save size={12} /> Guardar
                      </button>
                      <button onClick={cancelarEdicion} className="flex items-center gap-1 px-3 py-1 border border-white/20 rounded text-xs">
                        <X size={12} /> Cancelar
                      </button>
                    </>
                  ) : (
                    <button onClick={() => iniciarEdicion(servicio)} className="flex items-center gap-1 px-3 py-1 border border-white/20 rounded text-xs hover:border-neon-red/50">
                      <Edit3 size={12} /> Editar
                    </button>
                  )}
                </div>
              </div>

              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {editData.planes.map((plan, idx) => {
                    const precioOriginal = preciosOriginales[`${servicio.id}-${plan.nombre}`];
                    const cambia = precioOriginal !== undefined && plan.precio !== precioOriginal;

                    return (
                      <div key={idx} className={`rounded-lg p-4 border transition-colors ${
                        cambia ? 'border-yellow-500/50 bg-yellow-500/5' : 'border-white/10 bg-black/30'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-bold text-sm">{plan.nombre}</h3>
                          {cambia && <span className="text-[10px] bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded">Modificado</span>}
                        </div>

                        {estaEditando ? (
                          <div className="space-y-2">
                            <input type="number" value={plan.precio}
                              onChange={(e) => actualizarPlan(idx, 'precio', parseInt(e.target.value) || 0)}
                              className="w-full bg-black/50 border border-white/10 rounded px-3 py-1 text-sm" />
                            <input type="text" value={plan.periodo}
                              onChange={(e) => actualizarPlan(idx, 'periodo', e.target.value)}
                              className="w-full bg-black/50 border border-white/10 rounded px-3 py-1 text-sm" />
                            <textarea value={plan.incluye.join(', ')}
                              onChange={(e) => actualizarPlan(idx, 'incluye', e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean))}
                              rows={3}
                              className="w-full bg-black/50 border border-white/10 rounded px-3 py-1 text-xs resize-none" />
                          </div>
                        ) : (
                          <>
                            <div className="flex items-baseline gap-2 mb-2">
                              <span className="text-neon-red font-black">{formatearPrecio(plan.precio)}</span>
                              <span className="text-xs text-gray-500">{plan.periodo}</span>
                            </div>
                            <div className="space-y-1">
                              {plan.incluye.map((item, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-xs text-gray-400">
                                  <CheckCircle size={10} className="text-green-500 shrink-0" /> {item}
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminServicios;