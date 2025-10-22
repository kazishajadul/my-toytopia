
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB_Jl_o6rihHLirZPDk6Yp0hOYa_fC1DuA",
  authDomain: "my-toytopia.firebaseapp.com",
  projectId: "my-toytopia",
  storageBucket: "my-toytopia.firebasestorage.app",
  messagingSenderId: "960550843161",
  appId: "1:960550843161:web:d498bce9acc29c68558b88",
};


const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();


const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
