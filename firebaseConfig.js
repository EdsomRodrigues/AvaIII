import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Suas credenciais do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBOit_u_yhGPLDti4PxArD8K51bd7i8EeU",
  authDomain: "app-hibrido-c3935.firebaseapp.com",
  projectId: "app-hibrido-c3935",
  storageBucket: "app-hibrido-c3935.firebasestorage.app",
  messagingSenderId: "783782078120",
  appId: "1:783782078120:web:60ba6ee9aabb666964c49d",
  measurementId: "G-4NJ7BGLZLP",
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa o Firestore de forma direta e padrão
const db = getFirestore(app);

export { db };
