// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC9r3TicNx87pAVSZ06B39lgiNsU_u0oA8",
  authDomain: "proyectofinal-tabarez.firebaseapp.com",
  projectId: "proyectofinal-tabarez",
  storageBucket: "proyectofinal-tabarez.firebasestorage.app",
  messagingSenderId: "93693048334",
  appId: "1:93693048334:web:282731b855a472d2c8ee5f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)