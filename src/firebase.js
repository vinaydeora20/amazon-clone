// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCmHUfQxuIIEmh7iUT0qu8iDFY2Ln8rVj0",
  authDomain: "ecom-4f6fb.firebaseapp.com",
  projectId: "ecom-4f6fb",
  storageBucket: "ecom-4f6fb.appspot.com",
  messagingSenderId: "507332110735",
  appId: "1:507332110735:web:e10e00e1e3e6c6681883fa",
  measurementId: "G-XEP706ZNG4",
  databaseURL: "https://ecom-4f6fb-default-rtdb.firebaseio.com",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getDatabase(app);
