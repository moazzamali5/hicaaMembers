// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBznEzlZirP0pvdYapdJf0_YEJORmAq8Ls",
  authDomain: "hicaa-staffinfo.firebaseapp.com",
  databaseURL: "https://hicaa-staffinfo-default-rtdb.firebaseio.com",
  projectId: "hicaa-staffinfo",
  storageBucket: "hicaa-staffinfo.firebasestorage.app",
  messagingSenderId: "576458310276",
  appId: "1:576458310276:web:f048e7626adfea6178f8d1",
  measurementId: "G-X2ZE5SEYHM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);

// Initialize Analytics only in the browser via dynamic import to avoid SSR issues
export const analytics = typeof window !== 'undefined'
  ? (async () => {
      const { getAnalytics } = await import('firebase/analytics');
      return getAnalytics(app);
    })()
  : null;

export default app;
