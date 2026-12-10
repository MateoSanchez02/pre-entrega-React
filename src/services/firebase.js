import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD-RaNq_vmsBIX7_Ebwr0dXUHNmYczuz5Y",
  authDomain: "final-react-1e6f2.firebaseapp.com",
  projectId: "final-react-1e6f2",
  storageBucket: "final-react-1e6f2.firebasestorage.app",
  messagingSenderId: "784434466660",
  appId: "1:784434466660:web:285d6addfd04ac4e6f3471"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);