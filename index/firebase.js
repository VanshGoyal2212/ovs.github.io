// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
    getAuth,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCv1ptqH5ey-dEJUkqr1HbnmiW19V-b5B8",
    authDomain: "ovs-75e58.firebaseapp.com",
    projectId: "ovs-75e58",
    storageBucket: "ovs-75e58.firebasestorage.app",
    messagingSenderId: "853759742832",
    appId: "1:853759742832:web:b8383c04652ee22710b5b5",
    measurementId: "G-3E2PCC2D5N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Export
export { auth, signInWithEmailAndPassword };