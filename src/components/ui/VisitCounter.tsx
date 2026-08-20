import React, { useEffect, useState } from 'react';
import { doc, onSnapshot, increment, updateDoc, setDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

const REF = doc(db, 'stats', 'visitas');

const VisitCounter: React.FC = () => {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    // Incrementar al entrar
    const incrementar = async () => {
      try {
        await updateDoc(REF, { total: increment(1) });
      } catch {
        // Si el documento no existe, crearlo
        try {
          await setDoc(REF, { total: 1 });
        } catch (e) {
          console.error('[visit counter]', e);
        }
      }
    };
    incrementar();

    // Escuchar cambios en tiempo real
    const unsub = onSnapshot(REF, (snap) => {
      if (snap.exists()) {
        setCount(snap.data().total as number);
      }
    }, () => {});

    return () => unsub();
  }, []);

  return (
    <div className="border-t border-white/5 py-6 text-center">
      <p className="text-[10px] font-mono text-gray-600 tracking-[0.25em] uppercase">
        Visitas totales:{' '}
        <span className="text-neon-red font-bold">
          {count !== null ? count.toLocaleString('es-CO') : '...'}
        </span>
      </p>
    </div>
  );
};

export default VisitCounter;
