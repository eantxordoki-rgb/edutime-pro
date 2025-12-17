import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, query, where, getDocs } from "firebase/firestore";
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config(); // fallback to .env/system

// Configuration from environment or manual override
const firebaseConfig = {
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID
};

// Check if config is present
if (!firebaseConfig.apiKey) {
    console.error("Error: Firebase configuration missing in environment variables.");
    console.error("Make sure you have a .env.local file with VITE_FIREBASE_... keys.");
    process.exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const addProfessor = async (email) => {
    try {
        const professorsRef = collection(db, 'professors');

        // Check if exists
        const q = query(professorsRef, where("email", "==", email));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            console.log(`Professor ${email} already exists.`);
            return;
        }

        await addDoc(professorsRef, {
            email: email,
            createdAt: new Date(),
            role: 'admin' // defaulting to admin for this seed
        });
        console.log(`Successfully added professor: ${email}`);
    } catch (error) {
        console.error("Error adding professor:", error);
    }
};

// Execute
const emailToAdd = "eantxordoki@irungolasalle.eus";
console.log(`Attempting to add ${emailToAdd} to Firestore...`);
addProfessor(emailToAdd);
