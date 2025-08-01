// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-CUxKwTveyZELiqDiXxkPSYxR4bONpkU",
  authDomain: "nyayassist-ai-assesment.firebaseapp.com",
  projectId: "nyayassist-ai-assesment",
  storageBucket: "nyayassist-ai-assesment.appspot.com",
  messagingSenderId: "189256692532",
  appId: "1:189256692532:web:c7d8a63137fe95b914eb61"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);