import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: NEXT_PUBLIC_MEASUREMENT_ID
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Save payment data to Firestore
export const savePaymentData = async (paymentData) => {
    try {
        // Add the registration data from session storage if available
        let registrationData = {};
        if (typeof window !== 'undefined') {
            const storedData = sessionStorage.getItem('registrationData');
            if (storedData) {
                registrationData = JSON.parse(storedData);
                // Clear the session storage after retrieving
                sessionStorage.removeItem('registrationData');
            }
        }

        // Combine payment data with registration data
        const dataToSave = {
            ...registrationData,
            ...paymentData,
            createdAt: serverTimestamp()
        };

        // Save to Firestore
        const docRef = await addDoc(collection(db, 'payments'), dataToSave);
        console.log('Document written with ID: ', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('Error saving payment data: ', error);
        throw error;
    }
};

// Save user data to Firestore (can be called from success page)
export const saveUserData = async (userData) => {
    try {
        const docRef = await addDoc(collection(db, 'users'), {
            ...userData,
            createdAt: serverTimestamp()
        });
        console.log('User data saved with ID: ', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('Error saving user data: ', error);
        throw error;
    }
};