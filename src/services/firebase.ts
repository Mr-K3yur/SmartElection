import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';
import { getStorage } from 'firebase/storage';

// Placeholder configuration - in a real app, these would be environment variables
const firebaseConfig = {
  apiKey: "mock-api-key",
  authDomain: "mock-auth-domain",
  projectId: "mock-project-id",
  storageBucket: "mock-storage-bucket",
  messagingSenderId: "mock-messaging-sender-id",
  appId: "mock-app-id",
  measurementId: "mock-measurement-id"
};

const USE_MOCK = true; // Force mock for this demo

let app: any;
let auth: any;
let googleProvider: any;
let analytics: any;
let storage: any;

if (!USE_MOCK) {
    try {
        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        analytics = getAnalytics(app);
        storage = getStorage(app);
        googleProvider = new GoogleAuthProvider();
    } catch (error) {
        console.warn("Firebase initialization failed", error);
    }
}

if (!auth) {
    const listeners: any[] = [];
    const storedUser = localStorage.getItem('mockUser');
    const initialUser = storedUser ? JSON.parse(storedUser) : null;

    auth = {
        currentUser: initialUser,
        name: 'mock',
        onAuthStateChanged: (cb: any) => { 
            listeners.push(cb);
            cb(auth.currentUser); 
            return () => {
                const index = listeners.indexOf(cb);
                if (index > -1) listeners.splice(index, 1);
            }; 
        },
        _notifyListeners: () => {
            listeners.forEach(cb => cb(auth.currentUser));
        }
    } as any;
    
    analytics = {
        logEvent: (eventName: string, params?: any) => {
             console.log(`[Mock Analytics] Event: ${eventName}`, params);
        }
    } as any;
    
    storage = {
        ref: () => ({}),
        uploadBytes: async () => ({}),
        getDownloadURL: async () => "mock-url"
    } as any;
}

export const signInWithGoogle = async () => {
    if (auth.name === 'mock') {
        console.log("Mock sign in successful");
        auth.currentUser = { uid: 'mock-user-123', displayName: 'Test User' };
        localStorage.setItem('mockUser', JSON.stringify(auth.currentUser));
        auth._notifyListeners();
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
         localStorage.removeItem('mockUser');
         auth._notifyListeners();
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

export { auth, analytics, storage };
