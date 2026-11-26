import {getAuth, GoogleAuthProvider} from "firebase/auth"

import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "onecart-8b5eb.firebaseapp.com",
  projectId: "onecart-8b5eb",
  storageBucket: "onecart-8b5eb.firebasestorage.app",
  messagingSenderId: "603785932329",
  appId: "1:603785932329:web:dc0dca973771774586f638"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()


export {auth , provider}
