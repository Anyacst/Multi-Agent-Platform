// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"; 
import {getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

//These things are provided by firebase when you create a project and add a web app to it. It is used to connect your app with the firebase project 
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "kahalai.firebaseapp.com",
  projectId: "kahalai",
  storageBucket: "kahalai.firebasestorage.app",
  messagingSenderId: "72456173818",
  appId: "1:72456173818:web:9e3c2fcb526fee2a763143"
}

// Initialize Firebase
//This is the main function that connects your app with the firebase project
const app = initializeApp(firebaseConfig);
//This is usee for authentication service provided by the firebase. It is used to authenticate the user and get the user information
export const auth=getAuth(app);
//This is used to authenticate the user with google. It is used to get the user information from google and then use it to authenticate the user in your app
export const googleProvider=new GoogleAuthProvider()

