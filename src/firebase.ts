// Reconstruido: el original no se recuperó, pero CourseDetail.tsx importa `db`
// y usa onSnapshot/doc sobre la colección 'academy_registrations'.
//
// Rellena estas variables en .env.local (NO las escribas aquí):
//   VITE_FIREBASE_API_KEY=...
//   VITE_FIREBASE_AUTH_DOMAIN=plagocorpco.firebaseapp.com
//   VITE_FIREBASE_PROJECT_ID=plagocorpco
//   VITE_FIREBASE_STORAGE_BUCKET=plagocorpco.appspot.com
//   VITE_FIREBASE_MESSAGING_SENDER_ID=...
//   VITE_FIREBASE_APP_ID=...
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getFunctions, type Functions } from 'firebase/functions';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(config.apiKey && config.projectId);

let app: FirebaseApp | undefined;
let firestore: Firestore | undefined;

if (isFirebaseConfigured) {
  app = initializeApp(config);
  firestore = getFirestore(app);
} else {
  console.warn(
    '[plago] Firebase no configurado. Rellena las variables VITE_FIREBASE_* en .env.local ' +
      'para habilitar inscripciones y progreso persistido.'
  );
}

export { app };
export const db = firestore as Firestore;

let functionsInstance: Functions | undefined;
if (isFirebaseConfigured && app) {
  functionsInstance = getFunctions(app);
}
export const functions = functionsInstance as Functions;
