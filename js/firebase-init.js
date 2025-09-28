// js/firebase-init.js

// Import the Firebase SDK modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNL85nuHFZGeR0zPmjyaKjCnx0ME9h7m0",
  authDomain: "sunshine-glow-cosmetics.firebaseapp.com",
  projectId: "sunshine-glow-cosmetics",
  storageBucket: "sunshine-glow-cosmetics.firebasestorage.app",
  messagingSenderId: "255728272668",
  appId: "1:255728272668:web:e6897499b3e1c491ca66d9",
  measurementId: "G-KCRTYBG4D5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
