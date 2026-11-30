import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyApGrsh1tmDHIuKP5jbz5Txlw3QpA9Uozo",
  authDomain: "site-demo-9916a.firebaseapp.com",
  projectId: "site-demo-9916a",
  storageBucket: "site-demo-9916a.firebasestorage.app",
  messagingSenderId: "602180462486",
  appId: "1:602180462486:web:11aeee0df634c8f1afdfb7"
};

export const isFirebaseConfigured = true;

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export { app };
