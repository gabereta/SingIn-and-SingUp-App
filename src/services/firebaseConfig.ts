// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyApONl7aghptBiF8GT4GZoPElYUeabgaBw",
  authDomain: "myapp1-7483b.firebaseapp.com",
  projectId: "myapp1-7483b",
  storageBucket: "myapp1-7483b.firebasestorage.app",
  messagingSenderId: "476549240023",
  appId: "1:476549240023:web:e71ab21dd4a261fd8c8c92",
  measurementId: "G-6MXJG4YRZ3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app)
export const db = getFirestore(app)