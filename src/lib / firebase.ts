
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Public Firebase web configuration.
// Never put service-account credentials in frontend code.
const firebaseConfig = {
  apiKey: 'AIzaSyDX806rtI3m6flhoM95DgkKGGrJU9kGjWI',
  authDomain: 'rajukrdubey-rkd.firebaseapp.com',
  projectId: 'rajukrdubey-rkd',
  storageBucket: 'rajukrdubey-rkd.firebasestorage.app',
  messagingSenderId: '587467068972',
  appId: '1:587467068972:web:702ed5a101f4cabf186389',
  measurementId: 'G-0XHY9P6B7C',
};

export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(firebaseApp);
export const storage = getStorage(firebaseApp);
