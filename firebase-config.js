// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getFirestore, 
    doc, 
    setDoc, 
    getDoc, 
    onSnapshot, 
    updateDoc, 
    collection 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Configuración de tu proyecto
const firebaseConfig = {
    apiKey: "AIzaSyBCaMf5otg9nfMRcWO7GN5wTeqEWPe1CgI",
    authDomain: "cartas-animadas.firebaseapp.com",
    databaseURL: "https://cartas-animadas-default-rtdb.firebaseio.com",
    projectId: "cartas-animadas",
    storageBucket: "cartas-animadas.firebasestorage.app",
    messagingSenderId: "413166712690",
    appId: "1:413166712690:web:db011f30ec1eebf2770feb"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exportar funciones para que el resto de archivos (index, dashboard, preguntas) puedan usarlas
export { db, doc, setDoc, getDoc, onSnapshot, updateDoc, collection };