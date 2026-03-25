import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with actual Firebase Config in production
const firebaseConfig = {
    apiKey: "AIzaSyDummyKeyForDemoPurposes123",
    authDomain: "healthai-demo-123.firebaseapp.com",
    projectId: "healthai-demo-123",
    storageBucket: "healthai-demo-123.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
