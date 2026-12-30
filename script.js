
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getFirestore,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAWkHbWh-LWJ6OhjrUN6YaU97Ee8taN3Og",
    authDomain: "private-message-7d579.firebaseapp.com",
    projectId: "private-message-7d579",
    storageBucket: "private-message-7d579.firebasestorage.app",
    messagingSenderId: "27470023921",
    appId: "1:27470023921:web:f1fb70fb302d5821a5ad50",
    measurementId: "G-D0BL875SSP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Page elements
const loginPage = document.getElementById("loginPage");
const letterPage = document.getElementById("letterPage");

const letterTitle = document.getElementById("letterTitle");
const letterContent = document.getElementById("letterContent");

const googleSignInBtn = document.getElementById("googleSignInBtn");
const errorMessage = document.getElementById("errorMessage");

// Google provider
const provider = new GoogleAuthProvider();

// Google Sign-In
googleSignInBtn.addEventListener("click", async () => {

    errorMessage.textContent = "";

    googleSignInBtn.disabled = true;
    googleSignInBtn.textContent = "Signing in...";

    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        console.log("Signed in:", user.email);

        // Retrieve letter from Firestore
        const letterRef = doc(db, "letters", "test-letter");
        const letterSnap = await getDoc(letterRef);

        if (!letterSnap.exists()) {
            throw new Error("Letter not found.");
        }

        const letter = letterSnap.data();

        // Display letter
        letterTitle.textContent = letter.title;
        letterContent.textContent = letter.content;

        // Switch pages
        loginPage.hidden = true;
        letterPage.hidden = false;

    } catch (error) {
    console.error("Firebase Error Code:", error.code);
    console.error("Firebase Error Message:", error.message);
    console.error("Full Error:", error);

    errorMessage.textContent =
        `Error: ${error.code || error.message}`;

    googleSignInBtn.disabled = false;
    googleSignInBtn.textContent = "Continue with Google";
}
});

// Firebase Tooltip - Mobile Tap Support

const firebaseTooltip = document.querySelector(".firebase-tooltip");
const firebaseLogo = document.querySelector(".firebase-logo");
const tooltipClose = document.getElementById("tooltipClose");

firebaseLogo.addEventListener("click", () => {
    firebaseTooltip.classList.toggle("active");
});

tooltipClose.addEventListener("click", (event) => {
    event.stopPropagation();
    firebaseTooltip.classList.remove("active");
});

// Close when tapping outside
document.addEventListener("click", (event) => {
    if (!firebaseTooltip.contains(event.target)) {
        firebaseTooltip.classList.remove("active");
    }
});
