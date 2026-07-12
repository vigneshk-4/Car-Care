// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2AkIdJgNsyJhDHl5D7d1dZzaWa1OezP8",
  authDomain: "shyam-51bd8.firebaseapp.com",
  projectId: "shyam-51bd8",
  storageBucket: "shyam-51bd8.firebasestorage.app",
  messagingSenderId: "162684389559",
  appId: "1:162684389559:web:fe1b0e01b12688dff5e532",
  measurementId: "G-JVMWHYRJ7B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);