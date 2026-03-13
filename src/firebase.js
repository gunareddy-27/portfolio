// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDnVl6ud9y_pTuDQI8NH3dXA1GvxZF7BZk",
    authDomain: "portfolio-b2b3f.firebaseapp.com",
    projectId: "portfolio-b2b3f",
    storageBucket: "portfolio-b2b3f.firebasestorage.app",
    messagingSenderId: "616723775687",
    appId: "1:616723775687:web:77b44832fc8c8458673ee2",
    measurementId: "G-4H8DDT20T5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
