import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA45cG9XksrNWiey4P3S1kJcHTuhN0tELw",
  authDomain: "quiz-app-546bc.firebaseapp.com",
  projectId: "quiz-app-546bc",
  storageBucket: "quiz-app-546bc.firebasestorage.app",
  messagingSenderId: "424451284233",
  appId: "1:424451284233:web:4b54fb598199c3888cc7d8",
};

const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);