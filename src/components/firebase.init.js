// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCmt0-Wy9V8zhNVOSa0DH7ze_uMwvZlWoU",
  authDomain: "auth-integration-50ceb.firebaseapp.com",
  projectId: "auth-integration-50ceb",
  storageBucket: "auth-integration-50ceb.firebasestorage.app",
  messagingSenderId: "334238806430",
  appId: "1:334238806430:web:81cf773c202cf9da8a668f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const   auth = getAuth(app);