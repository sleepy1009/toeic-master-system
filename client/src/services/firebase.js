// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD7AdiJxK3HLNDmDENJ1ejDr6Bav-kdpj4",
  authDomain: "toeic-master-system.firebaseapp.com",
  projectId: "toeic-master-system",
  storageBucket: "toeic-master-system.firebasestorage.app",
  messagingSenderId: "718271739007",
  appId: "1:718271739007:web:4efac840428569bdbbfb4a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();