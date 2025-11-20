// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCLdkNRYFGEkU89FoMFdYIrNsafOfMqXvc",
    authDomain: "smart-deals-a16b3.firebaseapp.com",
    projectId: "smart-deals-a16b3",
    storageBucket: "smart-deals-a16b3.firebasestorage.app",
    messagingSenderId: "622901680771",
    appId: "1:622901680771:web:c5570f449bd803b5c359b6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);