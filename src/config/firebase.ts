import { initializeApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// Konfigurasi Firebase Milik Dosen (Wajib untuk UAS)
const firebaseConfig = { 
apiKey: "AIzaSyDItL8huRYuw_dH-v79r9umbXpD6acXSA4", 
authDomain: "projectuas-3d168.firebaseapp.com", 
projectId: "projectuas-3d168", 
storageBucket: "projectuas-3d168.firebasestorage.app", 
messagingSenderId: "990878890216", 
appId: "1:990878890216:web:199d544384c40d9f75f15d" 
}; 
// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Export Auth dan Firestore
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);

export default app;