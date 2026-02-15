import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, type Firestore, connectFirestoreEmulator } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

function getConfig() {
  const hasEnv =
    import.meta.env.VITE_FIREBASE_APP_ID &&
    import.meta.env.VITE_FIREBASE_PROJECT_ID;
  if (hasEnv) {
    return firebaseConfig;
  }
  // Fallback voor lokale dev als .env nog niet is gezet (zelfde waarden als jouw Firebase project)
  return {
    apiKey: 'AIzaSyBEwa8QYGlA8H-e_U_6GvZ-oRk8VLBkiKw',
    authDomain: 'flo2-prod.firebaseapp.com',
    projectId: 'flo2-prod',
    storageBucket: 'flo2-prod.firebasestorage.app',
    messagingSenderId: '114983718166',
    appId: '1:114983718166:web:689d91772e3800328cd437',
  };
}

const app: FirebaseApp = initializeApp(getConfig());
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);

if (import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

export { app, auth, db };
export default app;
