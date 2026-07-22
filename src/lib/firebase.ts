import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Default configuration placeholder - overridden when user provisions Firebase
const fallbackFirebaseConfig = {
  apiKey: "AIzaSyDemoKeyTrustshieldAI123456789",
  authDomain: "trustshield-ai.firebaseapp.com",
  projectId: "trustshield-ai",
  storageBucket: "trustshield-ai.appspot.com",
  messagingSenderId: "1013172742902",
  appId: "1:1013172742902:web:trustshieldai"
};

let app;
try {
  if (!getApps().length) {
    app = initializeApp(fallbackFirebaseConfig);
  } else {
    app = getApp();
  }
} catch (e) {
  console.warn("Firebase initialization fallback mode active:", e);
  app = getApps()[0] || initializeApp(fallbackFirebaseConfig);
}

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export default app;
