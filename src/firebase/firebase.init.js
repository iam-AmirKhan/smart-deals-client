// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA3lqHmy27y-GZXqnhp4yXyqxqOrxCZEZo",
  authDomain: "smart-deals-24537.firebaseapp.com",
  projectId: "smart-deals-24537",
  storageBucket: "smart-deals-24537.firebasestorage.app",
  messagingSenderId: "977223157295",
  appId: "1:977223157295:web:7b5b90a497635b209ea8da"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);