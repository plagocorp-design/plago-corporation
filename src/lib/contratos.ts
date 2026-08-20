import {
  collection, doc, getDocs, getDoc, setDoc, updateDoc, deleteDoc,
  query, where, orderBy
} from 'firebase/firestore';
import { db } from './firebase';
import { Contrato } from '../types/admin';

const COLLECTION = 'contratos';

// Leer todos los contratos (admin)
export async function obtenerContratos(): Promise<Contrato[]> {
  const snapshot = await getDocs(collection(db, COLLECTION));
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Contrato));
}

// Leer un contrato por ID
export async function obtenerContratoPorId(id: string): Promise<Contrato | null> {
  const docRef = doc(db, COLLECTION, id);
  const snap = await getDoc(docRef);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Contrato;
}

// Buscar contrato por email del cliente (para el portal)
export async function buscarContratoPorEmail(email: string): Promise<Contrato | null> {
  const q = query(collection(db, COLLECTION), where('cliente.email', '==', email));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() } as Contrato;
}

// Crear contrato
export async function crearContrato(contrato: Contrato): Promise<void> {
  const docRef = doc(db, COLLECTION, contrato.id);
  await setDoc(docRef, contrato);
}

// Actualizar contrato
export async function actualizarContrato(id: string, data: Partial<Contrato>): Promise<void> {
  const docRef = doc(db, COLLECTION, id);
  await updateDoc(docRef, data);
}

// Eliminar contrato
export async function eliminarContrato(id: string): Promise<void> {
  const docRef = doc(db, COLLECTION, id);
  await deleteDoc(docRef);
}

// Migrar datos de localStorage a Firestore (una sola vez)
export async function migrarLocalStorageAFirestore(): Promise<{ migrados: number; saltados: number }> {
  const raw = localStorage.getItem('plago_contratos');
  if (!raw) return { migrados: 0, saltados: 0 };

  const locales: Contrato[] = JSON.parse(raw);
  let migrados = 0;
  let saltados = 0;

  for (const contrato of locales) {
    try {
      const existente = await obtenerContratoPorId(contrato.id);
      if (existente) {
        saltados++;
        continue;
      }
      await crearContrato(contrato);
      migrados++;
    } catch (e) {
      console.error(`Error migrando contrato ${contrato.id}:`, e);
      saltados++;
    }
  }

  return { migrados, saltados };
}
