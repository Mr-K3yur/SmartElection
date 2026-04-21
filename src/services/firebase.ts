import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

// Placeholder configuration - in a real app, these would be environment variables
const firebaseConfig = {
  apiKey: "mock-api-key",
  authDomain: "mock-auth-domain",
  projectId: "mock-project-id",
  storageBucket: "mock-storage-bucket",
  messagingSenderId: "mock-messaging-sender-id",
  appId: "mock-app-id"
};

const USE_MOCK = true; // Force mock for this demo

let app: any;
let auth: any;
let googleProvider: any;

if (!USE_MOCK) {
    try {
        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        googleProvider = new GoogleAuthProvider();
    } catch (error) {
        console.warn("Firebase initialization failed", error);
    }
}

if (!auth) {
    // Mock implementations for testing/development without valid credentials
    auth = {
        currentUser: null,
        name: 'mock',
        onAuthStateChanged: (cb: any) => { cb(null); return () => {}; }
    } as any;
}


export const signInWithGoogle = async () => {
    if (auth.name === 'mock') {
        console.log("Mock sign in successful");
        auth.currentUser = { uid: 'mock-user-123', displayName: 'Test User' };
        return auth.currentUser;
    }
    
    if (!auth?.currentUser) {
         try {
            const result = await signInWithPopup(auth, googleProvider);
            return result.user;
         } catch (error) {
             console.error("Error signing in with Google", error);
             throw error;
         }
    }
    return auth.currentUser;
};

export const logOut = async () => {
    if (auth.name === 'mock') {
         auth.currentUser = null;
         console.log("Mock sign out successful");
         return;
    }
    if (auth?.currentUser) {
        try {
            await signOut(auth);
        } catch (error) {
             console.error("Error signing out", error);
             throw error;
        }
    }
};

export { auth };
