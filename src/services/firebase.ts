import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyD18U4O55LcbgRz1vBSdQxDIoh_u7pwKI0",
    authDomain: "tenacity-ai-web.firebaseapp.com",
    projectId: "tenacity-ai-web",
    storageBucket: "tenacity-ai-web.firebasestorage.app",
    messagingSenderId: "988761454736",
    appId: "1:988761454736:web:1850a50f41a38b0f780015",
    measurementId: "G-E24LTSZ895"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
