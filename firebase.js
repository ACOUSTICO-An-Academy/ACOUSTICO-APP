
// ACOUSTICO FIREBASE CONFIGURATION

const firebaseConfig = {
    apiKey: "AIzaSyBlVXW9zSPMZyjWQwMPgDqamSMyhTz3qAY",
    authDomain: "acoustico-app.firebaseapp.com",
    projectId: "acoustico-app",
    storageBucket: "acoustico-app.firebasestorage.app",
    messagingSenderId: "608781399849",
    appId: "1:608781399849:web:94a10f7b6db91330fb2938"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Authentication
window.auth = firebase.auth();
// Initialize Firestore Database
window.db = firebase.firestore();

console.log("ACOUSTICO Firebase Connected Successfully!");
