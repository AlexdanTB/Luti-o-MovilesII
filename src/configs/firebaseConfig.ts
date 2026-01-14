// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getStorage } from 'firebase/storage';  

const firebaseConfig = {
  apiKey: "AIzaSyCSHCYqoqzlEZsTAKBaJH_oruoCGkBuYIE",
  authDomain: "luti-o.firebaseapp.com",
  projectId: "luti-o",
  storageBucket: "luti-o.firebasestorage.app",
  messagingSenderId: "282876901388",
  appId: "1:282876901388:web:e1ae5b063a57ca9d3f5629"
};

// Initialize Firebase
const firebase = initializeApp(firebaseConfig);
export const auth = initializeAuth(firebase, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)});

//Conexión a Firebase Storage
export const storage = getStorage(firebase);