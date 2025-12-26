// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCle8BrLkOTCXS8n8Zq0BCk0GO8dDGhplk",
    authDomain: "shribharathconstruction.firebaseapp.com",
    projectId: "shribharathconstruction",
    storageBucket: "shribharathconstruction.firebasestorage.app",
    messagingSenderId: "853407484894",
    appId: "1:853407484894:web:60edd40e7aa1c941c2ab4f",
    measurementId: "G-5B1LEPPRJC"
};

// Initialize Firebase (using compat mode for easier integration)
// Only Firestore is needed - no Auth required
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    window.firebaseFirestore = firebase.firestore();
    console.log('Firebase Firestore initialized successfully');
} else {
    console.error('Firebase SDK not loaded. Please check the script tags.');
}

