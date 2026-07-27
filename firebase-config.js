import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Suas chaves reais que você acabou de gerar
const firebaseConfig = {
  apiKey: "AIzaSyAZgVikRyUh18coEXZCxDf0RhNJBLAk4h4",
  authDomain: "gincana-curionopolis-2026.firebaseapp.com",
  projectId: "gincana-curionopolis-2026",
  storageBucket: "gincana-curionopolis-2026.firebasestorage.app",
  messagingSenderId: "189079083703",
  appId: "1:189079083703:web:ff04f9c4d5d02a385acb32"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Exporta para usar no seu script de administração e votação
export const auth = getAuth(app);
export const db = getFirestore(app);