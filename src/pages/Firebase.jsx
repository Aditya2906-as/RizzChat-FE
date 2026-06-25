// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDScavV7tlUbabjSk3ZJuFWReqzPgRA5Q0",
  authDomain: "auth-2007.firebaseapp.com",
  projectId: "auth-2007",
  storageBucket: "auth-2007.firebasestorage.app",
  messagingSenderId: "841491919801",
  appId: "1:841491919801:web:d4473f26b24286be30fc68",
  measurementId: "G-LGMR8GW2Y7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;