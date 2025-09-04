// Firebase initialization and exports
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyB8aP2cJYCr3mwoBlrIgjS1UMIsC0RNK0U",
    authDomain: "stud-teac-app.firebaseapp.com",
    projectId: "stud-teac-app",
    storageBucket: "stud-teac-app.appspot.com",
    messagingSenderId: "653510422237",
    appId: "1:653510422237:web:ee850b9274f13b6f0ef534",
    measurementId: "G-SXMS7694BD"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };


