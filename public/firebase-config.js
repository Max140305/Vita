/* =============================================================
   FIREBASE CONFIGURATION
   ---------------------------------------------------------------
   HOW TO SET UP:
   1. Go to https://console.firebase.google.com
   2. Create a project (e.g. "bugbuster-pro")
   3. Enable Authentication -> Sign-in method -> Email/Password
   4. Create Firestore Database (Start in test mode for dev)
   5. Project Settings -> Your apps -> Add web app
   6. Copy your config values below
   7. Run the app, then open http://localhost:3000
      The app will auto-seed the demo accounts + data on first load.
   ============================================================= */

const firebaseConfig = {
  apiKey: "AIzaSyB3hcjzCkFG-Wgi4tt4EZ1bmjh-R3bNKBU",
  authDomain: "vita-96340.firebaseapp.com",
  projectId: "vita-96340",
  storageBucket: "vita-96340.firebasestorage.app",
  messagingSenderId: "737691535315",
  appId: "1:737691535315:web:2ecec42018df9bd44d5126"
};

// Initialise Firebase (compat SDK — works in plain <script> tags)
firebase.initializeApp(firebaseConfig);

// Export references used throughout app.js
const fbAuth = firebase.auth();
const fbDb   = firebase.firestore();
