import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDflPkGfW1yLzIm7kefevRw_0SEruun90A",
  authDomain: "istorij-7e80f.firebaseapp.com",
  projectId: "istorij-7e80f",
  storageBucket: "istorij-7e80f.firebasestorage.app",
  messagingSenderId: "1022813094919",
  appId: "1:1022813094919:web:5641d8cb6e23dcc2a216a2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);