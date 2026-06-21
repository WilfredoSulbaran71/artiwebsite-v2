import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyC9f5B9qN0NgqeVJHyQ_H6hFMv644CVCps",
  authDomain: "spiritual-idea-r8gvj.firebaseapp.com",
  projectId: "spiritual-idea-r8gvj",
  storageBucket: "spiritual-idea-r8gvj.firebasestorage.app",
  messagingSenderId: "118095867253",
  appId: "1:118095867253:web:a0ac190b23ed14f644b73c"
};

// Initialize app lazily to prevent load errors
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Get services with explicit database ID
export const db = getFirestore(app, "ai-studio-f545a6a0-120b-4eb1-af2c-da67c61c00a9");
export const auth = getAuth(app);

// Test server connection to Firestore
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firebase Firestore connected successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Please check your Firebase configuration or network. Firestore client is offline.");
    }
  }
}

testConnection();
