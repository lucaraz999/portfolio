import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyAOlYjVN3w6UAFA9_ol8n102_3vGsfrUto",
    authDomain: "clipgrow-19a6c.firebaseapp.com",
    projectId: "clipgrow-19a6c",
    storageBucket: "clipgrow-19a6c.firebasestorage.app",
    messagingSenderId: "185228453872",
    appId: "1:185228453872:web:f3d9823fc86ac9890c5f35",
    measurementId: "G-RZ9ET07R74"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
