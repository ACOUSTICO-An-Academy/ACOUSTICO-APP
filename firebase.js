<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBlVXW9zSPMZyjWQwMPgDqamSMyhTz3qAY",
    authDomain: "acoustico-app.firebaseapp.com",
    projectId: "acoustico-app",
    storageBucket: "acoustico-app.firebasestorage.app",
    messagingSenderId: "608781399849",
    appId: "1:608781399849:web:94a10f7b6db91330fb2938",
    measurementId: "G-EVEQS5B3FK"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>

firebase.initializeApp(firebaseConfig);

window.auth = firebase.auth();
